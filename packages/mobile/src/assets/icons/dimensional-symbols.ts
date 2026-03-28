/**
 * Chereka Platform - Dimensional Symbols System
 * Enterprise-Grade Spiritual Iconography for 4D Navigation
 * 
 * @version 2.0.0
 * @category Spiritual Architecture
 * @component DimensionalSymbols
 */

// ==================== ENTERPRISE CONFIGURATION ====================

export interface DimensionalSymbolConfig {
  readonly id: string;
  readonly name: string;
  readonly spiritualMeaning: string;
  readonly dimensionalLevel: 1 | 2 | 3 | 4;
  readonly culturalContext: CulturalContext[];
  readonly ethicalConstraints: EthicalConstraint[];
  readonly animationProperties: AnimationConfig;
  readonly accessibility: AccessibilityConfig;
}

export interface CulturalContext {
  readonly region: string;
  readonly meaning: string;
  readonly appropriateUsage: string[];
  readonly prohibitedUsage: string[];
}

export interface EthicalConstraint {
  readonly type: 'SPIRITUAL' | 'CULTURAL' | 'TECHNICAL';
  readonly rule: string;
  readonly severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

export interface AnimationConfig {
  readonly duration: number;
  readonly easing: string;
  readonly dimensionalDepth: number;
  readonly spiritualResonance: number;
}

export interface AccessibilityConfig {
  readonly ariaLabel: string;
  readonly screenReaderDescription: string;
  readonly keyboardNavigable: boolean;
  readonly reducedMotionAlternative: string;
}

// ==================== SACRED GEOMETRY CONSTANTS ====================

export const SACRED_GEOMETRY = {
  GOLDEN_RATIO: 1.61803398875,
  SACRED_ANGLE: 137.5, // Golden angle in degrees
  SPIRITUAL_SCALE: [1, 1.618, 2.618, 4.236], // Fibonacci-based scaling
  DIMENSIONAL_DEPTHS: {
    D1: 0.1,  // Flat, accessible
    D2: 0.5,  // Standard depth
    D3: 1.0,  // Enhanced depth
    D4: 2.0   // Full dimensional experience
  }
} as const;

// ==================== CORE DIMENSIONAL SYMBOLS ====================

export const DIMENSIONAL_SYMBOLS: Readonly<Record<string, DimensionalSymbolConfig>> = {
  // ==================== 4D NAVIGATION SYMBOLS ====================
  VENTURE_ORB: {
    id: 'venture-orb',
    name: 'Venture Navigation Orb',
    spiritualMeaning: 'Represents the interconnected nature of business ventures and spiritual purpose',
    dimensionalLevel: 4,
    culturalContext: [
      {
        region: 'GLOBAL',
        meaning: 'Universal symbol of wholeness and infinite possibilities',
        appropriateUsage: ['Venture navigation', 'Portfolio management', 'Ecosystem visualization'],
        prohibitedUsage: ['Religious contexts', 'Political symbolism', 'Exclusive groups']
      },
      {
        region: 'ETHIOPIA',
        meaning: 'Modern interpretation of traditional circular motifs representing community',
        appropriateUsage: ['Business ventures', 'Community projects', 'Cultural enterprises'],
        prohibitedUsage: ['Sacred rituals', 'Traditional ceremonies without context']
      }
    ],
    ethicalConstraints: [
      {
        type: 'SPIRITUAL',
        rule: 'Must maintain balanced proportions representing ethical business practices',
        severity: 'HIGH'
      },
      {
        type: 'CULTURAL',
        rule: 'Should not mimic specific religious mandalas without proper context',
        severity: 'MEDIUM'
      }
    ],
    animationProperties: {
      duration: 1500,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      dimensionalDepth: SACRED_GEOMETRY.DIMENSIONAL_DEPTHS.D4,
      spiritualResonance: 0.9
    },
    accessibility: {
      ariaLabel: 'Venture navigation orb - interactive 4D navigation element',
      screenReaderDescription: 'A dimensional orb that represents your business ventures. Use arrow keys to navigate between ventures.',
      keyboardNavigable: true,
      reducedMotionAlternative: 'venture-orb-2d'
    }
  },

  SPIRAL_SCROLL: {
    id: 'spiral-scroll',
    name: 'Golden Spiral Scroll',
    spiritualMeaning: 'Embodies the Fibonacci sequence and natural growth patterns in business and life',
    dimensionalLevel: 4,
    culturalContext: [
      {
        region: 'GLOBAL',
        meaning: 'Universal symbol of evolution, growth, and natural progression',
        appropriateUsage: ['Scroll navigation', 'Content progression', 'Growth visualization'],
        prohibitedUsage: ['Forced progression', 'Manipulative patterns', 'Rapid unexpected movement']
      }
    ],
    ethicalConstraints: [
      {
        type: 'SPIRITUAL',
        rule: 'Must follow natural growth patterns, never forced or artificial progression',
        severity: 'HIGH'
      },
      {
        type: 'TECHNICAL',
        rule: 'Must respect reduced motion preferences and provide alternatives',
        severity: 'CRITICAL'
      }
    ],
    animationProperties: {
      duration: 2000,
      easing: 'cubic-bezier(0.19, 1, 0.22, 1)',
      dimensionalDepth: SACRED_GEOMETRY.DIMENSIONAL_DEPTHS.D4,
      spiritualResonance: 0.85
    },
    accessibility: {
      ariaLabel: 'Golden spiral scroll navigation',
      screenReaderDescription: 'A spiral-based navigation system following natural growth patterns. Tab through sections in logical order.',
      keyboardNavigable: true,
      reducedMotionAlternative: 'linear-scroll'
    }
  },

  // ==================== 3D SPATIAL INTERFACE SYMBOLS ====================
  PORTFOLIO_CUBE: {
    id: 'portfolio-cube',
    name: 'Portfolio Visualization Cube',
    spiritualMeaning: 'Represents the multifaceted nature of creative work and business ventures',
    dimensionalLevel: 3,
    culturalContext: [
      {
        region: 'GLOBAL',
        meaning: 'Symbol of structure, foundation, and comprehensive understanding',
        appropriateUsage: ['Portfolio display', 'Project organization', 'Skill visualization'],
        prohibitedUsage: ['Rigid thinking', 'Limited perspectives', 'Boxed-in concepts']
      }
    ],
    ethicalConstraints: [
      {
        type: 'SPIRITUAL',
        rule: 'Should represent flexibility within structure, not rigid confinement',
        severity: 'MEDIUM'
      }
    ],
    animationProperties: {
      duration: 1200,
      easing: 'cubic-bezier(0.165, 0.84, 0.44, 1)',
      dimensionalDepth: SACRED_GEOMETRY.DIMENSIONAL_DEPTHS.D3,
      spiritualResonance: 0.7
    },
    accessibility: {
      ariaLabel: '3D portfolio visualization cube',
      screenReaderDescription: 'Interactive 3D cube displaying portfolio items. Each face represents a different project category.',
      keyboardNavigable: true,
      reducedMotionAlternative: 'portfolio-grid'
    }
  },

  ECOSYSTEM_SPHERE: {
    id: 'ecosystem-sphere',
    name: 'Venture Ecosystem Sphere',
    spiritualMeaning: 'Symbolizes the interconnected web of business ventures and their spiritual impact',
    dimensionalLevel: 3,
    culturalContext: [
      {
        region: 'GLOBAL',
        meaning: 'Universal representation of networks, connections, and holistic systems',
        appropriateUsage: ['Venture relationships', 'Network visualization', 'System mapping'],
        prohibitedUsage: ['Isolation symbolism', 'Exclusionary networks', 'Manipulative connections']
      }
    ],
    ethicalConstraints: [
      {
        type: 'SPIRITUAL',
        rule: 'Must emphasize positive connections and mutual growth, not exploitation',
        severity: 'HIGH'
      }
    ],
    animationProperties: {
      duration: 1800,
      easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
      dimensionalDepth: SACRED_GEOMETRY.DIMENSIONAL_DEPTHS.D3,
      spiritualResonance: 0.8
    },
    accessibility: {
      ariaLabel: 'Venture ecosystem sphere',
      screenReaderDescription: 'A spherical visualization of your business ecosystem. Use arrow keys to explore connections between ventures.',
      keyboardNavigable: true,
      reducedMotionAlternative: 'ecosystem-map'
    }
  },

  // ==================== 2D ENHANCED EXPERIENCE SYMBOLS ====================
  SACRED_GATEWAY: {
    id: 'sacred-gateway',
    name: 'Sacred Transition Gateway',
    spiritualMeaning: 'Represents transitions between spiritual states and business dimensions',
    dimensionalLevel: 2,
    culturalContext: [
      {
        region: 'GLOBAL',
        meaning: 'Universal symbol of transition, opportunity, and new beginnings',
        appropriateUsage: ['Section transitions', 'State changes', 'Progressive disclosure'],
        prohibitedUsage: ['Forced transitions', 'Unexpected changes', 'Manipulative funnels']
      },
      {
        region: 'ETHIOPIA',
        meaning: 'Modern interpretation of traditional gateway motifs',
        appropriateUsage: ['Business transitions', 'Project phases', 'Growth stages'],
        prohibitedUsage: ['Sacred temple gates imitation', 'Religious ceremony replication']
      }
    ],
    ethicalConstraints: [
      {
        type: 'CULTURAL',
        rule: 'Should not directly copy traditional religious gateways without context',
        severity: 'MEDIUM'
      }
    ],
    animationProperties: {
      duration: 800,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      dimensionalDepth: SACRED_GEOMETRY.DIMENSIONAL_DEPTHS.D2,
      spiritualResonance: 0.6
    },
    accessibility: {
      ariaLabel: 'Sacred transition gateway',
      screenReaderDescription: 'Animated gateway indicating transition between sections. Announces upcoming content changes.',
      keyboardNavigable: true,
      reducedMotionAlternative: 'section-divider'
    }
  },

  HARMONY_WAVE: {
    id: 'harmony-wave',
    name: 'Color Harmony Wave',
    spiritualMeaning: 'Represents the flow of creative energy and brand harmony',
    dimensionalLevel: 2,
    culturalContext: [
      {
        region: 'GLOBAL',
        meaning: 'Universal symbol of flow, rhythm, and balanced energy',
        appropriateUsage: ['Color transitions', 'Brand energy', 'Creative flow'],
        prohibitedUsage: ['Chaotic patterns', 'Discordant movements', 'Unsettling rhythms']
      }
    ],
    ethicalConstraints: [
      {
        type: 'SPIRITUAL',
        rule: 'Must maintain visual harmony and never cause discomfort',
        severity: 'MEDIUM'
      }
    ],
    animationProperties: {
      duration: 1000,
      easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      dimensionalDepth: SACRED_GEOMETRY.DIMENSIONAL_DEPTHS.D2,
      spiritualResonance: 0.5
    },
    accessibility: {
      ariaLabel: 'Color harmony wave animation',
      screenReaderDescription: 'Flowing wave pattern representing brand color harmony. Decorative element.',
      keyboardNavigable: false,
      reducedMotionAlternative: 'color-blocks'
    }
  },

  // ==================== 1D ACCESSIBILITY SYMBOLS ====================
  ETHICAL_COMPASS: {
    id: 'ethical-compass',
    name: 'Spiritual Navigation Compass',
    spiritualMeaning: 'Guides users with moral direction and ethical decision making',
    dimensionalLevel: 1,
    culturalContext: [
      {
        region: 'GLOBAL',
        meaning: 'Universal symbol of guidance, direction, and moral certainty',
        appropriateUsage: ['Navigation aids', 'Decision points', 'Ethical guidance'],
        prohibitedUsage: ['Manipulative direction', 'Forced paths', 'Deceptive guidance']
      }
    ],
    ethicalConstraints: [
      {
        type: 'SPIRITUAL',
        rule: 'Must always point toward ethical choices and transparent outcomes',
        severity: 'CRITICAL'
      }
    ],
    animationProperties: {
      duration: 500,
      easing: 'linear',
      dimensionalDepth: SACRED_GEOMETRY.DIMENSIONAL_DEPTHS.D1,
      spiritualResonance: 0.95
    },
    accessibility: {
      ariaLabel: 'Ethical navigation compass',
      screenReaderDescription: 'Compass symbol indicating navigation and ethical direction. Always points toward transparent choices.',
      keyboardNavigable: true,
      reducedMotionAlternative: 'direction-arrow'
    }
  },

  LEGACY_SEED: {
    id: 'legacy-seed',
    name: 'Generational Legacy Seed',
    spiritualMeaning: 'Represents the beginning of long-term impact and multi-generational value',
    dimensionalLevel: 1,
    culturalContext: [
      {
        region: 'GLOBAL',
        meaning: 'Universal symbol of potential, growth, and future legacy',
        appropriateUsage: ['New ventures', 'Legacy projects', 'Long-term planning'],
        prohibitedUsage: ['Quick fixes', 'Short-term thinking', 'Exploitative projects']
      }
    ],
    ethicalConstraints: [
      {
        type: 'SPIRITUAL',
        rule: 'Must only represent ethically sound and sustainable initiatives',
        severity: 'HIGH'
      }
    ],
    animationProperties: {
      duration: 300,
      easing: 'ease-out',
      dimensionalDepth: SACRED_GEOMETRY.DIMENSIONAL_DEPTHS.D1,
      spiritualResonance: 0.8
    },
    accessibility: {
      ariaLabel: 'Legacy seed symbol',
      screenReaderDescription: 'Seed symbol representing the start of a long-term legacy project.',
      keyboardNavigable: true,
      reducedMotionAlternative: 'legacy-badge'
    }
  }
} as const;

// ==================== ENTERPRISE SYMBOL MANAGEMENT ====================

export class DimensionalSymbolsManager {
  private static instance: DimensionalSymbolsManager;
  private readonly symbolCache: Map<string, DimensionalSymbolConfig> = new Map();
  private readonly culturalSensitivity: Set<string> = new Set();

