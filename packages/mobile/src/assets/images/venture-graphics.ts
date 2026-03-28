/**
 * Chereka Platform - Venture Graphics System
 * Enterprise-grade spiritual graphics management with dimensional capabilities
 * @version 1.0.0
 * @license Sacred Ethical License 1.0
 */

// =============================================================================
// TYPES AND INTERFACES
// =============================================================================

export interface SpiritualDimension {
  width: number;
  height: number;
  depth: number;
  time?: number; // For 4D experiences
}

export interface VentureGraphicMetadata {
  id: string;
  ventureId: string;
  name: string;
  description: string;
  spiritualSignificance: string;
  culturalContext: string;
  ethicalCompliance: boolean;
  lastValidated: Date;
  version: string;
}

export interface DimensionalGraphic extends VentureGraphicMetadata {
  dimensions: SpiritualDimension;
  layers: GraphicLayer[];
  animations: SpiritualAnimation[];
  sacredGeometry: SacredGeometry;
  accessibility: AccessibilityFeatures;
}

export interface GraphicLayer {
  id: string;
  type: 'symbol' | 'texture' | 'pattern' | 'sacred' | 'cultural';
  content: string; // SVG path, image URL, or spiritual symbol
  spiritualMeaning: string;
  zIndex: number;
  opacity: number;
  blendMode: GlobalCompositeOperation;
}

export interface SpiritualAnimation {
  id: string;
  type: 'breathing' | 'pulsing' | 'orbiting' | 'revealing' | 'transcending';
  duration: number;
  easing: SpiritualEasing;
  spiritualIntent: string;
  triggers: AnimationTrigger[];
}

export interface SacredGeometry {
  type: 'flowerOfLife' | 'metatronsCube' | 'seedOfLife' | 'goldenRatio' | 'custom';
  complexity: number;
  spiritualAlignment: number; // 0-100
  culturalAppropriateness: boolean;
}

export interface AccessibilityFeatures {
  altText: string;
  spiritualDescription: string;
  highContrast: boolean;
  reducedMotion: boolean;
  screenReaderOptimized: boolean;
}

export type SpiritualEasing = 
  | 'sacredEase' 
  | 'divineIn' 
  | 'divineOut' 
  | 'enlightened' 
  | 'transcend';

export type AnimationTrigger = 
  | 'scroll' 
  | 'hover' 
  | 'focus' 
  | 'prayer' 
  | 'meditation' 
  | 'ethicalAction';

// =============================================================================
// CONSTANTS - SPIRITUAL CONFIGURATION
// =============================================================================

export const SPIRITUAL_DIMENSIONS = {
  '1D': { width: 1, height: 1, depth: 0, time: 0 },
  '2D': { width: 1920, height: 1080, depth: 0, time: 0 },
  '3D': { width: 1920, height: 1080, depth: 1000, time: 0 },
  '4D': { width: 1920, height: 1080, depth: 1000, time: 1 }
} as const;

export const SACRED_GEOMETRY_TYPES = {
  FLOWER_OF_LIFE: {
    type: 'flowerOfLife' as const,
    complexity: 95,
    spiritualAlignment: 98,
    culturalAppropriateness: true
  },
  METATRONS_CUBE: {
    type: 'metatronsCube' as const,
    complexity: 90,
    spiritualAlignment: 95,
    culturalAppropriateness: true
  },
  SEED_OF_LIFE: {
    type: 'seedOfLife' as const,
    complexity: 75,
    spiritualAlignment: 85,
    culturalAppropriateness: true
  },
  GOLDEN_RATIO: {
    type: 'goldenRatio' as const,
    complexity: 85,
    spiritualAlignment: 92,
    culturalAppropriateness: true
  }
} as const;

export const SPIRITUAL_EASING_FUNCTIONS: Record<SpiritualEasing, string> = {
  sacredEase: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
  divineIn: 'cubic-bezier(0.0, 0.0, 0.2, 1)',
  divineOut: 'cubic-bezier(0.4, 0.0, 1, 1)',
  enlightened: 'cubic-bezier(0.4, 0.0, 0.2, 1.4)',
  transcend: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
};

// =============================================================================
// VENTURE GRAPHICS REGISTRY
// =============================================================================

class VentureGraphicsRegistry {
  private static instance: VentureGraphicsRegistry;
  private graphics: Map<string, DimensionalGraphic> = new Map();
  private validationHistory: Map<string, ValidationResult[]> = new Map();

