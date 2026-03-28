/** 
 * Chereka Platform - Enterprise ESLint Configuration
 * Spiritual Technology Code Quality & Ethical Validation System
 */

module.exports = {
  root: true,
  env: {
    browser: true,
    es2022: true,
    node: true,
  },
  extends: [
    'eslint:recommended',
    '@typescript-eslint/recommended',
    'next/core-web-vitals',
    'prettier',
    // Chereka Spiritual Extensions
    './shared/config/spiritual-guidelines.js',
    './shared/config/ethical-rules.js'
  ],
  plugins: [
    '@typescript-eslint',
    'ethical',
    'spiritual',
    'import',
    'promise',
    'security'
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true,
    },
    project: ['./tsconfig.json', './packages/*/tsconfig.json'],
    tsconfigRootDir: __dirname,
  },
  settings: {
    'import/resolver': {
      typescript: {
        alwaysTryTypes: true,
        project: ['./tsconfig.json', './packages/*/tsconfig.json'],
      },
      node: {
        paths: ['src', 'shared'],
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
      },
    },
    react: {
      version: 'detect',
    },
    'spiritual/context': {
      principles: ['truth', 'discipline', 'faith'],
      culturalContext: 'global',
      ethicalLevel: 'enterprise'
    }
  },
  overrides: [
    // Spiritual Core Features
    {
      files: ['**/spiritual-*.js', '**/sacred-*.js', '**/ethical-*.js'],
      rules: {
        'spiritual/ethical-validation': 'error',
        'spiritual/cultural-sensitivity': 'error',
        'spiritual/legacy-compliance': 'error',
        'ethical/no-harmful-code': 'error',
        'ethical/data-privacy': 'error',
        '@typescript-eslint/no-explicit-any': 'off'
      }
    },
    // Dimensional UX Components
    {
      files: ['**/dimension-*.js', '**/scroll-*.js', '**/animation-*.js'],
      rules: {
        'spiritual/performance-ethics': 'error',
        'spiritual/accessibility-required': 'error',
        'complexity': ['error', { max: 15 }],
        'max-depth': ['error', 4]
      }
    },
    // AI Branding Studio
    {
      files: ['**/ai-*.js', '**/brand-*.js', '**/logo-*.js'],
      rules: {
        'spiritual/ai-ethics': 'error',
        'spiritual/cultural-appropriation': 'error',
        'ethical/ai-transparency': 'error',
        'max-lines-per-function': ['error', 50]
      }
    },
    // Venture Ecosystem
    {
      files: ['**/venture-*.js', '**/portfolio-*.js'],
      rules: {
        'spiritual/business-ethics': 'error',
        'spiritual/legacy-impact': 'error',
        'complexity': ['error', { max: 20 }],
        'max-params': ['error', 5]
      }
    },
    // Backend & API
    {
      files: ['backend/**/*.js', '**/api/**/*.js'],
      rules: {
        'security/detect-object-injection': 'error',
        'security/detect-non-literal-require': 'error',
        'security/detect-non-literal-fs-filename': 'error',
        'spiritual/data-ethics': 'error',
        'no-console': 'warn'
      }
    },
    // Test Files
    {
      files: ['**/*.test.js', '**/*.spec.js', '**/__tests__/**/*.js'],
      rules: {
        'spiritual/test-ethics': 'error',
        'max-lines': ['error', 200],
        'max-nested-callbacks': ['error', 5]
      }
    },
    // Configuration Files
    {
      files: ['**/*.config.js', '**/config/**/*.js'],
      rules: {
        'spiritual/config-ethics': 'error',
        'no-console': 'off',
        '@typescript-eslint/no-var-requires': 'off'
      }
    }
  ],
  rules: {
    // Spiritual Technology Rules
    'spiritual/ethical-validation': 'error',
    'spiritual/cultural-sensitivity': 'error',
    'spiritual/performance-ethics': 'error',
    'spiritual/accessibility-required': 'error',
    'spiritual/ai-ethics': 'error',
    'spiritual/data-ethics': 'error',
    'spiritual/legacy-compliance': 'error',
    
    // Ethical AI Rules
    'ethical/no-harmful-code': 'error',
    'ethical/data-privacy': 'error',
    'ethical/ai-transparency': 'error',
    'ethical/content-validation': 'error',
    
    // Code Quality Rules
    'complexity': ['error', { max: 10 }],
    'max-depth': ['error', 4],
    'max-lines': ['error', 300],
    'max-lines-per-function': ['error', 50],
    'max-nested-callbacks': ['error', 3],
    'max-params': ['error', 4],
    'max-statements': ['error', 20],
    
    // TypeScript Rules
    '@typescript-eslint/explicit-function-return-type': 'warn',
    '@typescript-eslint/explicit-module-boundary-types': 'warn',
    '@typescript-eslint/no-unused-vars': 'error',
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/prefer-interface': 'off',
    '@typescript-eslint/interface-name-prefix': 'off',
    
    // React/Next.js Rules
    'react-hooks/exhaustive-deps': 'error',
    'react/jsx-uses-react': 'off',
    'react/react-in-jsx-scope': 'off',
    'react/prop-types': 'off',
    
    // Import Rules
    'import/order': [
      'error',
      {
        'groups': [
          'builtin',
          'external',
          'internal',
          'parent',
          'sibling',
          'index'
        ],
        'pathGroups': [
          {
            pattern: 'react',
            group: 'external',
            position: 'before'
          },
          {
            pattern: 'next/**',
            group: 'external',
            position: 'before'
          },
          {
            pattern: '@/**',
            group: 'internal',
            position: 'before'
          },
          {
            pattern: 'shared/**',
            group: 'internal',
            position: 'before'
          }
        ],
        'pathGroupsExcludedImportTypes': ['react'],
        'newlines-between': 'always',
        'alphabetize': {
          order: 'asc',
          caseInsensitive: true
        }
      }
    ],
    'import/no-unresolved': 'error',
    'import/no-cycle': 'error',
    'import/no-duplicates': 'error',
    
    // Security Rules
    'security/detect-object-injection': 'error',
    'security/detect-non-literal-require': 'error',
    'security/detect-non-literal-fs-filename': 'error',
    'security/detect-eval-with-expression': 'error',
    'security/detect-unsafe-regex': 'error',
    
    // Promise Rules
    'promise/always-return': 'error',
    'promise/no-return-wrap': 'error',
    'promise/param-names': 'error',
    'promise/catch-or-return': 'error',
    'promise/no-native': 'off',
    'promise/no-nesting': 'warn',
    'promise/no-promise-in-callback': 'warn',
    'promise/no-callback-in-promise': 'warn',
    'promise/avoid-new': 'warn',
    'promise/no-new-statics': 'error',
    'promise/valid-params': 'error',
    
    // General Code Quality
    'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'warn',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'warn',
    'no-alert': process.env.NODE_ENV === 'production' ? 'error' : 'warn',
    'no-var': 'error',
    'prefer-const': 'error',
    'prefer-template': 'error',
    'object-shorthand': 'error',
    'arrow-body-style': ['error', 'as-needed'],
    'no-duplicate-imports': 'error',
    'no-useless-constructor': 'error',
    'no-unused-vars': 'off', // Handled by TypeScript
    'no-undef': 'off', // Handled by TypeScript
    
    // Performance Rules
    'no-await-in-loop': 'warn',
    'no-restricted-syntax': [
      'error',
      {
        selector: 'ForInStatement',
        message: 'for..in loops iterate over the entire prototype chain, which is virtually never what you want. Use Object.{keys,values,entries}, and iterate over the resulting array.'
      },
      {
        selector: 'ForOfStatement',
        message: 'iterators/generators require regenerator-runtime, which is too heavyweight for our use case. Use array extensions instead.'
      }
    ]
  },
  ignorePatterns: [
    'node_modules/',
    '.next/',
    'out/',
    'build/',
    'dist/',
    'coverage/',
    '*.min.js',
    '*.config.js',
    '**/mock-data.js',
    '**/sample-data.js',
    '**/legacy-*.js',
    '**/experimental-*.js',
    '**/sacred-templates/',
    '**/ethical-frameworks/'
  ]
};