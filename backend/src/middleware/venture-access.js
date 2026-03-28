const { SpiritualLogger } = require('./spiritual-logger');
const { EthicalValidator } = require('../services/ethical-validator');
const { VentureService } = require('../services/venture-service');
const { SacredAuth } = require('./sacred-auth');

/**
 * Enterprise Venture Access Control Middleware
 * Handles multi-venture portfolio permissions with spiritual compliance
 */
class VentureAccessMiddleware {
  constructor() {
    this.logger = new SpiritualLogger('VentureAccess');
    this.ethicalValidator = new EthicalValidator();
    this.ventureService = new VentureService();
    this.sacredAuth = new SacredAuth();
    
    // Venture access configuration
    this.ACCESS_LEVELS = {
      NONE: 0,
      VIEWER: 1,
      CONTRIBUTOR: 2,
      MANAGER: 3,
      OWNER: 4,
      PORTFOLIO_ADMIN: 5
    };

    this.PERMISSION_MATRIX = {
      // Venture-specific permissions
      VENTURE_VIEW: [1, 2, 3, 4, 5],
      VENTURE_EDIT: [2, 3, 4, 5],
      VENTURE_DELETE: [4, 5],
      VENTURE_INVITE: [3, 4, 5],
      
      // Portfolio-level permissions
      PORTFOLIO_OVERVIEW: [1, 2, 3, 4, 5],
      CROSS_VENTURE_ANALYTICS: [3, 4, 5],
      RESOURCE_ALLOCATION: [4, 5],
      SYNERGY_MANAGEMENT: [4, 5],
      LEGACY_IMPACT_ACCESS: [3, 4, 5]
    };

    // Spiritual compliance requirements
    this.SPIRITUAL_GUARDRAILS = {
      MIN_ETHICAL_SCORE: 0.7,
      REQUIRED_PILLARS: ['truth', 'discipline', 'faith'],
      CULTURAL_SENSITIVITY_LEVEL: 'high'
    };
  }

  /**
   * Main middleware function - validates venture access with spiritual compliance
   */
  validateVentureAccess(requiredPermission, options = {}) {
    return async (req, res, next) => {
      const requestId = this.generateRequestId();
      const startTime = Date.now();

      try {
        // Step 1: Authenticate user with spiritual validation
        await this.authenticateWithSpiritualValidation(req, requestId);

        // Step 2: Extract venture context from request
        const ventureContext = await this.extractVentureContext(req, options);
        
        // Step 3: Validate spiritual compliance for venture access
        await this.validateSpiritualCompliance(req.user, ventureContext, requestId);

        // Step 4: Check venture-specific permissions
        const hasAccess = await this.checkVenturePermissions(
          req.user, 
          ventureContext, 
          requiredPermission, 
          options
        );

        if (!hasAccess) {
          return this.handleAccessDenied(
            res, 
            'INSUFFICIENT_VENTURE_PERMISSIONS',
            { userId: req.user.id, ventureId: ventureContext.ventureId, permission: requiredPermission },
            requestId
          );
        }

        // Step 5: Apply spiritual analytics tracking
        await this.trackVentureAccessAnalytics(req.user, ventureContext, requiredPermission, requestId);

        // Step 6: Log successful access with spiritual context
        this.logSuccessfulAccess(req, ventureContext, requiredPermission, startTime, requestId);

        // Step 7: Attach venture context to request for downstream use
        req.ventureContext = ventureContext;
        req.ventureAccessLevel = this.determineAccessLevel(req.user, ventureContext);

        next();

      } catch (error) {
        await this.handleVentureAccessError(error, req, res, requestId, startTime);
      }
    };
  }

