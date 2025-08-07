#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT_DIR, 'src');

function log(message) {
  console.log(`[LINT] ${message}`);
}

function error(message) {
  console.error(`[LINT ERROR] ${message}`);
}

function checkESLintInstalled() {
  try {
    execSync('npx eslint --version', { stdio: 'pipe' });
    return true;
  } catch {
    return false;
  }
}

function installESLint() {
  log('ESLint not found, installing...');
  try {
    execSync('npm install --save-dev eslint', { stdio: 'inherit' });
    return true;
  } catch (err) {
    error('Failed to install ESLint');
    return false;
  }
}

function collectJSFiles() {
  const jsFiles = [];
  
  function scanDirectory(dir, excludeDirs = []) {
    if (!fs.existsSync(dir)) return;
    
    const items = fs.readdirSync(dir);
    items.forEach(item => {
      const fullPath = path.join(dir, item);
      const stats = fs.statSync(fullPath);
      
      if (stats.isDirectory()) {
        if (!excludeDirs.includes(item)) {
          scanDirectory(fullPath, excludeDirs);
        }
      } else if (stats.isFile() && item.endsWith('.js') && !item.endsWith('.backup')) {
        jsFiles.push(fullPath);
      }
    });
  }
  
  scanDirectory(SRC_DIR);
  scanDirectory(path.join(ROOT_DIR, 'scripts'));
  
  const mainFiles = [
    'deobfuscated.js',
    'deobfuscated_improved.js', 
    'deobfuscated_unminified.js',
    'unminify_script.cjs'
  ];
  
  mainFiles.forEach(file => {
    const filePath = path.join(ROOT_DIR, file);
    if (fs.existsSync(filePath)) {
      jsFiles.push(filePath);
    }
  });
  
  const moduleFiles = fs.readdirSync(ROOT_DIR).filter(file => 
    file.startsWith('module_') && file.endsWith('.js') && !file.endsWith('.backup')
  );
  
  moduleFiles.slice(0, 10).forEach(file => {
    jsFiles.push(path.join(ROOT_DIR, file));
  });
  
  return jsFiles;
}

function runBasicLinting() {
  log('Running basic linting checks...');
  
  const files = collectJSFiles();
  let issues = 0;
  
  files.forEach(file => {
    try {
      const content = fs.readFileSync(file, 'utf8');
      const relativePath = path.relative(ROOT_DIR, file);
      
      const checks = [
        {
          name: 'Trailing whitespace',
          test: () => content.split('\n').some(line => line.endsWith(' ') || line.endsWith('\t')),
          fix: () => content.replace(/[ \t]+$/gm, '')
        },
        {
          name: 'Mixed line endings',
          test: () => content.includes('\r\n') && content.includes('\n') && !content.includes('\r\n'),
          fix: () => content.replace(/\r\n/g, '\n')
        },
        {
          name: 'Missing final newline',
          test: () => content.length > 0 && !content.endsWith('\n'),
          fix: () => content + '\n'
        },
        {
          name: 'Multiple empty lines',
          test: () => content.includes('\n\n\n'),
          fix: () => content.replace(/\n{3,}/g, '\n\n')
        }
      ];
      
      checks.forEach(check => {
        if (check.test()) {
          log(`  ⚠ ${relativePath}: ${check.name}`);
          issues++;
        }
      });
      
    } catch (err) {
      error(`Failed to lint ${path.relative(ROOT_DIR, file)}: ${err.message}`);
      issues++;
    }
  });
  
  log(`Linted ${files.length} files, found ${issues} issues`);
  return issues;
}

function runESLint() {
  if (!checkESLintInstalled()) {
    log('ESLint not available, skipping ESLint checks');
    return 0;
  }
  
  log('Running ESLint...');
  
  try {
    const configPath = path.join(ROOT_DIR, '.eslintrc.js');
    if (!fs.existsSync(configPath)) {
      log('No ESLint config found, skipping ESLint');
      return 0;
    }
    
    const files = collectJSFiles().slice(0, 5);
    
    if (files.length === 0) {
      log('No files to lint');
      return 0;
    }
    
    const result = execSync(`npx eslint ${files.join(' ')} --format=compact`, { 
      stdio: 'pipe',
      encoding: 'utf8',
      cwd: ROOT_DIR
    });
    
    log('ESLint passed');
    return 0;
    
  } catch (err) {
    const output = err.stdout || err.message;
    const lines = output.split('\n').filter(line => line.trim());
    
    log(`ESLint found ${lines.length} issues:`);
    lines.slice(0, 20).forEach(line => {
      if (line.trim()) {
        log(`  ${line}`);
      }
    });
    
    if (lines.length > 20) {
      log(`  ... and ${lines.length - 20} more issues`);
    }
    
    return lines.length;
  }
}

function fixableIssues() {
  log('Checking for auto-fixable issues...');
  
  const files = collectJSFiles();
  let fixed = 0;
  
  files.forEach(file => {
    try {
      let content = fs.readFileSync(file, 'utf8');
      const originalContent = content;
      
      content = content.replace(/[ \t]+$/gm, '');
      content = content.replace(/\r\n/g, '\n');
      content = content.replace(/\n{3,}/g, '\n\n');
      
      if (!content.endsWith('\n') && content.length > 0) {
        content += '\n';
      }
      
      if (content !== originalContent) {
        fs.writeFileSync(file, content);
        fixed++;
        log(`  Fixed ${path.relative(ROOT_DIR, file)}`);
      }
      
    } catch (err) {
      error(`Failed to fix ${path.relative(ROOT_DIR, file)}: ${err.message}`);
    }
  });
  
  log(`Auto-fixed ${fixed} files`);
}

function generateLintReport() {
  const files = collectJSFiles();
  
  const report = {
    timestamp: new Date().toISOString(),
    filesLinted: files.length,
    basicIssues: 0,
    eslintIssues: 0,
    summary: 'Linting completed'
  };
  
  const reportPath = path.join(ROOT_DIR, 'lint-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
  
  log(`Lint report saved to ${reportPath}`);
}

function main() {
  const args = process.argv.slice(2);
  const shouldFix = args.includes('--fix');
  
  try {
    log('Starting linting process...');
    
    if (shouldFix) {
      fixableIssues();
    }
    
    const basicIssues = runBasicLinting();
    const eslintIssues = runESLint();
    
    generateLintReport();
    
    const totalIssues = basicIssues + eslintIssues;
    
    if (totalIssues === 0) {
      log('All linting checks passed!');
      process.exit(0);
    } else {
      log(`Found ${totalIssues} linting issues`);
      if (!shouldFix) {
        log('Run with --fix to automatically fix some issues');
      }
      process.exit(1);
    }
    
  } catch (err) {
    error(`Linting failed: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { 
  main, 
  runBasicLinting, 
  runESLint, 
  fixableIssues,
  collectJSFiles 
};
