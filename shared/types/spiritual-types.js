/**
 * Chereka Platform - Spiritual Types System
 * Enterprise-Grade Type Definitions for Spiritual Technology
 * Version: 2.0.0 | Deployment Ready
 */

// ==================== CORE SPIRITUAL ARCHITECTURE ====================

/**
 * Sacred Validation System Types
 */
export type SacredValidationLevel = 
  | 'SACRED_IMMEDIATE_BLOCK'
  | 'SACRED_HIGH_RISK'
  | 'SACRED_MEDIUM_RISK' 
  | 'SACRED_LOW_RISK'
  | 'SACRED_APPROVED';

export type SpiritualContentCategory =
  | 'PRAYER_AND_WORSHIP'
  | 'SACRED_SYMBOLS'
  | 'SPIRITUAL_TEACHINGS'
  | 'CULTURAL_PRACTICES'
  | 'ETHICAL_GUIDANCE'
  | 'COMMUNITY_BUILDING';

export interface SacredValidationResult {
  validationId: string;
  contentHash: string;
  riskLevel: SacredValidationLevel;
  flaggedElements: SpiritualFlaggedElement[];
  culturalContext: CulturalContextScore;
  ethicalCompliance: EthicalComplianceScore;
  recommendedActions: SacredAction[];
  auditTrail: SpiritualAuditEntry[];
  timestamp: Date;
}

export interface SpiritualFlaggedElement {
  elementType: 'SYMBOL' | 'TEXT' | 'IMAGE' | 'AUDIO' | 'VIDEO';
  elementContent: string;
  riskReason: string;
  culturalContext: string;
  suggestedAlternative?: string;
  confidenceScore: number; // 0-1
}

export interface CulturalContextScore {
  africanContext: number; // 0-1
  globalSensitivity: number; // 0-1
  religiousRespect: number; // 0-1
  culturalAppropriationRisk: number; // 0-1
  overallScore: number; // 0-1
}

export interface EthicalComplianceScore {
  truthAlignment: number; // 0-1
  disciplineAdherence: number; // 0-1
  faithRespect: number; // 0-1
  communityImpact: number; // 0-1
  legacyPotential: number; // 0-1
}

// ==================== THREE PILLARS INTEGRATION ====================

export type SpiritualPillar = 'FAITH' | 'DISCIPLINE' | 'TRUTH';

export interface ThreePillarsAssessment {
  faith: PillarScore;
  discipline: PillarScore;
  truth: PillarScore;
  overallAlignment: number; // 0-1
  improvementRecommendations: PillarRecommendation[];
}

export interface PillarScore {
  score: number; // 0-1
  strengths: string[];
  weaknesses: string[];
  alignmentMetrics: AlignmentMetric[];
}

export interface AlignmentMetric {
  metric: string;
  value: number;
  weight: number;
  description: string;
}

export interface PillarRecommendation {
  pillar: SpiritualPillar;
  recommendation: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  implementationSteps: string[];
  expectedImpact: number; // 0-1
}

// ==================== LEGACY BUILDING SYSTEM ====================

export type LegacyTimeframe = 
  | 'IMMEDIATE_IMPACT'
  | 'SHORT_TERM_1_3_YEARS'
  | 'MEDIUM_TERM_5_10_YEARS'
  | 'LONG_TERM_10_25_YEARS'
  | 'GENERATIONAL_25_PLUS_YEARS';

export interface LegacyImpactAssessment {
  legacyId: string;
  ventureId: string;
  timeframe: LegacyTimeframe;
  impactAreas: LegacyImpactArea[];
  projectedValue: GenerationalValue;
  riskFactors: LegacyRisk[];
  enhancementOpportunities: LegacyEnhancement[];
}

export interface LegacyImpactArea {
  area: 'CULTURAL_PRESERVATION' | 'COMMUNITY_DEVELOPMENT' | 'SPIRITUAL_GROWTH' | 'ECONOMIC_EMPOWERMENT';
  currentImpact: number; // 0-1
  potentialImpact: number; // 0-1
  metrics: LegacyMetric[];
}

export interface GenerationalValue {
  culturalPreservation: number; // 0-1
  knowledgeTransmission: number; // 0-1
  communityStrength: number; // 0-1
  spiritualGrowth: number; // 0-1
  economicSustainability: number; // 0-1
  calculatedValue: number; // 0-100
}

