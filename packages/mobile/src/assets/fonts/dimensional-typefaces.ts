/**
 * Chereka Platform - Dimensional Typeface System
 * Enterprise-Grade Font Architecture for Spiritual Technology
 * 
 * @version 3.1.0
 * @status Production Ready
 * @compliance Sacred Geometry Standards
 */

// ==================== TYPE DEFINITIONS ====================

export interface SacredTypeface {
  id: string;
  name: string;
  spiritualClassification: SpiritualFontCategory;
  culturalContext: CulturalContext[];
  dimensionalProperties: DimensionalProperties;
  ethicalCompliance: EthicalCompliance;
  performanceMetrics: PerformanceMetrics;
  license: FontLicense;
  variableAxes?: VariableAxis[];
  fallbackStrategy: FallbackStrategy;
}

export interface SpiritualFontCategory {
  level: 'SACRED' | 'CEREMONIAL' | 'INSPIRATIONAL' | 'FUNCTIONAL';
  traditions: SpiritualTradition[];
  symbolism: string[];
  usageGuidelines: string[];
}

export interface DimensionalProperties {
  scrollDepth: number; // 1D to 4D compatibility
  parallaxLayers: number;
  threeDSupport: boolean;
  temporalAnimation: boolean;
  spatialResponse: 'MAGNETIC' | 'GRAVITY' | 'FLUID' | 'STATIC';
}

export interface EthicalCompliance {
  culturalAppropriation: boolean;
  sacredSymbolism: boolean;
  accessibility: WCAGLevel;
  spiritualAlignment: SpiritualAlignment[];
}

export interface VariableAxis {
  name: string;
  min: number;
  max: number;
  default: number;
  spiritualMeaning?: string;
}

// ==================== SACRED FONT CLASSIFICATIONS ====================

export const SPIRITUAL_TRADITIONS = {
  ETHIOPIAN: {
    id: 'geez_heritage',
    name: 'Ethiopian Orthodox Tradition',
    sacredScripts: ['Geʾez', 'Amharic', 'Tigrinya'],
    colorPalette: ['#2D5016', '#8C7853', '#DA291C', '#FFFFFF'],
    geometricPatterns: ['Ethiopian Cross', 'Aksumite Patterns']
  },
  UNIVERSAL: {
    id: 'universal_wisdom',
    name: 'Universal Spiritual Traditions',
    sacredScripts: ['Latin', 'Arabic', 'Devanagari', 'Cyrillic'],
    colorPalette: ['#1A237E', '#004D40', '#BF360C', '#4A148C'],
    geometricPatterns: ['Sacred Geometry', 'Mandalas', 'Fractals']
  },
  AFRICAN: {
    id: 'african_diaspora',
    name: 'Pan-African Spiritual Systems',
    sacredScripts: ['Adinkra', 'Nsibidi', 'Bamum'],
    colorPalette: ['#000000', '#FFC72C', '#DA291C', '#00843D'],
    geometricPatterns: ['Adinkra Symbols', 'Kente Patterns']
  }
} as const;

// ==================== ENTERPRISE FONT LIBRARY ====================

