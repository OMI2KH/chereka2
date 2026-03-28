/**
 * Chereka Platform - Legacy Optimizer Utility
 * Enterprise-Grade Spiritual Legacy Building & Optimization System
 * 
 * @version 2.0.0
 * @module LegacyOptimizer
 * @category SpiritualCore
 */

import { 
  SpiritualMetrics, 
  CulturalImpact, 
  GenerationalValue,
  LegacyProjection 
} from '../types/spiritual-types';
import { 
  EthicalValidator, 
  SacredCompliance 
} from './ethical-validators';
import { 
  DimensionCalculator,
  TemporalProjection 
} from './dimension-calculator';

// =============================================================================
// TYPES AND INTERFACES
// =============================================================================

export interface LegacyOptimizationConfig {
  spiritualWeight: number;
  culturalPreservation: number;
  generationalImpact: number;
  ethicalROI: number;
  sustainabilityScore: number;
  temporalHorizon: 'DECADE' | 'GENERATION' | 'CENTURY' | 'MILLENNIUM';
  optimizationMode: 'BALANCED' | 'SPIRITUAL_FOCUS' | 'CULTURAL_LEGACY' | 'ETHICAL_MAXIMIZATION';
}

export interface LegacyOptimizationResult {
  optimalPath: LegacyPath[];
  projectedImpact: GenerationalValue;
  riskAssessment: LegacyRisk[];
  complianceScore: number;
  spiritualAlignment: number;
  optimizationMetrics: OptimizationMetrics;
  recommendations: LegacyRecommendation[];
}

export interface LegacyPath {
  phase: 'IMMEDIATE' | 'SHORT_TERM' | 'MEDIUM_TERM' | 'LONG_TERM' | 'ETERNAL';
  actions: LegacyAction[];
  resources: ResourceAllocation;
  milestones: LegacyMilestone[];
  spiritualCheckpoints: SpiritualCheckpoint[];
}

export interface LegacyAction {
  id: string;
  type: 'SPIRITUAL' | 'CULTURAL' | 'TECHNICAL' | 'COMMUNITY' | 'EDUCATIONAL';
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  impactScore: number;
  resourceRequirements: ResourceRequirements;
  dependencies: string[];
  ethicalConstraints: EthicalConstraint[];
}

export interface GenerationalValue {
  immediate: number;           // 0-5 years
  shortTerm: number;          // 5-25 years
  mediumTerm: number;         // 25-100 years
  longTerm: number;           // 100-500 years
  eternal: number;            // 500+ years
  compositeScore: number;
}

export interface OptimizationMetrics {
  efficiency: number;
  effectiveness: number;
  sustainability: number;
  scalability: number;
  adaptability: number;
  spiritualIntegrity: number;
}

// =============================================================================
// CONSTANTS AND CONFIGURATION
// =============================================================================

const LEGACY_OPTIMIZATION_CONSTANTS = {
  SPIRITUAL_WEIGHT_MULTIPLIER: 1.8,
  CULTURAL_PRESERVATION_BONUS: 1.5,
  GENERATIONAL_DISCOUNT_RATE: 0.02, // 2% per generation
  ETHICAL_COMPOUNDING_FACTOR: 1.3,
  SUSTAINABILITY_THRESHOLD: 0.7,
  MINIMAL_SPIRITUAL_ALIGNMENT: 0.8,
  TEMPORAL_SCALING_FACTORS: {
    DECADE: 1.0,
    GENERATION: 2.5,
    CENTURY: 6.0,
    MILLENNIUM: 15.0
  }
} as const;

