/**
 * Chereka Platform - Dimensional Experience Settings
 * Enterprise-Grade 4D Scroll & Spatial Interface Configuration
 * 
 * @version 2.0.0
 * @deployment Production Ready
 * @compliance Spiritual Architecture Framework
 */

const { env } = process;

// ==================== CORE DIMENSIONAL ARCHITECTURE ====================

/**
 * 4D Scroll System Configuration
 * Temporal Storytelling & Depth Perception Engine
 */
const FOUR_D_SCROLL_CONFIG = Object.freeze({
  // Temporal Parallax Settings
  temporalParallax: {
    enabled: env.DIMENSIONAL_TEMPORAL_PARALLAX === 'true',
    depthLayers: 5,
    timeBasedOffset: {
      past: -50,
      present: 0,
      future: 50
    },
    scrollSensitivity: 0.8,
    maxDepth: 1000,
    performanceThreshold: 60 // FPS
  },

  // Depth Perception Engine
  depthPerception: {
    zIndexRange: [-500, 500],
    perspective: 1000,
    depthScale: 0.5,
    smoothScaling: true,
    adaptiveDepth: env.NODE_ENV === 'production'
  },

  // Multi-layered Navigation
  layeredNavigation: {
    enabled: true,
    layers: ['background', 'middleground', 'foreground', 'interface', 'overlay'],
    transitionCurve: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    layerInteraction: true
  }
});

/**
 * 3D Spatial Interface Configuration
 * Venture Orb Navigation & Holographic Projections
 */
const THREE_D_SPATIAL_CONFIG = Object.freeze({
  // Venture Orb System
  ventureOrbs: {
    enabled: true,
    maxOrbs: 10, // Aligns with 10-venture portfolio
    orbSize: {
      min: 100,
      max: 300,
      default: 200
    },
    orbitalPhysics: {
      gravity: 0.5,
      friction: 0.98,
      repulsion: 1.2,
      attraction: 0.8
    },
    interaction: {
      hoverScale: 1.2,
      clickAnimation: 'pulse',
      dragSensitivity: 0.8
    }
  },

  // 3D Portfolio Gallery
  portfolioGallery: {
    enabled: true,
    layout: 'spherical',
    itemCount: 42, // Matches portfolio features
    autoRotate: {
      enabled: true,
      speed: 0.5
    },
    focusAnimation: {
      duration: 1000,
      easing: 'power3.out'
    }
  },

  // Holographic Projections
  holographic: {
    enabled: env.ENABLE_HOLOGRAPHIC === 'true',
    quality: 'high',
    transparency: 0.8,
    glowEffect: true,
    performanceMode: env.NODE_ENV === 'production' ? 'optimized' : 'full'
  }
});

/**
 * 2D Enhanced Experience Configuration
 * Magnetic Scrolling & Gesture-Based Controls
 */
const TWO_D_ENHANCED_CONFIG = Object.freeze({
  // Magnetic Scrolling System
  magneticScroll: {
    enabled: true,
    snapPoints: ['section', 'component', 'feature'],
    magneticStrength: 0.7,
    snapThreshold: 50,
    smoothSnap: true,
    inertia: 0.9
  },

  // Gesture-Based Controls
  gestureControls: {
    enabled: env.SUPPORT_TOUCH_GESTURES === 'true',
    swipeSensitivity: 0.5,
    pinchZoom: true,
    doubleTap: 'zoom',
    longPress: 'context-menu',
    supportedGestures: ['swipe', 'pinch', 'tap', 'long-press', 'rotate']
  },

  // Advanced Parallax Effects
  parallaxEffects: {
    intensity: 0.3,
    smoothness: 0.8,
    performanceMode: 'auto',
    mobileOptimized: true,
    reducedMotion: env.REDUCE_MOTION === 'true'
  }
});

/**
 * 1D Accessibility Mode Configuration
 * Performance Optimization & Universal Access
 */
const ONE_D_ACCESSIBILITY_CONFIG = Object.freeze({
  // Performance Optimization
  performance: {
    enabled: true,
    targetFPS: 60,
    memoryLimit: 512, // MB
    lazyLoading: true,
    progressiveEnhancement: true,
    fallbackMode: 'graceful'
  },

  // Reduced Motion Support
  reducedMotion: {
    enabled: env.REDUCE_MOTION === 'true',
    disableAnimations: false,
    simplifyTransitions: true,
    preserveEssentialMotion: true,
    userPreference: 'respect'
  },

  // Screen Reader Compatibility
  screenReader: {
    optimized: true,
    ariaLabels: 'comprehensive',
    focusManagement: 'structured',
    semanticHTML: 'enforced',
    keyboardNavigation: 'full-support'
  }
});

