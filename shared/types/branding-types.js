/**
 * Chereka Platform - Enterprise Branding Types
 * Spiritual AI Branding Studio Type Definitions
 * Version: 2.0.0 | Deployment Ready
 */

// ==================== CORE SPIRITUAL TYPES ====================

/**
 * Sacred Validation Result - Ensures all branding aligns with spiritual principles
 */
export type SacredValidationResult = {
  isValid: boolean;
  complianceLevel: 'SACRED' | 'BLESSED' | 'ETHICAL' | 'NEEDS_REVIEW' | 'REJECTED';
  spiritualScore: number; // 0-100
  ethicalWarnings: EthicalWarning[];
  culturalAppropriateness: CulturalAppropriateness;
  faithRespect: FaithRespectMetrics;
  timestamp: Date;
  validatorVersion: string;
};

/**
 * Ethical Warning System - Prevents harmful or inappropriate branding
 */
export type EthicalWarning = {
  level: 'CRITICAL' | 'WARNING' | 'ADVISORY';
  category: EthicalWarningCategory;
  message: string;
  feature: keyof BrandingFeatures;
  remediation: string;
  references?: SacredReference[];
};

export type EthicalWarningCategory = 
  | 'CULTURAL_APPROPRIATION'
  | 'RELIGIOUS_SENSITIVITY'
  | 'SYMBOL_MISUSE'
  | 'COLOR_MISREPRESENTATION'
  | 'SPIRITUAL_MISALIGNMENT'
  | 'HISTORICAL_INACCURACY'
  | 'COMMUNITY_HARM'
  | 'LEGACY_VIOLATION';

// ==================== LOGO GENERATION TYPES ====================

/**
 * AI Logo Generation Request - With spiritual context
 */
export type LogoGenerationRequest = {
  ventureId: string;
  ventureType: VentureType;
  spiritualContext: SpiritualContext;
  designPreferences: LogoDesignPreferences;
  culturalConstraints: CulturalConstraints;
  sacredSymbolism: SacredSymbolismPreferences;
  technicalSpecs: LogoTechnicalSpecifications;
  validationLevel: ValidationLevel;
};

/**
 * Spiritual Context for Logo Design
 */
export type SpiritualContext = {
  faithAlignment: FaithType[];
  culturalHeritage: CulturalHeritage[];
  coreValues: CoreValue[];
  legacyIntent: LegacyIntent;
  communityFocus: CommunityType[];
  ethicalBoundaries: EthicalBoundary[];
};

export type FaithType = 
  | 'CHRISTIANITY' | 'ISLAM' | 'JUDAISM' | 'HINDUISM' | 'BUDDHISM'
  | 'AFRICAN_TRADITIONAL' | 'INDIGENOUS_SPIRITUALITY' | 'INTERFAITH'
  | 'SPIRITUAL_NOT_RELIGIOUS' | 'SECULAR_ETHICAL';

export type CulturalHeritage = {
  region: string;
  ethnicity?: string;
  traditions: string[];
  sacredSymbols: string[];
  colorMeanings: ColorMeaning[];
};

/**
 * Logo Design Preferences with Spiritual Guardrails
 */
export type LogoDesignPreferences = {
  style: LogoStyle;
  complexity: 'MINIMAL' | 'MODERATE' | 'DETAILED' | 'SACRED_COMPLEX';
  colorPreference: ColorPreference;
  symbolism: SymbolismPreference;
  typography: TypographyPreference;
  spiritualElements: SpiritualElement[];
  prohibitedElements: ProhibitedElement[];
  motionPreferences?: LogoMotionPreferences;
};

export type LogoStyle = 
  | 'MODERN_SACRED' | 'TRADITIONAL_HERITAGE' | 'FUTURISTIC_ETHICAL'
  | 'ORGANIC_SPIRITUAL' | 'GEOMETRIC_SACRED' | 'MINIMAL_BLESSED';

