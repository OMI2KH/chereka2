/**
 * Sacred Dimensional Type System
 * Enterprise-grade type definitions for 4D scroll technology and spatial interfaces
 * Aligned with Chereka's Spiritual Architecture Framework
 */

// ==================== CORE DIMENSIONAL PRIMITIVES ====================

/**
 * Sacred Vector Types for Multi-Dimensional Space
 */
export type SacredVector2D = {
  x: number;
  y: number;
  spiritualAlignment?: number; // 0-1 scale of spiritual harmony
};

export type SacredVector3D = SacredVector2D & {
  z: number;
  temporalFlow?: number; // Time dimension influence
};

export type SacredVector4D = SacredVector3D & {
  w: number; // Spiritual dimension
  soulfulResonance?: number; // 0-1 scale of emotional/spiritual impact
};

/**
 * Dimensional Bounds for Sacred Containment
 */
export type DimensionalBounds = {
  position: SacredVector3D;
  size: SacredVector3D;
  rotation: SacredVector3D;
  spiritualContainment: boolean; // Ensures content stays within ethical bounds
};

// ==================== 4D SCROLL SYSTEM TYPES ====================

/**
 * 4D Scroll Configuration - The Heart of Dimensional Navigation
 */
export type FourDScrollConfig = {
  // Temporal Dimensions
  timeBasedParallax: {
    enabled: boolean;
    speedMultiplier: number;
    temporalLayers: number; // Number of time layers for parallax
    spiritualTiming: 'sacred' | 'meditative' | 'energetic';
  };
  
  // Depth Perception
  depthEngine: {
    layers: DimensionalLayer[];
    depthSensitivity: number;
    spiritualDepth: boolean; // Adds soulful depth perception
    maxDepth: number; // Maximum z-index for performance
  };
  
  // Spiritual Transitions
  contextAwareTransitions: {
    enabled: boolean;
    transitionTypes: SpiritualTransitionType[];
    ethicalSmoothing: boolean; // Ensures transitions respect spiritual principles
    culturalAppropriateness: CulturalContext;
  };
  
  // Performance & Accessibility
  performance: {
    lazyLoading: boolean;
    motionReduction: boolean;
    spiritualOptimization: boolean; // Optimizes for soulful experience
    maxFrameRate: number;
  };
};

/**
 * Individual Layer in 4D Space
 */
export type DimensionalLayer = {
  id: string;
  depth: number; // z-index in 3D space
  temporalOffset: number; // Time-based parallax offset
  spiritualWeight: number; // How much this layer contributes to spiritual experience
  content: DimensionalContent;
  transitions: LayerTransition[];
  ethicalConstraints: EthicalBoundary[];
};

/**
 * Content with Dimensional Properties
 */
export type DimensionalContent = {
  element: HTMLElement | null;
  spiritualSignificance: SpiritualSignificanceLevel;
  culturalContext: CulturalContext;
  motionPreferences: MotionPreference;
  legacyValue: number; // 0-1 scale of generational importance
};

// ==================== SPIRITUAL & ETHICAL TYPES ====================

/**
 * Spiritual Significance Levels
 */
export enum SpiritualSignificanceLevel {
  SACRED = 'sacred',        // Highest spiritual importance
  REVERENT = 'reverent',    // High respect and honor
  INSPIRATIONAL = 'inspirational', // Uplifting content
  EDUCATIONAL = 'educational', // Learning and growth
  NEUTRAL = 'neutral',      // Standard content
  GUARDRAILED = 'guardrailed' // Requires ethical validation
}

/**
 * Cultural Context for Global Sensitivity
 */
export type CulturalContext = {
  region: CulturalRegion;
  spiritualTraditions: SpiritualTradition[];
  colorMeanings: ColorCulturalMeaning[];
  symbolSensitivity: SymbolSensitivityLevel;
  appropriateAnimations: AnimationStyle[];
};

