#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT_DIR, 'src');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

function log(message) {
  console.log(`[BUILD] ${message}`);
}

function cleanDist() {
  log('Cleaning dist directory...');
  if (fs.existsSync(DIST_DIR)) {
    fs.rmSync(DIST_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(DIST_DIR, { recursive: true });
}

function copyModules() {
  log('Copying modules...');
  
  const moduleFiles = fs.readdirSync(ROOT_DIR).filter(file => 
    file.startsWith('module_') && file.endsWith('.js') && !file.endsWith('.backup')
  );
  
  const modulesDir = path.join(DIST_DIR, 'modules');
  fs.mkdirSync(modulesDir, { recursive: true });
  
  moduleFiles.forEach(file => {
    const src = path.join(ROOT_DIR, file);
    const dest = path.join(modulesDir, file);
    fs.copyFileSync(src, dest);
  });
  
  log(`Copied ${moduleFiles.length} modules`);
}

function copySrcDirectory() {
  log('Copying src directory...');
  
  function copyRecursive(srcPath, destPath) {
    const stats = fs.statSync(srcPath);
    
    if (stats.isDirectory()) {
      fs.mkdirSync(destPath, { recursive: true });
      const items = fs.readdirSync(srcPath);
      
      items.forEach(item => {
        copyRecursive(
          path.join(srcPath, item),
          path.join(destPath, item)
        );
      });
    } else if (stats.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
  
  if (fs.existsSync(SRC_DIR)) {
    copyRecursive(SRC_DIR, path.join(DIST_DIR, 'src'));
    log('Source directory copied');
  } else {
    log('No src directory found');
  }
}

function copyMainFiles() {
  log('Copying main files...');
  
  const mainFiles = [
    'deobfuscated.js',
    'deobfuscated_improved.js',
    'deobfuscated_unminified.js'
  ];
  
  mainFiles.forEach(file => {
    const srcPath = path.join(ROOT_DIR, file);
    if (fs.existsSync(srcPath)) {
      const destPath = path.join(DIST_DIR, file);
      fs.copyFileSync(srcPath, destPath);
      log(`Copied ${file}`);
    }
  });
}

function createPackageJson() {
  log('Creating package.json for distribution...');
  
  const packageJson = {
    name: "deobfuscated-modules",
    version: "1.0.0",
    description: "Deobfuscated JavaScript modules",
    main: "deobfuscated.js",
    type: "module",
    scripts: {
      start: "node deobfuscated.js"
    },
    engines: {
      node: ">=14.0.0"
    }
  };
  
  fs.writeFileSync(
    path.join(DIST_DIR, 'package.json'),
    JSON.stringify(packageJson, null, 2)
  );
}

function validateBuild() {
  log('Validating build...');
  
  const requiredFiles = ['deobfuscated.js'];
  const missingFiles = requiredFiles.filter(file => 
    !fs.existsSync(path.join(DIST_DIR, file))
  );
  
  if (missingFiles.length > 0) {
    throw new Error(`Missing required files: ${missingFiles.join(', ')}`);
  }
  
  log('Build validation passed');
}

function main() {
  try {
    log('Starting build process...');
    
    cleanDist();
    copyModules();
    copySrcDirectory();
    copyMainFiles();
    createPackageJson();
    validateBuild();
    
    log('Build completed successfully!');
    log(`Output directory: ${DIST_DIR}`);
    
  } catch (error) {
    console.error(`[BUILD ERROR] ${error.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { main };