export type SpiritualElement = {
  type: 'SACRED_GEOMETRY' | 'CULTURAL_SYMBOL' | 'NATURE_INSPIRED' | 'DIVINE_PATTERN';
  significance: string;
  culturalContext: string;
  usageGuidelines: string;
};

/**
 * AI Logo Generation Response
 */
export type LogoGenerationResponse = {
  logoId: string;
  designs: LogoDesign[];
  spiritualValidation: SacredValidationResult;
  culturalAnalysis: CulturalAnalysis;
  technicalSpecifications: LogoTechnicalSpecifications;
  usageGuidelines: LogoUsageGuidelines;
  revisionHistory: LogoRevision[];
};

export type LogoDesign = {
  id: string;
  svgData: string;
  pngPreview: string;
  spiritualMeaning: SpiritualMeaning;
  colorPsychology: ColorPsychology[];
  culturalSignificance: CulturalSignificance[];
  scalabilityScore: number;
  accessibilityScore: number;
  ethicalCompliance: EthicalCompliance;
  variants: LogoVariant[];
};

// ==================== COLOR HARMONY ENGINE TYPES ====================

/**
 * Spiritual Color Palette System
 */
export type ColorPaletteRequest = {
  ventureContext: VentureContext;
  spiritualIntent: SpiritualIntent;
  culturalContext: CulturalContext;
  emotionalGoals: EmotionalGoal[];
  accessibilityRequirements: AccessibilityLevel;
  industryConstraints: IndustryColorNorms;
};

export type SpiritualColorPalette = {
  paletteId: string;
  name: string;
  spiritualTheme: SpiritualTheme;
  colors: SpiritualColor[];
  harmonies: ColorHarmony[];
  culturalMeanings: CulturalColorMeaning[];
  emotionalImpact: EmotionalImpact;
  accessibility: AccessibilityCompliance;
  usageRules: ColorUsageRules;
};

export type SpiritualColor = {
  name: string;
  hex: string;
  rgb: RGB;
  hsl: HSL;
  spiritualMeaning: string;
  culturalAssociations: CulturalAssociation[];
  emotionalWeight: number;
  usageContext: ColorUsageContext[];
  contrastCompliance: ContrastLevel;
};

export type ColorHarmony = {
  type: 'ANALOGOUS' | 'COMPLEMENTARY' | 'TRIADIC' | 'SACRED_GEOMETRY' | 'CULTURAL_TRADITIONAL';
  colors: SpiritualColor[];
  spiritualSignificance: string;
  applicationGuidelines: string;
};

// ==================== MOCKUP GENERATOR TYPES ====================

/**
 * Enterprise Mockup Generation System
 */
export type MockupGenerationRequest = {
  brandKit: BrandKit;
  templateType: MockupTemplateType;
  content: MockupContent;
  spiritualContext: SpiritualContext;
  outputRequirements: OutputRequirements;
  validationRules: ValidationRules;
};

export type MockupTemplateType = {
  category: MockupCategory;
  industry: IndustryType;
  platform: PlatformType;
  culturalAdaptation: CulturalAdaptation;
  spiritualAppropriateness: SpiritualAppropriateness;
};

export type MockupCategory = 
  | 'DIGITAL_PLATFORMS' | 'PRINT_MATERIALS' | 'ENVIRONMENTAL'
  | 'PRODUCT_PACKAGING' | 'APPAREL_MERCHANDISE' | 'SACRED_SPACES';

export type BrandKit = {
  logo: LogoSpecifications;
  colorPalette: SpiritualColorPalette;
  typography: TypographySystem;
  imagery: ImageryGuidelines;
  spiritualElements: SpiritualElementLibrary;
  usageRules: BrandUsageRules;
};

export type MockupContent = {
  headlines: SacredCopy[];
  bodyText: SpiritualContent[];
  imagery: SpiritualImagery[];
  callsToAction: EthicalCTA[];
  spiritualMessages: SpiritualMessage[];
};

