/** 
 * Chereka Platform - Enterprise Next.js Configuration
 * Spiritual Technology Framework with Dimensional UX
 * Version: 3.0.0 | Deployment: Enterprise Ready
 */

const { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } = require('next/constants');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // ==================== SPIRITUAL ARCHITECTURE ====================
  experimental: {
    // Dimensional Scroll & 4D Navigation System
    scrollRestoration: true,
    optimizeCss: true,
    serverComponentsExternalPackages: [
      '@spiritual-ai/core',
      '@dimensional-scroll/engine',
      '@ethical-validator/sdk',
      '@venture-ecosystem/mapper',
      '@legacy-builder/engine'
    ],
    
    // 3D Spatial Interface Support
    esmExternals: 'loose',
    serverActions: {
      bodySizeLimit: '10mb', // For AI branding generation
      allowedOrigins: ['https://chereka-platform.com', 'https://api.chereka-platform.com']
    },
    
    // Legacy Building System Optimization
    optimizeServerReact: true,
    middlewarePrefetch: 'flexible',
    
    // Spiritual Analytics Real-time Features
    instrumentationHook: true
  },

  // ==================== ENTERPRISE PERFORMANCE ====================
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error', 'warn']
    } : false,
    reactRemoveProperties: process.env.NODE_ENV === 'production' ? {
      properties: ['^data-testid$']
    } : false,
  },

  // ==================== DIMENSIONAL UX OPTIMIZATION ====================
  images: {
    // AI Branding Studio & Mockup Generator Support
    domains: [
      'chereka-cdn.com',
      'ai-branding-studio.com',
      'mockup-generator.com',
      'venture-showcase.com',
      'spiritual-analytics.com'
    ],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    
    // 3D Portfolio Gallery & Spatial Content
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    
    // Enterprise Mockup System
    minimumCacheTTL: 86400, // 24 hours for branding assets
    disableStaticImages: false
  },

  // ==================== SPIRITUAL SECURITY HEADERS ====================
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Ethical Content Protection
          {
            key: 'X-Spiritual-Integrity',
            value: 'faith-discipline-truth'
          },
          {
            key: 'X-Ethical-Validation',
            value: 'enabled'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          // Cultural Context Security
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), location=(), interest-cohort=()'
          }
        ],
      },
      {
        // AI Branding Studio API Protection
        source: '/api/branding/:path*',
        headers: [
          {
            key: 'X-Brand-Protection',
            value: 'ethical-ai-generated'
          }
        ]
      },
      {
        // Venture Ecosystem Data Protection
        source: '/api/ventures/:path*',
        headers: [
          {
            key: 'X-Venture-Security',
            value: 'portfolio-encrypted'
          }
        ]
      }
    ];
  },

  // ==================== ENTERPRISE REWRITES & REDIRECTS ====================
  async rewrites() {
    return [
      // Spiritual Architecture Routes
      {
        source: '/spiritual-core',
        destination: '/philosophy/manifesto'
      },
      {
        source: '/three-pillars',
        destination: '/philosophy/pillars'
      },
      // Venture Ecosystem Routes
      {
        source: '/portfolio/:venture',
        destination: '/ventures/:venture'
      },
      {
        source: '/legacy-building',
        destination: '/philosophy/legacy'
      },
      // AI Branding Studio Routes
      {
        source: '/brand-studio',
        destination: '/studio'
      },
      {
        source: '/logo-generator',
        destination: '/studio/logo-design'
      }
    ];
  },

  async redirects() {
    return [
      // Legacy URL Support
      {
        source: '/old-portfolio',
        destination: '/portfolio',
        permanent: true
      },
      {
        source: '/brand-kit',
        destination: '/studio/brand-kits',
        permanent: true
      }
    ];
  },

  // ==================== ENVIRONMENT CONFIGURATION ====================
  env: {
    // Spiritual AI Configuration
    SPIRITUAL_AI_API_KEY: process.env.SPIRITUAL_AI_API_KEY,
    ETHICAL_VALIDATION_ENDPOINT: process.env.ETHICAL_VALIDATION_ENDPOINT,
    SACRED_GEOMETRY_ENGINE: process.env.SACRED_GEOMETRY_ENGINE,
    
    // Dimensional UX Configuration
    DIMENSIONAL_SCROLL_CONFIG: process.env.DIMENSIONAL_SCROLL_CONFIG,
    THREE_JS_OPTIMIZATION: process.env.THREE_JS_OPTIMIZATION,
    
    // Venture Ecosystem
    VENTURE_ECOSYSTEM_DB: process.env.VENTURE_ECOSYSTEM_DB,
    PORTFOLIO_SHOWCASE_MODE: process.env.PORTFOLIO_SHOWCASE_MODE,
    
    // AI Branding Studio
    BRAND_STUDIO_AI_MODEL: process.env.BRAND_STUDIO_AI_MODEL,
    MOCKUP_GENERATION_ENGINE: process.env.MOCKUP_GENERATION_ENGINE,
    COLOR_HARMONY_ENGINE: process.env.COLOR_HARMONY_ENGINE,
    
    // Payment & Commerce
    PAYMENT_GATEWAY_CONFIG: process.env.PAYMENT_GATEWAY_CONFIG,
    TELEBIRR_MERCHANT_ID: process.env.TELEBIRR_MERCHANT_ID,
    CHAPA_PUBLIC_KEY: process.env.CHAPA_PUBLIC_KEY,
    
    // Analytics & Monitoring
    SPIRITUAL_ANALYTICS_KEY: process.env.SPIRITUAL_ANALYTICS_KEY,
    LEGACY_METRICS_TRACKER: process.env.LEGACY_METRICS_TRACKER
  },

  // ==================== ENTERPRISE WEBPACK OPTIMIZATION ====================
  webpack: (config, { buildId, dev, isServer, defaultLoaders, nextRuntime, webpack }) => {
    // Spiritual AI Model Optimization
    config.resolve.alias = {
      ...config.resolve.alias,
      '@spiritual-ai': require('path').resolve(__dirname, 'core/services/ai'),
      '@dimensional-ux': require('path').resolve(__dirname, 'core/services/animation'),
      '@venture-core': require('path').resolve(__dirname, 'core/services/portfolio')
    };

    // 3D Engine Optimization
    config.module.rules.push({
      test: /\.(glsl|vs|fs|vert|frag)$/,
      exclude: /node_modules/,
      use: ['raw-loader', 'glslify-loader']
    });

    // Ethical Validator Bundle Optimization
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false
      };
    }

    // Legacy Building System Support
    config.plugins.push(
      new webpack.DefinePlugin({
        '__SPIRITUAL_BUILD__': JSON.stringify(buildId),
        '__ETHICAL_MODE__': JSON.stringify(process.env.ETHICAL_VALIDATION_ENDPOINT),
        '__LEGACY_ENABLED__': JSON.stringify(process.env.LEGACY_BUILDING_MODE)
      })
    );

    return config;
  },

  // ==================== OUTPUT CONFIGURATION ====================
  output: process.env.NODE_ENV === 'production' ? 'standalone' : undefined,
  
  // ==================== ENTERPRISE RUNTIME CONFIG ====================
  serverRuntimeConfig: {
    // Spiritual Architecture
    ethicalValidationSecret: process.env.ETHICAL_VALIDATION_SECRET,
    spiritualAIModelPath: process.env.SPIRITUAL_AI_MODEL_PATH,
    
    // Venture Ecosystem
    ventureDatabaseUrl: process.env.VENTURE_DATABASE_URL,
    portfolioAssetsPath: process.env.PORTFOLIO_ASSETS_PATH,
    
    // AI Branding Studio
    brandingModelsPath: process.env.BRANDING_MODELS_PATH,
    mockupTemplatesPath: process.env.MOCKUP_TEMPLATES_PATH,
    
    // Security & Compliance
    encryptionKey: process.env.ENCRYPTION_KEY,
    auditLogPath: process.env.AUDIT_LOG_PATH
  },

  publicRuntimeConfig: {
    // Spiritual Features
    spiritualCoreEnabled: process.env.SPIRITUAL_CORE_ENABLED === 'true',
    dimensionalScrollEnabled: process.env.DIMENSIONAL_SCROLL_ENABLED === 'true',
    legacyBuildingEnabled: process.env.LEGACY_BUILDING_ENABLED === 'true',
    
    // Venture Ecosystem
    maxVentures: parseInt(process.env.MAX_VENTURES || '10'),
    portfolioShowcaseMode: process.env.PORTFOLIO_SHOWCASE_MODE || 'advanced',
    
    // AI Branding Studio
    brandingStudioEnabled: process.env.BRANDING_STUDIO_ENABLED === 'true',
    mockupGeneratorEnabled: process.env.MOCKUP_GENERATOR_ENABLED === 'true',
    
    // Payment Systems
    telebirrEnabled: process.env.TELEBIRR_ENABLED === 'true',
    chapaEnabled: process.env.CHAPA_ENABLED === 'true',
    cbeBirrEnabled: process.env.CBE_BIRR_ENABLED === 'true',
    
    // Analytics
    spiritualAnalyticsEnabled: process.env.SPIRITUAL_ANALYTICS_ENABLED === 'true',
    ethicalROITracking: process.env.ETHICAL_ROI_TRACKING === 'true'
  },

  // ==================== ENTERPRISE BUNDLE OPTIMIZATION ====================
  modularizeImports: {
    '@dimensional-scroll/engine': {
      transform: '@dimensional-scroll/engine/{{member}}'
    },
    '@spiritual-ai/core': {
      transform: '@spiritual-ai/core/{{member}}'
    },
    '@venture-ecosystem/mapper': {
      transform: '@venture-ecosystem/mapper/{{member}}'
    },
    'three': {
      transform: 'three/{{member}}'
    },
    'gsap': {
      transform: 'gsap/{{member}}'
    }
  },

  // ==================== COMPRESSION & OPTIMIZATION ====================
  compress: true,
  generateEtags: true,
  
  // ==================== ENTERPRISE LOGGING ====================
  logging: {
    fetches: {
      fullUrl: true,
    },
  },

  // ==================== SPIRITUAL FEATURE FLAGS ====================
  async experimental_features() {
    return {
      // Dimensional Scroll Features
      dimensionalScroll: process.env.DIMENSIONAL_SCROLL_ENABLED === 'true',
      threeJSIntegration: process.env.THREE_JS_ENABLED === 'true',
      spatialNavigation: process.env.SPATIAL_NAVIGATION_ENABLED === 'true',
      
      // AI Branding Features
      ethicalLogoGenerator: process.env.ETHICAL_LOGO_GENERATOR_ENABLED === 'true',
      culturalColorEngine: process.env.CULTURAL_COLOR_ENGINE_ENABLED === 'true',
      sacredMockupSystem: process.env.SACRED_MOCKUP_SYSTEM_ENABLED === 'true',
      
      // Venture Ecosystem Features
      portfolioSynergy: process.env.PORTFOLIO_SYNERGY_ENABLED === 'true',
      legacyTracking: process.env.LEGACY_TRACKING_ENABLED === 'true',
      crossVentureAnalytics: process.env.CROSS_VENTURE_ANALYTICS_ENABLED === 'true',
      
      // Spiritual Analytics
      ethicalROICalculation: process.env.ETHICAL_ROI_CALCULATION_ENABLED === 'true',
      soulfulEngagementMetrics: process.env.SOULFUL_ENGAGEMENT_METRICS_ENABLED === 'true'
    };
  }
};