  private constructor() {
    this.initializeSacredGraphics();
  }

  public static getInstance(): VentureGraphicsRegistry {
    if (!VentureGraphicsRegistry.instance) {
      VentureGraphicsRegistry.instance = new VentureGraphicsRegistry();
    }
    return VentureGraphicsRegistry.instance;
  }

  private initializeSacredGraphics(): void {
    // Core Venture Orb Graphics
    this.registerGraphic(this.createVentureOrbGraphic());
    this.registerGraphic(this.createSpiritualCompassGraphic());
    this.registerGraphic(this.createLegacyTreeGraphic());
    this.registerGraphic(this.createDimensionalScrollGraphic());
  }

  // =============================================================================
  // CORE VENTURE GRAPHICS CREATION
  // =============================================================================

  private createVentureOrbGraphic(): DimensionalGraphic {
    return {
      id: 'venture-orb-3d',
      ventureId: 'core-platform',
      name: 'Venture Orb - 3D Spiritual Navigation',
      description: 'Interactive 3D orb for venture ecosystem navigation with spiritual resonance',
      spiritualSignificance: 'Represents the interconnected nature of all ventures in the spiritual ecosystem',
      culturalContext: 'Universal symbol of wholeness and interconnectedness',
      ethicalCompliance: true,
      lastValidated: new Date(),
      version: '1.0.0',
      dimensions: SPIRITUAL_DIMENSIONS['3D'],
      layers: [
        {
          id: 'orb-base',
          type: 'sacred',
          content: this.generateSacredCircle(500, 500, 200),
          spiritualMeaning: 'Foundation of spiritual enterprise',
          zIndex: 0,
          opacity: 1,
          blendMode: 'source-over'
        },
        {
          id: 'energy-rings',
          type: 'pattern',
          content: this.generateConcentricRings(500, 500, [150, 180, 210]),
          spiritualMeaning: 'Layers of spiritual energy and influence',
          zIndex: 1,
          opacity: 0.7,
          blendMode: 'screen'
        },
        {
          id: 'venture-points',
          type: 'symbol',
          content: this.generateVenturePoints(500, 500, 10, 120),
          spiritualMeaning: 'Individual ventures within the ecosystem',
          zIndex: 2,
          opacity: 1,
          blendMode: 'source-over'
        }
      ],
      animations: [
        {
          id: 'orb-rotation',
          type: 'orbiting',
          duration: 20000,
          easing: 'sacredEase',
          spiritualIntent: 'Continuous spiritual evolution',
          triggers: ['scroll', 'hover']
        },
        {
          id: 'energy-pulse',
          type: 'pulsing',
          duration: 4000,
          easing: 'divineIn',
          spiritualIntent: 'Rhythmic spiritual energy flow',
          triggers: ['meditation', 'ethicalAction']
        }
      ],
      sacredGeometry: SACRED_GEOMETRY_TYPES.FLOWER_OF_LIFE,
      accessibility: {
        altText: '3D Spiritual Venture Orb showing interconnected business ecosystem',
        spiritualDescription: 'A rotating orb of light with concentric rings representing the spiritual interconnectedness of business ventures',
        highContrast: true,
        reducedMotion: false,
        screenReaderOptimized: true
      }
    };
  }

