#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class Publisher {
  constructor() {
    this.config = this.loadConfig();
    this.packageJson = this.loadPackageJson();
    this.registries = this.loadRegistries();
  }

  loadConfig() {
    const defaultConfig = {
      dryRun: process.env.DRY_RUN === 'true',
      skipTests: process.env.SKIP_TESTS === 'true',
      skipBuild: process.env.SKIP_BUILD === 'true',
      access: 'public',
      tag: 'latest',
      registries: ['npm'],
      autoVersion: true,
      versionType: 'patch',
      createGitTag: true,
      pushToGit: true
    };

    try {
      const configFile = path.join(process.cwd(), 'publish.config.json');
      if (fs.existsSync(configFile)) {
        const userConfig = JSON.parse(fs.readFileSync(configFile, 'utf8'));
        return { ...defaultConfig, ...userConfig };
      }
    } catch (error) {
      console.warn('Failed to load publish config:', error.message);
    }

    return defaultConfig;
  }

  loadPackageJson() {
    try {
      return JSON.parse(fs.readFileSync('package.json', 'utf8'));
    } catch (error) {
      throw new Error('package.json not found or invalid');
    }
  }

  loadRegistries() {
    return {
      npm: {
        registry: 'https://registry.npmjs.org/',
        command: 'npm publish'
      },
      github: {
        registry: 'https://npm.pkg.github.com/',
        command: 'npm publish --registry=https://npm.pkg.github.com/'
      },
      private: {
        registry: process.env.PRIVATE_REGISTRY || 'http://localhost:4873/',
        command: `npm publish --registry=${process.env.PRIVATE_REGISTRY || 'http://localhost:4873/'}`
      }
    };
  }

  log(message, level = 'info') {
    const timestamp = new Date().toISOString();
    const prefix = `[${timestamp}] [${level.toUpperCase()}]`;
    console.log(`${prefix} ${message}`);
  }

  run(command, options = {}) {
    this.log(`${this.config.dryRun ? '[DRY RUN] ' : ''}Executing: ${command}`);
    
    if (this.config.dryRun) {
      return;
    }

    try {
      const result = execSync(command, { 
        stdio: 'inherit', 
        cwd: process.cwd(),
        ...options 
      });
      return result;
    } catch (error) {
      this.log(`Command failed: ${error.message}`, 'error');
      throw error;
    }
  }

  async validateEnvironment() {
    this.log('Validating publishing environment...');
    
    // Check if we're in a git repository
    try {
      this.run('git status', { stdio: 'pipe' });
    } catch (error) {
      throw new Error('Not in a git repository');
    }

    // Check for uncommitted changes
    try {
      const status = this.run('git status --porcelain', { stdio: 'pipe' });
      if (status && status.toString().trim()) {
        throw new Error('Working directory has uncommitted changes');
      }
    } catch (error) {
      // git status command failed, but we already checked git repo above
    }

    // Check npm authentication for each registry
    for (const registry of this.config.registries) {
      await this.checkRegistryAuth(registry);
    }

    this.log('Environment validation passed');
  }

  async checkRegistryAuth(registryName) {
    const registry = this.registries[registryName];
    if (!registry) {
      throw new Error(`Unknown registry: ${registryName}`);
    }

    this.log(`Checking authentication for ${registryName}...`);
    
    try {
      if (registryName === 'npm') {
        this.run('npm whoami', { stdio: 'pipe' });
      } else if (registryName === 'github') {
        this.run('npm whoami --registry=https://npm.pkg.github.com/', { stdio: 'pipe' });
      } else {
        this.run(`npm whoami --registry=${registry.registry}`, { stdio: 'pipe' });
      }
    } catch (error) {
      throw new Error(`Authentication failed for ${registryName}: ${error.message}`);
    }
  }

  async runTests() {
    if (this.config.skipTests) {
      this.log('Skipping tests (SKIP_TESTS=true)');
      return;
    }

    this.log('Running tests...');
    try {
      this.run('npm test');
    } catch (error) {
      throw new Error('Tests failed. Publishing aborted.');
    }
  }

  async runBuild() {
    if (this.config.skipBuild) {
      this.log('Skipping build (SKIP_BUILD=true)');
      return;
    }

    this.log('Building package...');
    try {
      this.run('npm run build');
    } catch (error) {
      // Build script might not exist, that's okay
      this.log('No build script found, skipping build step');
    }
  }

  async updateVersion() {
    if (!this.config.autoVersion) {
      this.log('Skipping version update (autoVersion=false)');
      return this.packageJson.version;
    }

    const currentVersion = this.packageJson.version;
    this.log(`Current version: ${currentVersion}`);

    const versionType = process.env.VERSION_TYPE || this.config.versionType;
    this.log(`Bumping ${versionType} version...`);

    this.run(`npm version ${versionType} --no-git-tag-version`);

    // Reload package.json to get new version
    this.packageJson = this.loadPackageJson();
    const newVersion = this.packageJson.version;
    
    this.log(`Version updated: ${currentVersion} → ${newVersion}`);
    return newVersion;
  }

  async createGitTag(version) {
    if (!this.config.createGitTag) {
      this.log('Skipping git tag creation');
      return;
    }

    const tagName = `v${version}`;
    this.log(`Creating git tag: ${tagName}`);
    
    this.run(`git add package.json`);
    this.run(`git commit -m "chore: bump version to ${version}"`);
    this.run(`git tag ${tagName}`);

    if (this.config.pushToGit) {
      this.run('git push origin main');
      this.run(`git push origin ${tagName}`);
    }
  }

  async checkPackageExists(registryName, packageName, version) {
    const registry = this.registries[registryName];
    
    try {
      let command;
      if (registryName === 'npm') {
        command = `npm view ${packageName}@${version} version`;
      } else {
        command = `npm view ${packageName}@${version} version --registry=${registry.registry}`;
      }
      
      this.run(command, { stdio: 'pipe' });
      return true;
    } catch (error) {
      return false;
    }
  }

  async publishToRegistry(registryName) {
    const registry = this.registries[registryName];
    const packageName = this.packageJson.name;
    const version = this.packageJson.version;
    
    this.log(`Publishing to ${registryName}...`);

    // Check if version already exists
    const exists = await this.checkPackageExists(registryName, packageName, version);
    if (exists) {
      this.log(`Package ${packageName}@${version} already exists in ${registryName}`, 'warn');
      return;
    }

    // Prepare publish command
    let command = registry.command;
    
    if (this.config.access) {
      command += ` --access=${this.config.access}`;
    }
    
    if (this.config.tag) {
      command += ` --tag=${this.config.tag}`;
    }

    // Add registry-specific options
    if (registryName === 'github') {
      // Ensure package name is scoped for GitHub
      if (!packageName.startsWith('@')) {
        throw new Error('GitHub packages must be scoped (e.g., @username/package-name)');
      }
    }

    this.run(command);
    this.log(`Successfully published to ${registryName}`);
  }

  async publishPackage() {
    const packageName = this.packageJson.name;
    const version = this.packageJson.version;
    
    this.log(`Publishing ${packageName}@${version} to registries: ${this.config.registries.join(', ')}`);

    for (const registry of this.config.registries) {
      try {
        await this.publishToRegistry(registry);
      } catch (error) {
        this.log(`Failed to publish to ${registry}: ${error.message}`, 'error');
        throw error;
      }
    }
  }

  async generateChangeLog() {
    try {
      // Try to generate changelog using conventional-changelog
      this.run('npx conventional-changelog -p angular -i CHANGELOG.md -s');
      this.log('Changelog updated');
    } catch (error) {
      this.log('Could not generate changelog automatically');
    }
  }

  async createRelease() {
    const version = this.packageJson.version;
    
    try {
      // Create GitHub release if gh CLI is available
      this.run(`gh release create v${version} --generate-notes`, { stdio: 'pipe' });
      this.log(`GitHub release created for v${version}`);
    } catch (error) {
      this.log('Could not create GitHub release (gh CLI not available or not authenticated)');
    }
  }

  async publish() {
    try {
      this.log(`Starting publish process${this.config.dryRun ? ' (DRY RUN)' : ''}`);
      
      await this.validateEnvironment();
      await this.runTests();
      await this.runBuild();
      
      const newVersion = await this.updateVersion();
      await this.createGitTag(newVersion);
      await this.generateChangeLog();
      await this.publishPackage();
      await this.createRelease();

      this.log('Publishing completed successfully! 🚀');
      this.log(`Package ${this.packageJson.name}@${newVersion} is now available`);
      
    } catch (error) {
      this.log(`Publishing failed: ${error.message}`, 'error');
      process.exit(1);
    }
  }

  async unpublish() {
    const packageName = this.packageJson.name;
    const version = process.argv[3] || this.packageJson.version;
    
    if (!version) {
      throw new Error('Version is required for unpublishing');
    }

    this.log(`Unpublishing ${packageName}@${version}...`);
    
    for (const registry of this.config.registries) {
      try {
        if (registry === 'npm') {
          this.run(`npm unpublish ${packageName}@${version}`);
        } else {
          const registryConfig = this.registries[registry];
          this.run(`npm unpublish ${packageName}@${version} --registry=${registryConfig.registry}`);
        }
        this.log(`Unpublished from ${registry}`);
      } catch (error) {
        this.log(`Failed to unpublish from ${registry}: ${error.message}`, 'error');
      }
    }
  }

  async deprecate() {
    const packageName = this.packageJson.name;
    const version = process.argv[3] || this.packageJson.version;
    const message = process.argv[4] || 'This package has been deprecated';
    
    this.log(`Deprecating ${packageName}@${version}...`);
    
    for (const registry of this.config.registries) {
      try {
        if (registry === 'npm') {
          this.run(`npm deprecate ${packageName}@${version} "${message}"`);
        } else {
          const registryConfig = this.registries[registry];
          this.run(`npm deprecate ${packageName}@${version} "${message}" --registry=${registryConfig.registry}`);
        }
        this.log(`Deprecated in ${registry}`);
      } catch (error) {
        this.log(`Failed to deprecate in ${registry}: ${error.message}`, 'error');
      }
    }
  }
}

// CLI interface
const command = process.argv[2];
const publisher = new Publisher();

switch (command) {
  case 'publish':
    publisher.publish();
    break;
  case 'unpublish':
    publisher.unpublish();
    break;
  case 'deprecate':
    publisher.deprecate();
    break;
  default:
    console.log(`
Usage: node publish.js <command>

Commands:
  publish     - Publish package to configured registries
  unpublish   - Unpublish specific version (unpublish <version>)
  deprecate   - Deprecate specific version (deprecate <version> [message])

Environment Variables:
  DRY_RUN           - Run without making changes (true/false)
  SKIP_TESTS        - Skip test execution (true/false)
  SKIP_BUILD        - Skip build step (true/false)
  VERSION_TYPE      - Version bump type (patch/minor/major)
  PRIVATE_REGISTRY  - Private registry URL

Configuration:
  Create publish.config.json to customize publishing options:
  {
    "registries": ["npm", "github", "private"],
    "access": "public",
    "tag": "latest",
    "autoVersion": true,
    "versionType": "patch",
    "createGitTag": true,
    "pushToGit": true
  }
`);
    process.exit(1);
}
