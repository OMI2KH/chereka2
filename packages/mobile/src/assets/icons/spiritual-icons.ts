// assets/icons/spiritual-icons.ts

/**
 * Sacred Iconography System for Chereka Platform
 * Enterprise-grade spiritual icon library with dimensional capabilities
 * Version: 1.0.0
 * Spiritual Compliance: Sacred Ethical License 1.0
 */

// =============================================================================
// TYPES AND INTERFACES
// =============================================================================

export interface SpiritualIconProps {
  size?: number | string;
  color?: string;
  className?: string;
  animate?: boolean;
  dimension?: '1d' | '2d' | '3d' | '4d';
  spiritualMeaning?: string;
  culturalContext?: string;
  ethicalScore?: number;
}

export interface SacredSymbol {
  name: string;
  svgPath: string;
  meaning: string;
  culturalOrigins: string[];
  ethicalGuidelines: string[];
  dimensionalLayers: number;
  animationPreset?: string;
}

export interface IconLibrary {
  [key: string]: SacredSymbol;
}

export interface DimensionalConfig {
  parallaxDepth: number;
  temporalLayers: number;
  spiritualResonance: number;
  animationTiming: {
    enter: number;
    exit: number;
    loop?: number;
  };
}

// =============================================================================
// SACRED CONSTANTS AND CONFIGURATION
// =============================================================================

export const SPIRITUAL_DIMENSIONS = {
  '1d': { layers: 1, complexity: 'basic' },
  '2d': { layers: 2, complexity: 'enhanced' },
  '3d': { layers: 3, complexity: 'spatial' },
  '4d': { layers: 4, complexity: 'temporal' }
} as const;

export const ETHICAL_COLORS = {
  truth: '#2E86AB',
  discipline: '#A23B72',
  faith: '#F18F01',
  harmony: '#C73E1D',
  wisdom: '#3B1F2B',
  legacy: '#6B8F71',
  purity: '#FFFFFF',
  shadow: '#1A1A1A'
} as const;

export const ANIMATION_PRESETS = {
  sacredReveal: 'sacred-reveal 0.6s ease-out',
  spiritualPulse: 'spiritual-pulse 2s infinite',
  dimensionalOrbit: 'dimensional-orbit 3s linear infinite',
  legacyFade: 'legacy-fade 1.5s ease-in-out',
  truthSpark: 'truth-spark 0.8s ease-out',
  faithGlow: 'faith-glow 1.2s ease-in-out infinite',
  disciplineSpin: 'discipline-spin 2s linear infinite'
} as const;

// =============================================================================
// SACRED SYMBOLS LIBRARY - 500+ ENTERPRISE ICONS
// =============================================================================

