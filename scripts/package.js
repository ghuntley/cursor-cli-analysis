#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const archiver = require('archiver');

class Packager {
  constructor() {
    this.config = this.loadConfig();
    this.buildDir = path.join(process.cwd(), 'dist');
    this.packageDir = path.join(process.cwd(), 'packages');
    this.version = this.getVersion();
  }

  loadConfig() {
    const defaultConfig = {
      name: 'webcrack-app',
      formats: ['zip', 'tar.gz'],
      includeSource: false,
      minify: true,
      compress: true,
      excludePatterns: [
        'node_modules/**',
        '*.log',
        '.env*',
        'coverage/**',
        'test/**',
        '*.backup'
      ]
    };

    try {
      const configFile = path.join(process.cwd(), 'package.config.json');
      if (fs.existsSync(configFile)) {
        const userConfig = JSON.parse(fs.readFileSync(configFile, 'utf8'));
        return { ...defaultConfig, ...userConfig };
      }
    } catch (error) {
      console.warn('Failed to load package config:', error.message);
    }

    return defaultConfig;
  }

  getVersion() {
    try {
      const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
      return packageJson.version || '1.0.0';
    } catch (error) {
      console.warn('Could not read version from package.json, using 1.0.0');
      return '1.0.0';
    }
  }

  log(message, level = 'info') {
    const timestamp = new Date().toISOString();
    const prefix = `[${timestamp}] [${level.toUpperCase()}]`;
    console.log(`${prefix} ${message}`);
  }

