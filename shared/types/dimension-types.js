/**
 * @file Dimension Types - Comprehensive type definitions for Chereka's Dimensional Experience Technology
 * @description Enterprise-level TypeScript interfaces for 4D scroll, 3D spatial interfaces, and dimensional UX systems
 * @version 1.0.0
 * @license Sacred Ethical License 1.0
 */

// =============================================================================
// CORE DIMENSIONAL TYPES
// =============================================================================

/**
 * @enum {number} DimensionLevel
 * @description Defines the four dimension levels of the Chereka platform
 */
export const DimensionLevel = Object.freeze({
  DIMENSION_1D: 1,
  DIMENSION_2D: 2,
  DIMENSION_3D: 3,
  DIMENSION_4D: 4
});

/**
 * @enum {string} ScrollBehavior
 * @description Defines scroll behavior types for dimensional navigation
 */
export const ScrollBehavior = Object.freeze({
  MAGNETIC: 'magnetic',
  PARALLAX: 'parallax',
  GRAVITY: 'gravity',
  TEMPORAL: 'temporal',
  PREDICTIVE: 'predictive',
  CONTEXT_AWARE: 'context_aware'
});

/**
 * @enum {string} SpatialAxis
 * @description Defines 3D spatial coordinate system
 */
export const SpatialAxis = Object.freeze({
  X: 'x',
  Y: 'y',
  Z: 'z',
  TIME: 'time'
});

// =============================================================================
// 4D SCROLL SYSTEM TYPES
// =============================================================================

/**
 * @interface TimeBasedParallaxConfig
 * @description Configuration for temporal parallax effects in 4D scroll
 */
export interface TimeBasedParallaxConfig {
  /** Time multiplier for parallax effect */
  timeMultiplier: number;
  /** Easing function for temporal transitions */
  easing: TemporalEasing;
  /** Duration of temporal effects in milliseconds */
  duration: number;
  /** Whether to enable historical context */
  enableHistoricalContext: boolean;
  /** Future projection capability */
  futureProjection: boolean;
}

/**
 * @interface DepthPerceptionConfig
 * @description Configuration for depth perception engine
 */
export interface DepthPerceptionConfig {
  /** Depth layers configuration */
  layers: DepthLayer[];
  /** Z-index range for depth stacking */
  zIndexRange: { min: number; max: number };
  /** Perspective configuration */
  perspective: PerspectiveConfig;
  /** Depth-based blur effects */
  depthBlur: boolean;
  /** Parallax intensity based on depth */
  parallaxIntensity: number;
}

/**
 * @interface TemporalStorytellingConfig
 * @description Configuration for temporal narrative experiences
 */
export interface TemporalStorytellingConfig {
  /** Story timeline segments */
  timeline: TimelineSegment[];
  /** Interactive time points */
  interactiveTimePoints: TimePoint[];
  /** Temporal transitions between story segments */
  transitions: TemporalTransition[];
  /** Historical context integration */
  historicalContext: HistoricalContext;
  /** Future projections */
  futureProjections: FutureProjection[];
}

/**
 * @interface MultiLayeredNavigation
 * @description Multi-dimensional navigation system
 */
export interface MultiLayeredNavigation {
  /** Navigation layers */
  layers: NavigationLayer[];
  /** Layer transition configurations */
  transitions: LayerTransition[];
  /** Context awareness settings */
  contextAwareness: ContextAwarenessConfig;
  /** Predictive navigation paths */
  predictivePaths: PredictivePath[];
}

/**
 * @interface ContextAwareTransition
 * @description Smart transitions based on user context
 */
export interface ContextAwareTransition {
  /** Transition triggers */
  triggers: TransitionTrigger[];
  /** Context evaluation rules */
  contextRules: ContextRule[];
  /** Transition animations */
  animations: TransitionAnimation[];
  /** Performance optimization settings */
  performance: TransitionPerformance;
}

// =============================================================================
// 3D SPATIAL INTERFACE TYPES
// =============================================================================

/**
 * @interface VentureOrbNavigation
 * @description 3D orbital navigation system for ventures
 */
export interface VentureOrbNavigation {
  /** Orbital configuration */
  orbital: OrbitalConfig;
  /** Venture positioning in 3D space */
  venturePositions: VenturePosition[];
  /** Navigation constraints */
  constraints: NavigationConstraints;
  /** Interaction modes */
  interactionModes: InteractionMode[];
}

/**
 * @interface ThreeDPortfolioGallery
 * @description 3D spatial portfolio display system
 */
export interface ThreeDPortfolioGallery {
  /** Gallery layout in 3D space */
  layout: SpatialLayout;
  /** Portfolio item positioning */
  itemPositions: PortfolioItemPosition[];
  /** View modes (grid, orbital, linear, etc.) */
  viewModes: ViewMode[];
  /** Interactive controls */
  controls: GalleryControls;
}

