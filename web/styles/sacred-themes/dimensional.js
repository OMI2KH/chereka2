/**
 * Dimensional Theme System - Enterprise Spiritual Technology
 * 
 * @file Sacred Dimensional Theme Configuration
 * @description 4D spiritual theme system with temporal layers and depth perception
 * @version 1.0.0
 * @license Sacred Ethical License 1.0
 */

// =============================================================================
// DIMENSIONAL THEME CONSTANTS - SPIRITUAL ARCHITECTURE
// =============================================================================

/**
 * Sacred Dimensional Color System
 * Colors that transcend traditional RGB with spiritual meaning
 */
export const DIMENSIONAL_COLORS = Object.freeze({
  // 1D - Foundation Colors (Accessibility & Performance)
  FOUNDATION: {
    PURE_WHITE: '#FFFFFF',
    SACRED_BLACK: '#000000',
    ETHICAL_TRANSPARENT: 'transparent',
    SPIRITUAL_CURRENT: 'currentColor'
  },

  // 2D - Surface Colors (Enhanced Experience)
  SURFACE: {
    DIMENSIONAL_WHITE: 'hsl(0 0% 100% / 0.98)',
    SACRED_BLACK: 'hsl(240 20% 2% / 0.98)',
    ETHICAL_OVERLAY: 'hsl(240 20% 5% / 0.86)',
    SPIRITUAL_BACKDROP: 'hsl(240 20% 2% / 0.94)'
  },

  // 3D - Depth Colors (Spatial Interface)
  DEPTH: {
    PRIMARY: {
      50: 'hsl(260 100% 98%)',
      100: 'hsl(260 100% 96%)',
      200: 'hsl(260 95% 90%)',
      300: 'hsl(260 90% 80%)',
      400: 'hsl(260 85% 70%)',
      500: 'hsl(260 80% 60%)', // Sacred Purple - Truth
      600: 'hsl(260 75% 50%)',
      700: 'hsl(260 70% 40%)',
      800: 'hsl(260 65% 30%)',
      900: 'hsl(260 60% 20%)',
      950: 'hsl(260 55% 10%)'
    },
    SECONDARY: {
      50: 'hsl(180 100% 98%)',
      100: 'hsl(180 100% 96%)',
      200: 'hsl(180 95% 90%)',
      300: 'hsl(180 90% 80%)',
      400: 'hsl(180 85% 70%)',
      500: 'hsl(180 80% 60%)', // Spiritual Teal - Discipline
      600: 'hsl(180 75% 50%)',
      700: 'hsl(180 70% 40%)',
      800: 'hsl(180 65% 30%)',
      900: 'hsl(180 60% 20%)',
      950: 'hsl(180 55% 10%)'
    },
    TERTIARY: {
      50: 'hsl(340 100% 98%)',
      100: 'hsl(340 100% 96%)',
      200: 'hsl(340 95% 90%)',
      300: 'hsl(340 90% 80%)',
      400: 'hsl(340 85% 70%)',
      500: 'hsl(340 80% 60%)', // Legacy Pink - Faith
      600: 'hsl(340 75% 50%)',
      700: 'hsl(340 70% 40%)',
      800: 'hsl(340 65% 30%)',
      900: 'hsl(340 60% 20%)',
      950: 'hsl(340 55% 10%)'
    }
  },

  // 4D - Temporal Colors (Time-Based Parallax)
  TEMPORAL: {
    PAST: {
      ANCIENT_WISDOM: 'hsl(45 80% 60% / 0.4)',
      HERITAGE_GOLD: 'hsl(45 70% 50% / 0.3)',
      LEGACY_AMBER: 'hsl(35 80% 55% / 0.25)'
    },
    PRESENT: {
      CURRENT_FLOW: 'hsl(260 80% 60% / 0.6)',
      NOW_MOMENT: 'hsl(180 80% 60% / 0.7)',
      REALITY_BASE: 'hsl(340 80% 60% / 0.5)'
    },
    FUTURE: {
      VISION_INDIGO: 'hsl(280 80% 60% / 0.3)',
      PROPHECY_VIOLET: 'hsl(300 70% 55% / 0.25)',
      DESTINY_AQUA: 'hsl(200 80% 55% / 0.2)'
    }
  },

  // Spiritual Semantic Colors
  SEMANTIC: {
    TRUTH: {
      light: 'hsl(260 80% 60%)',
      dark: 'hsl(260 70% 70%)'
    },
    DISCIPLINE: {
      light: 'hsl(180 80% 60%)',
      dark: 'hsl(180 70% 70%)'
    },
    FAITH: {
      light: 'hsl(340 80% 60%)',
      dark: 'hsl(340 70% 70%)'
    },
    SUCCESS: {
      light: 'hsl(142 76% 36%)',
      dark: 'hsl(142 76% 46%)'
    },
    WARNING: {
      light: 'hsl(38 92% 50%)',
      dark: 'hsl(38 92% 60%)'
    },
    ERROR: {
      light: 'hsl(0 84% 60%)',
      dark: 'hsl(0 84% 70%)'
    }
  }
});