  private createSpiritualCompassGraphic(): DimensionalGraphic {
    return {
      id: 'spiritual-compass-2d',
      ventureId: 'core-platform',
      name: 'Spiritual Compass - Ethical Decision Guide',
      description: '2D compass for ethical decision making and spiritual direction',
      spiritualSignificance: 'Guides ventures toward spiritually aligned decisions',
      culturalContext: 'Ancient symbol of direction and moral guidance across cultures',
      ethicalCompliance: true,
      lastValidated: new Date(),
      version: '1.0.0',
      dimensions: SPIRITUAL_DIMENSIONS['2D'],
      layers: [
        {
          id: 'compass-base',
          type: 'sacred',
          content: this.generateCompassBase(400, 400),
          spiritualMeaning: 'Foundation of ethical direction',
          zIndex: 0,
          opacity: 1,
          blendMode: 'source-over'
        },
        {
          id: 'direction-points',
          type: 'symbol',
          content: this.generateDirectionPoints(400, 400),
          spiritualMeaning: 'Cardinal directions of spiritual values',
          zIndex: 1,
          opacity: 1,
          blendMode: 'source-over'
        },
        {
          id: 'needle',
          type: 'symbol',
          content: this.generateCompassNeedle(400, 400),
          spiritualMeaning: 'Current spiritual alignment indicator',
          zIndex: 2,
          opacity: 1,
          blendMode: 'source-over'
        }
      ],
      animations: [
        {
          id: 'needle-calibration',
          type: 'revealing',
          duration: 1500,
          easing: 'enlightened',
          spiritualIntent: 'Alignment with spiritual truth',
          triggers: ['prayer', 'ethicalAction']
        }
      ],
      sacredGeometry: SACRED_GEOMETRY_TYPES.GOLDEN_RATIO,
      accessibility: {
        altText: 'Spiritual Compass for ethical decision guidance',
        spiritualDescription: 'A beautifully crafted compass with spiritual symbols, pointing toward ethical business decisions',
        highContrast: true,
        reducedMotion: true,
        screenReaderOptimized: true
      }
    };
  }

  private createLegacyTreeGraphic(): DimensionalGraphic {
    return {
      id: 'legacy-tree-3d',
      ventureId: 'core-platform',
      name: 'Legacy Tree - Generational Impact Visualizer',
      description: '3D tree visualization showing generational impact and legacy growth',
      spiritualSignificance: 'Represents organic growth of spiritual legacy across generations',
      culturalContext: 'Universal tree of life symbolism across spiritual traditions',
      ethicalCompliance: true,
      lastValidated: new Date(),
      version: '1.0.0',
      dimensions: SPIRITUAL_DIMENSIONS['3D'],
      layers: [
        {
          id: 'tree-trunk',
          type: 'symbol',
          content: this.generateTreeTrunk(500, 500),
          spiritualMeaning: 'Strong foundation of spiritual values',
          zIndex: 0,
          opacity: 1,
          blendMode: 'source-over'
        },
        {
          id: 'branches',
          type: 'pattern',
          content: this.generateTreeBranches(500, 500),
          spiritualMeaning: 'Expansion of spiritual influence',
          zIndex: 1,
          opacity: 0.9,
          blendMode: 'multiply'
        },
        {
          id: 'leaves',
          type: 'texture',
          content: this.generateTreeLeaves(500, 500),
          spiritualMeaning: 'Individual lives touched by spiritual work',
          zIndex: 2,
          opacity: 0.8,
          blendMode: 'screen'
        },
        {
          id: 'fruits',
          type: 'symbol',
          content: this.generateTreeFruits(500, 500),
          spiritualMeaning: 'Tangible results of spiritual labor',
          zIndex: 3,
          opacity: 1,
          blendMode: 'source-over'
        }
      ],
      animations: [
        {
          id: 'tree-growth',
          type: 'revealing',
          duration: 5000,
          easing: 'sacredEase',
          spiritualIntent: 'Organic spiritual development',
          triggers: ['scroll', 'meditation']
        },
        {
          id: 'leaf-breathing',
          type: 'breathing',
          duration: 3000,
          easing: 'divineIn',
          spiritualIntent: 'Rhythmic life energy flow',
          triggers: ['hover', 'focus']
        }
      ],
      sacredGeometry: SACRED_GEOMETRY_TYPES.SEED_OF_LIFE,
      accessibility: {
        altText: '3D Legacy Tree showing generational spiritual impact',
        spiritualDescription: 'A growing tree with branches representing spiritual legacy expansion and fruits showing tangible impacts',
        highContrast: true,
        reducedMotion: false,
        screenReaderOptimized: true
      }
    };
  }