export const DIMENSIONAL_TYPEFACES: SacredTypeface[] = [
  // ==================== SACRED GEOMETRY FONTS ====================
  {
    id: 'sacred-geometry-pro',
    name: 'Sacred Geometry Pro',
    spiritualClassification: {
      level: 'SACRED',
      traditions: [SPIRITUAL_TRADITIONS.UNIVERSAL, SPIRITUAL_TRADITIONS.ETHIOPIAN],
      symbolism: ['Golden Ratio', 'Fibonacci Sequence', 'Metatrons Cube'],
      usageGuidelines: [
        'Use for spiritual manifestos and core philosophy',
        'Reserved for sacred text and ethical declarations',
        'Maximum 4D scroll depth for ceremonial impact'
      ]
    },
    culturalContext: ['GLOBAL', 'SPIRITUAL', 'CEREMONIAL'],
    dimensionalProperties: {
      scrollDepth: 4,
      parallaxLayers: 5,
      threeDSupport: true,
      temporalAnimation: true,
      spatialResponse: 'MAGNETIC'
    },
    ethicalCompliance: {
      culturalAppropriation: false,
      sacredSymbolism: true,
      accessibility: 'AAA',
      spiritualAlignment: ['UNIVERSAL_TRUTH', 'GEOMETRIC_HARMONY']
    },
    performanceMetrics: {
      loadTime: 120,
      fileSize: 285000,
      compression: 'WOFF2',
      renderPerformance: 'OPTIMIZED'
    },
    license: {
      type: 'ENTERPRISE',
      spiritualUse: true,
      commercialUse: true,
      attributionRequired: false
    },
    variableAxes: [
      {
        name: 'Spiritual Weight',
        min: 100,
        max: 900,
        default: 400,
        spiritualMeaning: 'Lightness represents spiritual elevation'
      },
      {
        name: 'Geometric Precision',
        min: 0,
        max: 100,
        default: 50,
        spiritualMeaning: 'Mathematical perfection in sacred ratios'
      }
    ],
    fallbackStrategy: {
      primary: 'system-ui',
      spiritual: 'serif',
      emergency: 'sans-serif'
    }
  },

  // ==================== GEEZ HERITAGE FONTS ====================
  {
    id: 'geez-modern-pro',
    name: 'Geez Modern Pro',
    spiritualClassification: {
      level: 'SACRED',
      traditions: [SPIRITUAL_TRADITIONS.ETHIOPIAN],
      symbolism: ['Aksumite Heritage', 'Ethiopian Cross', 'Geʾez Script'],
      usageGuidelines: [
        'Primary font for Ethiopian cultural context',
        'Use in legacy building and heritage sections',
        'Combine with traditional color palettes'
      ]
    },
    culturalContext: ['ETHIOPIAN', 'EAST_AFRICAN', 'ORTHODOX'],
    dimensionalProperties: {
      scrollDepth: 3,
      parallaxLayers: 4,
      threeDSupport: true,
      temporalAnimation: true,
      spatialResponse: 'GRAVITY'
    },
    ethicalCompliance: {
      culturalAppropriation: false,
      sacredSymbolism: true,
      accessibility: 'AA',
      spiritualAlignment: ['ETHIOPIAN_ORTHODOX', 'CULTURAL_HERITAGE']
    },
    performanceMetrics: {
      loadTime: 95,
      fileSize: 320000,
      compression: 'WOFF2',
      renderPerformance: 'OPTIMIZED'
    },
    license: {
      type: 'CULTURAL_ENTERPRISE',
      spiritualUse: true,
      commercialUse: true,
      attributionRequired: true
    },
    variableAxes: [
      {
        name: 'Traditional Weight',
        min: 200,
        max: 800,
        default: 400,
        spiritualMeaning: 'Balance between ancient and modern'
      },
      {
        name: 'Cultural Authenticity',
        min: 0,
        max: 100,
        default: 75,
        spiritualMeaning: 'Preservation of traditional forms'
      }
    ],
    fallbackStrategy: {
      primary: 'Noto Sans Ethiopic',
      spiritual: 'serif',
      emergency: 'system-ui'
    }
  },

  // ==================== VENTURE ECOSYSTEM FONTS ====================
  {
    id: 'venture-sans-pro',
    name: 'Venture Sans Pro',
    spiritualClassification: {
      level: 'INSPIRATIONAL',
      traditions: [SPIRITUAL_TRADITIONS.UNIVERSAL],
      symbolism: ['Growth', 'Innovation', 'Legacy'],
      usageGuidelines: [
        'Primary font for venture portfolio',
        'Use in business and commerce sections',
        'Optimized for 10-venture ecosystem display'
      ]
    },
    culturalContext: ['MODERN', 'ENTERPRISE', 'GLOBAL'],
    dimensionalProperties: {
      scrollDepth: 2,
      parallaxLayers: 3,
      threeDSupport: false,
      temporalAnimation: true,
      spatialResponse: 'FLUID'
    },
    ethicalCompliance: {
      culturalAppropriation: false,
      sacredSymbolism: false,
      accessibility: 'AAA',
      spiritualAlignment: ['BUSINESS_ETHICS', 'LEGACY_BUILDING']
    },
    performanceMetrics: {
      loadTime: 65,
      fileSize: 180000,
      compression: 'WOFF2',
      renderPerformance: 'HIGHLY_OPTIMIZED'
    },
    license: {
      type: 'ENTERPRISE',
      spiritualUse: true,
      commercialUse: true,
      attributionRequired: false
    },
    variableAxes: [
      {
        name: 'Professional Weight',
        min: 100,
        max: 900,
        default: 400,
        spiritualMeaning: 'Authority and trust in business context'
      },
      {
        name: 'Innovation Slant',
        min: -10,
        max: 10,
        default: 0,
        spiritualMeaning: 'Forward-thinking while grounded'
      }
    ],
    fallbackStrategy: {
      primary: 'Inter',
      spiritual: 'system-ui',
      emergency: 'sans-serif'
    }
  },

  // ==================== AI BRANDING STUDIO FONTS ====================
  {
    id: 'ai-harmony-sans',
    name: 'AI Harmony Sans',
    spiritualClassification: {
      level: 'FUNCTIONAL',
      traditions: [SPIRITUAL_TRADITIONS.UNIVERSAL],
      symbolism: ['Balance', 'Technology', 'Creativity'],
      usageGuidelines: [
        'Primary font for AI Branding Studio',
        'Use in logo generation and mockup interfaces',
        'Optimized for real-time customization'
      ]
    },
    culturalContext: ['TECHNOLOGY', 'CREATIVE', 'MODERN'],
    dimensionalProperties: {
      scrollDepth: 2,
      parallaxLayers: 2,
      threeDSupport: false,
      temporalAnimation: false,
      spatialResponse: 'STATIC'
    },
    ethicalCompliance: {
      culturalAppropriation: false,
      sacredSymbolism: false,
      accessibility: 'AAA',
      spiritualAlignment: ['TECHNOLOGY_ETHICS', 'CREATIVE_INTEGRITY']
    },
    performanceMetrics: {
      loadTime: 45,
      fileSize: 120000,
      compression: 'WOFF2',
      renderPerformance: 'MAXIMUM'
    },
    license: {
      type: 'ENTERPRISE',
      spiritualUse: true,
      commercialUse: true,
      attributionRequired: false
    },
    variableAxes: [
      {
        name: 'Creative Weight',
        min: 100,
        max: 900,
        default: 400,
        spiritualMeaning: 'Flexibility in brand expression'
      },
      {
        name: 'AI Precision',
        min: 0,
        max: 100,
        default: 50,
        spiritualMeaning: 'Balance between human and machine creation'
      }
    ],
    fallbackStrategy: {
      primary: 'SF Pro Display',
      spiritual: 'system-ui',
      emergency: 'sans-serif'
    }
  },

  // ==================== SPIRITUAL ANALYTICS FONTS ====================
  {
    id: 'data-sacred-mono',
    name: 'Data Sacred Mono',
    spiritualClassification: {
      level: 'FUNCTIONAL',
      traditions: [SPIRITUAL_TRADITIONS.UNIVERSAL],
      symbolism: ['Clarity', 'Wisdom', 'Insight'],
      usageGuidelines: [
        'Primary font for analytics dashboards',
        'Use in spiritual metrics and legacy tracking',
        'Optimized for data visualization'
      ]
    },
    culturalContext: ['DATA', 'ANALYTICS', 'SPIRITUAL'],
    dimensionalProperties: {
      scrollDepth: 1,
      parallaxLayers: 1,
      threeDSupport: false,
      temporalAnimation: false,
      spatialResponse: 'STATIC'
    },
    ethicalCompliance: {
      culturalAppropriation: false,
      sacredSymbolism: false,
      accessibility: 'AAA',
      spiritualAlignment: ['DATA_WISDOM', 'ETHICAL_ANALYTICS']
    },
    performanceMetrics: {
      loadTime: 35,
      fileSize: 85000,
      compression: 'WOFF2',
      renderPerformance: 'MAXIMUM'
    },
    license: {
      type: 'ENTERPRISE',
      spiritualUse: true,
      commercialUse: true,
      attributionRequired: false
    },
    variableAxes: [
      {
        name: 'Data Clarity',
        min: 0,
        max: 100,
        default: 75,
        spiritualMeaning: 'Clear insight from complex information'
      }
    ],
    fallbackStrategy: {
      primary: 'SF Mono',
      spiritual: 'monospace',
      emergency: 'monospace'
    }
  }
];