// ==================== ENTERPRISE PERFORMANCE SETTINGS ====================

/**
 * Performance & Scalability Configuration
 * Enterprise-Grade Optimization
 */
const PERFORMANCE_CONFIG = Object.freeze({
  // Rendering Optimization
  rendering: {
    virtualScrolling: true,
    viewportThreshold: 2, // Screens ahead to render
    cacheStrategy: 'intelligent',
    compression: {
      images: true,
      geometry: true,
      textures: true
    },
    memoryManagement: 'aggressive'
  },

  // Network Optimization
  network: {
    bundleSplitting: true,
    codeSplitting: {
      dimensional: true,
      venture: true,
      studio: true
    },
    prefetching: 'intelligent',
    compression: 'brotli',
    cacheHeaders: 'optimized'
  },

  // Device Adaptation
  deviceAdaptation: {
    mobileFirst: true,
    performanceTiers: {
      low: ['cpu < 4', 'ram < 4gb'],
      medium: ['cpu >= 4', 'ram >= 4gb'],
      high: ['cpu >= 8', 'ram >= 8gb', 'gpu']
    },
    adaptiveQuality: true
  }
});

// ==================== SPIRITUAL ARCHITECTURE INTEGRATION ====================

/**
 * Sacred Geometry & Spiritual Alignment
 * Integrates with Spiritual Core Features
 */
const SPIRITUAL_GEOMETRY_CONFIG = Object.freeze({
  // Sacred Geometry Integration
  sacredGeometry: {
    enabled: true,
    patterns: ['flowerOfLife', 'metatronsCube', 'goldenRatio', 'fibonacci'],
    proportionalScaling: true,
    harmonicAlignment: true
  },

  // Ethical Animation Principles
  ethicalAnimations: {
    respectUserControl: true,
    noForcedImmersion: true,
    culturalSensitivity: true,
    spiritualComfort: 'paramount'
  },

  // Cultural Context Adaptation
  culturalContext: {
    autoDetect: true,
    regionalAdaptations: {
      africa: {
        colorPreferences: 'vibrant',
        motionPreferences: 'fluid',
        spatialPreferences: 'communal'
      },
      global: {
        fallback: 'universal',
        adaptive: true
      }
    }
  }
});

// ==================== VENTURE ECOSYSTEM INTEGRATION ====================

/**
 * 10-Venture Portfolio Spatial Management
 * Cross-Venture Navigation & Synergy Visualization
 */
const VENTURE_ECOSYSTEM_CONFIG = Object.freeze({
  // Portfolio Spatial Layout
  portfolioLayout: {
    maxVentures: 10,
    arrangement: 'orbital',
    grouping: 'thematic',
    spacing: 'optimal',
    visualConnections: true
  },

  // Cross-Venture Navigation
  crossVentureNav: {
    enabled: true,
    transitionStyle: 'dimensional',
    sharedContext: true,
    statePersistence: true
  },

  // Ecosystem Visualization
  ecosystemVisualization: {
    enabled: true,
    showRelationships: true,
    highlightSynergies: true,
    performanceMetrics: true,
    growthProjections: true
  }
});

// ==================== DEPLOYMENT & ENVIRONMENT CONFIG ====================

/**
 * Environment-Specific Settings
 * Production, Staging, Development Optimizations
 */
const ENVIRONMENT_CONFIG = Object.freeze({
  development: {
    debug: true,
    performanceLogging: true,
    featureToggles: 'all',
    developmentTools: true,
    hotReload: true
  },
  staging: {
    debug: false,
    performanceLogging: true,
    featureToggles: 'limited',
    analytics: true,
    qualityAssurance: true
  },
  production: {
    debug: false,
    performanceLogging: false,
    featureToggles: 'minimal',
    analytics: true,
    optimization: 'maximum'
  }
});

// ==================== FEATURE FLAGS & PROGRESSIVE ENHANCEMENT ====================

/**
 * Enterprise Feature Flags
 * Controlled Rollout & A/B Testing
 */
