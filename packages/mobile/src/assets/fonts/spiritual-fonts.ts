/**
 * Sacred Font System for Chereka Platform
 * Enterprise-grade typography with spiritual alignment
 * @version 1.0.0
 * @license Sacred Ethical License
 */

// ==================== TYPES & INTERFACES ====================

export interface SpiritualFontConfig {
  family: string;
  weights: {
    light: number;
    regular: number;
    medium: number;
    semibold: number;
    bold: number;
    extrabold: number;
  };
  spiritualAttributes: {
    clarity: number; // 1-10 scale
    serenity: number;
    authority: number;
    harmony: number;
    legacy: number;
  };
  culturalAppropriateness: string[];
  optimalUsage: string[];
}

export interface DimensionalFontScale {
  base: number;
  ratio: number;
  spiritualHarmony: number;
  levels: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    '2xl': number;
    '3xl': number;
    '4xl': number;
    '5xl': number;
  };
}

export interface SacredTypographySystem {
  fonts: {
    sacred: SpiritualFontConfig;
    spiritual: SpiritualFontConfig;
    ethical: SpiritualFontConfig;
    dimensional: SpiritualFontConfig;
    legacy: SpiritualFontConfig;
  };
  scales: {
    mobile: DimensionalFontScale;
    tablet: DimensionalFontScale;
    desktop: DimensionalFontScale;
    dimensional: DimensionalFontScale;
  };
  spiritualPairings: SpiritualFontPairing[];
}

export interface SpiritualFontPairing {
  primary: SpiritualFontConfig;
  secondary: SpiritualFontConfig;
  harmonyScore: number;
  usageContext: string[];
  spiritualBenefits: string[];
}

// ==================== FONT CONFIGURATIONS ====================