  private constructor() {
    this.initializeSymbolCache();
    this.initializeCulturalSensitivity();
  }

  public static getInstance(): DimensionalSymbolsManager {
    if (!DimensionalSymbolsManager.instance) {
      DimensionalSymbolsManager.instance = new DimensionalSymbolsManager();
    }
    return DimensionalSymbolsManager.instance;
  }

  private initializeSymbolCache(): void {
    Object.values(DIMENSIONAL_SYMBOLS).forEach(symbol => {
      this.symbolCache.set(symbol.id, symbol);
    });
  }

  private initializeCulturalSensitivity(): void {
    // Regions with specific cultural requirements
    this.culturalSensitivity.add('ETHIOPIA');
    this.culturalSensitivity.add('MIDDLE_EAST');
    this.culturalSensitivity.add('SOUTH_ASIA');
    this.culturalSensitivity.add('EAST_ASIA');
  }

  public getSymbol(id: string): DimensionalSymbolConfig | null {
    const symbol = this.symbolCache.get(id);
    if (!symbol) {
      console.warn(`[DimensionalSymbols] Symbol not found: ${id}`);
      return null;
    }
    return symbol;
  }

  public validateCulturalAppropriateness(
    symbolId: string, 
    targetRegion: string
  ): { valid: boolean; issues: string[] } {
    const symbol = this.getSymbol(symbolId);
    if (!symbol) {
      return { valid: false, issues: ['Symbol not found'] };
    }

    const issues: string[] = [];
    const culturalContext = symbol.culturalContext.find(ctx => 
      ctx.region === targetRegion || ctx.region === 'GLOBAL'
    );

    if (!culturalContext) {
      issues.push(`No cultural context defined for region: ${targetRegion}`);
    }

    if (this.culturalSensitivity.has(targetRegion)) {
      const highSeverityConstraints = symbol.ethicalConstraints.filter(
        constraint => constraint.severity === 'HIGH' || constraint.severity === 'CRITICAL'
      );
      
      if (highSeverityConstraints.length > 0) {
        issues.push(`High-severity ethical constraints require review for region: ${targetRegion}`);
      }
    }

    return {
      valid: issues.length === 0,
      issues
    };
  }