export type MockupGenerationResponse = {
  mockupId: string;
  templates: MockupTemplate[];
  spiritualValidation: SacredValidationResult;
  culturalAppropriateness: CulturalAppropriatenessScore;
  technicalSpecs: TechnicalSpecifications;
  usageRights: UsageRights;
  exportFormats: ExportFormat[];
};

// ==================== BRAND STRATEGY AI TYPES ====================

/**
 * Spiritual Brand Strategy Framework
 */
export type BrandStrategyRequest = {
  venture: VentureProfile;
  spiritualFoundation: SpiritualFoundation;
  marketContext: MarketContext;
  legacyGoals: LegacyGoals;
  ethicalConstraints: EthicalConstraints;
};

export type SpiritualBrandStrategy = {
  strategyId: string;
  coreIdentity: CoreBrandIdentity;
  messagingFramework: SpiritualMessaging;
  visualIdentity: SpiritualVisualIdentity;
  implementationPlan: ImplementationRoadmap;
  measurementFramework: ImpactMeasurement;
  spiritualCompliance: SpiritualCompliance;
};

export type CoreBrandIdentity = {
  sacredPurpose: string;
  spiritualMission: string;
  legacyVision: string;
  coreValues: CoreValue[];
  ethicalPrinciples: EthicalPrinciple[];
  culturalPositioning: CulturalPositioning;
};

export type SpiritualMessaging = {
  sacredTone: SacredTone;
  valueProposition: SpiritualValueProposition;
  storytelling: SacredStorytelling;
  communicationGuidelines: CommunicationGuidelines;
  culturalAdaptation: CulturalAdaptationFramework;
};

// ==================== VENTURE ECOSYSTEM TYPES ====================

/**
 * 10-Venture Portfolio Branding Coordination
 */
export type VenturePortfolioBranding = {
  portfolioId: string;
  masterBrand: SpiritualBrandStrategy;
  ventureBrands: Map<string, VentureBrand>;
  crossVentureHarmony: BrandHarmony;
  sharedResources: SharedBrandResources;
  consistencyRules: PortfolioConsistencyRules;
};

export type VentureBrand = {
  ventureId: string;
  brandStrategy: SpiritualBrandStrategy;
  visualIdentity: SpiritualVisualIdentity;
  spiritualAlignment: SpiritualAlignment;
  culturalContext: CulturalContext;
  implementationStatus: ImplementationStatus;
};

export type BrandHarmony = {
  visualConsistency: VisualConsistency;
  spiritualAlignment: SpiritualAlignment;
  culturalCoherence: CulturalCoherence;
  ethicalUnity: EthicalUnity;
  legacyContinuity: LegacyContinuity;
};

// ==================== TECHNICAL SPECIFICATION TYPES ====================

/**
 * Logo Technical Specifications
 */
export type LogoTechnicalSpecifications = {
  formats: ExportFormat[];
  sizes: LogoSize[];
  colorSpaces: ColorSpace[];
  fileStructures: FileStructure[];
  performance: PerformanceMetrics;
  accessibility: AccessibilitySpecifications;
};

export type ExportFormat = {
  type: 'SVG' | 'PNG' | 'JPG' | 'PDF' | 'EPS' | 'WEBP';
  purpose: string;
  quality: number;
  compression: CompressionSettings;
  spiritualPreservation: boolean;
};

export type LogoSize = {
  name: string;
  width: number;
  height: number;
  usageContext: string;
  spiritualClarity: boolean;
};

/**
 * Color System Technical Specifications
 */
export type ColorSystemSpecs = {
  colorSpaces: ColorSpaceSupport;
  contrastRatios: ContrastRatios;
  accessibility: WCAGCompliance;
  spiritualPreservation: SpiritualColorPreservation;
  culturalAccuracy: CulturalColorAccuracy;
};

// ==================== SPIRITUAL ANALYTICS TYPES ====================

/**
 * Branding Impact Analytics
 */