export enum CulturalRegion {
  GLOBAL = 'global',
  AFRICAN = 'african',
  ASIAN = 'asian',
  EUROPEAN = 'european',
  MIDDLE_EASTERN = 'middle_eastern',
  NATIVE_AMERICAN = 'native_american',
  OCEANIC = 'oceanic'
}

export enum SpiritualTradition {
  CHRISTIANITY = 'christianity',
  ISLAM = 'islam',
  JUDAISM = 'judaism',
  BUDDHISM = 'buddhism',
  HINDUISM = 'hinduism',
  INDIGENOUS = 'indigenous',
  SECULAR_ETHICS = 'secular_ethics'
}

/**
 * Spiritual Transition Types
 */
export enum SpiritualTransitionType {
  GRACEFUL_FLOW = 'graceful_flow',    // Smooth, natural movements
  SACRED_REVEAL = 'sacred_reveal',    // Meaningful disclosures
  ENERGETIC_SHIFT = 'energetic_shift', // Dynamic changes
  MEDITATIVE_FADE = 'meditative_fade', // Calm transitions
  LEGACY_TRANSITION = 'legacy_transition' // Generational handoff
}

// ==================== 3D SPATIAL INTERFACE TYPES ====================

/**
 * Venture Orb Navigation System
 */
export type VentureOrb = {
  id: string;
  position: SacredVector3D;
  spiritualEnergy: number; // 0-1 scale of engagement
  ventureData: VentureData;
  orbitalPath: OrbitalPath;
  interactionZones: InteractionZone[];
  legacyProjection: LegacyProjection;
};

export type OrbitalPath = {
  center: SacredVector3D;
  radius: number;
  speed: number;
  spiritualHarmony: number; // How well this orbit aligns with spiritual principles
  temporalSync: boolean; // Synchronized with real-time spiritual cycles
};

export type InteractionZone = {
  bounds: DimensionalBounds;
  interactionType: InteractionType;
  spiritualRequirement: SpiritualSignificanceLevel;
  ethicalGuardrails: EthicalConstraint[];
};

/**
 * 3D Portfolio Gallery Types
 */
export type ThreeDPortfolioGallery = {
  ventures: VentureOrb[];
  spatialLayout: SpatialLayout;
  navigationMode: NavigationMode;
  spiritualAtmosphere: SpiritualAtmosphere;
  performanceSettings: GalleryPerformance;
};

export enum SpatialLayout {
  ORBITAL = 'orbital',      // Planets orbiting central sun
  CONSTELLATION = 'constellation', // Star-like formations
  SACRED_GEOMETRY = 'sacred_geometry', // Meaningful patterns
  FLOW_STREAM = 'flow_stream' // Natural, flowing arrangements
}

export enum NavigationMode {
  TELEPORT = 'teleport',    // Instant movement between points
  ORBITAL_FLOW = 'orbital_flow', // Smooth orbital navigation
  DIMENSIONAL_SHIFT = 'dimensional_shift', // Layer-based navigation
  SOULFUL_JOURNEY = 'soulful_journey' // Emotionally guided navigation
}

// ==================== ANIMATION & MOTION TYPES ====================

/**
 * Sacred Animation Configuration
 */
export type SacredAnimationConfig = {
  // Spiritual Timing
  timingFunction: SpiritualTimingFunction;
  duration: SpiritualDuration;
  rhythm: AnimationRhythm;
  
  // Ethical Motion
  respectReducedMotion: boolean;
  culturalAppropriateness: boolean;
  spiritualAlignment: boolean;
  
  // Performance
  hardwareAcceleration: boolean;
  frameRateTarget: number;
  memoryManagement: MemoryStrategy;
};

export enum SpiritualTimingFunction {
  SACRED_EASE = 'sacred_ease',        // Natural, harmonious easing
  MEDITATIVE_SLOW = 'meditative_slow', // Calm, intentional pacing
  ENERGETIC_BOUNCE = 'energetic_bounce', // Joyful, dynamic movement
  REVERENT_SMOOTH = 'reverent_smooth',  // Respectful, smooth transitions
  LEGACY_FLOW = 'legacy_flow'         // Generational continuity
}

