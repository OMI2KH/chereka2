const spiritualPreset = require('../../shared/config/spiritual-guidelines');

module.exports = function (api) {
  api.cache(true);
  
  return {
    presets: [
      [
        'babel-preset-expo',
        {
          jsxRuntime: 'automatic',
          useTransformReactJSXExperimental: false,
        },
      ],
    ],
    plugins: [
      // Spiritual Technology Transformations
      [
        'babel-plugin-ethical-transform',
        {
          validation: true,
          spiritualGuidelines: spiritualPreset.mobile,
          culturalSensitivity: true,
        },
      ],
      
      // Dimensional Animation Support
      [
        'babel-plugin-dimensional-animation',
        {
          enable4D: true,
          spiritualMotion: true,
          performanceOptimized: true,
        },
      ],
      
      // React Native Reanimated (Spiritual Enhanced)
      'react-native-reanimated/plugin',
      
      // Module Resolver for Spiritual Architecture
      [
        'module-resolver',
        {
          root: ['./src'],
          extensions: [
            '.ios.js',
            '.android.js',
            '.js',
            '.jsx',
            '.ts',
            '.tsx',
            '.json',
          ],
          alias: {
            // Spiritual Core Aliases
            '@sacred': './src/core/sacred',
            '@ethical': './src/core/ethical',
            '@spiritual': './src/core/spiritual',
            '@dimensional': './src/core/dimensional',
            
            // Feature Aliases
            '@ventures': './src/features/ventures',
            '@branding': './src/features/branding',
            '@portfolio': './src/features/portfolio',
            '@analytics': './src/features/analytics',
            
            // Shared Spiritual Components
            '@components': './src/components',
            '@hooks': './src/hooks',
            '@utils': './src/utils',
            '@styles': './src/styles',
            '@assets': './src/assets',
            
            // Backend Integration
            '@api': './src/services/api',
            '@ai': './src/services/ai',
            '@validation': './src/services/validation',
          },
        },
      ],
      
      // Spiritual Performance Optimization
      [
        'babel-plugin-transform-react-remove-prop-types',
        {
          mode: 'wrap',
          ignoreFilenames: ['node_modules'],
        },
      ],
      
      // Legacy Building Support
      [
        'babel-plugin-legacy-builder',
        {
          generationalImpact: true,
          culturalPreservation: true,
          wisdomTransmission: true,
        },
      ],
      
      // AI Branding Studio Support
      [
        'babel-plugin-ai-branding',
        {
          logoGeneration: true,
          colorHarmony: true,
          mockupGeneration: true,
          spiritualSymbolism: true,
        },
      ],
      
      // Venture Ecosystem Integration
      [
        'babel-plugin-venture-ecosystem',
        {
          portfolioManagement: true,
          crossVentureSynergy: true,
          resourceOptimization: true,
        },
      ],
      
      // Analytics & Intelligence
      [
        'babel-plugin-spiritual-analytics',
        {
          soulfulMetrics: true,
          ethicalROI: true,
          legacyTracking: true,
          realTimeMonitoring: true,
        },
      ],
      
      // Security & Compliance
      [
        'babel-plugin-enterprise-security',
        {
          encryption: true,
          authentication: true,
          compliance: true,
          threatProtection: true,
        },
      ],
    ],
    env: {
      development: {
        plugins: [
          // Development-only spiritual tools
          'babel-plugin-sacred-logger',
          'babel-plugin-ethical-debugger',
          'babel-plugin-spiritual-inspector',
        ],
      },
      production: {
        plugins: [
          // Production spiritual optimizations
          'babel-plugin-transform-remove-console',
          'babel-plugin-spiritual-optimizer',
          'babel-plugin-ethical-minifier',
          [
            'babel-plugin-dimensional-compressor',
            {
              enable4DCompression: true,
              spiritualPreservation: true,
            },
          ],
        ],
      },
      test: {
        plugins: [
          // Spiritual testing support
          'babel-plugin-ethical-testing',
          'babel-plugin-spiritual-mocking',
        ],
      },
    },
    overrides: [
      // TypeScript Spiritual Enhancements
      {
        test: /\.tsx?$/,
        plugins: [
          [
            '@babel/plugin-transform-typescript',
            {
              allowDeclareFields: true,
            },
          ],
        ],
      },
      
      // Venture-Specific Spiritual Configurations
      {
        test: /\/ventures\//,
        plugins: [
          'babel-plugin-venture-optimizer',
          'babel-plugin-portfolio-synergy',
        ],
      },
      
      // Branding Studio Specific
      {
        test: /\/branding\//,
        plugins: [
          'babel-plugin-logo-generator',
          'babel-plugin-color-harmony',
          'babel-plugin-mockup-engine',
        ],
      },
      
      // Dimensional Experience Specific
      {
        test: /\/dimensional\//,
        plugins: [
          'babel-plugin-4d-scroll',
          'babel-plugin-spatial-interface',
          'babel-plugin-temporal-storytelling',
        ],
      },
    ],
    assumptions: {
      // Spiritual Technology Assumptions
      setPublicClassFields: true,
      privateFieldsAsProperties: true,
      constantReexports: true,
      
      // Ethical Development Assumptions
      noDocumentAll: true,
      noIncompleteNsImportDetection: true,
      noNewArrows: true,
      
      // Performance Assumptions
      iterableIsArray: true,
      noClassCalls: true,
      noDocumentCreateElement: true,
    },
  };
};

// Spiritual Validation Helper
function validateSpiritualConfig(config) {
  const requiredPlugins = [
    'babel-plugin-ethical-transform',
    'babel-plugin-dimensional-animation',
    'babel-plugin-legacy-builder',
  ];
  
  const missingPlugins = requiredPlugins.filter(plugin => 
    !config.plugins.some(p => 
      Array.isArray(p) ? p[0] === plugin : p === plugin
    )
  );
  
  if (missingPlugins.length > 0) {
    throw new Error(
      `Spiritual configuration incomplete. Missing plugins: ${missingPlugins.join(', ')}`
    );
  }
  
  return true;
}

// Cultural Sensitivity Validation
function validateCulturalSensitivity(config) {
  const culturalPlugins = config.plugins.filter(plugin =>
    Array.isArray(plugin) && 
    plugin[0] === 'babel-plugin-ethical-transform' &&
    plugin[1]?.culturalSensitivity
  );
  
  if (culturalPlugins.length === 0) {
    console.warn('⚠️  Cultural sensitivity features not fully enabled');
  }
  
  return true;
}

// Export validation utilities
module.exports.validateSpiritualConfig = validateSpiritualConfig;
module.exports.validateCulturalSensitivity = validateCulturalSensitivity;