export interface LegacyRisk {
  riskType: 'CULTURAL_EROSION' | 'TECHNOLOGY_OBSOLESCENCE' | 'COMMUNITY_DISENGAGEMENT' | 'SPIRITUAL_DILUTION';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  probability: number; // 0-1
  mitigationStrategy: string[];
}

// ==================== DIMENSIONAL EXPERIENCE TECHNOLOGY ====================

export type DimensionLevel = '1D_ACCESSIBILITY' | '2D_ENHANCED' | '3D_SPATIAL' | '4D_TEMPORAL';

export interface DimensionalConfig {
  level: DimensionLevel;
  features: DimensionalFeature[];
  performanceRequirements: PerformanceRequirement;
  accessibilitySettings: AccessibilityConfig;
  spiritualCompatibility: SpiritualCompatibility;
}

export interface DimensionalFeature {
  feature: string;
  enabled: boolean;
  intensity: number; // 0-1
  userPreference: number; // 0-1
  performanceImpact: number; // 0-1
}

export interface SpiritualCompatibility {
  motionSensitivity: boolean;
  spiritualComfort: boolean;
  culturalAppropriateness: boolean;
  accessibilityCompliance: boolean;
}

// ==================== AI BRANDING STUDIO TYPES ====================

export type SpiritualSymbolCategory =
  | 'UNIVERSAL_SYMBOLS'
  | 'AFRICAN_HERITAGE'
  | 'RELIGIOUS_ICONS'
  | 'CULTURAL_PATTERNS'
  | 'NATURE_ELEMENTS'
  | 'MODERN_ABSTRACT';

export interface EthicalLogoDesign {
  designId: string;
  symbolism: SpiritualSymbolism[];
  colorHarmony: SpiritualColorPalette;
  culturalContext: CulturalContext;
  ethicalCompliance: EthicalCompliance;
  scalability: ScalabilityAssessment;
}

export interface SpiritualSymbolism {
  symbol: string;
  category: SpiritualSymbolCategory;
  meaning: string;
  culturalOrigin: string;
  appropriatenessScore: number; // 0-1
  usageGuidelines: string[];
}

export interface SpiritualColorPalette {
  primary: SpiritualColor;
  secondary: SpiritualColor[];
  accent: SpiritualColor[];
  culturalSignificance: ColorSignificance[];
  accessibility: AccessibilityScore;
  emotionalImpact: EmotionalImpact;
}

export interface SpiritualColor {
  hex: string;
  name: string;
  spiritualMeaning: string;
  culturalContext: string[];
  emotionalAssociation: string[];
  usageRestrictions?: string[];
}

// ==================== VENTURE ECOSYSTEM TYPES ====================

export type VentureCategory =
  | 'SPIRITUAL_TECHNOLOGY'
  | 'CULTURAL_PRESERVATION'
  | 'COMMUNITY_DEVELOPMENT'
  | 'EDUCATIONAL_INNOVATION'
  | 'ECONOMIC_EMPOWERMENT'
  | 'ENVIRONMENTAL_STEWARDSHIP';

export interface VenturePortfolio {
  portfolioId: string;
  ventures: Venture[];
  synergyMap: VentureSynergy[];
  resourceAllocation: ResourceDistribution;
  growthProjections: PortfolioGrowth;
  spiritualAlignment: PortfolioAlignment;
}

export interface Venture {
  ventureId: string;
  name: string;
  category: VentureCategory;
  spiritualPillars: SpiritualPillar[];
  legacyPotential: LegacyImpactAssessment;
  resourceRequirements: ResourceRequirements;
  performanceMetrics: VentureMetrics;
  ethicalCompliance: EthicalComplianceScore;
}

export interface VentureSynergy {
  sourceVentureId: string;
  targetVentureId: string;
  synergyType: 'RESOURCE_SHARING' | 'KNOWLEDGE_TRANSFER' | 'MARKET_ALIGNMENT' | 'TECHNOLOGY_INTEGRATION';
  strength: number; // 0-1
  mutualBenefits: string[];
  implementationStrategy: string;
}

// ==================== SPIRITUAL ANALYTICS TYPES ====================

export type AnalyticsTimeframe = 
  | 'REAL_TIME'
  | 'HOURLY'
  | 'DAILY'
  | 'WEEKLY'
  | 'MONTHLY'
  | 'QUARTERLY'
  | 'YEARLY'
  | 'GENERATIONAL';

