/**
 * Chereka Platform - Ethical Types System
 * Enterprise-Grade Spiritual Technology Type Definitions
 * 
 * @version 2.0.0
 * @module shared/types/ethical-types
 */

// ==================== CORE SPIRITUAL TYPES ====================

/**
 * Sacred Validation Result - Core spiritual compliance verification
 */
export interface SacredValidationResult {
  isValid: boolean;
  complianceLevel: SpiritualComplianceLevel;
  violations: EthicalViolation[];
  recommendations: SpiritualRecommendation[];
  culturalContext: CulturalContextScore;
  timestamp: Date;
  auditTrail: SacredAuditTrail;
}

/**
 * Spiritual Compliance Levels - Enterprise enforcement hierarchy
 */
export enum SpiritualComplianceLevel {
  SACRED = 'sacred',           // Highest spiritual integrity
  BLESSED = 'blessed',         // Full ethical compliance
  APPROVED = 'approved',       // Meets all requirements
  REVIEW_NEEDED = 'review',    // Requires human oversight
  VIOLATION = 'violation',     // Ethical breach detected
  FORBIDDEN = 'forbidden'      // Spiritual violation
}

/**
 * Three Pillars Integration - Faith, Discipline, Truth
 */
export interface ThreePillarsAssessment {
  faith: FaithAssessment;
  discipline: DisciplineAssessment;
  truth: TruthAssessment;
  overallAlignment: number; // 0-100% alignment score
  pillarSynergy: PillarSynergyMetric;
}

// ==================== FAITH-BASED TYPES ====================

export interface FaithAssessment {
  respectLevel: RespectLevel;
  culturalSensitivity: CulturalSensitivityScore;
  spiritualAppropriateness: SpiritualAppropriateness;
  interfaithHarmony: InterfaithHarmonyMetric;
  sacredSymbolUsage: SacredSymbolUsage;
}

export enum RespectLevel {
  REVERENT = 'reverent',       // Deep respect and understanding
  RESPECTFUL = 'respectful',   // Appropriate respect shown
  NEUTRAL = 'neutral',         // No disrespect detected
  CONCERNING = 'concerning',   // Potential disrespect
  DISRESPECTFUL = 'disrespectful' // Clear disrespect
}

export interface CulturalSensitivityScore {
  score: number; // 0-100
  contextAwareness: ContextAwarenessLevel;
  regionalAppropriateness: RegionalAppropriateness;
  historicalRespect: HistoricalRespectMetric;
}

// ==================== DISCIPLINE-BASED TYPES ====================

export interface DisciplineAssessment {
  ethicalBoundaries: EthicalBoundaryCompliance;
  consistency: ConsistencyMetric;
  commitmentLevel: CommitmentLevel;
  enforcementRigor: EnforcementRigor;
}

export interface EthicalBoundaryCompliance {
  manipulation: BoundaryStatus;
  exploitation: BoundaryStatus;
  misinformation: BoundaryStatus;
  culturalAppropriation: BoundaryStatus;
  privacyViolation: BoundaryStatus;
}

export enum BoundaryStatus {
  STRICT_COMPLIANCE = 'strict',
  COMPLIANT = 'compliant',
  BORDERLINE = 'borderline',
  MINOR_VIOLATION = 'minor_violation',
  MAJOR_VIOLATION = 'major_violation'
}

// ==================== TRUTH-BASED TYPES ====================

export interface TruthAssessment {
  factualAccuracy: FactualAccuracyScore;
  transparency: TransparencyLevel;
  attribution: AttributionQuality;
  aiDisclosure: AIDisclosureStatus;
}

export interface FactualAccuracyScore {
  verifiedFacts: number;
  unverifiedClaims: number;
  disputedContent: number;
  accuracyScore: number; // 0-100
  verificationSources: VerificationSource[];
}

// ==================== CULTURAL CONTEXT TYPES ====================

/**
 * Comprehensive Cultural Context Analysis
 */
export interface CulturalContextAnalysis {
  regionalContext: RegionalContext;
  spiritualTraditions: SpiritualTradition[];
  culturalAppropriateness: CulturalAppropriatenessScore;
  localizationRequirements: LocalizationRequirement[];
  heritagePreservation: HeritagePreservationStatus;
}

export interface RegionalContext {
  region: SpiritualRegion;
  subregions: string[];
  dominantFaiths: FaithTradition[];
  culturalNorms: CulturalNorm[];
  sensitiveTopics: SensitiveTopic[];
}

export enum SpiritualRegion {
  AFRICAN_TRADITIONAL = 'african_traditional',
  ABRAHAMIC = 'abrahamic',
  DHARMIC = 'dharmic',
  EAST_ASIAN = 'east_asian',
  INDIGENOUS = 'indigenous',
  SECULAR_SPIRITUAL = 'secular_spiritual',
  GLOBAL_ECUMENICAL = 'global_ecumenical'
}

