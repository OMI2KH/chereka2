/**
 * Enterprise-Grade Spiritual Logging Middleware
 * Sacred Technology Compliance System
 * 
 * @version 2.0.0
 * @module middleware/spiritual-logger
 * @description Advanced spiritual activity tracking with ethical compliance monitoring
 */

const { createLogger, format, transports } = require('winston');
const { v4: uuidv4 } = require('uuid');
const { performance } = require('perf_hooks');
const { SpiritualAnalytics } = require('../services/spiritual-analytics');
const { EthicalValidator } = require('../services/ethical-validator');

// Spiritual Logging Configuration
const SPIRITUAL_LOGGING_CONFIG = {
  levels: {
    emergency: 0,    // System unusable - spiritual integrity breach
    alert: 1,        // Immediate action required - ethical violation
    critical: 2,     // Critical conditions - cultural appropriation
    error: 3,        // Error conditions - spiritual mismatch
    warning: 4,      // Warning conditions - ethical concerns
    notice: 5,       // Normal but significant - spiritual activity
    info: 6,         // Informational messages
    debug: 7,        // Debug-level messages
    trace: 8         // Trace-level messages (dimensional tracking)
  },
  colors: {
    emergency: 'red',
    alert: 'magenta',
    critical: 'orange',
    error: 'yellow',
    warning: 'cyan',
    notice: 'blue',
    info: 'green',
    debug: 'white',
    trace: 'gray'
  }
};

// Create Spiritual Logger Instance
const spiritualLogger = createLogger({
  levels: SPIRITUAL_LOGGING_CONFIG.levels,
  format: format.combine(
    format.timestamp({
      format: 'YYYY-MM-DD HH:mm:ss.SSS'
    }),
    format.errors({ stack: true }),
    format.json(),
    format.spiritualFormat()
  ),
  defaultMeta: {
    service: 'chereka-spiritual-platform',
    environment: process.env.NODE_ENV || 'development',
    spiritualVersion: '2.0.0'
  },
  transports: [
    // Spiritual Emergency Transport
    new transports.File({
      level: 'emergency',
      filename: 'logs/spiritual-emergency.log',
      format: format.combine(
        format.timestamp(),
        format.spiritualEmergencyFormat()
      ),
      maxsize: 10485760, // 10MB
      maxFiles: 5,
      tailable: true
    }),

    // Ethical Alert Transport
    new transports.File({
      level: 'alert',
      filename: 'logs/ethical-alerts.log',
      format: format.combine(
        format.timestamp(),
        format.ethicalAlertFormat()
      ),
      maxsize: 5242880, // 5MB
      maxFiles: 10
    }),

    // Cultural Compliance Transport
    new transports.File({
      level: 'critical',
      filename: 'logs/cultural-compliance.log',
      format: format.combine(
        format.timestamp(),
        format.culturalComplianceFormat()
      )
    }),

    // Spiritual Activity Transport
    new transports.File({
      level: 'notice',
      filename: 'logs/spiritual-activity.log',
      format: format.combine(
        format.timestamp(),
        format.spiritualActivityFormat()
      ),
      maxsize: 10485760, // 10MB
      maxFiles: 10
    }),

    // Dimensional Experience Transport
    new transports.File({
      level: 'trace',
      filename: 'logs/dimensional-experience.log',
      format: format.combine(
        format.timestamp(),
        format.dimensionalFormat()
      )
    }),

    // Console for development
    new transports.Console({
      level: process.env.LOG_LEVEL || 'info',
      format: format.combine(
        format.colorize(),
        format.spiritualConsoleFormat()
      )
    })
  ],
  exceptionHandlers: [
    new transports.File({ 
      filename: 'logs/spiritual-exceptions.log',
      format: format.combine(
        format.timestamp(),
        format.spiritualExceptionFormat()
      )
    })
  ],
  rejectionHandlers: [
    new transports.File({ 
      filename: 'logs/spiritual-rejections.log',
      format: format.combine(
        format.timestamp(),
        format.spiritualRejectionFormat()
      )
    })
  ]
});

// Custom Spiritual Formatting
format.spiritualFormat = format((info) => {
  info.spiritualSessionId = global.spiritualSessionId || 'system';
  info.legacyBuildingPhase = global.legacyBuildingPhase || 'foundation';
  info.ethicalComplianceLevel = global.ethicalComplianceLevel || 'monitoring';
  
  // Add dimensional context
  if (!info.dimensionalContext) {
    info.dimensionalContext = {
      scrollDepth: 0,
      interactionLevel: 'basic',
      spiritualEngagement: 'initial'
    };
  }
  
  return info;
});