const OPTIMIZATION_PRESETS = {
  BALANCED: {
    spiritualWeight: 1.0,
    culturalPreservation: 1.0,
    generationalImpact: 1.0,
    ethicalROI: 1.0,
    sustainabilityScore: 1.0
  },
  SPIRITUAL_FOCUS: {
    spiritualWeight: 2.0,
    culturalPreservation: 1.5,
    generationalImpact: 1.8,
    ethicalROI: 1.2,
    sustainabilityScore: 1.3
  },
  CULTURAL_LEGACY: {
    spiritualWeight: 1.2,
    culturalPreservation: 2.0,
    generationalImpact: 1.6,
    ethicalROI: 1.1,
    sustainabilityScore: 1.4
  },
  ETHICAL_MAXIMIZATION: {
    spiritualWeight: 1.1,
    culturalPreservation: 1.3,
    generationalImpact: 1.4,
    ethicalROI: 2.0,
    sustainabilityScore: 1.7
  }
} as const;

// =============================================================================
// MAIN LEGACY OPTIMIZER CLASS
// =============================================================================

/**
 * Enterprise Legacy Optimization Engine
 * 
 * Optimizes spiritual, cultural, and ethical impact across multiple generations
 * while maintaining technical feasibility and resource constraints.
 */
export class LegacyOptimizer {
  private ethicalValidator: EthicalValidator;
  private dimensionCalculator: DimensionCalculator;
  private sacredCompliance: SacredCompliance;
  private temporalProjection: TemporalProjection;

  // Cache for optimization results
  private optimizationCache: Map<string, LegacyOptimizationResult>;
  private spiritualAlignmentScores: Map<string, number>;

  constructor() {
    this.ethicalValidator = new EthicalValidator();
    this.dimensionCalculator = new DimensionCalculator();
    this.sacredCompliance = new SacredCompliance();
    this.temporalProjection = new TemporalProjection();
    
    this.optimizationCache = new Map();
    this.spiritualAlignmentScores = new Map();
    
    this.initializeOptimizationEngine();
  }

  /**
   * Initialize the legacy optimization engine with spiritual principles
   */
  private initializeOptimizationEngine(): void {
    this.loadSacredPrinciples();
    this.initializeTemporalProjections();
    this.setupEthicalConstraints();
  }

  /**
   * Main optimization method for legacy building
   */
  public async optimizeLegacyPath(
    ventureData: any,
    config: LegacyOptimizationConfig = this.getDefaultConfig()
  ): Promise<LegacyOptimizationResult> {
    
    // Generate cache key for optimization
    const cacheKey = this.generateCacheKey(ventureData, config);
    
    // Check cache for existing optimization
    const cachedResult = this.optimizationCache.get(cacheKey);
    if (cachedResult && this.isCacheValid(cachedResult)) {
      return cachedResult;
    }

    // Perform comprehensive legacy analysis
    const analysis = await this.performComprehensiveAnalysis(ventureData, config);
    
    // Validate spiritual compliance
    const complianceCheck = await this.validateSpiritualCompliance(analysis);
    if (!complianceCheck.isCompliant) {
      throw new LegacyOptimizationError(
        `Spiritual compliance violation: ${complianceCheck.violations.join(', ')}`,
        'SPIRITUAL_COMPLIANCE_VIOLATION'
      );
    }

    // Generate optimal legacy path
    const optimalPath = await this.generateOptimalPath(analysis, config);
    
    // Calculate generational impact
    const generationalImpact = this.calculateGenerationalImpact(optimalPath, config);
    
    // Assess risks and opportunities
    const riskAssessment = await this.assessLegacyRisks(optimalPath, analysis);
    
    // Generate recommendations
    const recommendations = this.generateOptimizationRecommendations(analysis, optimalPath);

    // Compile final result
    const result: LegacyOptimizationResult = {
      optimalPath,
      projectedImpact: generationalImpact,
      riskAssessment,
      complianceScore: complianceCheck.score,
      spiritualAlignment: this.calculateSpiritualAlignment(optimalPath),
      optimizationMetrics: this.calculateOptimizationMetrics(optimalPath, generationalImpact),
      recommendations
    };

    // Cache the result
    this.optimizationCache.set(cacheKey, result);
    this.updateSpiritualAlignmentCache(ventureData, result.spiritualAlignment);

    return result;
  }