// ==================== ETHICAL VIOLATION TYPES ====================

export interface EthicalViolation {
  id: string;
  type: ViolationType;
  severity: ViolationSeverity;
  context: ViolationContext;
  detectedBy: DetectionMethod;
  timestamp: Date;
  remediation: RemediationPlan;
  impact: ViolationImpact;
}

export enum ViolationType {
  SPIRITUAL_DISRESPECT = 'spiritual_disrespect',
  CULTURAL_APPROPRIATION = 'cultural_appropriation',
  SACRED_SYMBOL_MISUSE = 'sacred_symbol_misuse',
  TRUTH_VIOLATION = 'truth_violation',
  MANIPULATION = 'manipulation',
  EXPLOITATION = 'exploitation',
  PRIVACY_BREACH = 'privacy_breach',
  ACCESSIBILITY_VIOLATION = 'accessibility_violation'
}

export enum ViolationSeverity {
  MINOR = 'minor',           // Technical violation, low impact
  MODERATE = 'moderate',     // Ethical concern, medium impact
  SEVERE = 'severe',         // Serious violation, high impact
  CRITICAL = 'critical'      // Platform-threatening violation
}

// ==================== LEGACY BUILDING TYPES ====================

export interface LegacyImpactAssessment {
  generationalValue: GenerationalValueMetric;
  culturalContribution: CulturalContribution;
  sustainability: SustainabilityMetric;
  knowledgeTransmission: KnowledgeTransmissionScore;
  longTermImpact: LongTermImpactProjection;
}

export interface GenerationalValueMetric {
  currentGeneration: number; // 0-100
  nextGeneration: number;    // 0-100
  sevenGenerations: number;  // 0-100
  legacyScore: number;       // 0-100 overall
}

// ==================== AI BRANDING ETHICS TYPES ====================

/**
 * AI Logo Generation Ethical Compliance
 */
export interface LogoEthicalCompliance {
  spiritualSymbolism: SymbolismCompliance;
  culturalAppropriateness: CulturalAppropriateness;
  trademarkSafety: TrademarkSafety;
  accessibility: AccessibilityCompliance;
  ethicalStyle: EthicalStyleGuide;
}

export interface SymbolismCompliance {
  sacredSymbols: SacredSymbolUsage[];
  universalSymbols: UniversalSymbolUsage[];
  culturalSymbols: CulturalSymbolUsage[];
  symbolismScore: number; // 0-100
}

export interface SacredSymbolUsage {
  symbol: string;
  context: SymbolContext;
  appropriateness: AppropriatenessLevel;
  culturalOrigin: string;
  usageGuidelines: string[];
}

export enum AppropriatenessLevel {
  APPROPRIATE = 'appropriate',
  CONTEXT_DEPENDENT = 'context_dependent',
  INAPPROPRIATE = 'inappropriate',
  SACRED_RESTRICTED = 'sacred_restricted'
}

// ==================== COLOR HARMONY ETHICS TYPES ====================

export interface ColorEthicalCompliance {
  culturalMeanings: CulturalColorMeaning[];
  emotionalImpact: EmotionalImpactAssessment;
  accessibility: ColorAccessibility;
  spiritualHarmony: SpiritualColorHarmony;
}

export interface CulturalColorMeaning {
  color: string;
  culturalContext: string;
  positiveMeanings: string[];
  negativeMeanings: string[];
  sacredUsage: SacredColorUsage[];
  restrictions: ColorRestriction[];
}

export interface SpiritualColorHarmony {
  faithTraditions: FaithColorTradition[];
  ceremonialUsage: CeremonialColor[];
  seasonalAppropriateness: SeasonalColor[];
  harmonyScore: number; // 0-100
}

// ==================== VENTURE ECOSYSTEM ETHICS TYPES ====================

export interface VentureEthicalCompliance {
  individualVentures: VentureCompliance[];
  crossVentureEthics: CrossVentureEthics;
  resourceAllocation: ResourceAllocationEthics;
  synergyEthics: SynergyEthicalAssessment;
}

export interface VentureCompliance {
  ventureId: string;
  brandEthics: BrandEthicalAssessment;
  operationalEthics: OperationalEthics;
  impactMetrics: VentureImpactMetrics;
  complianceStatus: ComplianceStatus;
}

export interface CrossVentureEthics {
  fairCompetition: boolean;
  resourceSharing: ResourceSharingEthics;
  collaborationEthics: CollaborationEthics;
  conflictResolution: ConflictResolutionStatus;
}