format.spiritualEmergencyFormat = format.printf(({ timestamp, level, message, spiritualSessionId, ethicalImpact }) => {
  return `🚨 SPIRITUAL EMERGENCY [${timestamp}] ${level}: ${message} | Session: ${spiritualSessionId} | Ethical Impact: ${ethicalImpact}`;
});

format.ethicalAlertFormat = format.printf(({ timestamp, level, message, culturalContext, violationType }) => {
  return `⚠️ ETHICAL ALERT [${timestamp}] ${level}: ${message} | Cultural Context: ${culturalContext} | Violation: ${violationType}`;
});

format.culturalComplianceFormat = format.printf(({ timestamp, level, message, region, sensitivityLevel }) => {
  return `🌍 CULTURAL COMPLIANCE [${timestamp}] ${level}: ${message} | Region: ${region} | Sensitivity: ${sensitivityLevel}`;
});

format.spiritualActivityFormat = format.printf(({ timestamp, level, message, spiritualSessionId, engagementType }) => {
  return `✨ SPIRITUAL ACTIVITY [${timestamp}] ${level}: ${message} | Session: ${spiritualSessionId} | Engagement: ${engagementType}`;
});

format.dimensionalFormat = format.printf(({ timestamp, level, message, scrollDimension, interactionComplexity }) => {
  return `🌀 DIMENSIONAL TRACE [${timestamp}] ${level}: ${message} | Dimension: ${scrollDimension} | Complexity: ${interactionComplexity}`;
});

format.spiritualConsoleFormat = format.printf(({ timestamp, level, message, spiritualSessionId }) => {
  const spiritualIcons = {
    emergency: '🚨',
    alert: '⚠️',
    critical: '🌍',
    error: '❌',
    warning: '🔶',
    notice: '✨',
    info: 'ℹ️',
    debug: '🐛',
    trace: '🌀'
  };
  
  return `${spiritualIcons[level] || '📝'} [${timestamp}] ${level}: ${message} | Spiritual Session: ${spiritualSessionId}`;
});

/**
 * Enterprise Spiritual Logging Middleware
 * Tracks spiritual engagement, ethical compliance, and dimensional experiences
 */
class SpiritualLogger {
  constructor() {
    this.analytics = new SpiritualAnalytics();
    this.validator = new EthicalValidator();
    this.performanceMarkers = new Map();
  }

  /**
   * Main middleware function for spiritual request tracking
   */
  middleware() {
    return async (req, res, next) => {
      const startTime = performance.now();
      const spiritualSessionId = uuidv4();
      
      // Initialize spiritual context
      req.spiritualContext = {
        sessionId: spiritualSessionId,
        startTime: startTime,
        ethicalCompliance: 'pending',
        culturalSensitivity: 'monitoring',
        dimensionalEngagement: 'initial',
        legacyImpact: 'assessing'
      };

      // Set global spiritual session
      global.spiritualSessionId = spiritualSessionId;

      // Log request initiation with spiritual context
      this.logSpiritualRequest(req);

      // Capture response for spiritual analytics
      const originalSend = res.send;
      res.send = function(data) {
        res.spiritualResponse = data;
        originalSend.call(this, data);
      };

      // Track response completion
      res.on('finish', () => {
        const endTime = performance.now();
        const processingTime = endTime - startTime;
        
        req.spiritualContext.endTime = endTime;
        req.spiritualContext.processingTime = processingTime;
        req.spiritualContext.httpStatus = res.statusCode;

        // Analyze spiritual impact of the request
        this.analyzeSpiritualImpact(req, res);
        
        // Log completion with spiritual metrics
        this.logSpiritualCompletion(req, res);
        
        // Update spiritual analytics
        this.updateSpiritualAnalytics(req, res);
      });

      // Track request errors with spiritual context
      res.on('error', (error) => {
        this.logSpiritualError(req, error);
      });

      next();
    };
  }

  /**
   * Log spiritual request initiation
   */
  logSpiritualRequest(req) {
    const spiritualContext = {
      spiritualSessionId: req.spiritualContext.sessionId,
      userAgent: req.get('User-Agent'),
      ipAddress: req.ip,
      endpoint: req.originalUrl,
      method: req.method,
      dimensionalContext: this.analyzeDimensionalRequest(req),
      culturalContext: this.analyzeCulturalContext(req),
      ethicalCompliance: 'validating'
    };

    spiritualLogger.info('Spiritual request initiated', spiritualContext);
    
    // Track dimensional scroll engagement if applicable
    if (this.isDimensionalRequest(req)) {
      this.logDimensionalEngagement(req);
    }
  }