  /**
   * Perform comprehensive legacy analysis across multiple dimensions
   */
  private async performComprehensiveAnalysis(
    ventureData: any,
    config: LegacyOptimizationConfig
  ): Promise<LegacyAnalysis> {
    
    const analysisPromises = [
      this.analyzeSpiritualFoundation(ventureData),
      this.analyzeCulturalImpact(ventureData),
      this.analyzeGenerationalValue(ventureData, config),
      this.analyzeResourceConstraints(ventureData),
      this.analyzeTemporalFactors(ventureData, config)
    ];

    const [
      spiritualAnalysis,
      culturalAnalysis,
      generationalAnalysis,
      resourceAnalysis,
      temporalAnalysis
    ] = await Promise.all(analysisPromises);

    return {
      spiritual: spiritualAnalysis,
      cultural: culturalAnalysis,
      generational: generationalAnalysis,
      resources: resourceAnalysis,
      temporal: temporalAnalysis,
      ventureId: ventureData.id,
      timestamp: new Date().toISOString()
    };
  }

  /**
   * Analyze spiritual foundation of the venture
   */
  private async analyzeSpiritualFoundation(ventureData: any): Promise<SpiritualAnalysis> {
    const principles = await this.sacredCompliance.validatePrinciples(ventureData);
    const alignment = this.calculatePrincipleAlignment(principles);
    const spiritualMetrics = await this.extractSpiritualMetrics(ventureData);

    return {
      principleAlignment: alignment,
      spiritualMetrics,
      sacredCompliance: principles.complianceScore,
      ethicalFoundation: await this.assessEthicalFoundation(ventureData),
      legacyPotential: this.calculateLegacyPotential(ventureData, spiritualMetrics)
    };
  }

  /**
   * Calculate spiritual alignment score
   */
  private calculateSpiritualAlignment(path: LegacyPath[]): number {
    const alignmentScores = path.flatMap(phase => 
      phase.spiritualCheckpoints.map(checkpoint => checkpoint.alignmentScore)
    );

    if (alignmentScores.length === 0) return 1.0;

    const weightedAverage = alignmentScores.reduce((sum, score, index) => {
      const weight = Math.pow(0.95, index); // Recent checkpoints weighted higher
      return sum + (score * weight);
    }, 0) / alignmentScores.reduce((sum, _, index) => sum + Math.pow(0.95, index), 0);

    return Math.min(1.0, Math.max(0.0, weightedAverage));
  }

  /**
   * Generate optimal legacy path using multi-objective optimization
   */
  private async generateOptimalPath(
    analysis: LegacyAnalysis,
    config: LegacyOptimizationConfig
  ): Promise<LegacyPath[]> {
    
    const phases: LegacyPath[] = [];
    const temporalHorizons = this.getTemporalHorizons(config.temporalHorizon);

    for (const horizon of temporalHorizons) {
      const phaseActions = await this.generatePhaseActions(analysis, horizon, config);
      const resources = this.allocateResources(phaseActions, analysis.resources);
      const milestones = this.generateMilestones(phaseActions, horizon);
      const spiritualCheckpoints = await this.generateSpiritualCheckpoints(phaseActions, analysis.spiritual);

      phases.push({
        phase: horizon.phase,
        actions: phaseActions,
        resources,
        milestones,
        spiritualCheckpoints
      });
    }

    return this.optimizePathContinuity(phases);
  }