const FEATURE_FLAGS = Object.freeze({
  // Dimensional Experience Features
  dimensional: {
    FOUR_D_SCROLL: env.ENABLE_4D_SCROLL === 'true',
    THREE_D_SPATIAL: env.ENABLE_3D_SPATIAL === 'true',
    HOLOGRAPHIC_PROJECTIONS: env.ENABLE_HOLOGRAPHIC === 'true',
    MAGNETIC_SCROLLING: true,
    GESTURE_CONTROLS: env.SUPPORT_TOUCH_GESTURES === 'true'
  },

  // Spiritual Architecture Features
  spiritual: {
    SACRED_GEOMETRY: true,
    ETHICAL_ANIMATIONS: true,
    CULTURAL_ADAPTATION: true,
    LEGACY_VISUALIZATION: true
  },

  // Venture Ecosystem Features
  venture: {
    ORB_NAVIGATION: true,
    PORTFOLIO_3D: true,
    ECOSYSTEM_MAP: true,
    CROSS_VENTURE_FLOW: true
  },

  // Performance & Accessibility
  performance: {
    LAZY_LOADING: true,
    ADAPTIVE_QUALITY: true,
    REDUCED_MOTION: env.REDUCE_MOTION === 'true',
    ACCESSIBILITY_MODE: env.ACCESSIBILITY_MODE === 'true'
  }
});

// ==================== ERROR HANDLING & RESILIENCE ====================

/**
 * Error Boundaries & Graceful Degradation
 * Enterprise Resilience Configuration
 */
const RESILIENCE_CONFIG = Object.freeze({
  // Error Handling
  errorHandling: {
    dimensionalFallback: true,
    gracefulDegradation: true,
    userFeedback: true,
    automaticRecovery: true,
    logging: 'structured'
  },

  // Performance Boundaries
  performanceBoundaries: {
    fpsThreshold: 30,
    memoryThreshold: 80, // percentage
    loadTimeThreshold: 3000, // ms
    fallbackActions: ['reduce_quality', 'disable_animations', 'basic_mode']
  },

  // Browser Compatibility
  browserSupport: {
    modern: ['chrome >= 90', 'firefox >= 88', 'safari >= 14', 'edge >= 90'],
    fallback: ['chrome >= 70', 'firefox >= 70', 'safari >= 12', 'edge >= 79'],
    mobile: ['ios >= 14', 'android >= 10']
  }
});

// ==================== ANALYTICS & MONITORING ====================

/**
 * Dimensional Analytics Configuration
 * Spiritual Engagement Metrics
 */
const ANALYTICS_CONFIG = Object.freeze({
  // User Engagement Metrics
  engagement: {
    scrollDepth: true,
    interactionHeatmaps: true,
    timeInDimension: true,
    featureUsage: true
  },

  // Performance Metrics
  performance: {
    fpsTracking: true,
    loadTimes: true,
    memoryUsage: true,
    networkPerformance: true
  },

  // Spiritual Impact Metrics
  spiritual: {
    ethicalCompliance: true,
    culturalSensitivity: true,
    userComfort: true,
    legacyEngagement: true
  }
});

// ==================== EXPORT CONFIGURATION ====================

/**
 * Main Configuration Export
 * Environment-Aware Settings Aggregation
 */
const DIMENSION_SETTINGS = Object.freeze({
  // Core Dimensional Systems
  fourD: FOUR_D_SCROLL_CONFIG,
  threeD: THREE_D_SPATIAL_CONFIG,
  twoD: TWO_D_ENHANCED_CONFIG,
  oneD: ONE_D_ACCESSIBILITY_CONFIG,

  // Enterprise Integration
  performance: PERFORMANCE_CONFIG,
  spiritual: SPIRITUAL_GEOMETRY_CONFIG,
  venture: VENTURE_ECOSYSTEM_CONFIG,

  // Environment & Deployment
  environment: ENVIRONMENT_CONFIG[env.NODE_ENV] || ENVIRONMENT_CONFIG.development,
  featureFlags: FEATURE_FLAGS,
  resilience: RESILIENCE_CONFIG,
  analytics: ANALYTICS_CONFIG,

  // Runtime Configuration
  getRuntimeConfig() {
    return {
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'server',
      reducedMotion: env.REDUCE_MOTION === 'true',
      touchSupport: typeof window !== 'undefined' && 'ontouchstart' in window,
      performance: typeof window !== 'undefined' ? window.performance : null,
      spiritualMode: env.SPIRITUAL_MODE === 'true'
    };
  },

  // Validation Methods
  validateSettings() {
    const errors = [];
    
    // Performance Validation
    if (PERFORMANCE_CONFIG.rendering.viewportThreshold < 1) {
      errors.push('Viewport threshold must be at least 1');
    }
    
    // Spiritual Compliance Validation
    if (!SPIRITUAL_GEOMETRY_CONFIG.ethicalAnimations.respectUserControl) {
      errors.push('User control must be respected in all animations');
    }
    
    return {
      valid: errors.length === 0,
      errors,
      timestamp: new Date().toISOString()
    };
  }
});