export type SpiritualDuration = {
  base: number;
  spiritualMultiplier: number; // Adjusts based on content significance
  culturalConsideration: number; // Respects cultural timing preferences
  accessibilityAdjustment: number; // Adapts for different abilities
};

export enum AnimationRhythm {
  HEARTBEAT = 'heartbeat',    // Natural, biological rhythm
  BREATHING = 'breathing',    // Calm, meditative pace
  OCEAN_WAVES = 'ocean_waves', // Flowing, continuous motion
  SEASONAL = 'seasonal',      // Slow, meaningful changes
  CEREMONIAL = 'ceremonial'   // Ritualistic, intentional timing
}

// ==================== PERFORMANCE & ACCESSIBILITY TYPES ====================

/**
 * Motion Preferences for Inclusive Design
 */
export type MotionPreference = {
  reduceMotion: boolean;
  preferredSpeed: 'slow' | 'medium' | 'fast';
  spiritualComfort: SpiritualComfortLevel;
  culturalAppropriateness: boolean;
};

export enum SpiritualComfortLevel {
  CALM = 'calm',          // Minimal motion, meditative
  BALANCED = 'balanced',   // Moderate motion, natural
  ENERGETIC = 'energetic', // Dynamic motion, inspiring
  CUSTOM = 'custom'       // User-defined preferences
}

/**
 * Performance Optimization Types
 */
export type DimensionalPerformance = {
  maxLayerCount: number;
  memoryAllocation: MemoryAllocation;
  renderingStrategy: RenderingStrategy;
  spiritualOptimization: SpiritualOptimizationLevel;
};

export enum MemoryAllocation {
  CONSERVATIVE = 'conservative', // Prioritizes stability
  BALANCED = 'balanced',        // Balance of performance and features
  PERFORMANCE = 'performance',  // Maximum performance
  SPIRITUAL = 'spiritual'       // Optimized for spiritual experience
}

export enum RenderingStrategy {
  LAZY = 'lazy',           // Load content as needed
  EAGER = 'eager',         // Pre-load important content
  ADAPTIVE = 'adaptive',   // Adjusts based on device capabilities
  SPIRITUAL = 'spiritual'  // Prioritizes spiritually significant content
}

export enum SpiritualOptimizationLevel {
  ESSENTIAL = 'essential',     // Only core spiritual features
  BALANCED = 'balanced',       // Balanced spiritual and technical
  ENHANCED = 'enhanced',       // Enhanced spiritual experience
  ULTIMATE = 'ultimate'        // Maximum spiritual immersion
}

// ==================== ETHICAL & CULTURAL TYPES ====================

/**
 * Ethical Boundaries and Guardrails
 */
export type EthicalBoundary = {
  principle: EthicalPrinciple;
  enforcementLevel: EnforcementLevel;
  culturalConsiderations: CulturalContext[];
  spiritualRequirements: SpiritualRequirement[];
};

export enum EthicalPrinciple {
  TRUTH = 'truth',
  DISCIPLINE = 'discipline',
  FAITH = 'faith',
  RESPECT = 'respect',
  HARMONY = 'harmony',
  LEGACY = 'legacy'
}

export enum EnforcementLevel {
  ADVISORY = 'advisory',     // Suggestions only
  RECOMMENDED = 'recommended', // Strongly recommended
  REQUIRED = 'required',     // Must be followed
  SACRED = 'sacred'          // Absolute requirement
}

export type SpiritualRequirement = {
  tradition: SpiritualTradition;
  requirements: string[];
  flexibility: FlexibilityLevel;
};

export enum FlexibilityLevel {
  RIGID = 'rigid',      // No flexibility allowed
  CONTEXTUAL = 'contextual', // Flexible based on context
  ADAPTIVE = 'adaptive' // Can adapt to different situations
}

// ==================== COLOR & SYMBOLISM TYPES ====================

/**
 * Cultural Color Meanings
 */