  /**
   * Enhanced authentication with spiritual validation
   */
  async authenticateWithSpiritualValidation(req, requestId) {
    try {
      // First, validate standard JWT token
      await this.sacredAuth.authenticateToken(req, res, () => {});

      if (!req.user || !req.user.id) {
        throw new Error('SPIRITUAL_AUTHENTICATION_FAILED');
      }

      // Apply spiritual validation to user session
      const spiritualValidation = await this.ethicalValidator.validateSpiritualSession(
        req.user,
        req.headers['user-agent'],
        req.ip
      );

      if (!spiritualValidation.isValid) {
        this.logger.warn('Spiritual session validation failed', {
          requestId,
          userId: req.user.id,
          reasons: spiritualValidation.violations
        });
        throw new Error('SPIRITUAL_SESSION_INVALID');
      }

      // Enhance user object with spiritual context
      req.user.spiritualContext = spiritualValidation.context;
      req.user.ethicalScore = spiritualValidation.ethicalScore;

      this.logger.debug('Spiritual authentication successful', {
        requestId,
        userId: req.user.id,
        ethicalScore: spiritualValidation.ethicalScore
      });

    } catch (error) {
      this.logger.error('Spiritual authentication failed', {
        requestId,
        error: error.message,
        stack: error.stack
      });
      throw new Error('VENTURE_ACCESS_AUTHENTICATION_FAILED');
    }
  }

  /**
   * Extract and validate venture context from request
   */
  async extractVentureContext(req, options) {
    const ventureContext = {
      ventureId: this.extractVentureId(req, options),
      portfolioId: this.extractPortfolioId(req),
      accessType: this.determineAccessType(req),
      resourceType: options.resourceType || 'venture',
      spiritualRequirements: this.determineSpiritualRequirements(options)
    };

    // Validate venture exists and user has any access
    const ventureValidation = await this.validateVentureExistence(ventureContext.ventureId);
    if (!ventureValidation.exists) {
      throw new Error('VENTURE_NOT_FOUND');
    }

    ventureContext.ventureData = ventureValidation.data;
    ventureContext.userRole = await this.getUserVentureRole(req.user.id, ventureContext.ventureId);

    return ventureContext;
  }

  /**
   * Extract venture ID from various request sources
   */
  extractVentureId(req, options) {
    // Priority 1: Explicit venture ID in options
    if (options.ventureId) {
      return options.ventureId;
    }

    // Priority 2: URL parameter
    if (req.params.ventureId) {
      return req.params.ventureId;
    }

    // Priority 3: Query parameter
    if (req.query.ventureId) {
      return req.query.ventureId;
    }

    // Priority 4: Request body
    if (req.body && req.body.ventureId) {
      return req.body.ventureId;
    }

    // Priority 5: Header
    if (req.headers['x-venture-id']) {
      return req.headers['x-venture-id'];
    }

    throw new Error('VENTURE_ID_REQUIRED');
  }

  /**
   * Extract portfolio ID for cross-venture operations
   */
  extractPortfolioId(req) {
    return req.headers['x-portfolio-id'] || 
           req.query.portfolioId || 
           req.body?.portfolioId || 
           'default';
  }

  /**
   * Validate spiritual compliance for venture access
   */
  async validateSpiritualCompliance(user, ventureContext, requestId) {
    const complianceChecks = await Promise.allSettled([
      this.validateEthicalScore(user),
      this.validatePillarAlignment(user, ventureContext),
      this.validateCulturalSensitivity(user, ventureContext),
      this.validateLegacyCompliance(ventureContext)
    ]);

    const violations = complianceChecks
      .filter(result => result.status === 'rejected' || !result.value.valid)
      .map(result => result.reason || result.value?.reason);

    if (violations.length > 0) {
      this.logger.warn('Spiritual compliance violations', {
        requestId,
        userId: user.id,
        ventureId: ventureContext.ventureId,
        violations
      });

      if (violations.some(v => v.critical)) {
        throw new Error('SPIRITUAL_COMPLIANCE_CRITICAL_VIOLATION');
      }
    }

    this.logger.debug('Spiritual compliance validation passed', {
      requestId,
      userId: user.id,
      ventureId: ventureContext.ventureId
    });
  }

  /**
   * Check venture-specific permissions with spiritual context
   */
  async checkVenturePermissions(user, ventureContext, requiredPermission, options) {
    const userAccessLevel = await this.getUserAccessLevel(user.id, ventureContext.ventureId);
    
    // Check basic permission matrix
    const requiredLevels = this.PERMISSION_MATRIX[requiredPermission];
    if (!requiredLevels || !requiredLevels.includes(userAccessLevel)) {
      return false;
    }

    // Apply spiritual guardrails for specific permissions
    if (this.requiresSpiritualGuardrails(requiredPermission)) {
      const spiritualAccess = await this.validateSpiritualAccessGuardrails(
        user, 
        ventureContext, 
        requiredPermission
      );
      if (!spiritualAccess) {
        return false;
      }
    }

    // Check resource-specific permissions
    if (options.resourceType) {
      const resourceAccess = await this.checkResourcePermissions(
        user, 
        ventureContext, 
        options.resourceType, 
        options.resourceId
      );
      if (!resourceAccess) {
        return false;
      }
    }

    return true;
  }