  /**
   * Calculate generational impact with temporal discounting
   */
  private calculateGenerationalImpact(
    path: LegacyPath[],
    config: LegacyOptimizationConfig
  ): GenerationalValue {
    
    const impactScores = {
      immediate: 0,
      shortTerm: 0,
      mediumTerm: 0,
      longTerm: 0,
      eternal: 0
    };

    path.forEach(phase => {
      const phaseImpact = this.calculatePhaseImpact(phase);
      const temporalFactor = this.getTemporalScalingFactor(phase.phase, config);
      
      switch (phase.phase) {
        case 'IMMEDIATE':
          impactScores.immediate += phaseImpact * temporalFactor;
          break;
        case 'SHORT_TERM':
          impactScores.shortTerm += phaseImpact * temporalFactor;
          break;
        case 'MEDIUM_TERM':
          impactScores.mediumTerm += phaseImpact * temporalFactor;
          break;
        case 'LONG_TERM':
          impactScores.longTerm += phaseImpact * temporalFactor;
          break;
        case 'ETERNAL':
          impactScores.eternal += phaseImpact * temporalFactor;
          break;
      }
    });

    // Apply generational discounting
    const discountedImpacts = this.applyGenerationalDiscounting(impactScores, config);
    
    // Calculate composite score
    const compositeScore = this.calculateCompositeScore(discountedImpacts, config);

    return {
      ...discountedImpacts,
      compositeScore
    };
  }

  /**
   * Apply generational discounting to impact scores
   */
  private applyGenerationalDiscounting(
    impacts: Omit<GenerationalValue, 'compositeScore'>,
    config: LegacyOptimizationConfig
  ): Omit<GenerationalValue, 'compositeScore'> {
    
    const discountRate = LEGACY_OPTIMIZATION_CONSTANTS.GENERATIONAL_DISCOUNT_RATE;
    
    return {
      immediate: impacts.immediate,
      shortTerm: impacts.shortTerm * Math.pow(1 - discountRate, 1),
      mediumTerm: impacts.mediumTerm * Math.pow(1 - discountRate, 3),
      longTerm: impacts.longTerm * Math.pow(1 - discountRate, 10),
      eternal: impacts.eternal * Math.pow(1 - discountRate, 20)
    };
  }

  /**
   * Generate optimization recommendations
   */
  private generateOptimizationRecommendations(
    analysis: LegacyAnalysis,
    optimalPath: LegacyPath[]
  ): LegacyRecommendation[] {
    
    const recommendations: LegacyRecommendation[] = [];

    // Spiritual optimization recommendations
    if (analysis.spiritual.principleAlignment < LEGACY_OPTIMIZATION_CONSTANTS.MINIMAL_SPIRITUAL_ALIGNMENT) {
      recommendations.push({
        type: 'SPIRITUAL_ALIGNMENT',
        priority: 'HIGH',
        description: 'Enhance spiritual principle alignment to meet legacy standards',
        actions: ['Review sacred principles', 'Consult spiritual advisors', 'Adjust venture foundation'],
        expectedImpact: 0.15,
        implementationEffort: 'MEDIUM'
      });
    }

    // Resource optimization recommendations
    const resourceEfficiency = this.calculateResourceEfficiency(optimalPath, analysis.resources);
    if (resourceEfficiency < 0.7) {
      recommendations.push({
        type: 'RESOURCE_OPTIMIZATION',
        priority: 'MEDIUM',
        description: 'Optimize resource allocation for better legacy building efficiency',
        actions: ['Consolidate similar initiatives', 'Leverage shared resources', 'Implement resource tracking'],
        expectedImpact: 0.10,
        implementationEffort: 'LOW'
      });
    }

    // Cultural preservation recommendations
    if (analysis.cultural.preservationScore < 0.8) {
      recommendations.push({
        type: 'CULTURAL_PRESERVATION',
        priority: 'HIGH',
        description: 'Strengthen cultural preservation measures for long-term legacy',
        actions: ['Document cultural context', 'Engage community elders', 'Implement preservation protocols'],
        expectedImpact: 0.20,
        implementationEffort: 'HIGH'
      });
    }

    return this.prioritizeRecommendations(recommendations);
  }

