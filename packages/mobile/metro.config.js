/**
 * Chereka Platform - Enterprise Mobile Metro Configuration
 * Spiritual Technology Mobile Bundle System
 * 
 * Features Supported:
 * - Dimensional Scroll Native Implementation
 * - Spiritual Analytics Mobile Tracking
 * - AI Branding Studio Mobile Components
 * - Venture Ecosystem Mobile Dashboard
 * - Sacred Authentication Native System
 */

const { getDefaultConfig } = require('expo/metro-config');
const { FileStore } = require('metro-cache');
const path = require('path');

// Spiritual Technology Constants
const SPIRITUAL_MODULES = [
  'dimensional-scroll-native',
  'sacred-auth-sdk',
  'spiritual-analytics',
  'venture-ecosystem-mobile',
  'ai-branding-studio',
  'ethical-validation-native',
  'cultural-context-engine',
  'legacy-building-mobile'
];

const ENTERPRISE_PACKAGES = {
  // Core Spiritual Architecture
  '@chereka/spiritual-core': '../shared/src/spiritual-core',
  '@chereka/ethical-ai': '../shared/src/ethical-ai',
  '@chereka/dimensional-ux': '../shared/src/dimensional-ux',
  
  // AI Branding Studio Mobile
  '@chereka/logo-generator': '../studio/src/tools/logo-generator',
  '@chereka/color-harmony': '../studio/src/tools/color-palette',
  '@chereka/mockup-engine': '../studio/src/tools/website-mockup',
  '@chereka/brand-strategy': '../studio/src/tools/brand-strategy',
  
  // Venture Ecosystem
  '@chereka/venture-manager': '../shared/src/venture-manager',
  '@chereka/portfolio-showcase': '../shared/src/portfolio-showcase',
  '@chereka/ecosystem-analytics': '../shared/src/ecosystem-analytics',
  
  // Spiritual Analytics
  '@chereka/sacred-analytics': '../shared/src/sacred-analytics',
  '@chereka/ethical-metrics': '../shared/src/ethical-metrics',
  '@chereka/legacy-tracker': '../shared/src/legacy-tracker',
};

// Enterprise Transformer Configuration
const spiritualTransformer = {
  babelTransformerPath: require.resolve('react-native-svg-transformer'),
  minifierConfig: {
    keep_classnames: true, // Sacred class names preservation
    keep_fnames: true, // Spiritual function names
    mangle: {
      keep_classnames: true,
      keep_fnames: true,
      reserved: [
        // Sacred Validation System
        'SacredValidator',
        'EthicalScanner',
        'CulturalAnalyzer',
        'SpiritualGuard',
        
        // Dimensional Scroll
        'DimensionalScroll',
        'ParallaxEngine',
        'DepthCalculator',
        'TemporalNavigation',
        
        // AI Branding
        'LogoGeneratorAI',
        'ColorHarmonyEngine',
        'SacredSymbolism',
        'CulturalAppropriateness',
        
        // Venture Ecosystem
        'VentureOrb',
        'PortfolioManager',
        'EcosystemMapper',
        'LegacyBuilder'
      ]
    }
  }
};

// Cache Configuration for Enterprise Performance
const enterpriseCache = {
  stores: [
    new FileStore({
      root: path.join(__dirname, 'node_modules/.cache/metro'),
    }),
  ],
};

// Module Resolution for Spiritual Technology Stack
const spiritualResolver = {
  extraNodeModules: {
    // Spiritual Core Modules
    'dimensional-scroll-native': path.join(__dirname, '../shared/src/dimensional-scroll'),
    'sacred-auth-sdk': path.join(__dirname, '../shared/src/auth/sacred-auth'),
    'spiritual-analytics': path.join(__dirname, '../shared/src/analytics/spiritual'),
    'ethical-validation-native': path.join(__dirname, '../shared/src/validation/ethical'),
    
    // AI Branding Studio
    'ai-branding-studio': path.join(__dirname, '../studio/src/ai'),
    'cultural-context-engine': path.join(__dirname, '../studio/src/ai/cultural-analyzer'),
    
    // Venture Ecosystem
    'venture-ecosystem-mobile': path.join(__dirname, '../shared/src/venture-ecosystem'),
    'legacy-building-mobile': path.join(__dirname, '../shared/src/legacy-building'),
  },
  resolveRequest: (context, moduleName, platform) => {
    // Custom resolution for spiritual modules
    if (SPIRITUAL_MODULES.includes(moduleName)) {
      return {
        filePath: path.join(__dirname, `../shared/src/${moduleName.replace('-native', '')}/index.js`),
        type: 'sourceFile',
      };
    }
    
    // Enterprise package resolution
    if (ENTERPRISE_PACKAGES[moduleName]) {
      return {
        filePath: ENTERPRISE_PACKAGES[moduleName],
        type: 'sourceFile',
      };
    }
    
    return context.resolveRequest(context, moduleName, platform);
  },
};