export interface SpiritualAnalytics {
  timeframe: AnalyticsTimeframe;
  soulfulEngagement: EngagementMetrics;
  ethicalROI: ROICalculation;
  communityImpact: CommunityMetrics;
  spiritualGrowth: GrowthMetrics;
  legacyValue: LegacyIndex;
}

export interface EngagementMetrics {
  activeParticipation: number;
  meaningfulInteractions: number;
  spiritualDepth: number; // 0-1
  communityBuilding: number; // 0-1
  retentionRate: number; // 0-1
}

export interface ROICalculation {
  financialReturn: number;
  spiritualValue: number; // 0-1
  communityImpact: number; // 0-1
  culturalPreservation: number; // 0-1
  totalROI: number;
}

export interface LegacyIndex {
  currentValue: number; // 0-100
  projectedValue: number; // 0-100
  growthRate: number; // percentage
  contributingFactors: LegacyFactor[];
}

// ==================== SECURITY & COMPLIANCE TYPES ====================

export type SecurityLevel = 
  | 'SACRED_HIGHEST'
  | 'SPIRITUAL_SENSITIVE'
  | 'PERSONAL_BELIEFS'
  | 'COMMUNITY_DATA'
  | 'PUBLIC_SPIRITUAL';

export interface SpiritualSecurityConfig {
  dataClassification: SecurityLevel;
  accessControls: AccessControl[];
  encryptionStandards: EncryptionConfig;
  auditRequirements: AuditConfig;
  complianceFrameworks: ComplianceFramework[];
}

export interface AccessControl {
  userRole: SpiritualUserRole;
  permissions: Permission[];
  spiritualContext: SpiritualContext;
  overrideConditions: OverrideCondition[];
}

export type SpiritualUserRole =
  | 'SPIRITUAL_LEADER'
  | 'COMMUNITY_ELDER'
  | 'CULTURAL_EXPERT'
  | 'PLATFORM_ADMIN'
  | 'VENTURE_LEADER'
  | 'COMMUNITY_MEMBER'
  | 'VISITOR';

// ==================== PAYMENT & COMMERCE TYPES ====================

export type PaymentGateway = 
  | 'TELEBIRR'
  | 'CBE_BIRR'
  | 'CHAPA'
  | 'STRIPE'
  | 'PAYPAL'
  | 'LOCAL_BANK_TRANSFER';

export interface SpiritualPaymentConfig {
  supportedGateways: PaymentGateway[];
  currencyPreferences: CurrencyConfig;
  ethicalFeeStructure: FeeStructure;
  localCompliance: LocalCompliance;
  spiritualTithing?: TithingConfig;
}

export interface CurrencyConfig {
  primary: 'ETB' | 'USD' | 'EUR';
  supported: string[];
  conversionRates: ConversionRate[];
  localOptimization: boolean;
}

export interface TithingConfig {
  enabled: boolean;
  percentage: number; // 0-1
  distribution: TithingDistribution[];
  transparency: TransparencyReport;
}

// ==================== INTEGRATION ECOSYSTEM TYPES ====================

export type IntegrationCategory =
  | 'DESIGN_TOOLS'
  | 'MARKETING_PLATFORMS'
  | 'DEVELOPMENT_TOOLS'
  | 'BUSINESS_SYSTEMS'
  | 'SPIRITUAL_SERVICES';

export interface SpiritualIntegration {
  integrationId: string;
  category: IntegrationCategory;
  provider: string;
  ethicalCompliance: EthicalComplianceScore;
  dataSharing: DataSharingConfig;
  spiritualCompatibility: SpiritualCompatibility;
  configuration: IntegrationConfig;
}

export interface DataSharingConfig {
  allowedDataTypes: SpiritualDataType[];
  consentRequired: boolean;
  anonymization: AnonymizationConfig;
  retentionPolicy: RetentionPolicy;
}

export type SpiritualDataType =
  | 'PRAYER_PREFERENCES'
  | 'FAITH_PRACTICES'
  | 'CULTURAL_BACKGROUND'
  | 'COMMUNITY_ENGAGEMENT'
  | 'SPIRITUAL_GROWTH_METRICS';