export type BrandingAnalytics = {
  spiritualImpact: SpiritualImpactMetrics;
  culturalReception: CulturalReceptionMetrics;
  ethicalCompliance: EthicalComplianceMetrics;
  businessPerformance: BusinessPerformanceMetrics;
  legacyBuilding: LegacyBuildingMetrics;
};

export type SpiritualImpactMetrics = {
  alignmentScore: number;
  communityApproval: number;
  culturalResonance: number;
  ethicalIntegrity: number;
  legacyPotential: number;
};

export type CulturalReceptionMetrics = {
  appropriatenessScore: number;
  communityFeedback: CommunityFeedback[];
  culturalExpertReviews: ExpertReview[];
  adaptationEffectiveness: number;
};

// ==================== ENUMERATIONS & CONSTANTS ====================

export type ValidationLevel = 
  | 'BASIC_ETHICAL' 
  | 'CULTURAL_SENSITIVITY' 
  | 'SPIRITUAL_DEEP' 
  | 'SACRED_STRICT';

export type CoreValue = 
  | 'TRUTH' | 'COMPASSION' | 'JUSTICE' | 'HUMILITY' 
  | 'INTEGRITY' | 'SERVICE' | 'STEWARDSHIP' | 'LEGACY';

export type SacredTone = 
  | 'REVERENT' | 'INSPIRATIONAL' | 'EDUCATIONAL' | 'NURTURING'
  | 'AUTHORITATIVE' | 'COMPASSIONATE' | 'CELEBRATORY' | 'CONTEMPLATIVE';

export type IndustryType = 
  | 'SPIRITUAL_SERVICES' | 'EDUCATION' | 'HEALTHCARE' | 'TECHNOLOGY'
  | 'SOCIAL_ENTERPRISE' | 'ARTS_CULTURE' | 'ENVIRONMENTAL' | 'COMMUNITY_DEVELOPMENT';

export type CommunityType = 
  | 'FAITH_BASED' | 'CULTURAL' | 'LOCAL_COMMUNITY' | 'GLOBAL_DIASPORA'
  | 'INTEREST_BASED' | 'PROFESSIONAL' | 'GENERATIONAL';

// ==================== UTILITY TYPES ====================

export type RGB = { r: number; g: number; b: number };
export type HSL = { h: number; s: number; l: number };

export type SpiritualMeaning = {
  primaryMeaning: string;
  culturalVariations: CulturalVariation[];
  historicalContext: string;
  modernInterpretation: string;
  usageGuidelines: string;
};

export type CulturalSignificance = {
  culture: string;
  meaning: string;
  appropriateUsage: string;
  prohibitedContexts: string[];
};

export type EthicalCompliance = {
  overallScore: number;
  culturalAppropriateness: number;
  spiritualRespect: number;
  communityImpact: number;
  legacyConsideration: number;
};

// ==================== RESPONSE & ERROR TYPES ====================

export type BrandingAPIResponse<T> = {
  success: boolean;
  data?: T;
  spiritualValidation?: SacredValidationResult;
  warnings?: EthicalWarning[];
  errors?: BrandingError[];
  metadata: ResponseMetadata;
};

export type BrandingError = {
  code: BrandingErrorCode;
  message: string;
  level: 'ERROR' | 'WARNING' | 'INFO';
  feature: keyof BrandingFeatures;
  remediation?: string;
  spiritualContext?: string;
};

export type BrandingErrorCode = 
  | 'CULTURAL_APPROPRIATION_DETECTED'
  | 'SACRED_SYMBOL_MISUSE'
  | 'SPIRITUAL_MISALIGNMENT'
  | 'ETHICAL_BOUNDARY_VIOLATION'
  | 'TECHNICAL_VALIDATION_FAILED'
  | 'ACCESSIBILITY_NON_COMPLIANT'
  | 'LEGACY_IMPACT_CONCERN'
  | 'COMMUNITY_HARM_RISK';