  /**
   * Log spiritual request completion
   */
  logSpiritualCompletion(req, res) {
    const completionContext = {
      spiritualSessionId: req.spiritualContext.sessionId,
      processingTime: req.spiritualContext.processingTime,
      httpStatus: req.spiritualContext.httpStatus,
      ethicalCompliance: req.spiritualContext.ethicalCompliance,
      culturalSensitivity: req.spiritualContext.culturalSensitivity,
      dimensionalEngagement: req.spiritualContext.dimensionalEngagement,
      legacyImpact: req.spiritualContext.legacyImpact,
      spiritualROI: this.calculateSpiritualROI(req, res)
    };

    spiritualLogger.notice('Spiritual request completed', completionContext);
  }

  /**
   * Log spiritual error with ethical context
   */
  logSpiritualError(req, error) {
    const errorContext = {
      spiritualSessionId: req.spiritualContext?.sessionId || 'unknown',
      errorMessage: error.message,
      stackTrace: error.stack,
      endpoint: req.originalUrl,
      method: req.method,
      ethicalImpact: this.assessEthicalImpact(error),
      culturalSensitivity: this.assessCulturalSensitivity(error),
      recommendedAction: this.generateSpiritualRemediation(error)
    };

    spiritualLogger.error('Spiritual request error', errorContext);
  }

  /**
   * Analyze dimensional aspects of the request
   */
  analyzeDimensionalRequest(req) {
    const dimensionalContext = {
      scrollDepth: req.headers['x-dimensional-scroll'] || 0,
      interactionLevel: this.detectInteractionLevel(req),
      spiritualEngagement: this.measureSpiritualEngagement(req),
      ventureContext: this.extractVentureContext(req)
    };

    // Log dimensional trace for 4D scroll system
    if (dimensionalContext.scrollDepth > 0) {
      spiritualLogger.trace('Dimensional interaction detected', {
        spiritualSessionId: req.spiritualContext.sessionId,
        scrollDimension: dimensionalContext.scrollDepth,
        interactionComplexity: dimensionalContext.interactionLevel
      });
    }

    return dimensionalContext;
  }

  /**
   * Analyze cultural context of the request
   */
  analyzeCulturalContext(req) {
    return {
      acceptLanguage: req.headers['accept-language'],
      userRegion: req.headers['x-user-region'] || 'global',
      culturalPreferences: this.extractCulturalPreferences(req),
      sensitivityLevel: this.assessCulturalSensitivity(req)
    };
  }

  /**
   * Analyze spiritual impact of the request/response
   */
  analyzeSpiritualImpact(req, res) {
    const impactAnalysis = {
      spiritualSessionId: req.spiritualContext.sessionId,
      ethicalAlignment: this.validator.validateEthicalAlignment(req, res),
      culturalContribution: this.assessCulturalContribution(req, res),
      legacyBuilding: this.assessLegacyBuilding(req, res),
      communityImpact: this.measureCommunityImpact(req, res)
    };

    // Update spiritual context with impact analysis
    req.spiritualContext.ethicalCompliance = impactAnalysis.ethicalAlignment.status;
    req.spiritualContext.culturalSensitivity = impactAnalysis.culturalContribution.level;
    req.spiritualContext.legacyImpact = impactAnalysis.legacyBuilding.score;

    // Log critical cultural compliance issues
    if (impactAnalysis.culturalContribution.level === 'critical') {
      spiritualLogger.critical('Cultural compliance issue detected', impactAnalysis);
    }

    return impactAnalysis;
  }

  /**
   * Update spiritual analytics with request data
   */
  updateSpiritualAnalytics(req, res) {
    const analyticsData = {
      sessionId: req.spiritualContext.sessionId,
      timestamp: new Date().toISOString(),
      endpoint: req.originalUrl,
      spiritualMetrics: {
        engagementDepth: req.spiritualContext.dimensionalEngagement,
        ethicalScore: req.spiritualContext.ethicalCompliance,
        culturalScore: req.spiritualContext.culturalSensitivity,
        legacyScore: req.spiritualContext.legacyImpact
      },
      dimensionalData: this.extractDimensionalData(req),
      ventureData: this.extractVentureData(req)
    };

    this.analytics.recordSpiritualActivity(analyticsData);
  }

  /**
   * Calculate Spiritual Return on Investment
   */
  calculateSpiritualROI(req, res) {
    const baseROI = {
      ethicalValue: this.calculateEthicalValue(req, res),
      culturalValue: this.calculateCulturalValue(req, res),
      legacyValue: this.calculateLegacyValue(req, res),
      communityValue: this.calculateCommunityValue(req, res)
    };

    return {
      total: (baseROI.ethicalValue + baseROI.culturalValue + baseROI.legacyValue + baseROI.communityValue) / 4,
      breakdown: baseROI
    };
  }

  /**
   * Specialized logging methods for spiritual features
   */

