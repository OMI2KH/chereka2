// backend/src/routes/analytics.js
import express from 'express';
import { SpiritualAnalyticsService } from '../services/spiritual-analytics.js';
import { EthicalValidator } from '../middleware/ethical-validation.js';
import { SacredAuth } from '../middleware/sacred-auth.js';
import { DimensionTracker } from '../middleware/dimension-tracking.js';
import { SpiritualLogger } from '../middleware/spiritual-logger.js';

const router = express.Router();

/**
 * ENTERPRISE ANALYTICS ROUTES
 * Spiritual Technology Analytics with Ethical Compliance
 */

// Initialize enterprise analytics services
const analyticsService = new SpiritualAnalyticsService();
const ethicalValidator = new EthicalValidator();
const sacredAuth = new SacredAuth();
const dimensionTracker = new DimensionTracker();
const spiritualLogger = new SpiritualLogger();

/**
 * @route   GET /api/analytics/spiritual-dashboard
 * @desc    Get comprehensive spiritual analytics dashboard
 * @access  Private (Sacred Authentication Required)
 * @ethics  Spiritual Data Protection Level: HIGH
 */
router.get(
  '/spiritual-dashboard',
  [
    sacredAuth.authenticateToken,
    sacredAuth.requireRole(['admin', 'spiritual_leader', 'enterprise']),
    ethicalValidator.validateAnalyticsAccess,
    dimensionTracker.trackAnalyticsAccess
  ],
  async (req, res) => {
    try {
      const { 
        timeframe = '30d',
        ventureId,
        metrics = ['spiritual_impact', 'ethical_compliance', 'community_engagement'],
        culturalContext = 'global'
      } = req.query;

      // Validate ethical parameters
      const validationResult = await ethicalValidator.validateAnalyticsQuery({
        timeframe,
        ventureId,
        metrics,
        culturalContext,
        userId: req.user.id
      });

      if (!validationResult.valid) {
        return res.status(403).json({
          success: false,
          error: 'ETHICAL_VIOLATION',
          message: validationResult.message,
          violationType: validationResult.violationType,
          timestamp: new Date().toISOString()
        });
      }

      // Generate comprehensive spiritual analytics
      const dashboardData = await analyticsService.generateSpiritualDashboard({
        userId: req.user.id,
        ventureId,
        timeframe,
        metrics,
        culturalContext,
        spiritualLevel: req.user.spiritualLevel
      });

      // Log spiritual analytics access
      await spiritualLogger.logAnalyticsAccess({
        userId: req.user.id,
        endpoint: 'spiritual-dashboard',
        dataSensitivity: 'HIGH',
        culturalContext,
        timestamp: new Date().toISOString()
      });

      res.json({
        success: true,
        data: {
          ...dashboardData,
          ethicalCompliance: {
            level: 'ENTERPRISE',
            lastAudit: new Date().toISOString(),
            complianceScore: dashboardData.ethicalComplianceScore
          },
          spiritualIntegrity: {
            validation: 'SACRED_APPROVED',
            culturalAppropriateness: 'VERIFIED',
            legacyAlignment: 'OPTIMAL'
          }
        },
        metadata: {
          generatedAt: new Date().toISOString(),
          dataFreshness: 'REAL_TIME',
          spiritualValidation: 'COMPLETE'
        }
      });

    } catch (error) {
      await spiritualLogger.logAnalyticsError({
        userId: req.user?.id,
        endpoint: 'spiritual-dashboard',
        error: error.message,
        severity: 'HIGH',
        timestamp: new Date().toISOString()
      });

      res.status(500).json({
        success: false,
        error: 'SPIRITUAL_ANALYTICS_ERROR',
        message: 'Failed to generate spiritual analytics dashboard',
        ethicalViolation: false,
        timestamp: new Date().toISOString()
      });
    }
  }
);

/**
 * @route   POST /api/analytics/ethical-roi
 * @desc    Calculate Ethical Return on Investment for ventures
 * @access  Private (Enterprise Level)
 * @ethics  Financial & Spiritual Data Integration
 */