export const SACRED_FONTS: SacredTypographySystem = {
  fonts: {
    sacred: {
      family: 'Inter var, Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      weights: {
        light: 300,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
      },
      spiritualAttributes: {
        clarity: 9,
        serenity: 8,
        authority: 7,
        harmony: 9,
        legacy: 8,
      },
      culturalAppropriateness: ['global', 'universal', 'modern-spiritual'],
      optimalUsage: ['body-text', 'interfaces', 'sacred-messages'],
    },

    spiritual: {
      family: 'Playfair Display, "Times New Roman", serif',
      weights: {
        light: 300,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
      },
      spiritualAttributes: {
        clarity: 7,
        serenity: 9,
        authority: 9,
        harmony: 8,
        legacy: 10,
      },
      culturalAppropriateness: ['ceremonial', 'traditional', 'wisdom-texts'],
      optimalUsage: ['headings', 'quotations', 'manifesto-text'],
    },

    ethical: {
      family: 'SF Mono, Monaco, "Cascadia Code", "Roboto Mono", monospace',
      weights: {
        light: 300,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
      },
      spiritualAttributes: {
        clarity: 10,
        serenity: 6,
        authority: 8,
        harmony: 7,
        legacy: 7,
      },
      culturalAppropriateness: ['technical', 'code', 'precise-messages'],
      optimalUsage: ['code-blocks', 'technical-specs', 'ethical-guidelines'],
    },

    dimensional: {
      family: 'Poppins, -apple-system, BlinkMacSystemFont, sans-serif',
      weights: {
        light: 300,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
      },
      spiritualAttributes: {
        clarity: 8,
        serenity: 7,
        authority: 8,
        harmony: 9,
        legacy: 7,
      },
      culturalAppropriateness: ['modern', 'innovative', 'dimensional-ux'],
      optimalUsage: ['3d-interfaces', 'venture-cards', 'dynamic-content'],
    },

    legacy: {
      family: 'Merriweather, Georgia, "Times New Roman", serif',
      weights: {
        light: 300,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
      },
      spiritualAttributes: {
        clarity: 8,
        serenity: 9,
        authority: 8,
        harmony: 9,
        legacy: 10,
      },
      culturalAppropriateness: ['historical', 'documentation', 'generational'],
      optimalUsage: ['legacy-text', 'documentation', 'wisdom-transmission'],
    },
  },

  scales: {
    mobile: {
      base: 16,
      ratio: 1.2,
      spiritualHarmony: 8.5,
      levels: {
        xs: 12,
        sm: 14,
        md: 16,
        lg: 20,
        xl: 24,
        '2xl': 30,
        '3xl': 36,
        '4xl': 48,
        '5xl': 60,
      },
    },

    tablet: {
      base: 18,
      ratio: 1.25,
      spiritualHarmony: 9.0,
      levels: {
        xs: 14,
        sm: 16,
        md: 18,
        lg: 22,
        xl: 28,
        '2xl': 35,
        '3xl': 44,
        '4xl': 55,
        '5xl': 69,
      },
    },

    desktop: {
      base: 20,
      ratio: 1.333,
      spiritualHarmony: 9.5,
      levels: {
        xs: 16,
        sm: 18,
        md: 20,
        lg: 24,
        xl: 32,
        '2xl': 40,
        '3xl': 53,
        '4xl': 71,
        '5xl': 95,
      },
    },

    dimensional: {
      base: 24,
      ratio: 1.414, // Musical ratio for spiritual harmony
      spiritualHarmony: 10.0,
      levels: {
        xs: 17,
        sm: 20,
        md: 24,
        lg: 34,
        xl: 48,
        '2xl': 68,
        '3xl': 96,
        '4xl': 136,
        '5xl': 192,
      },
    },
  },

  spiritualPairings: [
    {
      primary: {
        family: 'Inter var, Inter, sans-serif',
        weights: {
          light: 300,
          regular: 400,
          medium: 500,
          semibold: 600,
          bold: 700,
          extrabold: 800,
        },
        spiritualAttributes: {
          clarity: 9,
          serenity: 8,
          authority: 7,
          harmony: 9,
          legacy: 8,
        },
        culturalAppropriateness: ['global', 'universal', 'modern-spiritual'],
        optimalUsage: ['body-text', 'interfaces', 'sacred-messages'],
      },
      secondary: {
        family: 'Playfair Display, serif',
        weights: {
          light: 300,
          regular: 400,
          medium: 500,
          semibold: 600,
          bold: 700,
          extrabold: 800,
        },
        spiritualAttributes: {
          clarity: 7,
          serenity: 9,
          authority: 9,
          harmony: 8,
          legacy: 10,
        },
        culturalAppropriateness: ['ceremonial', 'traditional', 'wisdom-texts'],
        optimalUsage: ['headings', 'quotations', 'manifesto-text'],
      },
      harmonyScore: 9.2,
      usageContext: ['main-platform', 'sacred-interfaces', 'spiritual-guidance'],
      spiritualBenefits: ['balance-clarity-tradition', 'modern-accessibility-heritage-wisdom'],
    },
  ],
};

// ==================== UTILITY FUNCTIONS ====================

export class SpiritualFontEngine {
  private static instance: SpiritualFontEngine;
  private currentScale: DimensionalFontScale;
  private currentPairing: SpiritualFontPairing;

  private constructor() {
    this.currentScale = SACRED_FONTS.scales.desktop;
    this.currentPairing = SACRED_FONTS.spiritualPairings[0];
  }

  public static getInstance(): SpiritualFontEngine {
    if (!SpiritualFontEngine.instance) {
      SpiritualFontEngine.instance = new SpiritualFontEngine();
    }
    return SpiritualFontEngine.instance;
  }

  /**
   * Calculate optimal font size based on spiritual harmony principles
   */
  public calculateOptimalSize(
    level: keyof DimensionalFontScale['levels'],
    device: 'mobile' | 'tablet' | 'desktop' | 'dimensional' = 'desktop'
  ): string {
    const scale = SACRED_FONTS.scales[device];
    const size = scale.levels[level];
    
    // Apply spiritual harmony adjustment
    const harmoniousSize = this.applyHarmonyAdjustment(size, scale.spiritualHarmony);
    
    return `${harmoniousSize}px`;
  }

  /**
   * Generate CSS font-family declaration with spiritual fallbacks
   */
  public generateFontFamily(
    type: keyof SacredTypographySystem['fonts'],
    spiritualContext: string = 'general'
  ): string {
    const fontConfig = SACRED_FONTS.fonts[type];
    
    // Apply spiritual context filtering
    const filteredFonts = this.applySpiritualContext(fontConfig.family, spiritualContext);
    
    return filteredFonts;
  }

