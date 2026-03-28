/**
 * Venture Ecosystem Type Definitions
 * Enterprise-level TypeScript interfaces for Chereka Platform
 * Aligned with 35 Venture System Features and 42 Portfolio Features
 */

// ==================== CORE VENTURE TYPES ====================

/**
 * Spiritual Venture Framework - Core venture definition with spiritual integrity
 */
export interface SacredVenture {
  id: string;
  name: string;
  description: string;
  spiritualPillars: ThreePillars;
  ethicalCompliance: EthicalComplianceScore;
  legacyImpact: LegacyImpactMetrics;
  ventureType: VentureType;
  status: VentureStatus;
  timeline: VentureTimeline;
  resources: VentureResources;
  team: VentureTeam;
  financials: VentureFinancials;
  analytics: VentureAnalytics;
  createdAt: Date;
  updatedAt: Date;
  spiritualAuditTrail: SpiritualAuditEntry[];
}

/**
 * Three Pillars Integration - Faith, Discipline, Truth
 */
export interface ThreePillars {
  faith: {
    score: number; // 0-100
    alignment: SpiritualAlignment;
    principles: string[];
    validation: FaithValidation;
  };
  discipline: {
    score: number; // 0-100
    practices: DisciplinePractice[];
    consistency: ConsistencyMetrics;
    enforcement: DisciplineEnforcement;
  };
  truth: {
    score: number; // 0-100
    verification: TruthVerification;
    transparency: TransparencyMetrics;
    authenticity: AuthenticityScore;
  };
}

/**
 * Venture Portfolio Management - 10-Venture System
 */
export interface VenturePortfolio {
  id: string;
  name: string;
  description: string;
  ownerId: string;
  ventures: SacredVenture[];
  portfolioAnalytics: PortfolioAnalytics;
  resourceAllocation: ResourceAllocation;
  synergyMatrix: SynergyMatrix;
  growthProjections: GrowthProjection[];
  riskAssessment: PortfolioRiskAssessment;
  spiritualAlignment: PortfolioSpiritualAlignment;
}

// ==================== VENTURE MANAGEMENT TYPES ====================

/**
 * Venture Dashboard - Comprehensive overview and analytics
 */
export interface VentureDashboard {
  portfolioOverview: PortfolioOverview;
  performanceAnalytics: PerformanceAnalytics;
  resourceAllocation: ResourceAllocation;
  synergyIdentification: SynergyIdentification[];
  growthProjections: GrowthProjection[];
  spiritualHealth: SpiritualHealthMetrics;
  riskAlerts: RiskAlert[];
  opportunityInsights: OpportunityInsight[];
}

/**
 * Individual Venture Management - Detailed venture control
 */
export interface VentureManagement {
  ventureId: string;
  customBranding: VentureBranding;
  independentAnalytics: VentureAnalytics;
  resourceTracking: ResourceTracking;
  teamCollaboration: TeamCollaboration;
  milestoneTracking: MilestoneTracking;
  spiritualProgress: SpiritualProgress;
}

/**
 * Ecosystem Analytics - Cross-venture insights
 */
export interface EcosystemAnalytics {
  crossVentureInsights: CrossVentureInsight[];
  sharedResourceOptimization: ResourceOptimization;
  marketPositionMapping: MarketPosition[];
  competitiveLandscape: CompetitiveAnalysis;
  investmentOpportunities: InvestmentOpportunity[];
  spiritualSynergy: SpiritualSynergyMetrics;
}

/**
 * Venture Integration - Shared services and unification
 */
export interface VentureIntegration {
  sharedServicePlatform: SharedServices;
  unifiedBrandArchitecture: UnifiedBranding;
  crossPromotionTools: CrossPromotion;
  talentSharingSystem: TalentSharing;
  knowledgeBaseIntegration: KnowledgeIntegration;
}

// ==================== PORTFOLIO SHOWCASE TYPES ====================