  /**
   * Get user's access level for specific venture
   */
  async getUserAccessLevel(userId, ventureId) {
    try {
      const userRole = await this.ventureService.getUserVentureRole(userId, ventureId);
      
      // Map role to access level
      const roleMapping = {
        'owner': this.ACCESS_LEVELS.OWNER,
        'manager': this.ACCESS_LEVELS.MANAGER,
        'contributor': this.ACCESS_LEVELS.CONTRIBUTOR,
        'viewer': this.ACCESS_LEVELS.VIEWER,
        'portfolio_admin': this.ACCESS_LEVELS.PORTFOLIO_ADMIN
      };

      return roleMapping[userRole] || this.ACCESS_LEVELS.NONE;
    } catch (error) {
      this.logger.error('Failed to get user access level', {
        userId,
        ventureId,
        error: error.message
      });
      return this.ACCESS_LEVELS.NONE;
    }
  }

  /**
   * Validate spiritual access guardrails for sensitive operations
   */
  async validateSpiritualAccessGuardrails(user, ventureContext, permission) {
    const guardrailChecks = [];

    // High-impact operations require higher ethical scores
    if (this.isHighImpactOperation(permission)) {
      guardrailChecks.push(
        this.ethicalValidator.validateMinimumEthicalScore(
          user.ethicalScore, 
          this.SPIRITUAL_GUARDRAILS.MIN_ETHICAL_SCORE + 0.2
        )
      );
    }

    // Legacy operations require pillar alignment
    if (this.isLegacyOperation(permission)) {
      guardrailChecks.push(
        this.ethicalValidator.validatePillarAlignment(
          user.spiritualContext.pillars,
          this.SPIRITUAL_GUARDRAILS.REQUIRED_PILLARS
        )
      );
    }

    // Cultural operations require sensitivity validation
    if (this.involvesCulturalContent(permission)) {
      guardrailChecks.push(
        this.ethicalValidator.validateCulturalSensitivity(
          user.culturalContext,
          this.SPIRITUAL_GUARDRAILS.CULTURAL_SENSITIVITY_LEVEL
        )
      );
    }

    const results = await Promise.allSettled(guardrailChecks);
    return results.every(result => 
      result.status === 'fulfilled' && result.value.valid
    );
  }

  /**
   * Track venture access for spiritual analytics
   */
  async trackVentureAccessAnalytics(user, ventureContext, permission, requestId) {
    try {
      const analyticsData = {
        userId: user.id,
        ventureId: ventureContext.ventureId,
        portfolioId: ventureContext.portfolioId,
        permission,
        accessLevel: ventureContext.userRole,
        ethicalScore: user.ethicalScore,
        timestamp: new Date().toISOString(),
        requestId,
        spiritualContext: user.spiritualContext
      };

      // Fire and forget - don't block request for analytics
      this.ventureService.trackVentureAccess(analyticsData)
        .catch(error => {
          this.logger.error('Failed to track venture access analytics', {
            requestId,
            error: error.message
          });
        });

    } catch (error) {
      // Analytics failures shouldn't break the request
      this.logger.warn('Venture access analytics tracking failed', {
        requestId,
        error: error.message
      });
    }
  }

