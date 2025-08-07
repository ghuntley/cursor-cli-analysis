#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT_DIR, 'src');
const TEST_DIR = path.join(ROOT_DIR, 'tests');

function log(message) {
  console.log(`[TEST] ${message}`);
}

function error(message) {
  console.error(`[TEST ERROR] ${message}`);
}

function findTestFiles() {
  const testFiles = [];
  
  function scanDirectory(dir) {
    if (!fs.existsSync(dir)) return;
    
    const items = fs.readdirSync(dir);
    items.forEach(item => {
      const fullPath = path.join(dir, item);
      const stats = fs.statSync(fullPath);
      
      if (stats.isDirectory()) {
        scanDirectory(fullPath);
      } else if (stats.isFile() && (
        item.endsWith('.test.js') || 
        item.endsWith('.spec.js') ||
        item.includes('test')
      )) {
        testFiles.push(fullPath);
      }
    });
  }
  
  scanDirectory(TEST_DIR);
  scanDirectory(SRC_DIR);
  
  return testFiles;
}

function validateModules() {
  log('Validating modules...');
  
  const moduleFiles = fs.readdirSync(ROOT_DIR).filter(file => 
    file.startsWith('module_') && file.endsWith('.js') && !file.endsWith('.backup')
  );
  
  let errors = 0;
  
  moduleFiles.forEach(file => {
    try {
      const filePath = path.join(ROOT_DIR, file);
      const content = fs.readFileSync(filePath, 'utf8');
      
      if (content.trim().length === 0) {
        error(`${file} is empty`);
        errors++;
      }
      
      if (content.includes('undefined') && content.length < 100) {
        error(`${file} appears to contain only undefined`);
        errors++;
      }
      
    } catch (err) {
      error(`Failed to read ${file}: ${err.message}`);
      errors++;
    }
  });
  
  log(`Validated ${moduleFiles.length} modules, ${errors} errors found`);
  return errors === 0;
}

function syntaxCheckFiles() {
  log('Performing syntax checks...');
  
  const jsFiles = [];
  
  function collectJSFiles(dir) {
    if (!fs.existsSync(dir)) return;
    
    const items = fs.readdirSync(dir);
    items.forEach(item => {
      const fullPath = path.join(dir, item);
      const stats = fs.statSync(fullPath);
      
      if (stats.isDirectory()) {
        collectJSFiles(fullPath);
      } else if (stats.isFile() && item.endsWith('.js') && !item.endsWith('.backup')) {
        jsFiles.push(fullPath);
      }
    });
  }
  
  collectJSFiles(SRC_DIR);
  
  const mainFiles = ['deobfuscated.js', 'deobfuscated_improved.js', 'deobfuscated_unminified.js'];
  mainFiles.forEach(file => {
    const filePath = path.join(ROOT_DIR, file);
    if (fs.existsSync(filePath)) {
      jsFiles.push(filePath);
    }
  });
  
  let syntaxErrors = 0;
  
  jsFiles.forEach(file => {
    try {
      const content = fs.readFileSync(file, 'utf8');
      new Function(content);
    } catch (err) {
      error(`Syntax error in ${path.relative(ROOT_DIR, file)}: ${err.message}`);
      syntaxErrors++;
    }
  });
  
  log(`Checked ${jsFiles.length} files, ${syntaxErrors} syntax errors found`);
  return syntaxErrors === 0;
}

function runBasicTests() {
  log('Running basic functionality tests...');
  
  const tests = [
    {
      name: 'Module loading test',
      test: () => {
        const moduleFiles = fs.readdirSync(ROOT_DIR).filter(file => 
          file.startsWith('module_') && file.endsWith('.js') && !file.endsWith('.backup')
        );
        return moduleFiles.length > 0;
      }
    },
    {
      name: 'Main files exist',
      test: () => {
        return fs.existsSync(path.join(ROOT_DIR, 'deobfuscated.js'));
      }
    },
    {
      name: 'Source directory structure',
      test: () => {
        return fs.existsSync(SRC_DIR) && fs.statSync(SRC_DIR).isDirectory();
      }
    }
  ];
  
  let passed = 0;
  let failed = 0;
  
  tests.forEach(({ name, test }) => {
    try {
      if (test()) {
        log(`✓ ${name}`);
        passed++;
      } else {
        error(`✗ ${name}`);
        failed++;
      }
    } catch (err) {
      error(`✗ ${name}: ${err.message}`);
      failed++;
    }
  });
  
  log(`Tests completed: ${passed} passed, ${failed} failed`);
  return failed === 0;
}

function runTestFiles() {
  log('Looking for test files...');
  
  const testFiles = findTestFiles();
  
  if (testFiles.length === 0) {
    log('No test files found');
    return true;
  }
  
  log(`Found ${testFiles.length} test files`);
  
  let testsPassed = 0;
  let testsFailed = 0;
  
  testFiles.forEach(testFile => {
    try {
      log(`Running ${path.relative(ROOT_DIR, testFile)}...`);
      require(testFile);
      testsPassed++;
    } catch (err) {
      error(`Test failed in ${path.relative(ROOT_DIR, testFile)}: ${err.message}`);
      testsFailed++;
    }
  });
  
  return testsFailed === 0;
}

function generateTestReport() {
  log('Generating test report...');
  
  const report = {
    timestamp: new Date().toISOString(),
    modules: fs.readdirSync(ROOT_DIR).filter(file => 
      file.startsWith('module_') && file.endsWith('.js') && !file.endsWith('.backup')
    ).length,
    sourceDirectories: fs.existsSync(SRC_DIR) ? fs.readdirSync(SRC_DIR).length : 0,
    testFiles: findTestFiles().length
  };
  
  const reportPath = path.join(ROOT_DIR, 'test-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
  
  log(`Test report saved to ${reportPath}`);
}

function main() {
  try {
    log('Starting test suite...');
    
    const moduleValidation = validateModules();
    const syntaxCheck = syntaxCheckFiles();
    const basicTests = runBasicTests();
    const testFiles = runTestFiles();
    
    generateTestReport();
    
    const allPassed = moduleValidation && syntaxCheck && basicTests && testFiles;
    
    if (allPassed) {
      log('All tests passed!');
      process.exit(0);
    } else {
      error('Some tests failed');
      process.exit(1);
    }
    
  } catch (err) {
    error(`Test runner failed: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { 
  main, 
  validateModules, 
  syntaxCheckFiles, 
  runBasicTests,
  findTestFiles 
};