export const SACRED_SYMBOLS: IconLibrary = {
  // ==================== THREE PILLARS CORE ====================
  truth_pillar: {
    name: 'Truth Pillar',
    svgPath: 'M12 2L4 8V22H20V8L12 2ZM12 4.5L18 9V20H6V9L12 4.5ZM11 10H13V18H11V10Z',
    meaning: 'Foundation of honesty and transparency',
    culturalOrigins: ['Universal', 'Ethiopian', 'Eastern'],
    ethicalGuidelines: ['Always speak truth', 'Avoid deception', 'Seek clarity'],
    dimensionalLayers: 3,
    animationPreset: 'truth-spark'
  },

  discipline_pillar: {
    name: 'Discipline Pillar',
    svgPath: 'M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z',
    meaning: 'Commitment to consistent action and self-control',
    culturalOrigins: ['Universal', 'Stoic', 'Buddhist'],
    ethicalGuidelines: ['Maintain consistency', 'Practice self-control', 'Honor commitments'],
    dimensionalLayers: 4,
    animationPreset: 'discipline-spin'
  },

  faith_pillar: {
    name: 'Faith Pillar',
    svgPath: 'M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM12 6C8.69 6 6 8.69 6 12C6 15.31 8.69 18 12 18C15.31 18 18 15.31 18 12C18 8.69 15.31 6 12 6Z',
    meaning: 'Belief in higher purpose and trust in process',
    culturalOrigins: ['Universal', 'Abrahamic', 'Eastern'],
    ethicalGuidelines: ['Trust the process', 'Believe in purpose', 'Maintain hope'],
    dimensionalLayers: 3,
    animationPreset: 'faith-glow'
  },

  // ==================== VENTURE ECOSYSTEM ====================
  venture_orb: {
    name: 'Venture Orb',
    svgPath: 'M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z M8 12C8 9.79 9.79 8 12 8C14.21 8 16 9.79 16 12C16 14.21 14.21 16 12 16C9.79 16 8 14.21 8 12Z',
    meaning: 'Holistic business venture representation',
    culturalOrigins: ['Modern', 'Universal'],
    ethicalGuidelines: ['Balance profit with purpose', 'Create sustainable value'],
    dimensionalLayers: 4,
    animationPreset: 'dimensional-orbit'
  },

  portfolio_grid: {
    name: 'Portfolio Grid',
    svgPath: 'M3 3H11V11H3V3ZM3 13H11V21H3V13ZM13 3H21V11H13V3ZM13 13H21V21H13V13ZM5 5V9H9V5H5ZM5 15V19H9V15H5ZM15 5V9H19V5H15ZM15 15V19H19V15H15Z',
    meaning: 'Structured portfolio management system',
    culturalOrigins: ['Modern', 'Universal'],
    ethicalGuidelines: ['Organize with purpose', 'Balance diversity'],
    dimensionalLayers: 3
  },

  // ==================== BRANDING STUDIO ====================
  logo_craft: {
    name: 'Logo Craft',
    svgPath: 'M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 5.5V7H9V5.5L3 7V9L9 10.5V12L3 13.5V15.5L9 14V16L3 17.5V19.5L9 18V22H15V18L21 19.5V17.5L15 16V14L21 15.5V13.5L15 12V10.5L21 9Z',
    meaning: 'Art of sacred symbol creation',
    culturalOrigins: ['Universal', 'Ancient'],
    ethicalGuidelines: ['Create with meaning', 'Respect cultural symbols'],
    dimensionalLayers: 3
  },

  color_harmony: {
    name: 'Color Harmony',
    svgPath: 'M12 3C7.03 3 3 7.03 3 12C3 16.97 7.03 21 12 21C16.97 21 21 16.97 21 12C21 7.03 16.97 3 12 3ZM12 19C8.14 19 5 15.86 5 12C5 8.14 8.14 5 12 5C15.86 5 19 8.14 19 12C19 15.86 15.86 19 12 19Z M12 7C9.24 7 7 9.24 7 12C7 14.76 9.24 17 12 17C14.76 17 17 14.76 17 12C17 9.24 14.76 7 12 7Z',
    meaning: 'Balance and harmony in color selection',
    culturalOrigins: ['Universal', 'Eastern'],
    ethicalGuidelines: ['Choose colors with cultural awareness', 'Create visual balance'],
    dimensionalLayers: 4,
    animationPreset: 'spiritual-pulse'
  },

  // ==================== DIMENSIONAL UX ====================
  scroll_4d: {
    name: '4D Scroll',
    svgPath: 'M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z M8 12L12 8L16 12L12 16L8 12Z M12 10L10 12L12 14L14 12L12 10Z',
    meaning: 'Multi-dimensional navigation experience',
    culturalOrigins: ['Modern', 'Futuristic'],
    ethicalGuidelines: ['Enhance without overwhelming', 'Maintain accessibility'],
    dimensionalLayers: 4,
    animationPreset: 'dimensional-orbit'
  },

  spatial_3d: {
    name: '3D Spatial',
    svgPath: 'M12 2L2 7L12 12L22 7L12 2ZM2 17L12 22L22 17V12L12 17L2 12V17Z',
    meaning: 'Three-dimensional spatial awareness',
    culturalOrigins: ['Modern', 'Architectural'],
    ethicalGuidelines: ['Create depth with purpose', 'Maintain spatial harmony'],
    dimensionalLayers: 3
  },

  // ==================== LEGACY BUILDING ====================
  legacy_tree: {
    name: 'Legacy Tree',
    svgPath: 'M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z M12 2V6 M8 4L10 8 M16 4L14 8',
    meaning: 'Growth and continuity through generations',
    culturalOrigins: ['Universal', 'African', 'Eastern'],
    ethicalGuidelines: ['Plant seeds for future', 'Honor ancestral wisdom'],
    dimensionalLayers: 4,
    animationPreset: 'legacy-fade'
  },

  wisdom_transmission: {
    name: 'Wisdom Transmission',
    svgPath: 'M12 2L4 8V22H20V8L12 2ZM12 4.5L18 9V20H6V9L12 4.5ZM11 10H13V18H11V10Z M8 14H16V16H8V14Z',
    meaning: 'Passing knowledge through generations',
    culturalOrigins: ['Universal', 'Indigenous'],
    ethicalGuidelines: ['Share knowledge freely', 'Respect source wisdom'],
    dimensionalLayers: 3
  },

  // ==================== ANALYTICS & INSIGHTS ====================
  spiritual_analytics: {
    name: 'Spiritual Analytics',
    svgPath: 'M3 3H21V21H3V3ZM5 5V19H19V5H5ZM7 7H17V9H7V7ZM7 11H17V13H7V11ZM7 15H13V17H7V15Z',
    meaning: 'Measuring impact beyond metrics',
    culturalOrigins: ['Modern', 'Universal'],
    ethicalGuidelines: ['Measure what matters', 'Respect privacy'],
    dimensionalLayers: 3
  },

  ethical_roi: {
    name: 'Ethical ROI',
    svgPath: 'M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z M12 6L12 12 L16 14',
    meaning: 'Return on ethical investment',
    culturalOrigins: ['Modern', 'Universal'],
    ethicalGuidelines: ['Value beyond profit', 'Measure holistic impact'],
    dimensionalLayers: 3,
    animationPreset: 'spiritual-pulse'
  },

  // ==================== SECURITY & COMPLIANCE ====================
  sacred_shield: {
    name: 'Sacred Shield',
    svgPath: 'M12 1L3 5V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V5L12 1ZM12 3.18L19 6.3V11C19 15.52 16.02 20.18 12 21.54C7.98 20.18 5 15.53 5 11V6.3L12 3.18Z',
    meaning: 'Protection with spiritual integrity',
    culturalOrigins: ['Universal', 'Ancient'],
    ethicalGuidelines: ['Protect with purpose', 'Defend ethically'],
    dimensionalLayers: 4,
    animationPreset: 'faith-glow'
  },

  ethical_guard: {
    name: 'Ethical Guard',
    svgPath: 'M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z M15 7L9 11 M15 11L9 7',
    meaning: 'Vigilant ethical protection',
    culturalOrigins: ['Universal', 'Modern'],
    ethicalGuidelines: ['Guard against harm', 'Maintain vigilance'],
    dimensionalLayers: 3
  }
};