export type ColorCulturalMeaning = {
  color: string;
  culturalMeanings: {
    [region in CulturalRegion]?: string[];
  };
  spiritualSignificance: {
    [tradition in SpiritualTradition]?: string;
  };
  appropriateUsage: string[];
  prohibitedUsage: string[];
};

export enum SymbolSensitivityLevel {
  UNIVERSAL = 'universal',     // Safe across all cultures
  CULTURAL = 'cultural',       // Specific cultural meanings
  SACRED = 'sacred',           // Religious significance
  RESTRICTED = 'restricted'    // Potentially offensive
}

// ==================== VENTURE ECOSYSTEM TYPES ====================

/**
 * Venture Data for 3D Visualization
 */
export type VentureData = {
  id: string;
  name: string;
  spiritualPillar: SpiritualPillar;
  legacyScore: number;
  impactMetrics: ImpactMetrics;
  culturalContext: CulturalContext;
  ethicalCompliance: EthicalCompliance;
};

export enum SpiritualPillar {
  TRUTH = 'truth',
  DISCIPLINE = 'discipline',
  FAITH = 'faith'
}

export type ImpactMetrics = {
  spiritualImpact: number;
  culturalContribution: number;
  ethicalAlignment: number;
  legacyPotential: number;
};

export type EthicalCompliance = {
  principleAlignment: { [principle in EthicalPrinciple]: number };
  culturalSensitivity: number;
  spiritualIntegrity: number;
  legacyCompliance: number;
};

// ==================== LEGACY & TEMPORAL TYPES ====================

/**
 * Legacy Projection System
 */
export type LegacyProjection = {
  generationalImpact: GenerationalImpact[];
  temporalReach: TemporalReach;
  spiritualContinuity: SpiritualContinuity;
  culturalSustainability: CulturalSustainability;
};

export type GenerationalImpact = {
  generation: number;
  spiritualImpact: number;
  culturalPreservation: number;
  ethicalInfluence: number;
};

export enum TemporalReach {
  IMMEDIATE = 'immediate',     // Current generation
  NEAR = 'near',              // 1-2 generations
  EXTENDED = 'extended',      // 3-5 generations
  ETERNAL = 'eternal'         // Beyond 5 generations
}

export type SpiritualContinuity = {
  traditionPreservation: number;
  adaptationPotential: number;
  crossCulturalResonance: number;
};

export type CulturalSustainability = {
  preservationScore: number;
  adaptationScore: number;
  innovationScore: number;
};

// ==================== INTERACTION & EVENT TYPES ====================

/**
 * Dimensional Interaction Types
 */
export enum InteractionType {
  CLICK = 'click',
  HOVER = 'hover',
  SCROLL = 'scroll',
  GESTURE = 'gesture',
  VOICE = 'voice',
  GAZE = 'gaze',
  SPIRITUAL = 'spiritual' // Non-physical, intention-based
}

export type DimensionalEvent = {
  type: InteractionType;
  position: SacredVector3D;
  spiritualContext: SpiritualContext;
  culturalSensitivity: CulturalSensitivityCheck;
  ethicalValidation: EthicalValidationResult;
};

export type SpiritualContext = {
  significance: SpiritualSignificanceLevel;
  tradition: SpiritualTradition;
  ceremony: boolean; // Whether this is part of a spiritual ceremony
  sacredTiming: boolean; // Whether timing is spiritually significant
};

// ==================== VALIDATION & COMPLIANCE TYPES ====================

/**
 * Ethical Validation System
 */
export type EthicalValidationResult = {
  isValid: boolean;
  principleViolations: EthicalPrinciple[];
  culturalConcerns: CulturalConcern[];
  spiritualMisalignments: SpiritualMisalignment[];
  recommendations: ValidationRecommendation[];
  complianceScore: number;
};

export type CulturalConcern = {
  region: CulturalRegion;
  concern: string;
  severity: 'low' | 'medium' | 'high';
  resolution: string;
};

export type SpiritualMisalignment = {
  tradition: SpiritualTradition;
  misalignment: string;
  severity: 'low' | 'medium' | 'high';
  correction: string;
};