  public getSymbolsByDimensionalLevel(level: 1 | 2 | 3 | 4): DimensionalSymbolConfig[] {
    return Object.values(DIMENSIONAL_SYMBOLS).filter(
      symbol => symbol.dimensionalLevel === level
    );
  }

  public getAccessibleAlternative(symbolId: string): string {
    const symbol = this.getSymbol(symbolId);
    return symbol?.accessibility.reducedMotionAlternative || 'fallback-symbol';
  }

  public generateSVGPath(symbolId: string, size: number = 24): string {
    const symbol = this.getSymbol(symbolId);
    if (!symbol) return '';

    // Sacred geometry-based SVG path generation
    switch (symbolId) {
      case 'venture-orb':
        return this.generateVentureOrbPath(size);
      case 'spiral-scroll':
        return this.generateSpiralScrollPath(size);
      case 'portfolio-cube':
        return this.generatePortfolioCubePath(size);
      case 'ethical-compass':
        return this.generateEthicalCompassPath(size);
      default:
        return this.generateFallbackPath(size);
    }
  }

  private generateVentureOrbPath(size: number): string {
    const center = size / 2;
    const radius = size * 0.4;
    const innerRadius = radius * 0.6;
    
    return `
      M ${center} ${center - radius}
      A ${radius} ${radius} 0 1 1 ${center} ${center + radius}
      A ${radius} ${radius} 0 1 1 ${center} ${center - radius}
      Z
      M ${center} ${center - innerRadius}
      A ${innerRadius} ${innerRadius} 0 1 0 ${center} ${center + innerRadius}
      A ${innerRadius} ${innerRadius} 0 1 0 ${center} ${center - innerRadius}
      Z
    `.replace(/\s+/g, ' ').trim();
  }