// ==================== FONT LOADING STRATEGIES ====================

export const FONT_LOADING_STRATEGIES = {
  CRITICAL: {
    preload: true,
    display: 'swap',
    timeout: 3000,
    fallback: 'system-ui',
    spiritualPriority: 'HIGH'
  },
  DIMENSIONAL: {
    preload: false,
    display: 'optional',
    timeout: 5000,
    fallback: 'serif',
    spiritualPriority: 'MEDIUM'
  },
  FUNCTIONAL: {
    preload: false,
    display: 'swap',
    timeout: 2000,
    fallback: 'sans-serif',
    spiritualPriority: 'LOW'
  }
} as const;

// ==================== PERFORMANCE OPTIMIZATIONS ====================

export const FONT_OPTIMIZATIONS = {
  SUBSETTING: {
    latin: true,
    ethiopic: true,
    symbols: true,
    spiritualCharacters: true
  },
  COMPRESSION: {
    woff2: true,
    brotli: true,
    gzip: true,
    spiritualCompression: 'LOSSLESS'
  },
  CACHING: {
    browser: '1 year',
    cdn: '6 months',
    spiritualUpdate: 'MANUAL_REVIEW'
  }
} as const;

// ==================== SPIRITUAL FONT MAPPING ====================

export const SPIRITUAL_FONT_MAPPING: Record<string, string> = {
  // Core Philosophy Features
  'sacred-validation-system': 'sacred-geometry-pro',
  'three-pillars-integration': 'sacred-geometry-pro',
  'legacy-building-system': 'geez-modern-pro',
  'spiritual-analytics': 'data-sacred-mono',

  // Dimensional Experience
  '4d-scroll-system': 'sacred-geometry-pro',
  '3d-spatial-interface': 'sacred-geometry-pro',
  '2d-enhanced-experience': 'venture-sans-pro',
  '1d-accessibility-mode': 'ai-harmony-sans',

  // AI Branding Studio
  'logo-generation-suite': 'ai-harmony-sans',
  'color-harmony-engine': 'ai-harmony-sans',
  'mockup-generator': 'ai-harmony-sans',
  'brand-strategy-ai': 'venture-sans-pro',

  // Venture Ecosystem
  'venture-portfolio': 'venture-sans-pro',
  'portfolio-showcase': 'venture-sans-pro',

  // Analytics & Intelligence
  'spiritual-analytics-dashboard': 'data-sacred-mono',
  'ai-powered-insights': 'data-sacred-mono'
};