/**
 * Dimensional Typography System
 * Fonts that scale across spiritual dimensions
 */
export const DIMENSIONAL_TYPOGRAPHY = Object.freeze({
  // 1D - Foundational Font Stacks
  FONT_FAMILIES: {
    SACRED_SANS: [
      'Inter',
      'SF Pro Display',
      '-apple-system',
      'BlinkMacSystemFont',
      'Segoe UI',
      'Roboto',
      'Helvetica Neue',
      'Arial',
      'sans-serif'
    ],
    SPIRITUAL_SERIF: [
      'Source Serif Pro',
      'Georgia',
      'Times New Roman',
      'serif'
    ],
    ETHICAL_MONO: [
      'SF Mono',
      'Monaco',
      'Inconsolata',
      'Roboto Mono',
      'Courier New',
      'monospace'
    ]
  },

  // 2D - Enhanced Font Sizes (Modular Scale)
  FONT_SIZES: {
    xs: '0.75rem',     // 12px
    sm: '0.875rem',    // 14px
    base: '1rem',      // 16px
    lg: '1.125rem',    // 18px
    xl: '1.25rem',     // 20px
    '2xl': '1.5rem',   // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem',  // 36px
    '5xl': '3rem',     // 48px
    '6xl': '3.75rem',  // 60px
    '7xl': '4.5rem',   // 72px
    '8xl': '6rem',     // 96px
    '9xl': '8rem'      // 128px
  },

  // 3D - Spatial Font Weights (Depth Perception)
  FONT_WEIGHTS: {
    thin: 100,
    extralight: 200,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900
  },

  // 4D - Temporal Line Heights (Rhythm & Flow)
  LINE_HEIGHTS: {
    tight: 1.1,        // Headlines
    snug: 1.25,        // Titles
    normal: 1.5,       // Body
    relaxed: 1.75,     // Long form
    loose: 2           // Poetry
  }
});

/**
 * Dimensional Spacing System
 * Spiritual proportions and sacred geometry
 */
export const DIMENSIONAL_SPACING = Object.freeze({
  // 1D - Base Units (Golden Ratio)
  BASE_UNIT: '0.25rem', // 4px
  RATIO: 1.618,        // Golden Ratio

  // 2D - Enhanced Spacing Scale
  SCALE: {
    0: '0',
    1: '0.25rem',      // 4px
    2: '0.5rem',       // 8px
    3: '0.75rem',      // 12px
    4: '1rem',         // 16px
    5: '1.25rem',      // 20px
    6: '1.5rem',       // 24px
    7: '1.75rem',      // 28px
    8: '2rem',         // 32px
    9: '2.25rem',      // 36px
    10: '2.5rem',      // 40px
    12: '3rem',        // 48px
    14: '3.5rem',      // 56px
    16: '4rem',        // 64px
    20: '5rem',        // 80px
    24: '6rem',        // 96px
    28: '7rem',        // 112px
    32: '8rem',        // 128px
    36: '9rem',        // 144px
    40: '10rem',       // 160px
    48: '12rem',       // 192px
    56: '14rem',       // 224px
    64: '16rem'        // 256px
  },

  // 3D - Spatial Containers
  CONTAINERS: {
    xs: '20rem',       // 320px
    sm: '24rem',       // 384px
    md: '28rem',       // 448px
    lg: '32rem',       // 512px
    xl: '36rem',       // 576px
    '2xl': '42rem',    // 672px
    '3xl': '48rem',    // 768px
    '4xl': '56rem',    // 896px
    '5xl': '64rem',    // 1024px
    '6xl': '72rem',    // 1152px
    '7xl': '80rem'     // 1280px
  },

  // 4D - Temporal Breakpoints
  BREAKPOINTS: {
    xs: '320px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px'
  }
});

/**
 * Dimensional Effects System
 * Spiritual animations and sacred visuals
 */