/**
 * @interface SpatialContentMapping
 * @description Spatial organization of content in 3D
 */
export interface SpatialContentMapping {
  /** Content coordinate system */
  coordinateSystem: CoordinateSystem;
  /** Content positioning rules */
  positioningRules: PositioningRule[];
  /** Spatial relationships */
  spatialRelationships: SpatialRelationship[];
  /** Dynamic content placement */
  dynamicPlacement: DynamicPlacementConfig;
}

/**
 * @interface InteractiveEcosystemVisualizer
 * @description Interactive 3D ecosystem visualization
 */
export interface InteractiveEcosystemVisualizer {
  /** Ecosystem nodes */
  nodes: EcosystemNode[];
  /** Connection relationships */
  connections: EcosystemConnection[];
  /** Visualization modes */
  visualizationModes: VisualizationMode[];
  /** Interaction handlers */
  interactions: EcosystemInteraction[];
}

/**
 * @interface HolographicProjectionConfig
 * @description Holographic projection system configuration
 */
export interface HolographicProjectionConfig {
  /** Projection quality settings */
  quality: ProjectionQuality;
  /** Interactive elements */
  interactiveElements: HolographicElement[];
  /** Animation sequences */
  animations: HolographicAnimation[];
  /** Device compatibility */
  deviceSupport: DeviceSupport;
}

// =============================================================================
// 2D ENHANCED EXPERIENCE TYPES
// =============================================================================

/**
 * @interface MagneticScrollingConfig
 * @description Magnetic scroll behavior configuration
 */
export interface MagneticScrollingConfig {
  /** Magnetic field strength */
  strength: number;
  /** Snap points configuration */
  snapPoints: SnapPoint[];
  /** Inertia settings */
  inertia: InertiaConfig;
  /** Edge resistance */
  edgeResistance: number;
}

/**
 * @interface GestureBasedControls
 * @description Advanced gesture recognition system
 */
export interface GestureBasedControls {
  /** Supported gestures */
  gestures: Gesture[];
  /** Gesture sensitivity */
  sensitivity: GestureSensitivity;
  /** Multi-touch support */
  multiTouch: MultiTouchConfig;
  /** Gesture conflict resolution */
  conflictResolution: ConflictResolutionStrategy;
}

/**
 * @interface AdvancedParallaxEffects
 * @description Enhanced 2D parallax system
 */
export interface AdvancedParallaxEffects {
  /** Parallax layers */
  layers: ParallaxLayer[];
  /** Movement constraints */
  constraints: ParallaxConstraints;
  /** Performance optimization */
  performance: ParallaxPerformance;
  /** Device adaptation */
  deviceAdaptation: DeviceAdaptation;
}

/**
 * @interface SmoothScrollPhysics
 * @description Physics-based smooth scrolling
 */
export interface SmoothScrollPhysics {
  /** Physics simulation parameters */
  physics: PhysicsParameters;
  /** Friction coefficients */
  friction: FrictionConfig;
  /** Velocity calculations */
  velocity: VelocityConfig;
  /** Boundary handling */
  boundaries: BoundaryConfig;
}

/**
 * @interface PredictiveNavigation
 * @description AI-powered navigation prediction
 */
export interface PredictiveNavigation {
  /** Prediction models */
  models: PredictionModel[];
  /** User behavior analysis */
  behaviorAnalysis: BehaviorAnalysis;
  /** Path optimization */
  pathOptimization: PathOptimization;
  /** Confidence scoring */
  confidenceScoring: ConfidenceScoring;
}

// =============================================================================
// 1D ACCESSIBILITY MODE TYPES
// =============================================================================

/**
 * @interface PerformanceOptimization
 * @description 1D mode performance optimization
 */
export interface PerformanceOptimization {
  /** Resource optimization */
  resourceOptimization: ResourceOptimization;
  /** Loading strategies */
  loadingStrategies: LoadingStrategy[];
  /** Cache management */
  cache: CacheConfig;
  /** Bundle optimization */
  bundleOptimization: BundleOptimization;
}

/**
 * @interface ReducedMotionSupport
 * @description Accessibility-focused motion reduction
 */
export interface ReducedMotionSupport {
  /** Motion reduction levels */
  reductionLevels: MotionReductionLevel[];
  /** Alternative interactions */
  alternativeInteractions: AlternativeInteraction[];
  /** User preference detection */
  preferenceDetection: PreferenceDetection;
}

/**
 * @interface ScreenReaderCompatibility
 * @description Comprehensive screen reader support
 */