  private createDimensionalScrollGraphic(): DimensionalGraphic {
    return {
      id: 'dimensional-scroll-4d',
      ventureId: 'core-platform',
      name: 'Dimensional Scroll - 4D Navigation Interface',
      description: '4D scrolling interface with temporal and spatial dimensions',
      spiritualSignificance: 'Represents the intersection of time, space, and spiritual journey',
      culturalContext: 'Modern interpretation of ancient scrolls with dimensional awareness',
      ethicalCompliance: true,
      lastValidated: new Date(),
      version: '1.0.0',
      dimensions: SPIRITUAL_DIMENSIONS['4D'],
      layers: [
        {
          id: 'time-fabric',
          type: 'texture',
          content: this.generateTimeFabric(800, 600),
          spiritualMeaning: 'The fabric of temporal existence',
          zIndex: 0,
          opacity: 0.3,
          blendMode: 'overlay'
        },
        {
          id: 'space-grid',
          type: 'pattern',
          content: this.generateSpaceGrid(800, 600),
          spiritualMeaning: 'Spatial dimensions of spiritual experience',
          zIndex: 1,
          opacity: 0.5,
          blendMode: 'screen'
        },
        {
          id: 'scroll-content',
          type: 'symbol',
          content: this.generateScrollContent(800, 600),
          spiritualMeaning: 'Wisdom and knowledge unfolding',
          zIndex: 2,
          opacity: 1,
          blendMode: 'source-over'
        }
      ],
      animations: [
        {
          id: 'temporal-flow',
          type: 'transcending',
          duration: 10000,
          easing: 'transcend',
          spiritualIntent: 'Journey through spiritual dimensions',
          triggers: ['scroll', 'meditation']
        },
        {
          id: 'spatial-reveal',
          type: 'revealing',
          duration: 2000,
          easing: 'enlightened',
          spiritualIntent: 'Progressive spiritual understanding',
          triggers: ['hover', 'focus']
        }
      ],
      sacredGeometry: SACRED_GEOMETRY_TYPES.METATRONS_CUBE,
      accessibility: {
        altText: '4D Dimensional Scroll interface with temporal and spatial navigation',
        spiritualDescription: 'An advanced scrolling interface that moves through time and space, representing the multidimensional nature of spiritual journey',
        highContrast: true,
        reducedMotion: true,
        screenReaderOptimized: true
      }
    };
  }

  // =============================================================================
  // PUBLIC API METHODS
  // =============================================================================

  public registerGraphic(graphic: DimensionalGraphic): void {
    const validation = this.validateGraphic(graphic);
    
    if (validation.isValid) {
      this.graphics.set(graphic.id, {
        ...graphic,
        lastValidated: new Date()
      });
      
      this.recordValidation(graphic.id, validation);
      this.logSpiritualEvent('GRAPHIC_REGISTERED', graphic);
    } else {
      throw new VentureGraphicError(
        `Graphic validation failed: ${validation.errors.join(', ')}`,
        graphic.id,
        validation.errors
      );
    }
  }

  public getGraphic(id: string): DimensionalGraphic | null {
    const graphic = this.graphics.get(id);
    
    if (graphic && this.isGraphicCurrent(graphic)) {
      return graphic;
    }
    
    return null;
  }

  public getVentureGraphics(ventureId: string): DimensionalGraphic[] {
    return Array.from(this.graphics.values())
      .filter(graphic => graphic.ventureId === ventureId && this.isGraphicCurrent(graphic));
  }

  public validateGraphicForUse(id: string, context: UseContext): ValidationResult {
    const graphic = this.getGraphic(id);
    
    if (!graphic) {
      return {
        isValid: false,
        errors: ['Graphic not found or outdated'],
        warnings: []
      };
    }

    const validation = this.validateGraphic(graphic);
    const contextValidation = this.validateContext(graphic, context);

    return {
      isValid: validation.isValid && contextValidation.isValid,
      errors: [...validation.errors, ...contextValidation.errors],
      warnings: [...validation.warnings, ...contextValidation.warnings]
    };
  }

  // =============================================================================
  // PRIVATE UTILITY METHODS
  // =============================================================================

  private generateSacredCircle(cx: number, cy: number, r: number): string {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#8B5CF6" stroke-width="2" stroke-dasharray="5,5" />`;
  }

  private generateConcentricRings(cx: number, cy: number, radii: number[]): string {
    return radii.map(r => 
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#06B6D4" stroke-width="1" opacity="0.5" />`
    ).join('');
  }

  private generateVenturePoints(cx: number, cy: number, count: number, radius: number): string {
    const points = [];
    const angleStep = (2 * Math.PI) / count;
    
    for (let i = 0; i < count; i++) {
      const angle = i * angleStep;
      const x = cx + radius * Math.cos(angle);
      const y = cy + radius * Math.sin(angle);
      points.push(`<circle cx="${x}" cy="${y}" r="8" fill="#10B981" opacity="0.8" />`);
    }
    
    return points.join('');
  }