  /**
   * Calculate comprehensive optimization metrics
   */
  private calculateOptimizationMetrics(
    path: LegacyPath[],
    impact: GenerationalValue
  ): OptimizationMetrics {
    
    const totalActions = path.flatMap(phase => phase.actions).length;
    const highImpactActions = path.flatMap(phase => 
      phase.actions.filter(action => action.impactScore > 0.7)
    ).length;

    return {
      efficiency: this.calculateEfficiencyMetric(path),
      effectiveness: highImpactActions / totalActions,
      sustainability: this.calculateSustainabilityMetric(path),
      scalability: this.calculateScalabilityMetric(path),
      adaptability: this.calculateAdaptabilityMetric(path),
      spiritualIntegrity: this.calculateSpiritualIntegrityMetric(path)
    };
  }

  // =============================================================================
  // HELPER METHODS
  // =============================================================================

  private getDefaultConfig(): LegacyOptimizationConfig {
    return {
      spiritualWeight: 1.0,
      culturalPreservation: 1.0,
      generationalImpact: 1.0,
      ethicalROI: 1.0,
      sustainabilityScore: 1.0,
      temporalHorizon: 'GENERATION',
      optimizationMode: 'BALANCED'
    };
  }

  private generateCacheKey(ventureData: any, config: LegacyOptimizationConfig): string {
    const ventureId = ventureData.id || 'unknown';
    const configHash = btoa(JSON.stringify(config));
    return `${ventureId}_${configHash}_${Date.now()}`;
  }

  private isCacheValid(result: LegacyOptimizationResult): boolean {
    const cacheDuration = 30 * 60 * 1000; // 30 minutes
    return Date.now() - new Date(result.projectedImpact.timestamp).getTime() < cacheDuration;
  }

  private getTemporalHorizons(horizon: LegacyOptimizationConfig['temporalHorizon']) {
    const horizons = {
      DECADE: ['IMMEDIATE', 'SHORT_TERM'] as const,
      GENERATION: ['IMMEDIATE', 'SHORT_TERM', 'MEDIUM_TERM'] as const,
      CENTURY: ['IMMEDIATE', 'SHORT_TERM', 'MEDIUM_TERM', 'LONG_TERM'] as const,
      MILLENNIUM: ['IMMEDIATE', 'SHORT_TERM', 'MEDIUM_TERM', 'LONG_TERM', 'ETERNAL'] as const
    };
    
    return horizons[horizon].map(phase => ({ phase }));
  }

  private getTemporalScalingFactor(
    phase: LegacyPath['phase'],
    config: LegacyOptimizationConfig
  ): number {
    
    const baseFactors = LEGACY_OPTIMIZATION_CONSTANTS.TEMPORAL_SCALING_FACTORS;
    const modeMultipliers = OPTIMIZATION_PRESETS[config.optimizationMode];
    
    let factor = 1.0;
    
    switch (phase) {
      case 'IMMEDIATE':
        factor = baseFactors.DECADE * modeMultipliers.ethicalROI;
        break;
      case 'SHORT_TERM':
        factor = baseFactors.GENERATION * modeMultipliers.spiritualWeight;
        break;
      case 'MEDIUM_TERM':
        factor = baseFactors.CENTURY * modeMultipliers.generationalImpact;
        break;
      case 'LONG_TERM':
        factor = baseFactors.MILLENNIUM * modeMultipliers.culturalPreservation;
        break;
      case 'ETERNAL':
        factor = baseFactors.MILLENNIUM * 2.5 * modeMultipliers.sustainabilityScore;
        break;
    }
    
    return factor;
  }

  private calculateCompositeScore(
    impacts: Omit<GenerationalValue, 'compositeScore'>,
    config: LegacyOptimizationConfig
  ): number {
    
    const weights = {
      immediate: 0.1,
      shortTerm: 0.2,
      mediumTerm: 0.3,
      longTerm: 0.25,
      eternal: 0.15
    };

    const weightedSum = 
      impacts.immediate * weights.immediate +
      impacts.shortTerm * weights.shortTerm +
      impacts.mediumTerm * weights.mediumTerm +
      impacts.longTerm * weights.longTerm +
      impacts.eternal * weights.eternal;

    return Math.min(1.0, weightedSum * config.spiritualWeight);
  }

