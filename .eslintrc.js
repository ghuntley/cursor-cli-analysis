module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
    commonjs: true
  },
  extends: [
    'eslint:recommended'
  ],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module'
  },
  globals: {
    global: 'readonly',
    process: 'readonly',
    Buffer: 'readonly',
    __dirname: 'readonly',
    __filename: 'readonly',
    exports: 'writable',
    module: 'writable',
    require: 'readonly',
    console: 'readonly'
  },
  rules: {
    'no-unused-vars': ['warn', { 
      vars: 'all', 
      args: 'after-used',
      argsIgnorePattern: '^_',
      varsIgnorePattern: '^_'
    }],
    'no-console': 'off',
    'no-debugger': 'warn',
    'no-alert': 'warn',
    'no-eval': 'error',
    'no-implied-eval': 'error',
    'no-new-func': 'warn',
    'no-script-url': 'error',
    'prefer-const': 'warn',
    'no-var': 'warn',
    'no-undef': 'error',
    'no-redeclare': 'error',
    'no-unreachable': 'error',
    'no-duplicate-imports': 'error',
    'no-useless-return': 'warn',
    'no-useless-concat': 'warn',
    'no-useless-escape': 'warn',
    'eqeqeq': ['warn', 'always'],
    'curly': ['warn', 'multi-line'],
    'brace-style': ['warn', '1tbs', { allowSingleLine: true }],
    'comma-dangle': ['warn', 'never'],
    'comma-spacing': ['warn', { before: false, after: true }],
    'comma-style': ['warn', 'last'],
    'key-spacing': ['warn', { beforeColon: false, afterColon: true }],
    'keyword-spacing': ['warn', { before: true, after: true }],
    'object-curly-spacing': ['warn', 'always'],
    'array-bracket-spacing': ['warn', 'never'],
    'space-before-blocks': ['warn', 'always'],
    'space-before-function-paren': ['warn', {
      anonymous: 'always',
      named: 'never',
      asyncArrow: 'always'
    }],
    'space-in-parens': ['warn', 'never'],
    'space-infix-ops': 'warn',
    'space-unary-ops': ['warn', { words: true, nonwords: false }],
    'quotes': ['warn', 'single', { 
      avoidEscape: true, 
      allowTemplateLiterals: true 
    }],
    'semi': ['warn', 'always'],
    'semi-spacing': ['warn', { before: false, after: true }],
    'indent': ['warn', 2, { 
      SwitchCase: 1,
      VariableDeclarator: 1,
      outerIIFEBody: 1
    }],
    'linebreak-style': ['warn', 'unix'],
    'max-len': ['warn', { 
      code: 120, 
      tabWidth: 2,
      ignoreUrls: true,
      ignoreStrings: true,
      ignoreTemplateLiterals: true,
      ignoreRegExpLiterals: true
    }],
    'no-trailing-spaces': 'warn',
    'no-multiple-empty-lines': ['warn', { max: 2, maxEOF: 1 }],
    'eol-last': ['warn', 'always']
  },
  overrides: [
    {
      files: ['*.cjs'],
      env: {
        commonjs: true,
        node: true
      },
      parserOptions: {
        sourceType: 'script'
      }
    },
    {
      files: ['module_*.js'],
      rules: {
        'no-unused-vars': 'off',
        'no-undef': 'off',
        'no-redeclare': 'off',
        'max-len': 'off',
        'no-eval': 'off',
        'no-implied-eval': 'off'
      }
    },
    {
      files: ['deobfuscated*.js'],
      rules: {
        'no-unused-vars': 'off',
        'no-undef': 'off',
        'no-redeclare': 'off',
        'max-len': 'off',
        'no-eval': 'off',
        'no-implied-eval': 'off',
        'indent': 'off'
      }
    },
    {
      files: ['scripts/*.js'],
      env: {
        node: true
      },
      rules: {
        'no-console': 'off'
      }
    },
    {
      files: ['*.test.js', '*.spec.js', 'test/**/*.js', 'tests/**/*.js'],
      env: {
        jest: true,
        mocha: true
      },
      rules: {
        'no-console': 'off'
      }
    }
  ]
};