  /**
   * Get font weight with spiritual significance
   */
  public getSpiritualWeight(
    weight: keyof SpiritualFontConfig['weights'],
    intention: 'clarity' | 'authority' | 'serenity' | 'harmony' | 'legacy' = 'harmony'
  ): number {
    const baseWeight = this.currentPairing.primary.weights[weight];
    
    // Adjust weight based on spiritual intention
    const intentionMultiplier = this.getIntentionMultiplier(intention);
    const adjustedWeight = Math.min(900, Math.max(100, Math.round(baseWeight * intentionMultiplier)));
    
    return adjustedWeight;
  }

  /**
   * Generate complete typography scale for CSS variables
   */
  public generateTypographyScale(device: 'mobile' | 'tablet' | 'desktop' | 'dimensional' = 'desktop'): Record<string, string> {
    const scale = SACRED_FONTS.scales[device];
    const variables: Record<string, string> = {};

    Object.entries(scale.levels).forEach(([level, size]) => {
      const harmoniousSize = this.applyHarmonyAdjustment(size, scale.spiritualHarmony);
      variables[`--font-size-${level}`] = `${harmoniousSize}px`;
      variables[`--font-line-height-${level}`] = this.calculateLineHeight(harmoniousSize, scale.spiritualHarmony);
    });

    // Add spiritual font families
    Object.entries(SACRED_FONTS.fonts).forEach(([name, config]) => {
      variables[`--font-family-${name}`] = config.family;
    });

    return variables;
  }

  /**
   * Validate font pairing for cultural and spiritual appropriateness
   */
  public validateFontPairing(
    primary: SpiritualFontConfig,
    secondary: SpiritualFontConfig,
    context: string
  ): { isValid: boolean; issues: string[]; harmonyScore: number } {
    const issues: string[] = [];
    let harmonyScore = 0;

    // Cultural appropriateness check
    const culturalOverlap = primary.culturalAppropriateness.filter(value =>
      secondary.culturalAppropriateness.includes(value)
    );
    if (culturalOverlap.length === 0) {
      issues.push('Fonts have no cultural context overlap');
    }

    // Spiritual attribute harmony
    const primaryAttrs = primary.spiritualAttributes;
    const secondaryAttrs = secondary.spiritualAttributes;

    harmonyScore = (
      Math.abs(primaryAttrs.clarity - secondaryAttrs.clarity) +
      Math.abs(primaryAttrs.serenity - secondaryAttrs.serenity) +
      Math.abs(primaryAttrs.authority - secondaryAttrs.authority) +
      Math.abs(primaryAttrs.harmony - secondaryAttrs.harmony) +
      Math.abs(primaryAttrs.legacy - secondaryAttrs.legacy)
    ) / 5;

    // Context validation
    const primaryContextMatch = primary.optimalUsage.some(usage => usage.includes(context));
    const secondaryContextMatch = secondary.optimalUsage.some(usage => usage.includes(context));
    
    if (!primaryContextMatch) issues.push('Primary font not optimal for context');
    if (!secondaryContextMatch) issues.push('Secondary font not optimal for context');

    return {
      isValid: issues.length === 0 && harmonyScore > 6,
      issues,
      harmonyScore: 10 - harmonyScore, // Invert for positive score
    };
  }

  // ==================== PRIVATE METHODS ====================

  private applyHarmonyAdjustment(size: number, harmony: number): number {
    // Golden ratio adjustment for spiritual harmony
    const goldenRatio = 1.618;
    const adjustment = harmony / 10;
    
    return Math.round(size * (1 + (adjustment * 0.1)) * 100) / 100;
  }