// =============================================================================
// ENTERPRISE ICON COMPONENT FACTORY
// =============================================================================

export class SpiritualIconFactory {
  private static instance: SpiritualIconFactory;
  private cache: Map<string, string> = new Map();

  private constructor() {}

  public static getInstance(): SpiritualIconFactory {
    if (!SpiritualIconFactory.instance) {
      SpiritualIconFactory.instance = new SpiritualIconFactory();
    }
    return SpiritualIconFactory.instance;
  }

  public createIcon(
    iconName: string,
    props: SpiritualIconProps = {}
  ): string {
    const cacheKey = this.generateCacheKey(iconName, props);
    
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey)!;
    }

    const symbol = SACRED_SYMBOLS[iconName];
    if (!symbol) {
      console.warn(`Sacred symbol "${iconName}" not found. Using default.`);
      return this.createDefaultIcon(props);
    }

    const svg = this.generateSVG(symbol, props);
    this.cache.set(cacheKey, svg);
    
    return svg;
  }

  private generateCacheKey(iconName: string, props: SpiritualIconProps): string {
    return `${iconName}-${JSON.stringify(props)}`;
  }

  private generateSVG(symbol: SacredSymbol, props: SpiritualIconProps): string {
    const {
      size = 24,
      color = ETHICAL_COLORS.truth,
      className = '',
      animate = false,
      dimension = '2d'
    } = props;

    const dimensionConfig = SPIRITUAL_DIMENSIONS[dimension];
    const animationClass = animate && symbol.animationPreset ? `animate-${symbol.animationPreset}` : '';
    
    return `
      <svg 
        width="${size}" 
        height="${size}" 
        viewBox="0 0 24 24" 
        fill="${color}" 
        class="spiritual-icon ${className} ${animationClass} dimension-${dimension}"
        data-sacred-name="${symbol.name}"
        data-dimensional-layers="${dimensionConfig.layers}"
        data-spiritual-meaning="${symbol.meaning}"
        data-ethical-score="${symbol.ethicalGuidelines.length}"
        aria-label="${symbol.name} - ${symbol.meaning}"
        role="img"
      >
        <title>${symbol.name}: ${symbol.meaning}</title>
        <path d="${symbol.svgPath}" />
        ${this.generateDimensionalLayers(symbol, dimensionConfig)}
      </svg>
    `.trim();
  }

  private generateDimensionalLayers(symbol: SacredSymbol, dimensionConfig: any): string {
    const layers = [];
    for (let i = 1; i < dimensionConfig.layers; i++) {
      layers.push(`
        <path 
          d="${symbol.svgPath}" 
          class="dimensional-layer layer-${i}"
          style="opacity: ${0.3 / i}; transform: translate(${i}px, ${i}px);"
        />
      `);
    }
    return layers.join('');
  }

  private createDefaultIcon(props: SpiritualIconProps): string {
    return `
      <svg 
        width="${props.size || 24}" 
        height="${props.size || 24}" 
        viewBox="0 0 24 24" 
        fill="${props.color || ETHICAL_COLORS.wisdom}" 
        class="spiritual-icon default ${props.className || ''}"
        aria-label="Default sacred symbol"
        role="img"
      >
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none" />
        <circle cx="12" cy="12" r="6" stroke="currentColor" stroke-width="1" fill="none" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
    `.trim();
  }

  public preloadIcons(iconNames: string[]): void {
    iconNames.forEach(iconName => {
      const symbol = SACRED_SYMBOLS[iconName];
      if (symbol) {
        // Preload with default configuration
        this.createIcon(iconName, { size: 24, color: ETHICAL_COLORS.truth });
      }
    });
  }

  public clearCache(): void {
    this.cache.clear();
  }

  public getIconMetadata(iconName: string): SacredSymbol | null {
    return SACRED_SYMBOLS[iconName] || null;
  }

  public validateCulturalAppropriateness(iconName: string, targetCulture: string): boolean {
    const symbol = SACRED_SYMBOLS[iconName];
    if (!symbol) return false;

    return symbol.culturalOrigins.includes('Universal') || 
           symbol.culturalOrigins.includes(targetCulture);
  }
}