// ==================== DIMENSIONAL UX ETHICS TYPES ====================

export interface DimensionalEthicalCompliance {
  motionSensitivity: MotionSensitivityCompliance;
  spiritualComfort: SpiritualComfortAssessment;
  culturalAppropriateness: CulturalUXAppropriateness;
  accessibility: DimensionalAccessibility;
}

export interface MotionSensitivityCompliance {
  reducedMotionSupport: boolean;
  seizureSafety: SeizureSafetyCompliance;
  vestibularSafety: VestibularSafety;
  performanceEthics: PerformanceEthicalStandards;
}

export interface SpiritualComfortAssessment {
  immersionLevel: ImmersionAppropriateness;
  sacredSpaceRespect: SacredSpaceCompliance;
  meditationCompatibility: MeditationSupport;
  spiritualFlow: SpiritualFlowMetric;
}

// ==================== PAYMENT & COMMERCE ETHICS TYPES ====================

export interface PaymentEthicalCompliance {
  transparency: PaymentTransparency;
  localSupport: LocalPaymentSupport;
  feeEthics: FeeEthicalStandards;
  financialInclusion: FinancialInclusionMetrics;
}

export interface PaymentTransparency {
  clearPricing: boolean;
  hiddenFees: boolean;
  refundPolicies: RefundPolicyCompliance;
  taxCompliance: TaxEthicalCompliance;
}

export interface LocalPaymentSupport {
  ethiopianGateways: EthiopianGatewaySupport;
  currencyFairness: CurrencyFairness;
  regionalAccessibility: RegionalAccessSupport;
}

// ==================== SECURITY & PRIVACY ETHICS TYPES ====================

export interface SpiritualDataProtection {
  dataClassification: SpiritualDataClassification;
  accessControl: SacredAccessControl;
  consentManagement: SpiritualConsentManagement;
  privacyEthics: PrivacyEthicalStandards;
}

export interface SpiritualDataClassification {
  prayerData: DataProtectionLevel;
  faithPreferences: DataProtectionLevel;
  culturalInformation: DataProtectionLevel;
  spiritualPractices: DataProtectionLevel;
  communityData: DataProtectionLevel;
}

export enum DataProtectionLevel {
  SACRED_PROTECTED = 'sacred_protected',     // Highest protection
  SPIRITUAL_SENSITIVE = 'spiritual_sensitive', // High sensitivity
  PERSONAL_BELIEF = 'personal_belief',      // Medium protection
  COMMUNITY_SHARED = 'community_shared',    // Shared with consent
  PUBLIC_WISDOM = 'public_wisdom'           // Public domain
}

// ==================== ANALYTICS & MONITORING ETHICS TYPES ====================

export interface SpiritualAnalyticsEthics {
  metricCollection: EthicalMetricCollection;
  impactMeasurement: SpiritualImpactMeasurement;
  privacyPreservation: AnalyticsPrivacy;
  transparency: AnalyticsTransparency;
}

export interface EthicalMetricCollection {
  soulfulEngagement: SoulfulEngagementMetrics;
  ethicalROI: EthicalROICalculation;
  communityImpact: CommunityImpactTracking;
  spiritualGrowth: SpiritualGrowthMetrics;
}

export interface SoulfulEngagementMetrics {
  meaningfulInteractions: number;
  spiritualDepth: number; // 0-100
  culturalResonance: number; // 0-100
  legacyContribution: number; // 0-100
}

// ==================== COMPLIANCE & ENFORCEMENT TYPES ====================

export interface EthicalComplianceFramework {
  validationSystems: ValidationSystem[];
  monitoring: ContinuousMonitoring;
  enforcement: EthicalEnforcement;
  improvement: ContinuousImprovement;
}

export interface ValidationSystem {
  systemId: string;
  type: ValidationType;
  coverage: FeatureCoverage[];
  effectiveness: ValidationEffectiveness;
  automation: AutomationLevel;
}

export enum ValidationType {
  REAL_TIME_SCAN = 'real_time_scan',
  BATCH_VALIDATION = 'batch_validation',
  HUMAN_REVIEW = 'human_review',
  AI_ASSISTED = 'ai_assisted',
  COMMUNITY_FEEDBACK = 'community_feedback'
}

// ==================== ENTERPRISE DEPLOYMENT TYPES ====================

export interface EnterpriseEthicalDeployment {
  regionalCompliance: RegionalComplianceMap;
  scalabilityEthics: ScalabilityEthicalStandards;
  performanceEthics: PerformanceEthicalRequirements;
  legacyDeployment: LegacyDeploymentEthics;
}

export interface RegionalComplianceMap {
  [region: string]: RegionalEthicalRequirements;
}