export interface ScreenReaderCompatibility {
  /** ARIA attributes */
  ariaAttributes: AriaAttributes;
  /** Semantic structure */
  semanticStructure: SemanticStructure;
  /** Navigation landmarks */
  landmarks: NavigationLandmarks;
  /** Live region support */
  liveRegions: LiveRegion[];
}

/**
 * @interface KeyboardNavigation
 * @description Full keyboard accessibility
 */
export interface KeyboardNavigation {
  /** Focus management */
  focusManagement: FocusManagement;
  /** Keyboard shortcuts */
  shortcuts: KeyboardShortcut[];
  /** Focus indicators */
  focusIndicators: FocusIndicator[];
  /** Tab sequence optimization */
  tabSequence: TabSequence;
}

/**
 * @interface HighContrastThemes
 * @description High contrast accessibility themes
 */
export interface HighContrastThemes {
  /** Color contrast ratios */
  contrastRatios: ContrastRatio[];
  /** Theme variations */
  themes: HighContrastTheme[];
  /** Dynamic contrast adjustment */
  dynamicAdjustment: DynamicContrastAdjustment;
}

// =============================================================================
// SUPPORTING TYPE DEFINITIONS
// =============================================================================

/**
 * @interface DepthLayer
 * @description Individual depth layer configuration
 */
export interface DepthLayer {
  id: string;
  depth: number;
  elements: DepthElement[];
  parallaxFactor: number;
  blurAmount?: number;
}

/**
 * @interface PerspectiveConfig
 * @description 3D perspective configuration
 */
export interface PerspectiveConfig {
  fov: number;
  near: number;
  far: number;
  aspectRatio: number;
}

/**
 * @interface TimelineSegment
 * @description Temporal storytelling segment
 */
export interface TimelineSegment {
  id: string;
  startTime: number;
  endTime: number;
  content: TimelineContent;
  interactions: TimelineInteraction[];
}

/**
 * @interface OrbitalConfig
 * @description 3D orbital navigation configuration
 */
export interface OrbitalConfig {
  radius: number;
  rotationSpeed: number;
  autoRotation: boolean;
  constraints: OrbitalConstraints;
}

/**
 * @interface VenturePosition
 * @description Venture positioning in 3D space
 */
export interface VenturePosition {
  ventureId: string;
  position: Vector3;
  rotation: Vector3;
  scale: number;
  orbitalPath?: OrbitalPath;
}

/**
 * @interface SpatialLayout
 * @description 3D spatial layout configuration
 */
export interface SpatialLayout {
  type: 'grid' | 'spherical' | 'organic' | 'custom';
  dimensions: Vector3;
  spacing: number;
  alignment: SpatialAlignment;
}

/**
 * @interface Gesture
 * @description Gesture recognition definition
 */
export interface Gesture {
  id: string;
  type: 'swipe' | 'pinch' | 'rotate' | 'tap' | 'longPress';
  direction?: GestureDirection;
  threshold: number;
  handler: GestureHandler;
}

/**
 * @interface PhysicsParameters
 * @description Physics simulation parameters
 */
export interface PhysicsParameters {
  mass: number;
  stiffness: number;
  damping: number;
  precision: number;
}

// =============================================================================
// ENUMERATIONS
// =============================================================================

export enum TemporalEasing {
  EASE_IN_OUT = 'easeInOut',
  EASE_IN_CUBIC = 'easeInCubic',
  EASE_OUT_CUBIC = 'easeOutCubic',
  EASE_IN_OUT_CUBIC = 'easeInOutCubic',
  CUSTOM_BEZIER = 'customBezier'
}

export enum NavigationLayer {
  CONTENT = 'content',
  INTERACTION = 'interaction',
  METADATA = 'metadata',
  TEMPORAL = 'temporal'
}

export enum TransitionTrigger {
  SCROLL = 'scroll',
  TIME = 'time',
  INTERACTION = 'interaction',
  CONTEXT = 'context'
}

export enum InteractionMode {
  ORBITAL = 'orbital',
  FIRST_PERSON = 'first_person',
  FREE = 'free',
  GUIDED = 'guided'
}

export enum ViewMode {
  GRID = 'grid',
  ORBITAL = 'orbital',
  LINEAR = 'linear',
  SPHERICAL = 'spherical',
  CUSTOM = 'custom'
}

export enum VisualizationMode {
  NETWORK = 'network',
  HIERARCHY = 'hierarchy',
  TIMELINE = 'timeline',
  GEO_SPATIAL = 'geo_spatial'
}

export enum GestureDirection {
  UP = 'up',
  DOWN = 'down',
  LEFT = 'left',
  RIGHT = 'right'
}

