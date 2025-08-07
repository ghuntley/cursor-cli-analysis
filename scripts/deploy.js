#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class Deployer {
  constructor() {
    this.config = this.loadConfig();
    this.buildDir = path.join(process.cwd(), 'dist');
    this.srcDir = path.join(process.cwd(), 'src');
  }

  loadConfig() {
    const defaultConfig = {
      environment: process.env.NODE_ENV || 'production',
      target: process.env.DEPLOY_TARGET || 'server',
      registry: process.env.NPM_REGISTRY || 'https://registry.npmjs.org/',
      buildCommand: 'npm run build',
      testCommand: 'npm test',
      skipTests: process.env.SKIP_TESTS === 'true'
    };

    try {
      const configFile = path.join(process.cwd(), 'deploy.config.json');
      if (fs.existsSync(configFile)) {
        const userConfig = JSON.parse(fs.readFileSync(configFile, 'utf8'));
        return { ...defaultConfig, ...userConfig };
      }
    } catch (error) {
      console.warn('Failed to load deploy config:', error.message);
    }

    return defaultConfig;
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

  async validateEnvironment() {
    this.log('Validating deployment environment...');
    
    // Check required tools
    const requiredTools = ['node', 'npm'];
    for (const tool of requiredTools) {
      try {
        this.run(`which ${tool}`, { stdio: 'pipe' });
      } catch (error) {
        throw new Error(`Required tool missing: ${tool}`);
      }
    }

    // Check if package.json exists
    if (!fs.existsSync('package.json')) {
      throw new Error('package.json not found');
    }

    this.log('Environment validation passed');
  }

  async runTests() {
    if (this.config.skipTests) {
      this.log('Skipping tests (SKIP_TESTS=true)');
      return;
    }

    this.log('Running tests...');
    try {
      this.run(this.config.testCommand);
    } catch (error) {
      throw new Error('Tests failed. Deployment aborted.');
    }
  }

  async build() {
    this.log('Building application...');
    
    // Clean build directory
    if (fs.existsSync(this.buildDir)) {
      fs.rmSync(this.buildDir, { recursive: true, force: true });
    }

    // Run build command
    this.run(this.config.buildCommand);

    // Verify build output
    if (!fs.existsSync(this.buildDir)) {
      throw new Error('Build output directory not found');
    }

    this.log('Build completed successfully');
  }

  async deployToServer() {
    this.log('Deploying to server...');
    
    const serverConfig = this.config.server || {};
    const host = serverConfig.host || process.env.DEPLOY_HOST;
    const user = serverConfig.user || process.env.DEPLOY_USER;
    const path = serverConfig.path || process.env.DEPLOY_PATH;

    if (!host || !user || !path) {
      throw new Error('Server deployment requires host, user, and path configuration');
    }

    // Create deployment package
    this.run('tar -czf deploy.tar.gz dist/');

    // Upload and deploy
    this.run(`scp deploy.tar.gz ${user}@${host}:${path}/`);
    this.run(`ssh ${user}@${host} "cd ${path} && tar -xzf deploy.tar.gz && rm deploy.tar.gz"`);

    // Cleanup
    fs.unlinkSync('deploy.tar.gz');

    this.log('Server deployment completed');
  }

  async deployToDocker() {
    this.log('Deploying to Docker...');
    
    const tag = process.env.DOCKER_TAG || 'latest';
    const registry = process.env.DOCKER_REGISTRY || '';
    const imageName = process.env.DOCKER_IMAGE || 'webcrack-app';

    // Build Docker image
    this.run(`docker build -t ${imageName}:${tag} .`);

    // Tag for registry if specified
    if (registry) {
      this.run(`docker tag ${imageName}:${tag} ${registry}/${imageName}:${tag}`);
      this.run(`docker push ${registry}/${imageName}:${tag}`);
    }

    this.log('Docker deployment completed');
  }

  async deployToCloud() {
    this.log('Deploying to cloud platform...');
    
    const platform = this.config.cloud?.platform || process.env.CLOUD_PLATFORM;
    
    switch (platform) {
      case 'aws':
        await this.deployToAWS();
        break;
      case 'gcp':
        await this.deployToGCP();
        break;
      case 'azure':
        await this.deployToAzure();
        break;
      default:
        throw new Error(`Unsupported cloud platform: ${platform}`);
    }
  }

  async deployToAWS() {
    this.log('Deploying to AWS...');
    // AWS-specific deployment logic
    this.run('aws s3 sync dist/ s3://your-bucket-name/');
  }

  async deployToGCP() {
    this.log('Deploying to Google Cloud...');
    // GCP-specific deployment logic
    this.run('gcloud app deploy');
  }

  async deployToAzure() {
    this.log('Deploying to Azure...');
    // Azure-specific deployment logic
    this.run('az webapp up --name your-app-name');
  }

  async rollback() {
    this.log('Rolling back deployment...');
    
    const target = this.config.target;
    switch (target) {
      case 'server':
        this.log('Rollback for server deployment not implemented');
        break;
      case 'docker':
        this.run('docker rollback your-service');
        break;
      case 'cloud':
        this.log('Rollback for cloud deployment not implemented');
        break;
    }
  }

  async deploy() {
    try {
      this.log(`Starting deployment (target: ${this.config.target})`);
      
      await this.validateEnvironment();
      await this.runTests();
      await this.build();

      switch (this.config.target) {
        case 'server':
          await this.deployToServer();
          break;
        case 'docker':
          await this.deployToDocker();
          break;
        case 'cloud':
          await this.deployToCloud();
          break;
        default:
          throw new Error(`Unknown deployment target: ${this.config.target}`);
      }

      this.log('Deployment completed successfully! 🚀');
      
    } catch (error) {
      this.log(`Deployment failed: ${error.message}`, 'error');
      process.exit(1);
    }
  }
}

// CLI interface
const command = process.argv[2];
const deployer = new Deployer();

switch (command) {
  case 'deploy':
    deployer.deploy();
    break;
  case 'rollback':
    deployer.rollback();
    break;
  case 'build':
    deployer.build();
    break;
  case 'test':
    deployer.runTests();
    break;
  default:
    console.log(`
Usage: node deploy.js <command>

Commands:
  deploy    - Run full deployment process
  rollback  - Rollback to previous version
  build     - Build application only
  test      - Run tests only

Environment Variables:
  NODE_ENV          - Environment (development/production)
  DEPLOY_TARGET     - Deployment target (server/docker/cloud)
  DEPLOY_HOST       - Server hostname for server deployment
  DEPLOY_USER       - Server username for server deployment
  DEPLOY_PATH       - Server path for server deployment
  DOCKER_TAG        - Docker image tag
  DOCKER_REGISTRY   - Docker registry URL
  DOCKER_IMAGE      - Docker image name
  CLOUD_PLATFORM    - Cloud platform (aws/gcp/azure)
  SKIP_TESTS        - Skip test execution (true/false)
`);
    process.exit(1);
}