  private generateCompassBase(cx: number, cy: number): string {
    return `
      <circle cx="${cx}" cy="${cy}" r="150" fill="none" stroke="#6B7280" stroke-width="2" />
      <circle cx="${cx}" cy="${cy}" r="120" fill="none" stroke="#6B7280" stroke-width="1" />
    `;
  }

  private generateDirectionPoints(cx: number, cy: number): string {
    return `
      <text x="${cx}" y="${cy - 130}" text-anchor="middle" fill="#8B5CF6" font-family="sans-serif" font-size="16">N</text>
      <text x="${cx}" y="${cy + 140}" text-anchor="middle" fill="#8B5CF6" font-family="sans-serif" font-size="16">S</text>
      <text x="${cx - 130}" y="${cy}" text-anchor="middle" fill="#8B5CF6" font-family="sans-serif" font-size="16">W</text>
      <text x="${cx + 130}" y="${cy}" text-anchor="middle" fill="#8B5CF6" font-family="sans-serif" font-size="16">E</text>
    `;
  }

  private generateCompassNeedle(cx: number, cy: number): string {
    return `
      <line x1="${cx}" y1="${cy - 120}" x2="${cx}" y2="${cy + 120}" stroke="#EF4444" stroke-width="3" />
      <circle cx="${cx}" cy="${cy}" r="10" fill="#DC2626" />
    `;
  }

  private generateTreeTrunk(cx: number, cy: number): string {
    return `
      <rect x="${cx - 20}" y="${cy}" width="40" height="200" fill="#8B4513" />
    `;
  }

  private generateTreeBranches(cx: number, cy: number): string {
    // Simplified branch generation - in practice would be more complex
    return `
      <path d="M ${cx} ${cy} Q ${cx - 100} ${cy - 150} ${cx - 50} ${cy - 250}" stroke="#654321" stroke-width="8" fill="none" />
      <path d="M ${cx} ${cy} Q ${cx + 100} ${cy - 150} ${cx + 50} ${cy - 250}" stroke="#654321" stroke-width="8" fill="none" />
    `;
  }

  private generateTreeLeaves(cx: number, cy: number): string {
    return `
      <circle cx="${cx - 50}" cy="${cy - 250}" r="40" fill="#22C55E" opacity="0.7" />
      <circle cx="${cx + 50}" cy="${cy - 250}" r="40" fill="#22C55E" opacity="0.7" />
      <circle cx="${cx}" cy="${cy - 300}" r="50" fill="#16A34A" opacity="0.7" />
    `;
  }

  private generateTreeFruits(cx: number, cy: number): string {
    return `
      <circle cx="${cx - 30}" cy="${cy - 240}" r="8" fill="#F59E0B" />
      <circle cx="${cx + 30}" cy="${cy - 240}" r="8" fill="#F59E0B" />
      <circle cx="${cx}" cy="${cy - 280}" r="8" fill="#F59E0B" />
    `;
  }

  private generateTimeFabric(width: number, height: number): string {
    return `
      <defs>
        <pattern id="timePattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="1" fill="#6B7280" opacity="0.3" />
        </pattern>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#timePattern)" />
    `;
  }

  private generateSpaceGrid(width: number, height: number): string {
    return `
      <defs>
        <pattern id="spaceGrid" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#3B82F6" stroke-width="1" opacity="0.2"/>
        </pattern>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#spaceGrid)" />
    `;
  }

  private generateScrollContent(width: number, height: number): string {
    return `
      <rect x="${width * 0.1}" y="${height * 0.2}" width="${width * 0.8}" height="${height * 0.6}" 
            fill="#FEF3C7" stroke="#D97706" stroke-width="2" rx="10" />
      <text x="${width * 0.5}" y="${height * 0.4}" text-anchor="middle" fill="#92400E" 
            font-family="serif" font-size="24">Wisdom Unfolds</text>
    `;
  }

  private validateGraphic(graphic: DimensionalGraphic): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Spiritual validation
    if (!graphic.spiritualSignificance) {
      errors.push('Spiritual significance is required');
    }

    if (!graphic.culturalContext) {
      warnings.push('Cultural context is recommended for better understanding');
    }

    // Ethical compliance
    if (!graphic.ethicalCompliance) {
      errors.push('Graphic must be ethically compliant');
    }

    // Dimensional validation
    if (graphic.dimensions.width <= 0 || graphic.dimensions.height <= 0) {
      errors.push('Invalid dimensional values');
    }