// Asset Configuration for Spiritual Media
const spiritualAssets = {
  assetExts: [
    // Standard assets
    'png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 
    // Spiritual assets
    'sacred', 'symbol', 'pattern', 'texture',
    // 3D assets for dimensional experience
    'glb', 'gltf', 'obj', 'mtl', 'fbx',
    // Audio for spiritual experience
    'mp3', 'wav', 'aac', 'ogg',
  ],
  assetPlugins: ['expo-asset/tools/hashAssetFiles'],
};

// Source Extensions for Spiritual Technology
const sourceExts = [
  'mobile.js',
  'mobile.ts',
  'mobile.jsx',
  'mobile.tsx',
  'sacred.js',
  'sacred.ts',
  'dimensional.js',
  'dimensional.ts',
  'spiritual.js',
  'spiritual.ts',
  'js',
  'jsx',
  'ts',
  'tsx',
  'json',
];

// Watch Folders for Enterprise Monorepo
const watchFolders = [
  __dirname,
  path.join(__dirname, '../shared'),
  path.join(__dirname, '../studio'),
  path.join(__dirname, '../backend/src'),
  path.join(__dirname, '../web'),
  path.join(__dirname, '../tools'),
];

// Server Configuration for Development
const serverConfig = {
  port: 8081,
  enhanceMiddleware: (middleware) => {
    return (req, res, next) => {
      // Spiritual request logging
      if (req.url.includes('/sacred/') || req.url.includes('/ethical/')) {
        console.log(`🕊️  Spiritual Request: ${req.url}`);
      }
      
      // Dimensional experience assets
      if (req.url.includes('/dimensional/') || req.url.includes('/venture-orb/')) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      }
      
      return middleware(req, res, next);
    };
  },
};

// Bundle Configuration for Enterprise Deployment
const bundleConfig = {
  resetCache: process.env.RESET_CACHE === 'true',
  maxWorkers: process.env.CI ? 2 : require('os').cpus().length - 1,
  transformer: spiritualTransformer,
  resolver: spiritualResolver,
  serializer: {
    // Custom serializer for spiritual modules
    createModuleIdFactory: () => {
      return (path) => {
        // Sacred module ID generation
        if (path.includes('sacred-') || path.includes('spiritual-')) {
          return `sacred_${path.split('/').pop().replace(/[^a-zA-Z0-9]/g, '_')}`;
        }
        
        // Venture ecosystem modules
        if (path.includes('venture-') || path.includes('portfolio-')) {
          return `venture_${path.split('/').pop().replace(/[^a-zA-Z0-9]/g, '_')}`;
        }
        
        // AI Branding modules
        if (path.includes('logo-') || path.includes('brand-') || path.includes('mockup-')) {
          return `branding_${path.split('/').pop().replace(/[^a-zA-Z0-9]/g, '_')}`;
        }
        
        return path;
      };
    },
  },
  cacheStores: [new FileStore({ root: path.join(__dirname, 'node_modules/.cache/metro') })],
};

// Main Configuration Export
const config = getDefaultConfig(__dirname);

// Merge Enterprise Configuration
config.transformer = {
  ...config.transformer,
  ...spiritualTransformer,
};

config.resolver = {
  ...config.resolver,
  ...spiritualResolver,
  assetExts: [
    ...config.resolver.assetExts,
    ...spiritualAssets.assetExts,
  ],
  sourceExts: [
    ...config.resolver.sourceExts,
    ...sourceExts,
  ],
  extraNodeModules: {
    ...config.resolver.extraNodeModules,
    ...spiritualResolver.extraNodeModules,
  },
};

config.cacheStores = enterpriseCache.stores;
config.watchFolders = watchFolders;
config.server = serverConfig;

// Environment-specific configurations
if (process.env.NODE_ENV === 'production') {
  // Production optimizations for spiritual technology
  config.transformer.minify = true;
  config.transformer.optimization = {
    minimize: true,
    usedExports: true,
    concatenateModules: true,
  };
  
  // Cache configuration for production
  config.cacheVersion = 'spiritual-v2-production';
} else {
  // Development enhancements
  config.transformer.minify = false;
  config.transformer.optimization = {
    minimize: false,
    usedExports: false,
  };
  
  // Enhanced logging for spiritual development
  config.reporter = {
    update: (event) => {
      if (event.type === 'initialize_started') {
        console.log('🕊️  Initializing Spiritual Mobile Platform...');
      }
      if (event.type === 'initialize_done') {
        console.log('✨ Spiritual Mobile Platform Ready');
      }
    },
  };
}

// Platform-specific configurations
config.resolver.platforms = ['ios', 'android', 'web', 'spiritual'];
config.resolver.disableHierarchicalLookup = true;

// Export final enterprise configuration
module.exports = {
  ...config,
  // Additional enterprise features
  symbolicator: {
    customizeFrame: (frame) => {
      // Enhanced error tracking for spiritual features
      if (frame.file && frame.file.includes('sacred-')) {
        frame.spiritualContext = true;
      }
      return frame;
    },
  },
};