// ==================== FEATURE MAPPING TYPES ====================

/**
 * Complete Branding Features Mapping
 */
export type BrandingFeatures = {
  // Logo Generation Suite (24 features)
  ethicalLogoGenerator: boolean;
  spiritualSymbolismEngine: boolean;
  culturalAppropriatenessChecker: boolean;
  sacredGeometryIntegration: boolean;
  meaningBasedDesign: boolean;
  ethicalStyleGuide: boolean;
  realtimeLogoEditor: boolean;
  colorHarmonyAdjuster: boolean;
  symbolLibrary: boolean;
  typographyPairingSystem: boolean;
  layoutOptimization: boolean;
  spiritualComplianceCheck: boolean;
  culturalSensitivityScanner: boolean;
  trademarkAvailabilityCheck: boolean;
  scalabilityTesting: boolean;
  accessibilityCompliance: boolean;
  multiFormatExport: boolean;
  brandKitGenerator: boolean;
  socialMediaOptimization: boolean;
  printReadyFiles: boolean;
  usageGuidelines: boolean;

  // Color Harmony Engine (16 features)
  spiritualColorMeanings: boolean;
  culturalContextAnalysis: boolean;
  emotionalImpactCalculator: boolean;
  industrySpecificPalettes: boolean;
  seasonalColorSystems: boolean;
  accessibilityContrastChecker: boolean;
  colorBlindnessSimulator: boolean;
  gradientGenerator: boolean;
  dynamicColorSystems: boolean;
  brandColorEvolution: boolean;
  culturalAppropriateness: boolean;
  emotionalAlignment: boolean;
  spiritualHarmonyCheck: boolean;
  cssVariableGenerator: boolean;
  designSystemIntegration: boolean;
  paletteDocumentation: boolean;

  // Mockup Generator (32 features)
  templateLibrary: boolean;
  industrySpecializations: boolean;
  platformVariations: boolean;
  culturalAdaptations: boolean;
  seasonalTemplates: boolean;
  aiContentPlacement: boolean;
  brandConsistencyChecker: boolean;
  responsiveDesignPreview: boolean;
  realtimeCustomization: boolean;
  multiDeviceSimulation: boolean;
  threeDVisualization: boolean;
  interactivePrototypes: boolean;
  animationIntegration: boolean;
  arVrPreview: boolean;
  printSimulation: boolean;
  highResolutionExport: boolean;
  presentationMode: boolean;
  clientSharingPortal: boolean;
  feedbackCollection: boolean;
  versionControl: boolean;

  // Brand Strategy AI (28 features)
  spiritualBrandAudit: boolean;
  coreValueIdentification: boolean;
  missionStatementGenerator: boolean;
  visionDevelopmentTools: boolean;
  culturalPositioningAnalysis: boolean;
  legacyBuildingFramework: boolean;
  sacredCopywritingAI: boolean;
  valuePropositionCrafting: boolean;
  storytellingFramework: boolean;
  toneOfVoiceGuide: boolean;
  culturalAdaptationTools: boolean;
  ethicalCompetitorAnalysis: boolean;
  spiritualMarketMapping: boolean;
  nicheIdentification: boolean;
  growthOpportunityFinder: boolean;
  partnershipCompatibility: boolean;
  brandLaunchPlanner: boolean;
  contentCalendarGenerator: boolean;
  campaignStrategyBuilder: boolean;
  roiProjectionCalculator: boolean;
  legacyGrowthTracker: boolean;
};

// ==================== DEPLOYMENT READY EXPORTS ====================

export default {
  SacredValidationResult,
  LogoGenerationRequest,
  LogoGenerationResponse,
  SpiritualColorPalette,
  MockupGenerationRequest,
  BrandStrategyRequest,
  SpiritualBrandStrategy,
  VenturePortfolioBranding,
  BrandingAnalytics,
  BrandingAPIResponse,
  BrandingError,
  BrandingFeatures
};