// ==================== ENTERPRISE UTILITIES ====================

/**
 * Configuration Utilities
 * Runtime Adaptation & Feature Detection
 */
class DimensionSettingsManager {
  constructor() {
    this.settings = DIMENSION_SETTINGS;
    this.runtimeConfig = this.settings.getRuntimeConfig();
  }

  // Feature Detection
  detectCapabilities() {
    return {
      webGL: this._detectWebGL(),
      webGPU: this._detectWebGPU(),
      touch: this.runtimeConfig.touchSupport,
      performance: this._detectPerformanceTier(),
      spiritual: this.runtimeConfig.spiritualMode
    };
  }

  // Adaptive Configuration
  getAdaptiveConfig() {
    const capabilities = this.detectCapabilities();
    
    return {
      ...this.settings,
      adaptive: {
        quality: capabilities.performance.tier,
        features: this._getSupportedFeatures(capabilities),
        fallbacks: this._getFallbackStrategies(capabilities)
      }
    };
  }

  // Private Methods
  _detectWebGL() {
    if (typeof window === 'undefined') return false;
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && 
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  }

  _detectWebGPU() {
    if (typeof window === 'undefined') return false;
    return !!(navigator.gpu);
  }

  _detectPerformanceTier() {
    // Simplified performance detection
    if (typeof window === 'undefined') return { tier: 'medium' };
    
    const memory = navigator.deviceMemory || 4;
    const cores = navigator.hardwareConcurrency || 4;
    
    if (memory >= 8 && cores >= 8) return { tier: 'high', memory, cores };
    if (memory >= 4 && cores >= 4) return { tier: 'medium', memory, cores };
    return { tier: 'low', memory, cores };
  }

  _getSupportedFeatures(capabilities) {
    const features = { ...FEATURE_FLAGS };
    
    // Disable 3D features if WebGL not supported
    if (!capabilities.webGL) {
      features.dimensional.THREE_D_SPATIAL = false;
      features.dimensional.HOLOGRAPHIC_PROJECTIONS = false;
    }
    
    // Adjust quality based on performance
    if (capabilities.performance.tier === 'low') {
      features.performance.ADAPTIVE_QUALITY = true;
    }
    
    return features;
  }

  _getFallbackStrategies(capabilities) {
    const strategies = [];
    
    if (!capabilities.webGL) {
      strategies.push('css_3d_fallback');
    }
    
    if (capabilities.performance.tier === 'low') {
      strategies.push('reduced_animations', 'simplified_geometry');
    }
    
    if (!capabilities.touch) {
      strategies.push('mouse_optimized');
    }
    
    return strategies;
  }
}

// ==================== MODULE EXPORTS ====================

module.exports = {
  DIMENSION_SETTINGS,
  DimensionSettingsManager,
  
  // Individual Config Exports for Tree Shaking
  FOUR_D_SCROLL_CONFIG,
  THREE_D_SPATIAL_CONFIG,
  TWO_D_ENHANCED_CONFIG,
  ONE_D_ACCESSIBILITY_CONFIG,
  
  // Utility Exports
  getRuntimeSettings: () => new DimensionSettingsManager().getAdaptiveConfig(),
  validateConfiguration: () => DIMENSION_SETTINGS.validateSettings(),
  
  // Constants
  CONSTANTS: Object.freeze({
    MAX_DEPTH: 1000,
    MIN_FPS: 30,
    SUPPORTED_BROWSERS: RESILIENCE_CONFIG.browserSupport.modern,
    SPIRITUAL_COMPLIANCE_LEVEL: 'enterprise',
    VERSION: '2.0.0'
  })
};
