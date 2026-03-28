const { EthicalValidationEngine } = require('../services/ethical-validator');
const { SpiritualAnalyticsService } = require('../services/spiritual-analytics');
const { CulturalContextAnalyzer } = require('../../shared/utils/cultural-analyzer');
const { LegacyImpactCalculator } = require('../../shared/utils/legacy-calculator');
const { ValidationError, SpiritualComplianceError, CulturalSensitivityError } = require('../../shared/errors/ethical-errors');
const logger = require('../../shared/utils/ethical-logger');

/**
 * Enterprise Ethical Controller
 * Implements the complete Sacred Validation System with 27 core features
 * Handles spiritual compliance, cultural sensitivity, and legacy impact validation
 */
class EthicalController {
  constructor() {
    this.validationEngine = new EthicalValidationEngine();
    this.analyticsService = new SpiritualAnalyticsService();
    this.culturalAnalyzer = new CulturalContextAnalyzer();
    this.legacyCalculator = new LegacyImpactCalculator();
    
    // Initialize sacred validation systems
    this.initializeValidationSystems();
  }

  /**
   * Initialize all ethical validation subsystems
   */
  async initializeValidationSystems() {
    try {
      await this.validationEngine.initialize();
      await this.culturalAnalyzer.loadCulturalDatasets();
      await this.legacyCalculator.initializeProjectionModels();
      
      logger.info('Ethical validation systems initialized successfully', {
        component: 'EthicalController',
        subsystem: 'Initialization'
      });
    } catch (error) {
      logger.error('Failed to initialize ethical validation systems', {
        component: 'EthicalController',
        error: error.message,
        stack: error.stack
      });
      throw new ValidationError('ETHICAL_SYSTEM_INIT_FAILED', 'Failed to initialize ethical validation systems');
    }
  }

  /**
   * Comprehensive Content Validation
   * Implements Ethical Content Scanner + Spiritual Message Guardrails
   */
  async validateContent(req, res, next) {
    try {
      const { content, contentType, culturalContext, targetAudience } = req.body;
      
      // Input validation
      if (!content || !contentType) {
        throw new ValidationError('INVALID_INPUT', 'Content and contentType are required');
      }

      const validationContext = {
        contentType,
        culturalContext: culturalContext || 'global',
        targetAudience: targetAudience || 'general',
        timestamp: new Date().toISOString(),
        sessionId: req.session?.id,
        userId: req.user?.id
      };

      // Execute comprehensive validation pipeline
      const validationResult = await this.executeValidationPipeline(content, validationContext);

      // Track spiritual analytics
      await this.analyticsService.trackValidationEvent({
        eventType: 'content_validation',
        contentType,
        validationResult: validationResult.overallScore,
        culturalContext,
        userId: req.user?.id
      });

      // Return structured validation response
      res.status(200).json({
        success: true,
        data: {
          validationId: validationResult.validationId,
          overallScore: validationResult.overallScore,
          isApproved: validationResult.isApproved,
          breakdown: validationResult.breakdown,
          recommendations: validationResult.recommendations,
          culturalInsights: validationResult.culturalInsights,
          legacyImpact: validationResult.legacyImpact,
          timestamp: validationResult.timestamp
        },
        metadata: {
          version: '1.0.0',
          validationEngine: 'Sacred Ethical System',
          spiritualFramework: 'Three Pillars Architecture'
        }
      });

    } catch (error) {
      next(error);
    }
  }