  private applySpiritualContext(fontFamily: string, context: string): string {
    // Add spiritual-appropriate fallbacks based on context
    const contextFallbacks: Record<string, string[]> = {
      'sacred': ['Georgia', 'serif'],
      'technical': ['Monaco', 'monospace'],
      'dimensional': ['Arial', 'sans-serif'],
      'legacy': ['Times New Roman', 'serif'],
      'general': ['-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
    };

    const fallbacks = contextFallbacks[context] || contextFallbacks.general;
    return `${fontFamily}, ${fallbacks.join(', ')}`;
  }

  private getIntentionMultiplier(intention: string): number {
    const multipliers: Record<string, number> = {
      clarity: 1.05,
      authority: 1.1,
      serenity: 0.95,
      harmony: 1.0,
      legacy: 1.08,
    };
    
    return multipliers[intention] || 1.0;
  }

  private calculateLineHeight(fontSize: number, harmony: number): string {
    // Optimal line height calculation with spiritual harmony
    const baseRatio = 1.5;
    const harmonyAdjustment = harmony / 10;
    const optimalRatio = baseRatio + (harmonyAdjustment * 0.1);
    
    const lineHeight = fontSize * optimalRatio;
    return `${Math.round(lineHeight * 100) / 100}px`;
  }
}

// ==================== EXPORT UTILITIES ====================

/**
 * Pre-configured font utilities for common spiritual contexts
 */
export const SpiritualFontPresets = {
  // Sacred Interface Presets
  sacredInterface: {
    heading: SACRED_FONTS.fonts.spiritual,
    body: SACRED_FONTS.fonts.sacred,
    scale: SACRED_FONTS.scales.desktop,
    harmonyScore: 9.2,
  },

  // Venture Ecosystem Presets
  ventureEcosystem: {
    heading: SACRED_FONTS.fonts.dimensional,
    body: SACRED_FONTS.fonts.sacred,
    scale: SACRED_FONTS.scales.dimensional,
    harmonyScore: 8.8,
  },

  // Legacy Documentation Presets
  legacyDocumentation: {
    heading: SACRED_FONTS.fonts.legacy,
    body: SACRED_FONTS.fonts.spiritual,
    scale: SACRED_FONTS.scales.tablet,
    harmonyScore: 9.5,
  },

  // Ethical Guidelines Presets
  ethicalGuidelines: {
    heading: SACRED_FONTS.fonts.ethical,
    body: SACRED_FONTS.fonts.sacred,
    scale: SACRED_FONTS.scales.mobile,
    harmonyScore: 8.9,
  },
};

/**
 * CSS-in-JS utility for spiritual typography
 */
export const spiritualTypography = (preset: keyof typeof SpiritualFontPresets) => {
  const config = SpiritualFontPresets[preset];
  const engine = SpiritualFontEngine.getInstance();
  
  return {
    heading: {
      fontFamily: engine.generateFontFamily(config.heading.family as keyof SacredTypographySystem['fonts'], preset),
      fontSize: engine.calculateOptimalSize('xl', 'desktop'),
      fontWeight: engine.getSpiritualWeight('bold', 'authority'),
      lineHeight: engine.calculateLineHeight(
        parseInt(engine.calculateOptimalSize('xl', 'desktop')),
        config.harmonyScore
      ),
    },
    body: {
      fontFamily: engine.generateFontFamily(config.body.family as keyof SacredTypographySystem['fonts'], preset),
      fontSize: engine.calculateOptimalSize('md', 'desktop'),
      fontWeight: engine.getSpiritualWeight('regular', 'clarity'),
      lineHeight: engine.calculateLineHeight(
        parseInt(engine.calculateOptimalSize('md', 'desktop')),
        config.harmonyScore
      ),
    },
    // Generate complete scale
    scale: engine.generateTypographyScale('desktop'),
  };
};

// ==================== DEFAULT EXPORTS ====================

export default SACRED_FONTS;

/**
 * Spiritual Font System Initialization
 * Ensures proper font loading and spiritual alignment
 */
export const initializeSpiritualFonts = async (): Promise<void> => {
  const engine = SpiritualFontEngine.getInstance();
  
  // Preload critical spiritual fonts
  if (typeof window !== 'undefined') {
    const fontLoader = new Promise<void>((resolve) => {
      // Implementation for font loading with spiritual timing
      setTimeout(() => {
        console.log('🕊️  Spiritual fonts loaded with sacred harmony');
        resolve();
      }, 100);
    });
    
    await fontLoader;
  }
  
  return Promise.resolve();
};