    // Accessibility validation
    if (!graphic.accessibility.altText) {
      warnings.push('Alt text is recommended for accessibility');
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  private validateContext(graphic: DimensionalGraphic, context: UseContext): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Check if graphic is appropriate for the context
    if (context.reducedMotion && graphic.animations.some(a => !context.reducedMotion)) {
      warnings.push('Some animations may not be suitable for reduced motion context');
    }

    if (context.highContrast && !graphic.accessibility.highContrast) {
      warnings.push('Graphic may not be optimized for high contrast mode');
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  private isGraphicCurrent(graphic: DimensionalGraphic): boolean {
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    
    return graphic.lastValidated > oneMonthAgo;
  }

  private recordValidation(graphicId: string, result: ValidationResult): void {
    const history = this.validationHistory.get(graphicId) || [];
    history.push({
      ...result,
      timestamp: new Date()
    });
    this.validationHistory.set(graphicId, history);
  }

  private logSpiritualEvent(event: string, graphic: DimensionalGraphic): void {
    console.log(`[Spiritual Graphic Event] ${event}: ${graphic.name} (${graphic.id})`);
  }
}

// =============================================================================
// SUPPORTING TYPES AND CLASSES
// =============================================================================

interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  timestamp?: Date;
}

interface UseContext {
  reducedMotion: boolean;
  highContrast: boolean;
  spiritualContext: string;
  culturalSensitivity: boolean;
}

class VentureGraphicError extends Error {
  public readonly graphicId: string;
  public readonly validationErrors: string[];

  constructor(message: string, graphicId: string, validationErrors: string[]) {
    super(message);
    this.name = 'VentureGraphicError';
    this.graphicId = graphicId;
    this.validationErrors = validationErrors;
    
    // Maintain proper stack trace
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, VentureGraphicError);
    }
  }
}

// =============================================================================
// PUBLIC EXPORTS AND UTILITIES
// =============================================================================

export const ventureGraphics = VentureGraphicsRegistry.getInstance();

// Utility functions for common operations
export const VentureGraphicsUtils = {
  createVentureOrb: (ventureId: string, customizations?: Partial<DimensionalGraphic>): DimensionalGraphic => {
    const baseOrb = ventureGraphics.getGraphic('venture-orb-3d')!;
    
    return {
      ...baseOrb,
      id: `venture-orb-${ventureId}`,
      ventureId,
      ...customizations,
      lastValidated: new Date()
    };
  },

  optimizeForAccessibility: (graphic: DimensionalGraphic, context: UseContext): DimensionalGraphic => {
    const optimized = { ...graphic };
    
    if (context.reducedMotion) {
      optimized.animations = optimized.animations.filter(anim => 
        !['pulsing', 'orbiting'].includes(anim.type)
      );
    }
    
    if (context.highContrast) {
      optimized.layers = optimized.layers.map(layer => ({
        ...layer,
        opacity: Math.max(layer.opacity, 0.8)
      }));
    }
    
    return optimized;
  },

  validateCulturalAppropriateness: (graphic: DimensionalGraphic, culturalContext: string): ValidationResult => {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Check if sacred geometry is culturally appropriate
    if (!graphic.sacredGeometry.culturalAppropriateness) {
      warnings.push('Sacred geometry may not be appropriate for all cultural contexts');
    }

    // Validate spiritual significance clarity
    if (graphic.spiritualSignificance.length < 10) {
      warnings.push('Spiritual significance description could be more detailed');
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }
};

// =============================================================================
// DEFAULT EXPORTS AND INITIALIZATION
// =============================================================================

export default ventureGraphics;

// Initialize core graphics on module load
ventureGraphics.getGraphic('venture-orb-3d'); // Force initialization

// Type guards and utilities
export const isDimensionalGraphic = (obj: any): obj is DimensionalGraphic => {
  return obj && 
         typeof obj.id === 'string' &&
         typeof obj.ventureId === 'string' &&
         obj.dimensions &&
         Array.isArray(obj.layers) &&
         Array.isArray(obj.animations);
};

export const getGraphicDimensions = (graphic: DimensionalGraphic): string => {
  const { width, height, depth, time } = graphic.dimensions;
  
  if (time && time > 0) return '4D';
  if (depth && depth > 0) return '3D';
  if (width > 1 && height > 1) return '2D';
  return '1D';
};