  // AI Branding Studio Logging
  logBrandingActivity(activityType, data) {
    spiritualLogger.notice('AI Branding Studio Activity', {
      activityType,
      ...data,
      spiritualSessionId: global.spiritualSessionId,
      ethicalCompliance: 'branding_validation'
    });
  }

  // Dimensional Scroll Logging
  logDimensionalEngagement(req) {
    spiritualLogger.trace('Dimensional Scroll Engagement', {
      spiritualSessionId: req.spiritualContext.sessionId,
      scrollType: req.headers['x-scroll-type'] || '4d',
      interactionDepth: req.headers['x-interaction-depth'] || 'basic',
      performanceMetrics: this.capturePerformanceMetrics()
    });
  }

  // Venture Ecosystem Logging
  logVentureActivity(ventureId, activityType, impactData) {
    spiritualLogger.info('Venture Ecosystem Activity', {
      ventureId,
      activityType,
      ...impactData,
      spiritualSessionId: global.spiritualSessionId,
      legacyImpact: 'venture_tracking'
    });
  }

  // Ethical Compliance Logging
  logEthicalValidation(result) {
    if (result.status === 'violation') {
      spiritualLogger.alert('Ethical Validation Failure', {
        ...result,
        spiritualSessionId: global.spiritualSessionId,
        requiredAction: 'immediate_remediation'
      });
    } else {
      spiritualLogger.notice('Ethical Validation Passed', {
        ...result,
        spiritualSessionId: global.spiritualSessionId
      });
    }
  }

  // Cultural Sensitivity Logging
  logCulturalSensitivityScan(scanResult) {
    if (scanResult.sensitivityLevel === 'critical') {
      spiritualLogger.critical('Cultural Sensitivity Issue', {
        ...scanResult,
        spiritualSessionId: global.spiritualSessionId,
        actionRequired: 'cultural_expert_review'
      });
    }
  }

  /**
   * Utility methods for spiritual analysis
   */
  detectInteractionLevel(req) {
    const complexEndpoints = ['/api/dimensional-scroll', '/api/venture-orb', '/api/spiritual-analytics'];
    return complexEndpoints.includes(req.originalUrl) ? 'advanced' : 'basic';
  }

  measureSpiritualEngagement(req) {
    // Analyze headers and body for spiritual engagement indicators
    const engagementIndicators = [
      req.headers['x-spiritual-context'],
      req.body?.spiritualPreferences,
      req.query?.culturalContext
    ].filter(Boolean);

    return engagementIndicators.length > 0 ? 'high' : 'standard';
  }

  extractVentureContext(req) {
    return {
      ventureId: req.headers['x-venture-id'] || req.body?.ventureId,
      portfolioContext: req.headers['x-portfolio-context'],
      ecosystemRole: req.headers['x-ecosystem-role'] || 'standalone'
    };
  }

  extractCulturalPreferences(req) {
    return {
      language: req.headers['accept-language']?.split(',')[0],
      region: req.headers['x-user-region'],
      culturalSymbols: req.headers['x-cultural-symbols']
    };
  }

  assessCulturalSensitivity(req) {
    const sensitiveEndpoints = ['/api/cultural-context', '/api/sacred-symbols', '/api/spiritual-messaging'];
    return sensitiveEndpoints.includes(req.originalUrl) ? 'high' : 'standard';
  }

  // Performance monitoring
  capturePerformanceMetrics() {
    return {
      memoryUsage: process.memoryUsage(),
      cpuUsage: process.cpuUsage(),
      uptime: process.uptime(),
      spiritualProcessingTime: this.performanceMarkers.get(global.spiritualSessionId) || 0
    };
  }

  /**
   * Emergency logging for spiritual integrity breaches
   */
  logSpiritualEmergency(emergencyData) {
    spiritualLogger.emergency('SPIRITUAL INTEGRITY BREACH', {
      ...emergencyData,
      spiritualSessionId: global.spiritualSessionId,
      timestamp: new Date().toISOString(),
      requiredAction: 'immediate_human_intervention'
    });
  }

  /**
   * Legacy Building Progress Tracking
   */
  logLegacyProgress(progressData) {
    spiritualLogger.notice('Legacy Building Progress', {
      ...progressData,
      spiritualSessionId: global.spiritualSessionId,
      generationalImpact: 'tracking',
      legacyScore: this.calculateLegacyScore(progressData)
    });
  }
}

// Add custom format filters for spiritual logging
spiritualLogger.addFilter((info) => {
  // Filter out sensitive spiritual data in production
  if (process.env.NODE_ENV === 'production') {
    if (info.message && info.message.includes('SACRED_DATA')) {
      return false;
    }
  }
  return true;
});

// Export configured spiritual logger
module.exports = {
  SpiritualLogger,
  spiritualLogger,
  SPIRITUAL_LOGGING_CONFIG
};