export enum MotionReductionLevel {
  NONE = 'none',
  REDUCED = 'reduced',
  ESSENTIAL = 'essential'
}

// =============================================================================
// UTILITY TYPES
// =============================================================================

/**
 * @type Vector3
 * @description 3D vector type for spatial coordinates
 */
export type Vector3 = [number, number, number];

/**
 * @type Vector4
 * @description 4D vector type for temporal-spatial coordinates
 */
export type Vector4 = [number, number, number, number];

/**
 * @type TemporalCoordinate
 * @description Combined spatial and temporal coordinate
 */
export type TemporalCoordinate = {
  spatial: Vector3;
  temporal: number;
};

/**
 * @type GestureHandler
 * @description Gesture recognition handler function
 */
export type GestureHandler = (gesture: Gesture, context: GestureContext) => void;

/**
 * @type ContextRule
 * @description Context-aware transition rule
 */
export type ContextRule = (userContext: UserContext, systemState: SystemState) => boolean;

// =============================================================================
// RESPONSE AND STATE TYPES
// =============================================================================

/**
 * @interface DimensionSystemState
 * @description Complete state of the dimensional system
 */
export interface DimensionSystemState {
  currentDimension: DimensionLevel;
  scrollBehavior: ScrollBehavior;
  spatialConfiguration: SpatialConfig;
  temporalState: TemporalState;
  accessibility: AccessibilityState;
  performance: PerformanceState;
}

/**
 * @interface DimensionTransition
 * @description Dimension level transition configuration
 */
export interface DimensionTransition {
  from: DimensionLevel;
  to: DimensionLevel;
  duration: number;
  easing: string;
  preserveContext: boolean;
}

/**
 * @interface DimensionalAnalytics
 * @description Analytics for dimensional system performance
 */
export interface DimensionalAnalytics {
  engagement: EngagementMetrics;
  performance: PerformanceMetrics;
  accessibility: AccessibilityMetrics;
  userSatisfaction: UserSatisfactionMetrics;
}

// =============================================================================
// API AND CONFIGURATION TYPES
// =============================================================================

/**
 * @interface DimensionSystemConfig
 * @description Complete configuration for dimensional experience system
 */
export interface DimensionSystemConfig {
  version: string;
  features: {
    scroll4D: TimeBasedParallaxConfig;
    spatial3D: SpatialConfig;
    enhanced2D: Enhanced2DConfig;
    accessibility1D: AccessibilityConfig;
  };
  performance: PerformanceConfig;
  compatibility: CompatibilityConfig;
  spiritual: SpiritualDimensionConfig;
}

/**
 * @interface SpiritualDimensionConfig
 * @description Spiritual integration for dimensional system
 */
export interface SpiritualDimensionConfig {
  sacredGeometry: boolean;
  culturalContext: CulturalContextConfig;
  ethicalConstraints: EthicalConstraint[];
  legacyPreservation: LegacyPreservationConfig;
}

// =============================================================================
// EXPORT ALL TYPES
// =============================================================================

export default {
  DimensionLevel,
  ScrollBehavior,
  SpatialAxis,
  
  // 4D Scroll System
  TimeBasedParallaxConfig,
  DepthPerceptionConfig,
  TemporalStorytellingConfig,
  MultiLayeredNavigation,
  ContextAwareTransition,
  
  // 3D Spatial Interface
  VentureOrbNavigation,
  ThreeDPortfolioGallery,
  SpatialContentMapping,
  InteractiveEcosystemVisualizer,
  HolographicProjectionConfig,
  
  // 2D Enhanced Experience
  MagneticScrollingConfig,
  GestureBasedControls,
  AdvancedParallaxEffects,
  SmoothScrollPhysics,
  PredictiveNavigation,
  
  // 1D Accessibility Mode
  PerformanceOptimization,
  ReducedMotionSupport,
  ScreenReaderCompatibility,
  KeyboardNavigation,
  HighContrastThemes,
  
  // Supporting Types
  DepthLayer,
  PerspectiveConfig,
  TimelineSegment,
  OrbitalConfig,
  VenturePosition,
  SpatialLayout,
  Gesture,
  PhysicsParameters,
  
  // Enums
  TemporalEasing,
  NavigationLayer,
  TransitionTrigger,
  InteractionMode,
  ViewMode,
  VisualizationMode,
  GestureDirection,
  MotionReductionLevel,
  
  // Utility Types
  Vector3,
  Vector4,
  TemporalCoordinate,
  GestureHandler,
  ContextRule,
  
  // State and Response Types
  DimensionSystemState,
  DimensionTransition,
  DimensionalAnalytics,
  
  // Configuration Types
  DimensionSystemConfig,
  SpiritualDimensionConfig
};