  private prioritizeRecommendations(recommendations: LegacyRecommendation[]): LegacyRecommendation[] {
    return recommendations.sort((a, b) => {
      const priorityOrder = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });
  }

  // =============================================================================
  // METRIC CALCULATION METHODS
  // =============================================================================

  private calculateEfficiencyMetric(path: LegacyPath[]): number {
    const totalResources = path.reduce((sum, phase) => 
      sum + phase.resources.totalAllocated, 0
    );
    const totalImpact = path.reduce((sum, phase) => 
      sum + phase.actions.reduce((actionSum, action) => 
        actionSum + action.impactScore, 0
      ), 0
    );
    
    return totalImpact / (totalResources || 1);
  }

  private calculateSustainabilityMetric(path: LegacyPath[]): number {
    const sustainableActions = path.flatMap(phase => 
      phase.actions.filter(action => 
        action.type === 'CULTURAL' || action.type === 'EDUCATIONAL'
      )
    ).length;
    
    const totalActions = path.flatMap(phase => phase.actions).length;
    
    return sustainableActions / (totalActions || 1);
  }

  private calculateScalabilityMetric(path: LegacyPath[]): number {
    const scalableActions = path.flatMap(phase => 
      phase.actions.filter(action => 
        action.resourceRequirements.scalability > 0.7
      )
    ).length;
    
    const totalActions = path.flatMap(phase => phase.actions).length;
    
    return scalableActions / (totalActions || 1);
  }

  private calculateAdaptabilityMetric(path: LegacyPath[]): number {
    const adaptablePhases = path.filter(phase => 
      phase.spiritualCheckpoints.some(checkpoint => 
        checkpoint.adaptabilityScore > 0.7
      )
    ).length;
    
    return adaptablePhases / (path.length || 1);
  }

  private calculateSpiritualIntegrityMetric(path: LegacyPath[]): number {
    const integrityScores = path.flatMap(phase => 
      phase.spiritualCheckpoints.map(checkpoint => checkpoint.integrityScore)
    );
    
    if (integrityScores.length === 0) return 1.0;
    
    return integrityScores.reduce((sum, score) => sum + score, 0) / integrityScores.length;
  }

  private updateSpiritualAlignmentCache(ventureData: any, alignment: number): void {
    const ventureId = ventureData.id || 'unknown';
    this.spiritualAlignmentScores.set(ventureId, alignment);
  }
}

// =============================================================================
// SUPPORTING TYPES AND INTERFACES
// =============================================================================

interface LegacyAnalysis {
  spiritual: SpiritualAnalysis;
  cultural: CulturalAnalysis;
  generational: GenerationalAnalysis;
  resources: ResourceAnalysis;
  temporal: TemporalAnalysis;
  ventureId: string;
  timestamp: string;
}

interface SpiritualAnalysis {
  principleAlignment: number;
  spiritualMetrics: SpiritualMetrics;
  sacredCompliance: number;
  ethicalFoundation: number;
  legacyPotential: number;
}

interface CulturalAnalysis {
  preservationScore: number;
  culturalImpact: CulturalImpact;
  adaptationPotential: number;
  communityEngagement: number;
}

interface GenerationalAnalysis {
  immediateValue: number;
  longTermPotential: number;
  transferability: number;
  evolutionCapacity: number;
}

interface ResourceAnalysis {
  availableResources: number;
  allocationEfficiency: number;
  scalabilityConstraints: number;
  sustainability: number;
}

interface TemporalAnalysis {
  timelineFeasibility: number;
  milestoneAlignment: number;
  phaseContinuity: number;
  adaptationWindows: number[];
}

interface LegacyRecommendation {
  type: string;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  description: string;
  actions: string[];
  expectedImpact: number;
  implementationEffort: 'LOW' | 'MEDIUM' | 'HIGH';
}

interface LegacyRisk {
  type: 'SPIRITUAL' | 'CULTURAL' | 'RESOURCE' | 'TEMPORAL' | 'TECHNICAL';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  probability: number;
  impact: number;
  mitigationStrategies: string[];
}