  /**
   * Handle venture access errors with spiritual context
   */
  async handleVentureAccessError(error, req, res, requestId, startTime) {
    const errorContext = {
      requestId,
      userId: req.user?.id,
      ventureId: req.params.ventureId,
      duration: Date.now() - startTime,
      error: error.message,
      stack: error.stack
    };

    this.logger.error('Venture access middleware error', errorContext);

    // Spiritual compliance violations
    if (error.message.includes('SPIRITUAL_COMPLIANCE')) {
      return res.status(403).json({
        success: false,
        error: 'SPIRITUAL_COMPLIANCE_VIOLATION',
        message: 'Access denied due to spiritual compliance requirements',
        requestId,
        timestamp: new Date().toISOString()
      });
    }

    // Authentication failures
    if (error.message.includes('AUTHENTICATION') || error.message.includes('SPIRITUAL_SESSION')) {
      return res.status(401).json({
        success: false,
        error: 'SPIRITUAL_AUTHENTICATION_FAILED',
        message: 'Spiritual authentication required',
        requestId,
        timestamp: new Date().toISOString()
      });
    }

    // Permission denied
    if (error.message.includes('PERMISSION') || error.message.includes('ACCESS_DENIED')) {
      return res.status(403).json({
        success: false,
        error: 'VENTURE_ACCESS_DENIED',
        message: 'Insufficient permissions for venture access',
        requestId,
        timestamp: new Date().toISOString()
      });
    }

    // Venture not found
    if (error.message.includes('VENTURE_NOT_FOUND')) {
      return res.status(404).json({
        success: false,
        error: 'VENTURE_NOT_FOUND',
        message: 'Requested venture does not exist',
        requestId,
        timestamp: new Date().toISOString()
      });
    }

    // Generic error
    return res.status(500).json({
      success: false,
      error: 'VENTURE_ACCESS_ERROR',
      message: 'Internal venture access system error',
      requestId,
      timestamp: new Date().toISOString()
    });
  }

  /**
   * Utility Methods
   */
  generateRequestId() {
    return `vent_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  determineAccessType(req) {
    if (req.method === 'GET') return 'read';
    if (req.method === 'POST') return 'create';
    if (['PUT', 'PATCH'].includes(req.method)) return 'update';
    if (req.method === 'DELETE') return 'delete';
    return 'execute';
  }

  determineSpiritualRequirements(options) {
    const requirements = {
      ethicalScore: this.SPIRITUAL_GUARDRAILS.MIN_ETHICAL_SCORE,
      pillars: this.SPIRITUAL_GUARDRAILS.REQUIRED_PILLARS,
      culturalSensitivity: this.SPIRITUAL_GUARDRAILS.CULTURAL_SENSITIVITY_LEVEL
    };

    // Enhance requirements for sensitive operations
    if (options.sensitiveOperation) {
      requirements.ethicalScore += 0.1;
      requirements.culturalSensitivity = 'very_high';
    }

    return requirements;
  }

  async validateVentureExistence(ventureId) {
    return await this.ventureService.validateVentureExists(ventureId);
  }

  async getUserVentureRole(userId, ventureId) {
    return await this.ventureService.getUserVentureRole(userId, ventureId);
  }

  determineAccessLevel(user, ventureContext) {
    return ventureContext.userRole || 'viewer';
  }

  requiresSpiritualGuardrails(permission) {
    const guardedPermissions = [
      'VENTURE_DELETE',
      'VENTURE_INVITE',
      'RESOURCE_ALLOCATION',
      'LEGACY_IMPACT_ACCESS'
    ];
    return guardedPermissions.includes(permission);
  }

  isHighImpactOperation(permission) {
    const highImpactOps = ['VENTURE_DELETE', 'RESOURCE_ALLOCATION'];
    return highImpactOps.includes(permission);
  }

  isLegacyOperation(permission) {
    return permission.includes('LEGACY');
  }

  involvesCulturalContent(permission) {
    const culturalOps = ['VENTURE_INVITE', 'CROSS_VENTURE_ANALYTICS'];
    return culturalOps.includes(permission);
  }

  logSuccessfulAccess(req, ventureContext, permission, startTime, requestId) {
    this.logger.info('Venture access granted', {
      requestId,
      userId: req.user.id,
      ventureId: ventureContext.ventureId,
      permission,
      accessLevel: ventureContext.userRole,
      duration: Date.now() - startTime,
      ethicalScore: req.user.ethicalScore,
      spiritualPillars: req.user.spiritualContext?.pillars
    });
  }

  handleAccessDenied(res, errorCode, context, requestId) {
    return res.status(403).json({
      success: false,
      error: errorCode,
      message: 'Venture access denied',
      context,
      requestId,
      timestamp: new Date().toISOString()
    });
  }
}

// Export middleware instance and class
const ventureAccessMiddleware = new VentureAccessMiddleware();

module.exports = {
  VentureAccessMiddleware,
  ventureAccessMiddleware,
  ACCESS_LEVELS: ventureAccessMiddleware.ACCESS_LEVELS
};