/**
 * Project Management System - Complete project lifecycle
 */
export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  featured: boolean;
  status: ProjectStatus;
  timeline: ProjectTimeline;
  client?: ClientInfo;
  team: ProjectTeam;
  deliverables: Deliverable[];
  caseStudy?: CaseStudy;
  spiritualImpact: SpiritualImpact;
  analytics: ProjectAnalytics;
}

/**
 * Advanced Display Modes - Multiple view configurations
 */
export interface DisplayConfiguration {
  viewMode: ViewMode;
  layout: LayoutType;
  filters: FilterCriteria;
  sort: SortCriteria;
  search: SearchCriteria;
}

/**
 * Case Study System - Comprehensive project documentation
 */
export interface CaseStudy {
  id: string;
  projectId: string;
  challenge: ChallengeDescription;
  solution: SolutionDescription;
  results: ResultsMetrics;
  clientTestimonials: Testimonial[];
  impactMetrics: ImpactMetrics;
  technologyStack: TechnologyStack;
  awards: Award[];
  spiritualTestimony: SpiritualTestimony;
  legacyImpact: LegacyImpact;
}

/**
 * Interactive Elements - Engaging portfolio components
 */
export interface InteractivePortfolio {
  projectModals: ModalConfiguration;
  imageGalleries: GalleryConfiguration;
  videoIntegration: VideoConfiguration;
  beforeAfterComparisons: ComparisonConfiguration;
  interactiveDemos: DemoConfiguration;
}

/**
 * Analytics & Optimization - Portfolio performance tracking
 */
export interface PortfolioAnalytics {
  visitorEngagement: EngagementMetrics;
  leadGeneration: LeadMetrics;
  conversionOptimization: ConversionMetrics;
  seoManagement: SEOMetrics;
  performanceMonitoring: PerformanceMetrics;
}

// ==================== DETAILED TYPE DEFINITIONS ====================

/**
 * Spiritual Compliance & Validation
 */
export interface EthicalComplianceScore {
  overall: number; // 0-100
  faithAlignment: number;
  disciplineAdherence: number;
  truthVerification: number;
  culturalAppropriateness: number;
  legacyBuilding: number;
  violations: ComplianceViolation[];
  recommendations: ComplianceRecommendation[];
}

export interface SpiritualAuditEntry {
  timestamp: Date;
  action: string;
  userId: string;
  spiritualImpact: SpiritualImpact;
  ethicalScore: number;
  details: string;
}

/**
 * Resource Management
 */
export interface VentureResources {
  financial: FinancialResources;
  human: HumanResources;
  technological: TechnologicalResources;
  spiritual: SpiritualResources;
  temporal: TimeResources;
}

export interface ResourceAllocation {
  budget: BudgetAllocation;
  team: TeamAllocation;
  technology: TechAllocation;
  time: TimeAllocation;
  optimization: OptimizationMetrics;
}

/**
 * Analytics & Metrics
 */
export interface VentureAnalytics {
  performance: PerformanceMetrics;
  financial: FinancialMetrics;
  spiritual: SpiritualMetrics;
  market: MarketMetrics;
  risk: RiskMetrics;
  growth: GrowthMetrics;
}

export interface SpiritualMetrics {
  engagement: SoulfulEngagement;
  ethicalROI: EthicalROI;
  communityImpact: CommunityImpact;
  spiritualGrowth: SpiritualGrowth;
  legacyValue: LegacyValueIndex;
}

/**
 * Team & Collaboration
 */
export interface VentureTeam {
  members: TeamMember[];
  roles: TeamRole[];
  collaboration: CollaborationMetrics;
  spiritualAlignment: TeamSpiritualAlignment;
  performance: TeamPerformance;
}

export interface TeamCollaboration {
  communication: CommunicationChannels;
  fileSharing: FileSharingSystem;
  taskManagement: TaskManagement;
  feedback: FeedbackSystem;
  spiritualCheckins: SpiritualCheckin[];
}