export type ValidationRecommendation = {
  action: string;
  priority: 'low' | 'medium' | 'high';
  spiritualBenefit: string;
  implementation: string;
};

// ==================== EXPORT CONSOLIDATED TYPES ====================

/**
 * Main Dimensional Configuration Export
 */
export type DimensionalConfig = {
  scroll: FourDScrollConfig;
  spatial: ThreeDPortfolioGallery;
  animation: SacredAnimationConfig;
  performance: DimensionalPerformance;
  ethical: EthicalBoundary[];
  cultural: CulturalContext;
};

/**
 * Runtime Dimensional State
 */
export type DimensionalState = {
  currentPosition: SacredVector4D;
  activeLayers: DimensionalLayer[];
  spiritualAtmosphere: SpiritualAtmosphere;
  performanceMetrics: PerformanceMetrics;
  ethicalCompliance: EthicalCompliance;
  userPreferences: UserDimensionalPreferences;
};

export type SpiritualAtmosphere = {
  energy: 'calm' | 'balanced' | 'energetic';
  focus: 'meditative' | 'explorative' | 'ceremonial';
  harmony: number; // 0-1 scale of spiritual harmony
};

export type PerformanceMetrics = {
  frameRate: number;
  memoryUsage: number;
  layerCount: number;
  spiritualEfficiency: number; // How well performance supports spiritual experience
};

export type UserDimensionalPreferences = {
  motion: MotionPreference;
  spiritualComfort: SpiritualComfortLevel;
  culturalContext: CulturalRegion;
  accessibility: AccessibilityPreferences;
};

export type AccessibilityPreferences = {
  reducedMotion: boolean;
  highContrast: boolean;
  screenReader: boolean;
  keyboardNavigation: boolean;
};

// ==================== ENUMERATED TYPES FOR COMPLETENESS ====================

export enum AnimationStyle {
  FLUID = 'fluid',
  PRECISE = 'precise',
  ORGANIC = 'organic',
  GEOMETRIC = 'geometric',
  CEREMONIAL = 'ceremonial'
}

export enum MemoryStrategy {
  AGGRESSIVE = 'aggressive',
  MODERATE = 'moderate',
  CONSERVATIVE = 'conservative',
  ADAPTIVE = 'adaptive'
}

export enum EthicalConstraint {
  CULTURAL_RESPECT = 'cultural_respect',
  SPIRITUAL_HONOR = 'spiritual_honor',
  TRUTH_REPRESENTATION = 'truth_representation',
  LEGACY_PRESERVATION = 'legacy_preservation'
}

export enum CulturalSensitivityCheck {
  APPROPRIATE = 'appropriate',
  REVIEW_NEEDED = 'review_needed',
  INAPPROPRIATE = 'inappropriate',
  SACRED_RESTRICTED = 'sacred_restricted'
}

// ==================== TYPE GUARDS AND VALIDATORS ====================

/**
 * Type guards for runtime validation
 */
export const isSacredVector3D = (vector: any): vector is SacredVector3D => {
  return (
    typeof vector === 'object' &&
    typeof vector.x === 'number' &&
    typeof vector.y === 'number' &&
    typeof vector.z === 'number'
  );
};

export const isValidDimensionalBounds = (bounds: any): bounds is DimensionalBounds => {
  return (
    typeof bounds === 'object' &&
    isSacredVector3D(bounds.position) &&
    isSacredVector3D(bounds.size) &&
    isSacredVector3D(bounds.rotation) &&
    typeof bounds.spiritualContainment === 'boolean'
  );
};

export const isEthicallyCompliant = (content: DimensionalContent): boolean => {
  return (
    content.spiritualSignificance !== SpiritualSignificanceLevel.GUARDRAILED ||
    content.culturalContext.symbolSensitivity !== SymbolSensitivityLevel.RESTRICTED
  );
};

// ==================== DEFAULT CONFIGURATIONS ====================

/**
 * Default configurations for quick setup
 */