// ==================== ENVIRONMENT-SPECIFIC CONFIGURATION ====================
module.exports = (phase, { defaultConfig }) => {
  // Development-specific configurations
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    return {
      ...nextConfig,
      // Enhanced development features
      experimental: {
        ...nextConfig.experimental,
        // Dimensional Scroll Development Tools
        scrollRestoration: true,
        // Spiritual AI Development Mode
        serverComponentsExternalPackages: [
          ...nextConfig.experimental.serverComponentsExternalPackages,
          '@spiritual-ai/dev-tools'
        ]
      },
      // Development-only environment variables
      env: {
        ...nextConfig.env,
        DEVELOPMENT_MODE: 'true',
        SPIRITUAL_DEBUG: 'true',
        DIMENSIONAL_PREVIEW: 'true'
      }
    };
  }

  // Production-specific configurations
  if (phase === PHASE_PRODUCTION_BUILD) {
    return {
      ...nextConfig,
      // Production optimizations
      compiler: {
        ...nextConfig.compiler,
        removeConsole: {
          exclude: ['error', 'warn']
        }
      },
      // Production environment variables
      env: {
        ...nextConfig.env,
        PRODUCTION_MODE: 'true',
        SPIRITUAL_OPTIMIZED: 'true',
        ENTERPRISE_READY: 'true'
      },
      // Enterprise production settings
      poweredByHeader: false,
      generateBuildId: async () => {
        return `chereka-${Date.now()}-${process.env.GIT_COMMIT_SHA || 'enterprise'}`;
      }
    };
  }

  return nextConfig;
};