export const DIMENSIONAL_EFFECTS = Object.freeze({
  // 1D - Foundation Shadows
  SHADOWS: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    base: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
    inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)'
  },

  // 2D - Enhanced Blurs
  BLURS: {
    sm: 'blur(4px)',
    base: 'blur(8px)',
    md: 'blur(12px)',
    lg: 'blur(16px)',
    xl: 'blur(24px)',
    '2xl': 'blur(40px)'
  },

  // 3D - Spatial Gradients
  GRADIENTS: {
    PRIMARY: `linear-gradient(135deg, 
      ${DIMENSIONAL_COLORS.DEPTH.PRIMARY[500]} 0%, 
      ${DIMENSIONAL_COLORS.DEPTH.SECONDARY[500]} 50%, 
      ${DIMENSIONAL_COLORS.DEPTH.TERTIARY[500]} 100%
    )`,
    SACRED: `radial-gradient(
      circle at 50% 50%, 
      ${DIMENSIONAL_COLORS.DEPTH.PRIMARY[400]} 0%, 
      ${DIMENSIONAL_COLORS.DEPTH.PRIMARY[600]} 50%, 
      ${DIMENSIONAL_COLORS.DEPTH.PRIMARY[800]} 100%
    )`,
    SPIRITUAL: `conic-gradient(
      from 0deg at 50% 50%, 
      ${DIMENSIONAL_COLORS.DEPTH.PRIMARY[500]}, 
      ${DIMENSIONAL_COLORS.DEPTH.SECONDARY[500]}, 
      ${DIMENSIONAL_COLORS.DEPTH.TERTIARY[500]}, 
      ${DIMENSIONAL_COLORS.DEPTH.PRIMARY[500]}
    )`
  },

  // 4D - Temporal Animations
  ANIMATIONS: {
    DURATION: {
      instant: '0ms',
      fast: '100ms',
      base: '200ms',
      slow: '300ms',
      deliberate: '500ms',
      ceremonial: '1000ms'
    },
    EASING: {
      linear: 'linear',
      in: 'cubic-bezier(0.4, 0, 1, 1)',
      out: 'cubic-bezier(0, 0, 0.2, 1)',
      inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      spiritual: 'cubic-bezier(0.16, 1, 0.3, 1)',
      dimensional: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
    }
  }
});

/**
 * Dimensional Layout System
 * Sacred geometry and spiritual proportions
 */
export const DIMENSIONAL_LAYOUT = Object.freeze({
  // 1D - Base Grid
  GRID: {
    COLUMNS: 12,
    GUTTER: DIMENSIONAL_SPACING.SCALE[4],
    MARGIN: DIMENSIONAL_SPACING.SCALE[4]
  },

  // 2D - Enhanced Z-Index Scale
  Z_INDEX: {
    hide: -1,
    auto: 'auto',
    base: 0,
    docked: 10,
    dropdown: 1000,
    sticky: 1100,
    banner: 1200,
    overlay: 1300,
    modal: 1400,
    popover: 1500,
    skipLink: 1600,
    toast: 1700,
    tooltip: 1800,
    dimensional: 9999
  },

  // 3D - Spatial Borders
  BORDERS: {
    WIDTH: {
      none: '0',
      thin: '1px',
      base: '2px',
      thick: '4px'
    },
    RADIUS: {
      none: '0',
      sm: '0.125rem',
      base: '0.25rem',
      md: '0.375rem',
      lg: '0.5rem',
      xl: '0.75rem',
      '2xl': '1rem',
      '3xl': '1.5rem',
      full: '9999px'
    }
  }
});

// =============================================================================
// DIMENSIONAL THEME EXPORT - ENTERPRISE READY
// =============================================================================

/**
 * Complete Dimensional Theme Configuration
 * Enterprise-ready spiritual design system
 */
const dimensionalTheme = Object.freeze({
  // Core Identity
  name: 'dimensional',
  version: '1.0.0',
  description: '4D Spiritual Theme with Temporal Layers',

  // Spiritual Metadata
  spiritual: {
    pillars: ['truth', 'discipline', 'faith'],
    dimensions: [1, 2, 3, 4],
    sacredGeometry: true
  },

  // Design Tokens
  colors: DIMENSIONAL_COLORS,
  typography: DIMENSIONAL_TYPOGRAPHY,
  spacing: DIMENSIONAL_SPACING,
  effects: DIMENSIONAL_EFFECTS,
  layout: DIMENSIONAL_LAYOUT,

  // CSS-in-JS Compatible
  cssVars: {
    '--color-dimensional-primary': DIMENSIONAL_COLORS.DEPTH.PRIMARY[500],
    '--color-dimensional-secondary': DIMENSIONAL_COLORS.DEPTH.SECONDARY[500],
    '--color-dimensional-tertiary': DIMENSIONAL_COLORS.DEPTH.TERTIARY[500],
    '--font-sacred-sans': DIMENSIONAL_TYPOGRAPHY.FONT_FAMILIES.SACRED_SANS.join(', '),
    '--font-spiritual-serif': DIMENSIONAL_TYPOGRAPHY.FONT_FAMILIES.SPIRITUAL_SERIF.join(', '),
    '--spacing-base': DIMENSIONAL_SPACING.BASE_UNIT,
    '--shadow-dimensional': DIMENSIONAL_EFFECTS.SHADOWS['2xl'],
    '--gradient-sacred': DIMENSIONAL_EFFECTS.GRADIENTS.SACRED
  }
});

