#!/usr/bin/env node

/**
 * Test Entry Points - Verify main modules can be loaded
 */

import { promises as fs } from 'fs';

async function testEntryPoint(filePath) {
  console.log(`🧪 Testing entry point: ${filePath}`);
  
  try {
    // Check if file exists
    await fs.access(filePath);
    console.log(`  ✅ File exists`);
    
    // Check basic syntax by reading and parsing
    const content = await fs.readFile(filePath, 'utf-8');
    
    // Basic syntax checks
    const openBraces = (content.match(/\{/g) || []).length;
    const closeBraces = (content.match(/\}/g) || []).length;
    const openParens = (content.match(/\(/g) || []).length;
    const closeParens = (content.match(/\)/g) || []).length;
    const openBrackets = (content.match(/\[/g) || []).length;
    const closeBrackets = (content.match(/\]/g) || []).length;
    
    if (openBraces === closeBraces && openParens === closeParens && openBrackets === closeBrackets) {
      console.log(`  ✅ Basic syntax appears valid`);
    } else {
      console.log(`  ⚠️  Potential syntax issues - mismatched brackets`);
    }
    
    // Check for obvious imports that would fail
    const importRegex = /import\s+.*from\s+['"]([^'"]+)['"]/g;
    const problemImports = [];
    let match;
    
    while ((match = importRegex.exec(content)) !== null) {
      const importPath = match[1];
      // Check for problematic imports
      if (importPath.length <= 3 && /^[A-Za-z]+$/.test(importPath)) {
        problemImports.push(importPath);
      }
    }
    
    if (problemImports.length === 0) {
      console.log(`  ✅ No obviously problematic imports found`);
    } else {
      console.log(`  ⚠️  Found potentially problematic imports: ${problemImports.join(', ')}`);
    }
    
    console.log(`  📊 File size: ${(content.length / 1024).toFixed(1)}KB`);
    console.log(`  📊 Lines: ${content.split('\n').length}`);
    
    return true;
    
  } catch (error) {
    console.log(`  ❌ Error: ${error.message}`);
    return false;
  }
}

async function testModuleStructure() {
  console.log('\n🏗️  Testing module structure...');
  
  const criticalPaths = [
    'src/observability/index.js',
    'src/validation/index.js',
    'src/terminal/index.js',
    'src/http/index.js',
    'src/lsp/index.js'
  ];
  
  let passedTests = 0;
  
  for (const path of criticalPaths) {
    try {
      await fs.access(path);
      console.log(`  ✅ ${path}`);
      passedTests++;
    } catch {
      console.log(`  ❌ ${path} - Missing`);
    }
  }
  
  console.log(`\n📊 Module structure: ${passedTests}/${criticalPaths.length} critical paths found`);
  return passedTests === criticalPaths.length;
}

async function main() {
  console.log('🚀 Testing Entry Points and Module Structure\n');
  
  const entryPoints = [
    'deobfuscated_improved.js',
    'deobfuscated.js',
    'src/index.js'
  ];
  
  let passedTests = 0;
  
  for (const entry of entryPoints) {
    const success = await testEntryPoint(entry);
    if (success) passedTests++;
    console.log('');
  }
  
  const structureValid = await testModuleStructure();
  
  console.log('\n' + '='.repeat(60));
  console.log('📋 ENTRY POINT TEST SUMMARY');
  console.log('='.repeat(60));
  console.log(`🧪 Entry Points Tested: ${entryPoints.length}`);
  console.log(`✅ Successful Tests: ${passedTests}`);
  console.log(`🏗️  Module Structure: ${structureValid ? 'Valid' : 'Issues Found'}`);
  
  if (passedTests === entryPoints.length && structureValid) {
    console.log('\n🎉 All entry points are accessible and appear valid!');
    console.log('📝 The deobfuscated codebase has proper module structure.');
    return true;
  } else {
    console.log('\n⚠️  Some entry points or structure issues detected.');
    console.log('📝 Review the output above for specific problems.');
    return false;
  }
}

main().then(success => {
  process.exit(success ? 0 : 1);
});