// ==================== ENUMERATIONS ====================

export enum VentureType {
  TECHNOLOGY = 'technology',
  EDUCATION = 'education',
  HEALTHCARE = 'healthcare',
  FINANCE = 'finance',
  CREATIVE = 'creative',
  SOCIAL_IMPACT = 'social_impact',
  SPIRITUAL = 'spiritual',
  ENTERPRISE = 'enterprise',
  STARTUP = 'startup',
  LEGACY = 'legacy'
}

export enum VentureStatus {
  IDEA = 'idea',
  PLANNING = 'planning',
  DEVELOPMENT = 'development',
  LAUNCHED = 'launched',
  SCALING = 'scaling',
  MATURE = 'mature',
  LEGACY = 'legacy',
  ARCHIVED = 'archived'
}

export enum ProjectCategory {
  WEB_DEVELOPMENT = 'web_development',
  MOBILE_APPS = 'mobile_apps',
  BRAND_IDENTITY = 'brand_identity',
  ECOMMERCE = 'ecommerce',
  AI_SOLUTIONS = 'ai_solutions',
  SPIRITUAL_TECH = 'spiritual_tech',
  ENTERPRISE_SOFTWARE = 'enterprise_software',
  SOCIAL_IMPACT = 'social_impact',
  EDUCATION = 'education',
  HEALTHCARE = 'healthcare'
}

export enum ViewMode {
  GRID = 'grid',
  MASONRY = 'masonry',
  TIMELINE = 'timeline',
  LIST = 'list',
  GALLERY = 'gallery',
  DETAIL = 'detail'
}

export enum LayoutType {
  STANDARD = 'standard',
  COMPACT = 'compact',
  EXPANDED = 'expanded',
  INTERACTIVE = 'interactive',
  IMMERSIVE = 'immersive'
}

export enum SpiritualAlignment {
  EXCELLENT = 'excellent',
  GOOD = 'good',
  MODERATE = 'moderate',
  NEEDS_IMPROVEMENT = 'needs_improvement',
  CONCERN = 'concern'
}

// ==================== UTILITY TYPES ====================

/**
 * Advanced filtering and search
 */
export interface FilterCriteria {
  categories?: ProjectCategory[];
  tags?: string[];
  status?: ProjectStatus[];
  dateRange?: DateRange;
  spiritualAlignment?: SpiritualAlignment[];
  impactLevel?: ImpactLevel[];
}

export interface SearchCriteria {
  query: string;
  fields: SearchField[];
  operators: SearchOperator[];
  spiritualContext: SpiritualContext;
}

/**
 * Spiritual context for search and filtering
 */
export interface SpiritualContext {
  principles: string[];
  culturalSensitivity: boolean;
  ethicalGuidelines: boolean;
  legacyConsideration: boolean;
}

/**
 * Pagination and data loading
 */