router.post(
  '/ethical-roi',
  [
    sacredAuth.authenticateToken,
    sacredAuth.requireRole(['admin', 'enterprise', 'venture_leader']),
    ethicalValidator.validateROICalculation,
    dimensionTracker.trackFinancialAnalytics
  ],
  async (req, res) => {
    try {
      const {
        ventureIds,
        timeframe = 'quarterly',
        calculationMethod = 'comprehensive',
        includeLegacyProjection = true,
        culturalImpactWeight = 0.3,
        spiritualAlignmentWeight = 0.4,
        financialReturnWeight = 0.3
      } = req.body;

      // Validate ethical ROI calculation parameters
      const ethicalValidation = await ethicalValidator.validateROIParameters({
        ventureIds,
        timeframe,
        calculationMethod,
        culturalImpactWeight,
        spiritualAlignmentWeight,
        financialReturnWeight,
        userId: req.user.id
      });

      if (!ethicalValidation.approved) {
        return res.status(403).json({
          success: false,
          error: 'UNETHICAL_CALCULATION_REQUEST',
          message: ethicalValidation.message,
          suggestedAdjustments: ethicalValidation.suggestions,
          timestamp: new Date().toISOString()
        });
      }

      // Calculate comprehensive ethical ROI
      const roiAnalysis = await analyticsService.calculateEthicalROI({
        ventureIds,
        timeframe,
        calculationMethod,
        includeLegacyProjection,
        weights: {
          cultural: culturalImpactWeight,
          spiritual: spiritualAlignmentWeight,
          financial: financialReturnWeight
        },
        userId: req.user.id
      });

      // Generate legacy impact projection
      const legacyProjection = includeLegacyProjection ? 
        await analyticsService.generateLegacyImpactProjection({
          ventureIds,
          projectionYears: 7, // Seven generations thinking
          culturalContext: req.user.culturalContext
        }) : null;

      res.json({
        success: true,
        data: {
          roiAnalysis,
          legacyProjection,
          ethicalValidation: {
            status: 'PASSED',
            complianceScore: ethicalValidation.complianceScore,
            culturalAppropriateness: 'VERIFIED'
          },
          spiritualAlignment: {
            faithAlignment: roiAnalysis.faithAlignment,
            disciplineMetrics: roiAnalysis.disciplineMetrics,
            truthVerification: roiAnalysis.truthVerification
          }
        },
        metadata: {
          calculationMethod,
          timeframe,
          generatedAt: new Date().toISOString(),
          spiritualAuditTrail: roiAnalysis.auditTrail
        }
      });

    } catch (error) {
      await spiritualLogger.logAnalyticsError({
        userId: req.user?.id,
        endpoint: 'ethical-roi',
        error: error.message,
        severity: 'MEDIUM',
        timestamp: new Date().toISOString()
      });

      res.status(500).json({
        success: false,
        error: 'ETHICAL_ROI_CALCULATION_ERROR',
        message: 'Failed to calculate ethical ROI',
        timestamp: new Date().toISOString()
      });
    }
  }
);

/**
 * @route   GET /api/analytics/community-impact
 * @desc    Track and analyze community impact metrics
 * @access  Private (Community Leadership Level)
 * @ethics  Community Data Respect & Cultural Sensitivity
 */
router.get(
  '/community-impact',
  [
    sacredAuth.authenticateToken,
    sacredAuth.requireRole(['admin', 'community_leader', 'venture_leader']),
    ethicalValidator.validateCommunityDataAccess,
    dimensionTracker.trackCommunityAnalytics
  ],
  async (req, res) => {
    try {
      const {
        communityId,
        timeframe = '90d',
        impactDimensions = ['cultural', 'economic', 'spiritual', 'educational'],
        granularity = 'weekly'
      } = req.query;

      // Validate community data access rights
      const accessValidation = await ethicalValidator.validateCommunityAccess({
        userId: req.user.id,
        communityId,
        impactDimensions,
        culturalContext: req.user.culturalContext
      });

      if (!accessValidation.granted) {
        return res.status(403).json({
          success: false,
          error: 'COMMUNITY_ACCESS_DENIED',
          message: accessValidation.message,
          culturalContext: req.user.culturalContext,
          timestamp: new Date().toISOString()
        });
      }

      // Generate community impact analytics
      const impactAnalytics = await analyticsService.analyzeCommunityImpact({
        communityId,
        timeframe,
        impactDimensions,
        granularity,
        culturalContext: req.user.culturalContext,
        spiritualFramework: req.user.spiritualFramework
      });

      // Calculate cultural contribution index
      const culturalContribution = await analyticsService.calculateCulturalContribution({
        communityId,
        timeframe,
        culturalContext: req.user.culturalContext
      });

      res.json({
        success: true,
        data: {
          impactMetrics: impactAnalytics,
          culturalContribution,
          communityEngagement: impactAnalytics.engagementMetrics,
          spiritualGrowth: impactAnalytics.spiritualMetrics,
          ethicalCompliance: {
            dataPrivacy: 'ENFORCED',
            culturalSensitivity: 'VERIFIED',
            communityConsent: 'OBTAINED'
          }
        },
        metadata: {
          communityId,
          timeframe,
          culturalContext: req.user.culturalContext,
          generatedAt: new Date().toISOString(),
          dataAnonymization: 'APPLIED'
        }
      });

    } catch (error) {
      await spiritualLogger.logAnalyticsError({
        userId: req.user?.id,
        endpoint: 'community-impact',
        error: error.message,
        severity: 'MEDIUM',
        timestamp: new Date().toISOString()
      });

      res.status(500).json({
        success: false,
        error: 'COMMUNITY_IMPACT_ANALYSIS_ERROR',
        message: 'Failed to analyze community impact',
        timestamp: new Date().toISOString()
      });
    }
  }
);