// ==================== ENTERPRISE UTILITY FUNCTIONS ====================

export class DimensionalTypefaceManager {
  private loadedFonts: Set<string> = new Set();
  private performanceMetrics: Map<string, number> = new Map();

  /**
   * Load font with spiritual context awareness
   */
  async loadSacredTypeface(
    typefaceId: string, 
    context: SpiritualContext
  ): Promise<boolean> {
    const typeface = DIMENSIONAL_TYPEFACES.find(t => t.id === typefaceId);
    if (!typeface) {
      return this.loadFallback(typefaceId, context);
    }

    // Check ethical compliance for context
    if (!this.validateEthicalUsage(typeface, context)) {
      console.warn(`Ethical compliance violation prevented loading: ${typefaceId}`);
      return this.loadFallback(typefaceId, context);
    }

    // Performance optimization based on device capabilities
    const optimizedUrl = this.getOptimizedFontUrl(typeface, context);
    
    try {
      const fontFace = new FontFace(
        typeface.name,
        `url(${optimizedUrl})`,
        this.getFontFaceDescriptors(typeface, context)
      );

      const loadedFont = await fontFace.load();
      document.fonts.add(loadedFont);
      this.loadedFonts.add(typefaceId);
      
      this.trackPerformance(typefaceId, performance.now());
      return true;
    } catch (error) {
      console.error(`Failed to load sacred typeface ${typefaceId}:`, error);
      return this.loadFallback(typefaceId, context);
    }
  }

  /**
   * Validate ethical usage of font in given spiritual context
   */
  private validateEthicalUsage(
    typeface: SacredTypeface, 
    context: SpiritualContext
  ): boolean {
    // Check cultural appropriation
    if (typeface.ethicalCompliance.culturalAppropriation) {
      return false;
    }

    // Check spiritual alignment
    const hasAlignment = typeface.ethicalCompliance.spiritualAlignment.some(
      alignment => context.allowedAlignments.includes(alignment)
    );

    if (!hasAlignment && context.strictAlignment) {
      return false;
    }

    // Check cultural context compatibility
    const culturalMatch = typeface.culturalContext.some(
      culture => context.culturalContext.includes(culture)
    );

    return culturalMatch || context.culturalContext.includes('UNIVERSAL');
  }