// ==================== MOBILE & CROSS-PLATFORM TYPES ====================

export type DeviceCapability =
  | 'TOUCH_GESTURES'
  | 'BIOMETRIC_AUTH'
  | 'CAMERA_ACCESS'
  | 'LOCATION_SERVICES'
  | 'OFFLINE_STORAGE'
  | 'PUSH_NOTIFICATIONS';

export interface MobileSpiritualConfig {
  deviceOptimization: DeviceOptimization[];
  offlineCapabilities: OfflineConfig;
  spiritualNotifications: NotificationConfig;
  performanceRequirements: MobilePerformance;
}

export interface DeviceOptimization {
  deviceType: 'IOS' | 'ANDROID' | 'TABLET' | 'WEARABLE';
  spiritualFeatures: SpiritualFeature[];
  performanceTargets: PerformanceTarget[];
  accessibility: MobileAccessibility;
}

// ==================== ENTERPRISE DEPLOYMENT TYPES ====================

export type DeploymentEnvironment =
  | 'LOCAL_DEVELOPMENT'
  | 'SPIRITUAL_STAGING'
  | 'ETHICAL_PRODUCTION'
  | 'LEGACY_ARCHIVE'
  | 'DISASTER_RECOVERY';

export interface EnterpriseDeploymentConfig {
  environment: DeploymentEnvironment;
  spiritualCompliance: SpiritualComplianceConfig;
  performanceScaling: ScalingConfig;
  securityRequirements: SecurityRequirement[];
  monitoring: MonitoringConfig;
}

export interface SpiritualComplianceConfig {
  ethicalAI: AICompliance;
  culturalSensitivity: CulturalCompliance;
  dataProtection: DataCompliance;
  accessibility: AccessibilityCompliance;
}

export interface ScalingConfig {
  minimumInstances: number;
  maximumInstances: number;
  scalingTriggers: ScalingTrigger[];
  performanceThresholds: PerformanceThreshold[];
  spiritualLoadConsideration: SpiritualLoadConfig;
}

// ==================== ADVANCED SPIRITUAL AI TYPES ====================

export type AISpiritualContext =
  | 'PRAYER_GUIDANCE'
  | 'SACRED_TEXT_ANALYSIS'
  | 'CULTURAL_CONTEXT'
  | 'ETHICAL_DILEMMA'
  | 'SPIRITUAL_GROWTH'
  | 'COMMUNITY_HARMONY';

export interface SpiritualAIRequest {
  requestId: string;
  context: AISpiritualContext;
  userContext: UserSpiritualContext;
  culturalBackground: CulturalBackground;
  ethicalConstraints: EthicalConstraint[];
  responseRequirements: ResponseRequirement[];
}

export interface UserSpiritualContext {
  faithTradition?: string;
  spiritualLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'TEACHER';
  culturalBackground: string;
  preferredLanguage: string;
  accessibilityNeeds: string[];
}

export interface EthicalConstraint {
  constraintType: 'CULTURAL_SENSITIVITY' | 'RELIGIOUS_RESPECT' | 'PERSONAL_BELIEFS' | 'COMMUNITY_STANDARDS';
  description: string;
  enforcementLevel: 'STRICT' | 'GUIDANCE' | 'ADVISORY';
}

// ==================== COMPREHENSIVE TYPE EXPORTS ====================

export type {
  // Core Spiritual Types
  SacredValidationResult as SacredValidation,
  SpiritualFlaggedElement as FlaggedElement,
  CulturalContextScore as CulturalScore,
  EthicalComplianceScore as EthicalScore,
  
  // Three Pillars Types
  ThreePillarsAssessment as PillarsAssessment,
  PillarScore as SpiritualPillarScore,
  
  // Legacy Building Types
  LegacyImpactAssessment as LegacyAssessment,
  GenerationalValue as SpiritualValue,
  
  // AI Branding Types
  EthicalLogoDesign as SpiritualLogo,
  SpiritualSymbolism as Symbolism,
  
  // Venture Ecosystem Types
  VenturePortfolio as SpiritualPortfolio,
  Venture as SpiritualVenture,
  
  // Analytics Types
  SpiritualAnalytics as Analytics,
  EngagementMetrics as SpiritualEngagement,
  
  // Security Types
  SpiritualSecurityConfig as SecurityConfig,
  
  // Payment Types
  SpiritualPaymentConfig as PaymentConfig,
  
  // Integration Types
  SpiritualIntegration as Integration,
  
  // Mobile Types
  MobileSpiritualConfig as MobileConfig,
  
  // Deployment Types
  EnterpriseDeploymentConfig as DeploymentConfig,
  
  // AI Types
  SpiritualAIRequest as AIRequest,
};