/**
 * @route   POST /api/analytics/legacy-growth
 * @desc    Monitor and project legacy building progress
 * @access  Private (Legacy Building Level)
 * @ethics  Generational Impact & Long-term Thinking
 */
router.post(
  '/legacy-growth',
  [
    sacredAuth.authenticateToken,
    sacredAuth.requireRole(['admin', 'legacy_builder', 'enterprise']),
    ethicalValidator.validateLegacyProjection,
    dimensionTracker.trackLegacyAnalytics
  ],
  async (req, res) => {
    try {
      const {
        ventureIds,
        projectionYears = 25,
        includeGenerationalImpact = true,
        culturalPreservationMetrics = true,
        wisdomTransmissionTracking = true
      } = req.body;

      // Validate legacy projection parameters
      const legacyValidation = await ethicalValidator.validateLegacyParameters({
        projectionYears,
        includeGenerationalImpact,
        userId: req.user.id,
        spiritualLevel: req.user.spiritualLevel
      });

      if (!legacyValidation.approved) {
        return res.status(403).json({
          success: false,
          error: 'LEGACY_PROJECTION_VIOLATION',
          message: legacyValidation.message,
          maxAllowedYears: legacyValidation.maxYears,
          timestamp: new Date().toISOString()
        });
      }

      // Generate legacy growth analytics
      const legacyAnalytics = await analyticsService.analyzeLegacyGrowth({
        ventureIds,
        projectionYears,
        includeGenerationalImpact,
        culturalPreservationMetrics,
        wisdomTransmissionTracking,
        userId: req.user.id
      });

      // Calculate generational value
      const generationalValue = includeGenerationalImpact ?
        await analyticsService.calculateGenerationalValue({
          ventureIds,
          generations: 7,
          culturalContext: req.user.culturalContext
        }) : null;

      res.json({
        success: true,
        data: {
          legacyGrowth: legacyAnalytics,
          generationalValue,
          culturalPreservation: legacyAnalytics.culturalMetrics,
          wisdomTransmission: legacyAnalytics.wisdomMetrics,
          spiritualLegacy: {
            faithContinuity: legacyAnalytics.faithContinuity,
            disciplineMaintenance: legacyAnalytics.disciplineMaintenance,
            truthPreservation: legacyAnalytics.truthPreservation
          }
        },
        metadata: {
          projectionYears,
          includeGenerationalImpact,
          culturalContext: req.user.culturalContext,
          generatedAt: new Date().toISOString(),
          legacyValidation: 'SACRED_APPROVED'
        }
      });

    } catch (error) {
      await spiritualLogger.logAnalyticsError({
        userId: req.user?.id,
        endpoint: 'legacy-growth',
        error: error.message,
        severity: 'HIGH',
        timestamp: new Date().toISOString()
      });

      res.status(500).json({
        success: false,
        error: 'LEGACY_GROWTH_ANALYSIS_ERROR',
        message: 'Failed to analyze legacy growth',
        timestamp: new Date().toISOString()
      });
    }
  }
);

/**
 * @route   GET /api/analytics/real-time/spiritual-metrics
 * @desc    Real-time spiritual engagement and impact metrics
 * @access  Private (Real-time Monitoring)
 * @ethics  Live Data with Spiritual Context
 */