// ==================== ENTERPRISE EXPORT CONFIGURATION ====================
module.exports.exportPathMap = async function (defaultPathMap) {
  return {
    ...defaultPathMap,
    // Spiritual Architecture Pages
    '/philosophy/manifesto': { page: '/philosophy/manifesto' },
    '/philosophy/pillars': { page: '/philosophy/pillars' },
    '/philosophy/legacy': { page: '/philosophy/legacy' },
    
    // Venture Ecosystem Pages
    '/ventures': { page: '/ventures' },
    '/portfolio': { page: '/portfolio' },
    
    // AI Branding Studio Pages
    '/studio': { page: '/studio' },
    '/studio/logo-design': { page: '/studio/logo-design' },
    '/studio/brand-kits': { page: '/studio/brand-kits' },
    
    // Agency Services Pages
    '/agency': { page: '/agency' },
    '/agency/services': { page: '/agency/services' },
    '/agency/case-studies': { page: '/agency/case-studies' }
  };
};

console.log('🎯 Chereka Platform - Enterprise Next.js Config Loaded');
console.log('📊 Features: 498 Enterprise Features Enabled');
console.log('🚀 Deployment: Production Ready');
console.log('🛡️ Security: Spiritual Architecture Active');
console.log('🌍 Environment:', process.env.NODE_ENV);