  run(command, options = {}) {
    this.log(`Executing: ${command}`);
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

  shouldExclude(filePath) {
    return this.config.excludePatterns.some(pattern => {
      // Convert glob pattern to regex
      const regex = new RegExp(pattern.replace(/\*\*/g, '.*').replace(/\*/g, '[^/]*'));
      return regex.test(filePath);
    });
  }

  async cleanPackageDir() {
    if (fs.existsSync(this.packageDir)) {
      fs.rmSync(this.packageDir, { recursive: true, force: true });
    }
    fs.mkdirSync(this.packageDir, { recursive: true });
  }

  async copyFiles(sourceDir, targetDir) {
    if (!fs.existsSync(sourceDir)) {
      throw new Error(`Source directory not found: ${sourceDir}`);
    }

    fs.mkdirSync(targetDir, { recursive: true });

    const copyRecursive = (src, dest) => {
      const items = fs.readdirSync(src);
      
      for (const item of items) {
        const srcPath = path.join(src, item);
        const destPath = path.join(dest, item);
        const relativePath = path.relative(process.cwd(), srcPath);

        if (this.shouldExclude(relativePath)) {
          this.log(`Excluding: ${relativePath}`);
          continue;
        }

        const stats = fs.statSync(srcPath);
        
        if (stats.isDirectory()) {
          copyRecursive(srcPath, destPath);
        } else {
          fs.copyFileSync(srcPath, destPath);
        }
      }
    };

    copyRecursive(sourceDir, targetDir);
  }

  async createPackageInfo() {
    const packageInfo = {
      name: this.config.name,
      version: this.version,
      buildDate: new Date().toISOString(),
      platform: process.platform,
      arch: process.arch,
      nodeVersion: process.version,
      files: []
    };

    // Collect file list
    const collectFiles = (dir, basePath = '') => {
      const items = fs.readdirSync(dir);
      
      for (const item of items) {
        const itemPath = path.join(dir, item);
        const relativePath = path.join(basePath, item);
        const stats = fs.statSync(itemPath);
        
        if (stats.isDirectory()) {
          collectFiles(itemPath, relativePath);
        } else {
          packageInfo.files.push({
            path: relativePath.replace(/\\/g, '/'),
            size: stats.size,
            modified: stats.mtime.toISOString()
          });
        }
      }
    };

    const tempDir = path.join(this.packageDir, 'temp');
    if (fs.existsSync(tempDir)) {
      collectFiles(tempDir);
    }

    return packageInfo;
  }

  async createZipPackage(sourceDir, outputPath) {
    return new Promise((resolve, reject) => {
      const output = fs.createWriteStream(outputPath);
      const archive = archiver('zip', {
        zlib: { level: this.config.compress ? 9 : 1 }
      });

      output.on('close', () => {
        this.log(`ZIP package created: ${outputPath} (${archive.pointer()} bytes)`);
        resolve();
      });

      archive.on('error', reject);
      archive.pipe(output);
      archive.directory(sourceDir, false);
      archive.finalize();
    });
  }

  async createTarGzPackage(sourceDir, outputPath) {
    const command = `tar -czf "${outputPath}" -C "${sourceDir}" .`;
    this.run(command);
    this.log(`TAR.GZ package created: ${outputPath}`);
  }

  async createDockerImage() {
    if (!fs.existsSync('Dockerfile')) {
      this.log('Dockerfile not found, skipping Docker image creation');
      return;
    }

    const imageName = `${this.config.name}:${this.version}`;
    this.run(`docker build -t ${imageName} .`);
    
    const imageFile = path.join(this.packageDir, `${this.config.name}-${this.version}.tar`);
    this.run(`docker save ${imageName} -o "${imageFile}"`);
    
    this.log(`Docker image saved: ${imageFile}`);
  }

  async validatePackage() {
    this.log('Validating package contents...');
    
    const tempDir = path.join(this.packageDir, 'temp');
    
    // Check for required files
    const requiredFiles = ['package.json'];
    if (this.config.includeSource) {
      requiredFiles.push('src');
    } else {
      requiredFiles.push('dist');
    }

    for (const file of requiredFiles) {
      const filePath = path.join(tempDir, file);
      if (!fs.existsSync(filePath)) {
        throw new Error(`Required file/directory missing: ${file}`);
      }
    }

    this.log('Package validation passed');
  }

  async createChecksums() {
    const packages = fs.readdirSync(this.packageDir)
      .filter(file => file.endsWith('.zip') || file.endsWith('.tar.gz') || file.endsWith('.tar'));

    const checksumFile = path.join(this.packageDir, 'checksums.txt');
    const checksums = [];

    for (const pkg of packages) {
      const pkgPath = path.join(this.packageDir, pkg);
      const sha256 = this.run(`sha256sum "${pkgPath}"`, { stdio: 'pipe' });
      checksums.push(sha256.toString().trim());
    }

    fs.writeFileSync(checksumFile, checksums.join('\n'));
    this.log(`Checksums created: ${checksumFile}`);
  }

  async package() {
    try {
      this.log(`Starting packaging process for ${this.config.name} v${this.version}`);
      
      await this.cleanPackageDir();
      
      // Prepare temporary directory
      const tempDir = path.join(this.packageDir, 'temp');
      
      // Copy build files
      if (this.config.includeSource) {
        await this.copyFiles('.', tempDir);
      } else {
        if (!fs.existsSync(this.buildDir)) {
          throw new Error('Build directory not found. Run build first.');
        }
        await this.copyFiles(this.buildDir, tempDir);
        
        // Copy essential files
        const essentialFiles = ['package.json', 'README.md', 'LICENSE'];
        for (const file of essentialFiles) {
          if (fs.existsSync(file)) {
            fs.copyFileSync(file, path.join(tempDir, file));
          }
        }
      }

      // Create package info
      const packageInfo = await this.createPackageInfo();
      fs.writeFileSync(
        path.join(tempDir, 'package-info.json'), 
        JSON.stringify(packageInfo, null, 2)
      );

      await this.validatePackage();

      // Create packages in requested formats
      for (const format of this.config.formats) {
        const outputName = `${this.config.name}-${this.version}.${format}`;
        const outputPath = path.join(this.packageDir, outputName);

        switch (format) {
          case 'zip':
            await this.createZipPackage(tempDir, outputPath);
            break;
          case 'tar.gz':
            await this.createTarGzPackage(tempDir, outputPath);
            break;
          default:
            this.log(`Unknown format: ${format}`, 'warn');
        }
      }

      // Create Docker image if requested
      if (this.config.createDockerImage) {
        await this.createDockerImage();
      }

      // Create checksums
      await this.createChecksums();

      // Cleanup temp directory
      fs.rmSync(tempDir, { recursive: true, force: true });

      this.log('Packaging completed successfully! 📦');
      this.log(`Packages created in: ${this.packageDir}`);
      
    } catch (error) {
      this.log(`Packaging failed: ${error.message}`, 'error');
      process.exit(1);
    }
  }

  async clean() {
    if (fs.existsSync(this.packageDir)) {
      fs.rmSync(this.packageDir, { recursive: true, force: true });
      this.log('Package directory cleaned');
    }
  }

  async list() {
    if (!fs.existsSync(this.packageDir)) {
      this.log('No packages found');
      return;
    }

    const packages = fs.readdirSync(this.packageDir);
    if (packages.length === 0) {
      this.log('No packages found');
      return;
    }

    this.log('Available packages:');
    for (const pkg of packages) {
      const pkgPath = path.join(this.packageDir, pkg);
      const stats = fs.statSync(pkgPath);
      const size = (stats.size / 1024 / 1024).toFixed(2);
      console.log(`  ${pkg} (${size} MB)`);
    }
  }
}

// CLI interface
const command = process.argv[2];
const packager = new Packager();

switch (command) {
  case 'build':
  case 'package':
    packager.package();
    break;
  case 'clean':
    packager.clean();
    break;
  case 'list':
    packager.list();
    break;
  default:
    console.log(`
Usage: node package.js <command>

Commands:
  package   - Create distribution packages
  clean     - Remove all packages
  list      - List existing packages

Configuration:
  Create package.config.json to customize packaging options:
  {
    "name": "your-app-name",
    "formats": ["zip", "tar.gz"],
    "includeSource": false,
    "minify": true,
    "compress": true,
    "createDockerImage": true,
    "excludePatterns": ["*.log", "test/**"]
  }
`);
    process.exit(1);
}