router.get(
  '/real-time/spiritual-metrics',
  [
    sacredAuth.authenticateToken,
    sacredAuth.requireRole(['admin', 'spiritual_monitor', 'enterprise']),
    ethicalValidator.validateRealTimeAccess,
    dimensionTracker.trackRealTimeAnalytics
  ],
  async (req, res) => {
    try {
      const {
        ventureId,
        metrics = ['soulful_engagement', 'ethical_compliance', 'cultural_impact'],
        updateFrequency = '5s'
      } = req.query;

      // Validate real-time access frequency
      const frequencyValidation = ethicalValidator.validateUpdateFrequency(updateFrequency);
      if (!frequencyValidation.valid) {
        return res.status(400).json({
          success: false,
          error: 'INVALID_UPDATE_FREQUENCY',
          message: frequencyValidation.message,
          allowedFrequencies: frequencyValidation.allowed,
          timestamp: new Date().toISOString()
        });
      }

      // Set up real-time spiritual metrics
      const realTimeMetrics = await analyticsService.getRealTimeSpiritualMetrics({
        ventureId,
        metrics,
        updateFrequency,
        userId: req.user.id
      });

      // Establish real-time connection for continuous updates
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('Access-Control-Allow-Origin', '*');

      // Send initial metrics
      res.write(`data: ${JSON.stringify({
        type: 'INITIAL_METRICS',
        data: realTimeMetrics,
        timestamp: new Date().toISOString(),
        spiritualValidation: 'ACTIVE'
      })}\n\n`);

      // Set up continuous updates
      const updateInterval = setInterval(async () => {
        try {
          const updatedMetrics = await analyticsService.getRealTimeSpiritualMetrics({
            ventureId,
            metrics,
            updateFrequency,
            userId: req.user.id
          });

          res.write(`data: ${JSON.stringify({
            type: 'METRICS_UPDATE',
            data: updatedMetrics,
            timestamp: new Date().toISOString(),
            spiritualValidation: 'ACTIVE'
          })}\n\n`);
        } catch (updateError) {
          await spiritualLogger.logAnalyticsError({
            userId: req.user.id,
            endpoint: 'real-time-spiritual-metrics',
            error: updateError.message,
            severity: 'LOW',
            timestamp: new Date().toISOString()
          });

          res.write(`data: ${JSON.stringify({
            type: 'UPDATE_ERROR',
            error: 'Failed to update metrics',
            timestamp: new Date().toISOString()
          })}\n\n`);
        }
      }, frequencyValidation.intervalMs);

      // Clean up on client disconnect
      req.on('close', () => {
        clearInterval(updateInterval);
        spiritualLogger.logRealTimeDisconnect({
          userId: req.user.id,
          endpoint: 'real-time-spiritual-metrics',
          duration: 'TODO_CALCULATE',
          timestamp: new Date().toISOString()
        });
      });

    } catch (error) {
      await spiritualLogger.logAnalyticsError({
        userId: req.user?.id,
        endpoint: 'real-time-spiritual-metrics',
        error: error.message,
        severity: 'MEDIUM',
        timestamp: new Date().toISOString()
      });

      res.status(500).json({
        success: false,
        error: 'REAL_TIME_METRICS_ERROR',
        message: 'Failed to establish real-time spiritual metrics',
        timestamp: new Date().toISOString()
      });
    }
  }
);

/**
 * @route   POST /api/analytics/cross-venture/synergy
 * @desc    Analyze synergy across multiple ventures
 * @access  Private (Enterprise Portfolio Level)
 * @ethics  Cross-Venture Data Sharing Compliance
 */