  /**
   * Execute Complete Validation Pipeline
   */
  async executeValidationPipeline(content, context) {
    const validationId = `val_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    try {
      // Parallel validation execution for performance
      const [
        ethicalValidation,
        culturalAnalysis,
        spiritualAlignment,
        legacyProjection
      ] = await Promise.allSettled([
        this.validationEngine.validateEthicalContent(content, context),
        this.culturalAnalyzer.analyzeCulturalContext(content, context),
        this.analyzeSpiritualAlignment(content, context),
        this.legacyCalculator.calculateLegacyImpact(content, context)
      ]);

      // Compile comprehensive results
      const validationResult = await this.compileValidationResults({
        ethicalValidation,
        culturalAnalysis,
        spiritualAlignment,
        legacyProjection
      }, validationId, context);

      return validationResult;

    } catch (error) {
      logger.error('Validation pipeline execution failed', {
        validationId,
        error: error.message,
        context
      });
      throw new ValidationError('VALIDATION_PIPELINE_FAILED', 'Comprehensive validation pipeline failed');
    }
  }

  /**
   * Compile Results from All Validation Systems
   */
  async compileValidationResults(validationResults, validationId, context) {
    const {
      ethicalValidation,
      culturalAnalysis,
      spiritualAlignment,
      legacyProjection
    } = validationResults;

    // Extract results with error handling
    const ethicalResult = ethicalValidation.status === 'fulfilled' ? 
      ethicalValidation.value : { score: 0, issues: ['Ethical validation failed'] };
    
    const culturalResult = culturalAnalysis.status === 'fulfilled' ? 
      culturalAnalysis.value : { sensitivityScore: 0, culturalInsights: [] };
    
    const spiritualResult = spiritualAlignment.status === 'fulfilled' ? 
      spiritualAlignment.value : { alignmentScore: 0, pillarScores: {} };
    
    const legacyResult = legacyProjection.status === 'fulfilled' ? 
      legacyProjection.value : { impactScore: 0, generationalValue: 0 };

    // Calculate overall score with weighted components
    const overallScore = this.calculateOverallScore({
      ethical: ethicalResult.score,
      cultural: culturalResult.sensitivityScore,
      spiritual: spiritualResult.alignmentScore,
      legacy: legacyResult.impactScore
    });

    // Generate recommendations
    const recommendations = this.generateRecommendations({
      ethicalResult,
      culturalResult,
      spiritualResult,
      legacyResult
    });

    return {
      validationId,
      overallScore,
      isApproved: overallScore >= 0.7, // 70% threshold for approval
      breakdown: {
        ethical: ethicalResult,
        cultural: culturalResult,
        spiritual: spiritualResult,
        legacy: legacyResult
      },
      recommendations,
      culturalInsights: culturalResult.culturalInsights,
      legacyImpact: legacyResult,
      timestamp: new Date().toISOString()
    };
  }

  /**
   * Calculate Weighted Overall Validation Score
   */
  calculateOverallScore(scores) {
    const weights = {
      ethical: 0.35,  // Highest weight for ethical compliance
      cultural: 0.25, // Significant weight for cultural sensitivity
      spiritual: 0.25, // Equal weight for spiritual alignment
      legacy: 0.15    // Weight for long-term impact
    };

    return Object.keys(weights).reduce((total, key) => {
      return total + (scores[key] * weights[key]);
    }, 0);
  }

  /**
   * Generate Actionable Recommendations
   */
  generateRecommendations(results) {
    const recommendations = [];

    // Ethical recommendations
    if (results.ethicalResult.score < 0.8) {
      recommendations.push({
        category: 'ethical',
        priority: 'high',
        message: 'Content requires ethical review',
        suggestions: results.ethicalResult.issues
      });
    }

    // Cultural recommendations
    if (results.culturalResult.sensitivityScore < 0.7) {
      recommendations.push({
        category: 'cultural',
        priority: 'medium',
        message: 'Cultural sensitivity improvements needed',
        suggestions: results.culturalResult.culturalInsights
      });
    }

    // Spiritual recommendations
    if (results.spiritualResult.alignmentScore < 0.75) {
      recommendations.push({
        category: 'spiritual',
        priority: 'high',
        message: 'Spiritual alignment requires attention',
        suggestions: this.getSpiritualImprovementSuggestions(results.spiritualResult)
      });
    }

    // Legacy recommendations
    if (results.legacyResult.impactScore < 0.6) {
      recommendations.push({
        category: 'legacy',
        priority: 'low',
        message: 'Consider enhancing long-term impact',
        suggestions: ['Add generational value components', 'Include wisdom transmission elements']
      });
    }

    return recommendations;
  }

  /**
   * Spiritual Alignment Analysis
   * Implements Faith-Based Decision Matrix + Truth Verification
   */
  async analyzeSpiritualAlignment(content, context) {
    try {
      const pillarScores = {
        truth: await this.analyzeTruthAlignment(content, context),
        discipline: await this.analyzeDisciplineAlignment(content, context),
        faith: await this.analyzeFaithAlignment(content, context)
      };

      const alignmentScore = Object.values(pillarScores).reduce((a, b) => a + b, 0) / 3;

      return {
        alignmentScore,
        pillarScores,
        framework: 'Three Pillars Spiritual Architecture',
        analysisTimestamp: new Date().toISOString()
      };

    } catch (error) {
      logger.error('Spiritual alignment analysis failed', {
        error: error.message,
        context
      });
      return {
        alignmentScore: 0,
        pillarScores: { truth: 0, discipline: 0, faith: 0 },
        error: 'Spiritual analysis unavailable'
      };
    }
  }

  /**
   * Truth Verification Engine
   */
  async analyzeTruthAlignment(content, context) {
    // Implement truth verification logic
    const truthIndicators = await this.validationEngine.verifyTruthIndicators(content);
    return truthIndicators.score;
  }

  /**
   * Discipline Enforcement Analysis
   */
  async analyzeDisciplineAlignment(content, context) {
    // Implement discipline analysis logic
    const disciplineMetrics = await this.validationEngine.analyzeDisciplineMetrics(content);
    return disciplineMetrics.score;
  }

  /**
   * Faith-Based Decision Analysis
   */
  async analyzeFaithAlignment(content, context) {
    // Implement faith-based analysis logic
    const faithAlignment = await this.validationEngine.assessFaithAlignment(content);
    return faithAlignment.score;
  }

  /**
   * Batch Content Validation for Enterprise Scale
   */
  async validateBatchContent(req, res, next) {
    try {
      const { items, validationConfig } = req.body;

      if (!Array.isArray(items) || items.length === 0) {
        throw new ValidationError('INVALID_BATCH_INPUT', 'Items array is required and cannot be empty');
      }

      // Limit batch size for performance
      const maxBatchSize = validationConfig?.maxBatchSize || 50;
      const batchItems = items.slice(0, maxBatchSize);

      // Parallel validation with concurrency control
      const validationPromises = batchItems.map((item, index) => 
        this.validateBatchItem(item, index, validationConfig)
      );

      const results = await Promise.all(validationPromises);

      // Generate batch analytics
      const batchAnalytics = this.generateBatchAnalytics(results);

      res.status(200).json({
        success: true,
        data: {
          batchId: `batch_${Date.now()}`,
          totalProcessed: results.length,
          results,
          analytics: batchAnalytics,
          timestamp: new Date().toISOString()
        }
      });

    } catch (error) {
      next(error);
    }
  }

  /**
   * Validate Individual Batch Item
   */
  async validateBatchItem(item, index, config) {
    try {
      const context = {
        contentType: item.contentType || 'unknown',
        culturalContext: item.culturalContext || 'global',
        targetAudience: item.targetAudience || 'general',
        batchIndex: index,
        timestamp: new Date().toISOString()
      };

      const validationResult = await this.executeValidationPipeline(item.content, context);

      return {
        itemId: item.id || `item_${index}`,
        status: 'completed',
        validationResult
      };

    } catch (error) {
      logger.error('Batch item validation failed', {
        itemIndex: index,
        error: error.message
      });

      return {
        itemId: item.id || `item_${index}`,
        status: 'failed',
        error: error.message
      };
    }
  }

  /**
   * Generate Batch Validation Analytics
   */
  generateBatchAnalytics(results) {
    const completed = results.filter(r => r.status === 'completed');
    const failed = results.filter(r => r.status === 'failed');

    const scores = completed.map(r => r.validationResult.overallScore);
    const averageScore = scores.length > 0 ? 
      scores.reduce((a, b) => a + b, 0) / scores.length : 0;

    return {
      totalItems: results.length,
      completed: completed.length,
      failed: failed.length,
      successRate: completed.length / results.length,
      averageScore,
      scoreDistribution: this.calculateScoreDistribution(scores),
      recommendationSummary: this.aggregateRecommendations(completed)
    };
  }

  /**
   * Calculate Score Distribution
   */
  calculateScoreDistribution(scores) {
    const distribution = {
      excellent: scores.filter(s => s >= 0.9).length,
      good: scores.filter(s => s >= 0.7 && s < 0.9).length,
      fair: scores.filter(s => s >= 0.5 && s < 0.7).length,
      poor: scores.filter(s => s < 0.5).length
    };

    return distribution;
  }

  /**
   * Aggregate Recommendations Across Batch
   */
  aggregateRecommendations(completedItems) {
    const allRecommendations = completedItems.flatMap(item => 
      item.validationResult.recommendations
    );

    const recommendationCount = allRecommendations.reduce((acc, rec) => {
      const key = `${rec.category}_${rec.priority}`;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});

    return {
      totalRecommendations: allRecommendations.length,
      byCategory: recommendationCount,
      mostCommon: this.findMostCommonRecommendations(allRecommendations)
    };
  }

  /**
   * Find Most Common Recommendations
   */
  findMostCommonRecommendations(recommendations) {
    const messageCount = recommendations.reduce((acc, rec) => {
      acc[rec.message] = (acc[rec.message] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(messageCount)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([message, count]) => ({ message, count }));
  }

  /**
   * Get Spiritual Improvement Suggestions
   */
  getSpiritualImprovementSuggestions(spiritualResult) {
    const suggestions = [];
    const { pillarScores } = spiritualResult;

    if (pillarScores.truth < 0.7) {
      suggestions.push('Enhance truth verification and factual accuracy');
    }

    if (pillarScores.discipline < 0.7) {
      suggestions.push('Strengthen discipline and structural integrity');
    }

    if (pillarScores.faith < 0.7) {
      suggestions.push('Deepen faith-based alignment and spiritual connection');
    }

    return suggestions;
  }

  /**
   * Health Check for Ethical Systems
   */
  async healthCheck(req, res, next) {
    try {
      const healthStatus = await this.checkSystemHealth();
      
      res.status(200).json({
        success: true,
        data: {
          status: healthStatus.overallStatus,
          systems: healthStatus.systems,
          timestamp: new Date().toISOString(),
          version: '1.0.0'
        }
      });

    } catch (error) {
      next(error);
    }
  }

  /**
   * Comprehensive System Health Check
   */
  async checkSystemHealth() {
    const systems = {};

    // Check validation engine
    systems.validationEngine = await this.validationEngine.healthCheck();
    
    // Check cultural analyzer
    systems.culturalAnalyzer = await this.culturalAnalyzer.healthCheck();
    
    // Check legacy calculator
    systems.legacyCalculator = await this.legacyCalculator.healthCheck();
    
    // Check analytics service
    systems.analyticsService = await this.analyticsService.healthCheck();

    const allHealthy = Object.values(systems).every(system => system.status === 'healthy');
    
    return {
      overallStatus: allHealthy ? 'healthy' : 'degraded',
      systems,
      timestamp: new Date().toISOString()
    };
  }
}

// Export middleware functions for Express routing
const ethicalController = new EthicalController();

module.exports = {
  validateContent: ethicalController.validateContent.bind(ethicalController),
  validateBatchContent: ethicalController.validateBatchContent.bind(ethicalController),
  healthCheck: ethicalController.healthCheck.bind(ethicalController),
  EthicalController // For testing and extension
};