  private generateSpiralScrollPath(size: number): string {
    const center = size / 2;
    const segments = 8;
    const maxRadius = size * 0.4;
    let path = `M ${center} ${center}`;
    
    for (let i = 0; i < segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      const radius = (maxRadius * i) / segments;
      const x = center + Math.cos(angle) * radius;
      const y = center + Math.sin(angle) * radius;
      path += ` L ${x} ${y}`;
    }
    
    return path;
  }

  private generatePortfolioCubePath(size: number): string {
    const center = size / 2;
    const side = size * 0.3;
    
    return `
      M ${center - side} ${center - side}
      L ${center + side} ${center - side}
      L ${center + side} ${center + side}
      L ${center - side} ${center + side}
      Z
    `.replace(/\s+/g, ' ').trim();
  }

  private generateEthicalCompassPath(size: number): string {
    const center = size / 2;
    const radius = size * 0.4;
    
    return `
      M ${center} ${center - radius}
      L ${center - radius * 0.3} ${center + radius * 0.3}
      L ${center} ${center}
      L ${center + radius * 0.3} ${center + radius * 0.3}
      Z
      M ${center - radius * 0.1} ${center}
      L ${center + radius * 0.1} ${center}
      M ${center} ${center - radius * 0.1}
      L ${center} ${center + radius * 0.1}
    `.replace(/\s+/g, ' ').trim();
  }