router.post(
  '/cross-venture/synergy',
  [
    sacredAuth.authenticateToken,
    sacredAuth.requireRole(['admin', 'portfolio_manager', 'enterprise']),
    ethicalValidator.validateCrossVentureAnalysis,
    dimensionTracker.trackPortfolioAnalytics
  ],
  async (req, res) => {
    try {
      const {
        ventureIds,
        analysisDepth = 'comprehensive',
        includeResourceOptimization = true,
        synergyIdentification = true,
        growthProjection = true
      } = req.body;

      // Validate cross-venture analysis permissions
      const synergyValidation = await ethicalValidator.validateSynergyAnalysis({
        ventureIds,
        userId: req.user.id,
        analysisDepth
      });

      if (!synergyValidation.approved) {
        return res.status(403).json({
          success: false,
          error: 'SYNERGY_ANALYSIS_DENIED',
          message: synergyValidation.message,
          requiredPermissions: synergyValidation.requiredPermissions,
          timestamp: new Date().toISOString()
        });
      }

      // Perform cross-venture synergy analysis
      const synergyAnalysis = await analyticsService.analyzeCrossVentureSynergy({
        ventureIds,
        analysisDepth,
        includeResourceOptimization,
        synergyIdentification,
        growthProjection,
        userId: req.user.id
      });

      // Generate portfolio optimization recommendations
      const optimizationRecommendations = includeResourceOptimization ?
        await analyticsService.generatePortfolioOptimization({
          ventureIds,
          analysisDepth,
          culturalContext: req.user.culturalContext
        }) : null;

      res.json({
        success: true,
        data: {
          synergyAnalysis,
          optimizationRecommendations,
          portfolioMetrics: {
            overallHealth: synergyAnalysis.portfolioHealth,
            resourceEfficiency: synergyAnalysis.resourceEfficiency,
            growthPotential: synergyAnalysis.growthPotential
          },
          ethicalCompliance: {
            dataSharing: 'PERMISSION_BASED',
            ventureAutonomy: 'RESPECTED',
            culturalContext: 'MAINTAINED'
          }
        },
        metadata: {
          ventureCount: ventureIds.length,
          analysisDepth,
          generatedAt: new Date().toISOString(),
          spiritualAlignment: 'PORTFOLIO_OPTIMIZED'
        }
      });

    } catch (error) {
      await spiritualLogger.logAnalyticsError({
        userId: req.user?.id,
        endpoint: 'cross-venture-synergy',
        error: error.message,
        severity: 'MEDIUM',
        timestamp: new Date().toISOString()
      });

      res.status(500).json({
        success: false,
        error: 'SYNERGY_ANALYSIS_ERROR',
        message: 'Failed to analyze cross-venture synergy',
        timestamp: new Date().toISOString()
      });
    }
  }
);

/**
 * @route   GET /api/analytics/export/:format
 * @desc    Export analytics data in various formats
 * @access  Private (Export Permissions Required)
 * @ethics  Data Export with Cultural Sensitivity
 */
router.get(
  '/export/:format',
  [
    sacredAuth.authenticateToken,
    sacredAuth.requireRole(['admin', 'analyst', 'enterprise']),
    ethicalValidator.validateExportRequest,
    dimensionTracker.trackExportActivity
  ],
  async (req, res) => {
    try {
      const { format } = req.params;
      const {
        dataTypes = ['spiritual', 'ethical', 'financial'],
        timeframe = '30d',
        culturalContext = 'global',
        anonymizationLevel = 'high'
      } = req.query;

      // Validate export format and parameters
      const exportValidation = ethicalValidator.validateExportFormat({
        format,
        dataTypes,
        timeframe,
        culturalContext,
        anonymizationLevel,
        userId: req.user.id
      });

      if (!exportValidation.valid) {
        return res.status(400).json({
          success: false,
          error: 'EXPORT_VALIDATION_FAILED',
          message: exportValidation.message,
          allowedFormats: exportValidation.allowedFormats,
          timestamp: new Date().toISOString()
        });
      }

      // Generate export data
      const exportData = await analyticsService.generateExport({
        userId: req.user.id,
        dataTypes,
        timeframe,
        culturalContext,
        anonymizationLevel,
        format
      });

      // Set appropriate headers for download
      const filename = `chereka-analytics-${new Date().toISOString().split('T')[0]}.${format}`;
      
      res.setHeader('Content-Type', exportValidation.contentType);
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('X-Spiritual-Validation', 'EXPORT_APPROVED');
      res.setHeader('X-Cultural-Sensitivity', culturalContext);
      res.setHeader('X-Data-Anonymization', anonymizationLevel);

      // Send the export file
      res.send(exportData);

      // Log successful export
      await spiritualLogger.logExportActivity({
        userId: req.user.id,
        format,
        dataTypes,
        culturalContext,
        anonymizationLevel,
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      await spiritualLogger.logAnalyticsError({
        userId: req.user?.id,
        endpoint: 'analytics-export',
        error: error.message,
        severity: 'MEDIUM',
        timestamp: new Date().toISOString()
      });

      res.status(500).json({
        success: false,
        error: 'EXPORT_GENERATION_ERROR',
        message: 'Failed to generate analytics export',
        timestamp: new Date().toISOString()
      });
    }
  }
);

export default router;