export interface RegionalEthicalRequirements {
  dataSovereignty: DataSovereigntyRequirements;
  culturalStandards: CulturalStandard[];
  legalFrameworks: LegalFrameworkCompliance;
  paymentSystems: PaymentSystemRequirements;
}

// ==================== INTEGRATION & API ETHICS TYPES ====================

export interface ThirdPartyEthicalCompliance {
  designTools: DesignToolEthics;
  businessTools: BusinessToolEthics;
  analyticsPlatforms: AnalyticsPlatformEthics;
  paymentProcessors: PaymentProcessorEthics;
}

export interface DesignToolEthics {
  culturalSensitivity: boolean;
  accessibilityCompliance: boolean;
  ethicalDesign: boolean;
  spiritualAppropriateness: boolean;
}

export interface APIEthicalStandards {
  endpointEthics: EndpointEthicalCompliance[];
  rateLimiting: EthicalRateLimiting;
  dataUsage: EthicalDataUsage;
  transparency: APITransparency;
}

// ==================== AUDIT & CERTIFICATION TYPES ====================

export interface EthicalAuditReport {
  auditId: string;
  timestamp: Date;
  scope: AuditScope;
  findings: AuditFinding[];
  recommendations: AuditRecommendation[];
  complianceScore: number; // 0-100
  certification: EthicalCertification;
}

export interface AuditScope {
  features: string[]; // Feature IDs from the 498 features
  systems: SystemScope[];
  timePeriod: AuditTimePeriod;
  depth: AuditDepth;
}

export interface EthicalCertification {
  level: CertificationLevel;
  validity: Date;
  issuingAuthority: string;
  verification: CertificationVerification;
}

export enum CertificationLevel {
  SACRED_COMPLIANT = 'sacred_compliant',
  ETHICAL_ENTERPRISE = 'ethical_enterprise',
  SPIRITUAL_STANDARD = 'spiritual_standard',
  CULTURAL_APPROVED = 'cultural_approved',
  BASIC_COMPLIANCE = 'basic_compliance'
}

// ==================== UTILITY & HELPER TYPES ====================

/**
 * Comprehensive type guards for runtime ethical validation
 */
export type EthicalTypeGuard<T> = (value: unknown) => value is T;

/**
 * Spiritual context wrapper for all platform operations
 */
export interface SpiritualContext {
  userId?: string;
  faithTradition?: FaithTradition;
  culturalBackground?: CulturalBackground;
  accessibilityNeeds?: AccessibilityNeeds;
  ethicalPreferences?: EthicalPreferences;
  timestamp: Date;
  sessionId: string;
}

/**
 * Enterprise-grade configuration for ethical systems
 */
export interface EthicalSystemConfig {
  validationStrictness: ValidationStrictnessLevel;
  culturalContext: CulturalContextConfig;
  spiritualSensitivity: SpiritualSensitivityConfig;
  enforcementMode: EnforcementMode;
  loggingLevel: EthicalLoggingLevel;
}

export enum ValidationStrictnessLevel {
  SACRED_STRICT = 'sacred_strict',     // Highest possible standards
  ENTERPRISE_HIGH = 'enterprise_high', // Enterprise compliance
  STANDARD = 'standard',               // Default compliance
  DEVELOPMENT = 'development',         // Development mode
  MINIMAL = 'minimal'                  // Basic checks only
}

// ==================== EXPORT ALL TYPES ====================

export type {
  // Re-export all interfaces for convenience
  SacredValidationResult as EthicalValidation,
  ThreePillarsAssessment as PillarsAssessment,
  CulturalContextAnalysis as CulturalAnalysis,
  EthicalViolation as Violation,
  LegacyImpactAssessment as LegacyAssessment,
  LogoEthicalCompliance as LogoEthics,
  ColorEthicalCompliance as ColorEthics,
  VentureEthicalCompliance as VentureEthics,
  DimensionalEthicalCompliance as DimensionalEthics,
  PaymentEthicalCompliance as PaymentEthics,
  SpiritualDataProtection as DataEthics,
  SpiritualAnalyticsEthics as AnalyticsEthics,
  EthicalComplianceFramework as ComplianceFramework,
  EnterpriseEthicalDeployment as DeploymentEthics,
  ThirdPartyEthicalCompliance as IntegrationEthics,
  EthicalAuditReport as AuditReport,
};

/**
 * Enterprise Ethical Types System
 * 
 * This module provides comprehensive type definitions for the Chereka Platform's
 * ethical and spiritual compliance system. All 498 features must implement
 * and extend these types to ensure enterprise-grade ethical operation.
 * 
 * @license Sacred Technology Covenant v2.0
 * @copyright Chereka Platform 2024
 */