// ==================== UTILITY TYPES ====================

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type SpiritualRequirement = {
  must: string[];
  should: string[];
  could: string[];
  wont: string[];
};

export type ComplianceStatus = 
  | 'FULLY_COMPLIANT'
  | 'PARTIALLY_COMPLIANT'
  | 'NON_COMPLIANT'
  | 'UNDER_REVIEW'
  | 'EXEMPT';

export type SpiritualPriority = 
  | 'SACRED_IMMEDIATE'
  | 'HIGH_SPIRITUAL'
  | 'MEDIUM_ETHICAL'
  | 'LOW_ENHANCEMENT'
  | 'OPTIONAL_FEATURE';

// ==================== ENUMERATIONS ====================

export const SpiritualPillars = {
  FAITH: 'FAITH',
  DISCIPLINE: 'DISCIPLINE', 
  TRUTH: 'TRUTH',
} as const;

export const DimensionLevels = {
  ACCESSIBILITY: '1D_ACCESSIBILITY',
  ENHANCED: '2D_ENHANCED',
  SPATIAL: '3D_SPATIAL',
  TEMPORAL: '4D_TEMPORAL',
} as const;

export const VentureCategories = {
  SPIRITUAL_TECH: 'SPIRITUAL_TECHNOLOGY',
  CULTURAL: 'CULTURAL_PRESERVATION',
  COMMUNITY: 'COMMUNITY_DEVELOPMENT',
  EDUCATION: 'EDUCATIONAL_INNOVATION',
  ECONOMIC: 'ECONOMIC_EMPOWERMENT',
  ENVIRONMENTAL: 'ENVIRONMENTAL_STEWARDSHIP',
} as const;

// ==================== TYPE GUARDS ====================

export const isSacredValidationResult = (obj: any): obj is SacredValidationResult => {
  return obj && typeof obj.validationId === 'string' && Array.isArray(obj.flaggedElements);
};

export const isThreePillarsAssessment = (obj: any): obj is ThreePillarsAssessment => {
  return obj && typeof obj.overallAlignment === 'number' && Array.isArray(obj.improvementRecommendations);
};

export const isLegacyImpactAssessment = (obj: any): obj is LegacyImpactAssessment => {
  return obj && typeof obj.legacyId === 'string' && Array.isArray(obj.impactAreas);
};

// ==================== DEFAULT CONFIGS ====================

export const DEFAULT_SPIRITUAL_CONFIG: SpiritualCompatibility = {
  motionSensitivity: true,
  spiritualComfort: true,
  culturalAppropriateness: true,
  accessibilityCompliance: true,
};

export const DEFAULT_ETHICAL_SCORE: EthicalComplianceScore = {
  truthAlignment: 1,
  disciplineAdherence: 1,
  faithRespect: 1,
  communityImpact: 1,
  legacyPotential: 1,
};

export const DEFAULT_CULTURAL_SCORE: CulturalContextScore = {
  africanContext: 1,
  globalSensitivity: 1,
  religiousRespect: 1,
  culturalAppropriationRisk: 0,
  overallScore: 1,
};

export default {
  // Core Exports
  SacredValidationLevel,
  SpiritualPillar,
  DimensionLevel,
  VentureCategory,
  
  // Interface Exports
  SacredValidationResult,
  ThreePillarsAssessment,
  LegacyImpactAssessment,
  EthicalLogoDesign,
  VenturePortfolio,
  SpiritualAnalytics,
  
  // Utility Exports
  SpiritualRequirement,
  ComplianceStatus,
  SpiritualPriority,
  
  // Constants
  SpiritualPillars,
  DimensionLevels,
  VentureCategories,
  
  // Type Guards
  isSacredValidationResult,
  isThreePillarsAssessment,
  isLegacyImpactAssessment,
  
  // Defaults
  DEFAULT_SPIRITUAL_CONFIG,
  DEFAULT_ETHICAL_SCORE,
  DEFAULT_CULTURAL_SCORE,
};