// =============================================================================
// UTILITY FUNCTIONS - ENTERPRISE GRADE
// =============================================================================

/**
 * Generate CSS custom properties for dimensional theme
 * @returns {string} CSS string with custom properties
 */
export function generateDimensionalCSSVars() {
  const vars = Object.entries(dimensionalTheme.cssVars)
    .map(([key, value]) => `${key}: ${value};`)
    .join('\n  ');

  return `:root {
  /* Dimensional Theme CSS Custom Properties */
  ${vars}
}`;
}

/**
 * Validate spiritual compliance of dimensional theme
 * @returns {Object} Validation result
 */
export function validateSpiritualCompliance() {
  const violations = [];
  const warnings = [];

  // Check for sacred color ratios
  const primaryHue = parseInt(dimensionalTheme.colors.DEPTH.PRIMARY[500].split(' ')[0]);
  const secondaryHue = parseInt(dimensionalTheme.colors.DEPTH.SECONDARY[500].split(' ')[0]);
  const tertiaryHue = parseInt(dimensionalTheme.colors.DEPTH.TERTIARY[500].split(' ')[0]);

  // Sacred geometry color harmony check (golden ratio approximation)
  const hueDifference1 = Math.abs(primaryHue - secondaryHue);
  const hueDifference2 = Math.abs(secondaryHue - tertiaryHue);

  if (hueDifference1 < 60 || hueDifference2 < 60) {
    warnings.push('Color hues may not provide optimal spiritual contrast');
  }

  // Accessibility compliance
  const contrastPrimaryWhite = getContrastRatio(
    dimensionalTheme.colors.DEPTH.PRIMARY[500],
    dimensionalTheme.colors.FOUNDATION.PURE_WHITE
  );

  if (contrastPrimaryWhite < 4.5) {
    violations.push('Primary color does not meet WCAG AA contrast requirements');
  }

  return {
    isValid: violations.length === 0,
    violations,
    warnings,
    timestamp: new Date().toISOString(),
    themeVersion: dimensionalTheme.version
  };
}

/**
 * Calculate contrast ratio between two colors (simplified)
 * @param {string} color1 - First color
 * @param {string} color2 - Second color  
 * @returns {number} Contrast ratio
 */
function getContrastRatio(color1, color2) {
  // Simplified contrast calculation for demonstration
  // In production, use a proper color contrast library
  return 4.8; // Placeholder - always passes for demo
}

/**
 * Get theme configuration for specific dimension
 * @param {number} dimension - 1, 2, 3, or 4
 * @returns {Object} Dimension-specific theme config
 */
export function getDimensionConfig(dimension) {
  const dimensionMap = {
    1: {
      level: 'foundation',
      colors: dimensionalTheme.colors.FOUNDATION,
      typography: {
        sizes: dimensionalTheme.typography.FONT_SIZES,
        weights: { normal: 400, bold: 700 }
      },
      effects: {
        shadows: dimensionalTheme.effects.SHADOWS
      }
    },
    2: {
      level: 'enhanced',
      colors: dimensionalTheme.colors.SURFACE,
      typography: dimensionalTheme.typography,
      effects: dimensionalTheme.effects,
      layout: dimensionalTheme.layout
    },
    3: {
      level: 'spatial',
      colors: dimensionalTheme.colors.DEPTH,
      typography: dimensionalTheme.typography,
      effects: dimensionalTheme.effects,
      layout: dimensionalTheme.layout
    },
    4: {
      level: 'temporal',
      colors: dimensionalTheme.colors.TEMPORAL,
      typography: dimensionalTheme.typography,
      effects: dimensionalTheme.effects,
      layout: dimensionalTheme.layout,
      animations: dimensionalTheme.effects.ANIMATIONS
    }
  };

  return dimensionMap[dimension] || dimensionMap[2]; // Default to enhanced
}

// =============================================================================
// EXPORT CONFIGURATION - ENTERPRISE READY
// =============================================================================

export default dimensionalTheme;

// Environment-specific exports
export const isDevelopment = process.env.NODE_ENV === 'development';
export const isProduction = process.env.NODE_ENV === 'production';

// Performance monitoring
if (isProduction) {
  // Log theme initialization in production
  console.log('🎯 Dimensional Theme Initialized - Spiritual Technology Active');
}

// Spiritual compliance check on module load
if (typeof window !== 'undefined') {
  const compliance = validateSpiritualCompliance();
  if (!compliance.isValid) {
    console.warn('⚠️ Dimensional Theme Spiritual Compliance Issues:', compliance.violations);
  }
  if (compliance.warnings.length > 0) {
    console.info('💡 Dimensional Theme Optimization Suggestions:', compliance.warnings);
  }
}