  private generateFallbackPath(size: number): string {
    const center = size / 2;
    const radius = size * 0.4;
    
    return `
      M ${center} ${center - radius}
      A ${radius} ${radius} 0 1 1 ${center} ${center + radius}
      A ${radius} ${radius} 0 1 1 ${center} ${center - radius}
      Z
    `.replace(/\s+/g, ' ').trim();
  }
}

// ==================== EXPORT UTILITIES ====================

export const getDimensionalSymbol = (id: string): DimensionalSymbolConfig | null => 
  DimensionalSymbolsManager.getInstance().getSymbol(id);

export const validateSymbolForRegion = (symbolId: string, region: string) =>
  DimensionalSymbolsManager.getInstance().validateCulturalAppropriateness(symbolId, region);

export const getSymbolSVG = (symbolId: string, size: number = 24): string =>
  DimensionalSymbolsManager.getInstance().generateSVGPath(symbolId, size);

export const getAccessibilityConfig = (symbolId: string) => {
  const symbol = getDimensionalSymbol(symbolId);
  return symbol?.accessibility || null;
};

// ==================== TYPE EXPORTS ====================

export type DimensionalSymbolID = keyof typeof DIMENSIONAL_SYMBOLS;
export type SpiritualResonanceLevel = 0.1 | 0.3 | 0.5 | 0.7 | 0.9;
export type CulturalRegion = 'GLOBAL' | 'ETHIOPIA' | 'MIDDLE_EAST' | 'SOUTH_ASIA' | 'EAST_ASIA' | 'WESTERN';

// ==================== DEFAULT EXPORT ====================

export default DimensionalSymbolsManager;