interface SpiritualCheckpoint {
  phase: LegacyPath['phase'];
  alignmentScore: number;
  integrityScore: number;
  adaptabilityScore: number;
  validationCriteria: string[];
}

interface ResourceAllocation {
  totalAllocated: number;
  spiritualResources: number;
  culturalResources: number;
  technicalResources: number;
  communityResources: number;
}

interface ResourceRequirements {
  spiritual: number;
  cultural: number;
  technical: number;
  community: number;
  scalability: number;
}

interface EthicalConstraint {
  principle: string;
  requirement: string;
  validationMethod: string;
}

interface LegacyMilestone {
  id: string;
  description: string;
  targetDate: string;
  successCriteria: string[];
  spiritualValidation: string[];
}

// =============================================================================
// CUSTOM ERROR CLASSES
// =============================================================================

export class LegacyOptimizationError extends Error {
  public readonly code: string;
  public readonly timestamp: string;

  constructor(message: string, code: string) {
    super(message);
    this.name = 'LegacyOptimizationError';
    this.code = code;
    this.timestamp = new Date().toISOString();
  }
}

export class SpiritualComplianceError extends LegacyOptimizationError {
  constructor(violations: string[]) {
    super(`Spiritual compliance violations: ${violations.join(', ')}`, 'SPIRITUAL_VIOLATION');
  }
}

export class ResourceConstraintError extends LegacyOptimizationError {
  constructor(constraint: string) {
    super(`Resource constraint violation: ${constraint}`, 'RESOURCE_CONSTRAINT');
  }
}

// =============================================================================
// DEFAULT EXPORT AND UTILITY FUNCTIONS
// =============================================================================

export default LegacyOptimizer;

/**
 * Utility function to quickly optimize legacy for a venture
 */
export async function optimizeVentureLegacy(
  ventureData: any,
  config?: Partial<LegacyOptimizationConfig>
): Promise<LegacyOptimizationResult> {
  
  const optimizer = new LegacyOptimizer();
  const fullConfig: LegacyOptimizationConfig = {
    ...optimizer.getDefaultConfig(),
    ...config
  };

  return await optimizer.optimizeLegacyPath(ventureData, fullConfig);
}

/**
 * Batch optimize multiple ventures
 */
export async function batchOptimizeLegacies(
  ventures: any[],
  config?: LegacyOptimizationConfig
): Promise<Map<string, LegacyOptimizationResult>> {
  
  const optimizer = new LegacyOptimizer();
  const results = new Map<string, LegacyOptimizationResult>();

  for (const venture of ventures) {
    try {
      const result = await optimizer.optimizeLegacyPath(venture, config);
      results.set(venture.id, result);
    } catch (error) {
      console.error(`Failed to optimize legacy for venture ${venture.id}:`, error);
    }
  }

  return results;
}

/**
 * Calculate legacy health score for monitoring
 */
export function calculateLegacyHealthScore(result: LegacyOptimizationResult): number {
  const weights = {
    compliance: 0.2,
    spiritualAlignment: 0.3,
    generationalImpact: 0.25,
    riskLevel: 0.15,
    recommendationQuality: 0.1
  };

  const riskFactor = 1 - (result.riskAssessment.reduce((sum, risk) => 
    sum + (risk.severity === 'CRITICAL' ? 0.3 : risk.severity === 'HIGH' ? 0.2 : 0.1), 0
  ) / result.riskAssessment.length || 1);

  const recommendationScore = result.recommendations.filter(rec => 
    rec.priority === 'HIGH' || rec.priority === 'CRITICAL'
  ).length / Math.max(result.recommendations.length, 1);

  return (
    result.complianceScore * weights.compliance +
    result.spiritualAlignment * weights.spiritualAlignment +
    result.projectedImpact.compositeScore * weights.generationalImpact +
    riskFactor * weights.riskLevel +
    recommendationScore * weights.recommendationQuality
  );
}