export interface PaginationConfig {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface DataLoading<T> {
  data: T[];
  pagination: PaginationConfig;
  loading: boolean;
  error?: string;
  spiritualValidation: SpiritualValidation;
}

// ==================== COMPREHENSIVE METRICS TYPES ====================

/**
 * Spiritual Impact Metrics
 */
export interface SpiritualImpact {
  faithAlignment: number;
  disciplineDemonstrated: number;
  truthExpressed: number;
  culturalContribution: number;
  legacyPotential: number;
  communityEngagement: number;
  ethicalStandards: number;
}

/**
 * Legacy Building Metrics
 */
export interface LegacyImpact {
  generationalValue: number;
  culturalPreservation: number;
  wisdomTransmission: number;
  sustainableImpact: number;
  spiritualContinuity: number;
  measuredProgress: LegacyProgress;
}

/**
 * Performance and Growth Metrics
 */
export interface PerformanceMetrics {
  userEngagement: EngagementMetrics;
  conversionRates: ConversionMetrics;
  revenueTracking: RevenueMetrics;
  growthAnalytics: GrowthAnalytics;
  roiCalculation: ROIMetrics;
}

/**
 * Cross-Venture Synergy Metrics
 */
export interface SynergyMatrix {
  resourceSharing: ResourceSharingMetrics;
  knowledgeTransfer: KnowledgeTransferMetrics;
  brandAmplification: BrandAmplificationMetrics;
  spiritualMultiplier: SpiritualMultiplierMetrics;
  costEfficiency: CostEfficiencyMetrics;
}

// ==================== API AND INTEGRATION TYPES ====================

/**
 * API Response Types
 */
export interface VentureAPIResponse<T> {
  success: boolean;
  data: T;
  spiritualValidation: SpiritualValidation;
  ethicalCompliance: EthicalCompliance;
  pagination?: PaginationConfig;
  message?: string;
}

export interface SpiritualValidation {
  isValid: boolean;
  principlesChecked: string[];
  complianceScore: number;
  recommendations: string[];
  warnings: string[];
}

/**
 * Real-time Collaboration Types
 */
export interface RealTimeCollaboration {
  users: Collaborator[];
  activeSessions: CollaborationSession[];
  sharedResources: SharedResource[];
  spiritualCheckins: SpiritualCheckin[];
  progressUpdates: ProgressUpdate[];
}

// ==================== EXPORT ALL TYPES ====================

export default {
  // Core Venture Types
  SacredVenture,
  ThreePillars,
  VenturePortfolio,
  
  // Management Types
  VentureDashboard,
  VentureManagement,
  EcosystemAnalytics,
  VentureIntegration,
  
  // Portfolio Types
  PortfolioProject,
  DisplayConfiguration,
  CaseStudy,
  InteractivePortfolio,
  PortfolioAnalytics,
  
  // Enums
  VentureType,
  VentureStatus,
  ProjectCategory,
  ViewMode,
  LayoutType,
  SpiritualAlignment,
  
  // Utility Types
  FilterCriteria,
  SearchCriteria,
  SpiritualContext,
  PaginationConfig,
  DataLoading,
  
  // Metrics Types
  SpiritualImpact,
  LegacyImpact,
  PerformanceMetrics,
  SynergyMatrix,
  
  // API Types
  VentureAPIResponse,
  SpiritualValidation,
  RealTimeCollaboration
};

/**
 * Type Guards and Validation Utilities
 */
export const isSacredVenture = (venture: any): venture is SacredVenture => {
  return venture && 
         venture.spiritualPillars && 
         venture.ethicalCompliance &&
         venture.legacyImpact;
};

export const isValidVenturePortfolio = (portfolio: any): portfolio is VenturePortfolio => {
  return portfolio && 
         Array.isArray(portfolio.ventures) &&
         portfolio.ventures.every(isSacredVenture);
};

/**
 * Spiritual Validation Helper Functions
 */
export const validateSpiritualAlignment = (venture: SacredVenture): SpiritualValidation => {
  const principlesChecked = ['faith', 'discipline', 'truth'];
  const complianceScore = (
    venture.spiritualPillars.faith.score +
    venture.spiritualPillars.discipline.score +
    venture.spiritualPillars.truth.score
  ) / 3;

  const isValid = complianceScore >= 70; // Minimum 70% spiritual alignment

  const recommendations: string[] = [];
  if (venture.spiritualPillars.faith.score < 70) {
    recommendations.push('Strengthen faith alignment through spiritual practices');
  }
  if (venture.spiritualPillars.discipline.score < 70) {
    recommendations.push('Improve discipline through consistent ethical practices');
  }
  if (venture.spiritualPillars.truth.score < 70) {
    recommendations.push('Enhance truth verification and transparency');
  }

  return {
    isValid,
    principlesChecked,
    complianceScore,
    recommendations,
    warnings: isValid ? [] : ['Venture needs spiritual alignment improvement']
  };
};