export const DEFAULT_DIMENSIONAL_CONFIG: DimensionalConfig = {
  scroll: {
    timeBasedParallax: {
      enabled: true,
      speedMultiplier: 1.0,
      temporalLayers: 3,
      spiritualTiming: 'sacred'
    },
    depthEngine: {
      layers: [],
      depthSensitivity: 0.5,
      spiritualDepth: true,
      maxDepth: 1000
    },
    contextAwareTransitions: {
      enabled: true,
      transitionTypes: [SpiritualTransitionType.GRACEFUL_FLOW],
      ethicalSmoothing: true,
      culturalAppropriateness: {
        region: CulturalRegion.GLOBAL,
        spiritualTraditions: [],
        colorMeanings: [],
        symbolSensitivity: SymbolSensitivityLevel.UNIVERSAL,
        appropriateAnimations: [AnimationStyle.FLUID]
      }
    },
    performance: {
      lazyLoading: true,
      motionReduction: false,
      spiritualOptimization: true,
      maxFrameRate: 60
    }
  },
  spatial: {
    ventures: [],
    spatialLayout: SpatialLayout.ORBITAL,
    navigationMode: NavigationMode.ORBITAL_FLOW,
    spiritualAtmosphere: {
      energy: 'balanced',
      focus: 'explorative',
      harmony: 0.8
    },
    performanceSettings: {
      maxLayerCount: 50,
      memoryAllocation: MemoryAllocation.BALANCED,
      renderingStrategy: RenderingStrategy.ADAPTIVE,
      spiritualOptimization: SpiritualOptimizationLevel.BALANCED
    }
  },
  animation: {
    timingFunction: SpiritualTimingFunction.SACRED_EASE,
    duration: {
      base: 300,
      spiritualMultiplier: 1.0,
      culturalConsideration: 1.0,
      accessibilityAdjustment: 1.0
    },
    rhythm: AnimationRhythm.BREATHING,
    respectReducedMotion: true,
    culturalAppropriateness: true,
    spiritualAlignment: true,
    hardwareAcceleration: true,
    frameRateTarget: 60,
    memoryManagement: MemoryStrategy.ADAPTIVE
  },
  performance: {
    maxLayerCount: 100,
    memoryAllocation: MemoryAllocation.BALANCED,
    renderingStrategy: RenderingStrategy.ADAPTIVE,
    spiritualOptimization: SpiritualOptimizationLevel.BALANCED
  },
  ethical: [],
  cultural: {
    region: CulturalRegion.GLOBAL,
    spiritualTraditions: [],
    colorMeanings: [],
    symbolSensitivity: SymbolSensitivityLevel.UNIVERSAL,
    appropriateAnimations: [AnimationStyle.FLUID]
  }
};

/**
 * Export all types for enterprise use
 */
export default {
  // Core primitives
  SacredVector2D,
  SacredVector3D,
  SacredVector4D,
  DimensionalBounds,
  
  // 4D Scroll System
  FourDScrollConfig,
  DimensionalLayer,
  DimensionalContent,
  
  // Spiritual & Ethical
  SpiritualSignificanceLevel,
  CulturalContext,
  SpiritualTransitionType,
  
  // 3D Spatial
  VentureOrb,
  ThreeDPortfolioGallery,
  SpatialLayout,
  NavigationMode,
  
  // Animation
  SacredAnimationConfig,
  SpiritualTimingFunction,
  
  // Performance
  DimensionalPerformance,
  MotionPreference,
  
  // Ethical
  EthicalBoundary,
  EthicalPrinciple,
  
  // Legacy
  LegacyProjection,
  
  // Interactions
  InteractionType,
  DimensionalEvent,
  
  // Validation
  EthicalValidationResult,
  
  // Main exports
  DimensionalConfig,
  DimensionalState,
  
  // Utilities
  isSacredVector3D,
  isValidDimensionalBounds,
  isEthicallyCompliant,
  
  // Defaults
  DEFAULT_DIMENSIONAL_CONFIG
};