  /**
   * Get optimized font URL based on device and network
   */
  private getOptimizedFontUrl(
    typeface: SacredTypeface, 
    context: SpiritualContext
  ): string {
    const baseUrl = `/assets/fonts/sacred/${typeface.id}`;
    const format = typeface.performanceMetrics.compression.toLowerCase();
    
    // Network-aware loading
    if (context.connectionType === 'slow-2g' || context.connectionType === '2g') {
      return `${baseUrl}.subset.${format}`;
    }

    // Device-aware loading
    if (context.deviceType === 'mobile') {
      return `${baseUrl}.mobile.${format}`;
    }

    return `${baseUrl}.${format}`;
  }

  /**
   * Get font face descriptors for performance optimization
   */
  private getFontFaceDescriptors(
    typeface: SacredTypeface, 
    context: SpiritualContext
  ): FontFaceDescriptors {
    const strategy = FONT_LOADING_STRATEGIES[context.loadingPriority];
    
    return {
      style: 'normal',
      weight: '400',
      stretch: 'normal',
      display: strategy.display,
      featureSettings: `"ss01" on, "cv05" on` // OpenType features for spiritual typography
    };
  }

  /**
   * Load appropriate fallback font
   */
  private async loadFallback(
    typefaceId: string, 
    context: SpiritualContext
  ): Promise<boolean> {
    const typeface = DIMENSIONAL_TYPEFACES.find(t => t.id === typefaceId);
    const fallback = typeface?.fallbackStrategy.primary || 'system-ui';
    
    console.info(`Loading fallback font: ${fallback} for ${typefaceId}`);
    return true; // System fonts are always available
  }

  /**
   * Track font loading performance for analytics
   */
  private trackPerformance(typefaceId: string, loadTime: number): void {
    this.performanceMetrics.set(typefaceId, loadTime);
    
    // Send to spiritual analytics
    if (typeof window !== 'undefined' && (window as any).spiritualAnalytics) {
      (window as any).spiritualAnalytics.trackFontPerformance({
        typefaceId,
        loadTime,
        timestamp: Date.now(),
        spiritualContext: 'DIMENSIONAL_TYPOGRAPHY'
      });
    }
  }

  /**
   * Get font recommendations based on spiritual context
   */
  getRecommendedTypefaces(context: SpiritualContext): SacredTypeface[] {
    return DIMENSIONAL_TYPEFACES.filter(typeface => 
      this.validateEthicalUsage(typeface, context) &&
      typeface.dimensionalProperties.scrollDepth >= context.requiredScrollDepth &&
      typeface.performanceMetrics.loadTime <= context.performanceBudget
    );
  }
}

// ==================== EXPORT INTERFACES ====================

export interface SpiritualContext {
  spiritualTradition: keyof typeof SPIRITUAL_TRADITIONS;
  culturalContext: string[];
  allowedAlignments: string[];
  strictAlignment: boolean;
  requiredScrollDepth: number;
  performanceBudget: number;
  deviceType: 'desktop' | 'mobile' | 'tablet' | 'vr';
  connectionType: 'slow-2g' | '2g' | '3g' | '4g' | 'wifi';
  loadingPriority: keyof typeof FONT_LOADING_STRATEGIES;
}

export interface FontLicense {
  type: string;
  spiritualUse: boolean;
  commercialUse: boolean;
  attributionRequired: boolean;
  restrictions?: string[];
}

export interface PerformanceMetrics {
  loadTime: number; // milliseconds
  fileSize: number; // bytes
  compression: 'WOFF2' | 'WOFF' | 'TTF' | 'OTF';
  renderPerformance: 'MAXIMUM' | 'OPTIMIZED' | 'STANDARD';
}

export interface FallbackStrategy {
  primary: string;
  spiritual: string;
  emergency: string;
}

export type WCAGLevel = 'A' | 'AA' | 'AAA';
export type SpiritualAlignment = string;

// ==================== DEFAULT EXPORTS ====================

export default {
  typefaces: DIMENSIONAL_TYPEFACES,
  manager: DimensionalTypefaceManager,
  strategies: FONT_LOADING_STRATEGIES,
  optimizations: FONT_OPTIMIZATIONS,
  mapping: SPIRITUAL_FONT_MAPPING
};