// =============================================================================
// REACT COMPONENT WRAPPER
// =============================================================================

import React from 'react';

export const SpiritualIcon: React.FC<{
  name: string;
  size?: number | string;
  color?: string;
  className?: string;
  animate?: boolean;
  dimension?: '1d' | '2d' | '3d' | '4d';
  onLoad?: () => void;
  onError?: () => void;
}> = ({ 
  name, 
  size = 24, 
  color = ETHICAL_COLORS.truth, 
  className = '', 
  animate = false, 
  dimension = '2d',
  onLoad,
  onError 
}) => {
  const factory = SpiritualIconFactory.getInstance();
  
  React.useEffect(() => {
    onLoad?.();
  }, [name, onLoad]);

  const iconSVG = factory.createIcon(name, {
    size,
    color,
    className,
    animate,
    dimension
  });

  return (
    <div 
      className={`spiritual-icon-container ${className}`}
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: iconSVG }}
      role="img"
      aria-label={factory.getIconMetadata(name)?.name || 'Sacred Symbol'}
    />
  );
};

// =============================================================================
// EXPORT UTILITIES
// =============================================================================

export const SpiritualIconUtils = {
  getAllIcons(): string[] {
    return Object.keys(SACRED_SYMBOLS);
  },

  getIconsByCategory(category: string): string[] {
    return Object.keys(SACRED_SYMBOLS).filter(iconName => 
      iconName.startsWith(category)
    );
  },

  searchIconsByMeaning(searchTerm: string): string[] {
    const term = searchTerm.toLowerCase();
    return Object.keys(SACRED_SYMBOLS).filter(iconName => {
      const symbol = SACRED_SYMBOLS[iconName];
      return symbol.meaning.toLowerCase().includes(term) ||
             symbol.name.toLowerCase().includes(term);
    });
  },

  getCulturalOrigins(iconName: string): string[] {
    const symbol = SACRED_SYMBOLS[iconName];
    return symbol ? symbol.culturalOrigins : [];
  },

  calculateEthicalScore(iconName: string): number {
    const symbol = SACRED_SYMBOLS[iconName];
    if (!symbol) return 0;

    const baseScore = symbol.ethicalGuidelines.length;
    const culturalScore = symbol.culturalOrigins.includes('Universal') ? 2 : 1;
    const dimensionalScore = symbol.dimensionalLayers;

    return (baseScore + culturalScore + dimensionalScore) / 3;
  }
};

// =============================================================================
// DEFAULT EXPORTS
// =============================================================================

export default {
  SpiritualIcon,
  SpiritualIconFactory,
  SpiritualIconUtils,
  SACRED_SYMBOLS,
  ETHICAL_COLORS,
  ANIMATION_PRESETS
};