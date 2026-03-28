/**
 * Sacred Authentication Middleware
 * Enterprise-Grade Spiritual Authentication System
 * 
 * @module middleware/sacred-auth
 * @version 2.0.0
 * @description Multi-dimensional authentication with spiritual integrity validation
 */

const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { performance } = require('perf_hooks');

// Spiritual authentication constants
const SACRED_AUTH_CONFIG = {
  // JWT Configuration with spiritual signatures
  JWT_CONFIG: {
    ALGORITHM: 'ES512',
    EXPIRES_IN: '7d', // Sacred number alignment
    ISSUER: 'chereka-spiritual-platform',
    AUDIENCE: ['ventures', 'studio', 'portfolio', 'analytics']
  },

  // Spiritual validation levels
  SPIRITUAL_LEVELS: {
    SEEKER: 1,      // Basic access
    DISCIPLE: 2,    // Venture access
    ELDER: 3,       // Portfolio management
    SAGE: 4,        // Spiritual analytics
    GUARDIAN: 5     // System administration
  },

  // Multi-factor authentication types
  MFA_TYPES: {
    BIOMETRIC: 'biometric',
    SACRED_SYMBOL: 'sacred_symbol',
    PRAYER_PATTERN: 'prayer_pattern',
    CULTURAL_GESTURE: 'cultural_gesture',
    LEGACY_CODE: 'legacy_code'
  },

  // Rate limiting for spiritual protection
  RATE_LIMITS: {
    AUTH_ATTEMPTS: 3, // Sacred number of attempts
    BLOCK_DURATION: 3600000, // 1 hour in milliseconds
    RESET_WINDOW: 86400000 // 24 hours
  }
};

// Spiritual cryptography keys (rotated regularly)
const SACRED_KEYS = {
  current: {
    private: process.env.SACRED_PRIVATE_KEY,
    public: process.env.SACRED_PUBLIC_KEY,
    rotation: Date.now() + (30 * 24 * 60 * 60 * 1000) // 30 days
  },
  previous: {
    private: process.env.PREV_SACRED_PRIVATE_KEY,
    public: process.env.PREV_SACRED_PUBLIC_KEY,
    rotation: null
  }
};

/**
 * Sacred Token Payload Structure
 */
class SacredTokenPayload {
  constructor(user, context) {
    this.userId = user.id;
    this.spiritualLevel = user.spiritualLevel || SACRED_AUTH_CONFIG.SPIRITUAL_LEVELS.SEEKER;
    this.ventureAccess = user.ventureAccess || [];
    this.culturalContext = user.culturalContext || 'global';
    this.legacyPermissions = user.legacyPermissions || [];
    this.ethicalScore = user.ethicalScore || 100;
    
    // Spiritual session data
    this.sessionId = crypto.randomBytes(16).toString('hex');
    this.consecrationTime = Date.now();
    this.blessingNonce = crypto.randomBytes(8).toString('hex');
    
    // Dimensional access
    this.dimensionalAccess = this.calculateDimensionalAccess(user);
    
    // Expiration with spiritual alignment
    this.exp = Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60); // 7 days
    
    // Audit trail
    this.auditTrail = {
      created: new Date().toISOString(),
      device: context.device,
      location: context.location,
      spiritualIntent: context.spiritualIntent
    };
  }

  calculateDimensionalAccess(user) {
    const dimensions = {
      1: true, // 1D - Accessibility always enabled
      2: true, // 2D - Enhanced experience
      3: user.spiritualLevel >= SACRED_AUTH_CONFIG.SPIRITUAL_LEVELS.DISCIPLE, // 3D Spatial
      4: user.spiritualLevel >= SACRED_AUTH_CONFIG.SPIRITUAL_LEVELS.ELDER // 4D Temporal
    };
    return dimensions;
  }
}

/**
 * Enterprise Sacred Authentication Middleware
 */
class SacredAuthMiddleware {
  constructor() {
    this.attempts = new Map();
    this.blessings = new Map();
    this.performanceMetrics = new Map();
  }

  /**
   * Main authentication middleware
   */
  async authenticate(req, res, next) {
    const startTime = performance.now();
    const authContext = this.initializeAuthContext(req);

    try {
      // Step 1: Spiritual context validation
      await this.validateSpiritualContext(authContext);

      // Step 2: Multi-dimensional token validation
      const tokenPayload = await this.validateSacredToken(authContext);

      // Step 3: Spiritual level authorization
      await this.authorizeSpiritualLevel(tokenPayload, authContext);

      // Step 4: Cultural context verification
      await this.verifyCulturalContext(tokenPayload, authContext);

      // Step 5: Legacy building permissions
      await this.validateLegacyPermissions(tokenPayload, authContext);

      // Step 6: Apply to request
      this.applyAuthenticationToRequest(req, tokenPayload, authContext);

      // Record successful authentication
      this.recordAuthMetrics(startTime, authContext, true);

      next();
    } catch (error) {
      // Record failed authentication
      this.recordAuthMetrics(startTime, authContext, false);
      
      // Spiritual error response
      this.handleSpiritualAuthError(error, res, authContext);
    }
  }

  /**
   * Initialize spiritual authentication context
   */
  initializeAuthContext(req) {
    return {
      requestId: crypto.randomBytes(8).toString('hex'),
      timestamp: new Date().toISOString(),
      ip: req.ip,
      userAgent: req.get('User-Agent'),
      endpoint: req.originalUrl,
      method: req.method,
      
      // Spiritual context
      spiritualIntent: req.headers['x-spiritual-intent'] || 'general',
      culturalContext: req.headers['x-cultural-context'] || 'global',
      legacyMode: req.headers['x-legacy-mode'] === 'true',
      
      // Device and location
      device: this.detectDeviceType(req),
      location: req.headers['x-user-location'],
      
      // Performance tracking
      startTime: performance.now()
    };
  }

  /**
   * Validate spiritual context of request
   */
  async validateSpiritualContext(context) {
    const validations = [
      this.validateEthicalIntent(context),
      this.validateCulturalAppropriateness(context),
      this.checkRateLimits(context),
      this.verifySpiritualBlessing(context)
    ];

    const results = await Promise.allSettled(validations);
    
    const failures = results.filter(result => 
      result.status === 'rejected' || !result.value.valid
    );

    if (failures.length > 0) {
      const errors = failures.map(f => f.reason || f.value.error);
      throw new SacredAuthError('SPIRITUAL_CONTEXT_INVALID', {
        context,
        errors,
        validation: 'spiritual_context'
      });
    }
  }

  /**
   * Validate sacred JWT token with spiritual enhancements
   */
  async validateSacredToken(context) {
    const token = this.extractTokenFromRequest(context);
    
    if (!token) {
      throw new SacredAuthError('TOKEN_MISSING', {
        context,
        validation: 'token_presence'
      });
    }

    try {
      // Multi-layer token validation
      const layers = [
        this.validateTokenStructure(token),
        this.verifyTokenSignature(token),
        this.validateTokenTiming(token),
        this.checkTokenRevocation(token)
      ];

      const results = await Promise.all(layers);
      const payload = results[1]; // Signature verification returns payload

      // Spiritual token enhancements
      await this.validateSpiritualTokenClaims(payload, context);

      return payload;

    } catch (error) {
      throw new SacredAuthError('TOKEN_INVALID', {
        context,
        error: error.message,
        validation: 'token_verification'
      });
    }
  }

  /**
   * Authorize based on spiritual level and venture access
   */
  async authorizeSpiritualLevel(payload, context) {
    const requiredLevel = this.getRequiredSpiritualLevel(context.endpoint);
    
    if (payload.spiritualLevel < requiredLevel) {
      throw new SacredAuthError('INSUFFICIENT_SPIRITUAL_LEVEL', {
        context,
        required: requiredLevel,
        actual: payload.spiritualLevel,
        validation: 'spiritual_authorization'
      });
    }

    // Venture-specific authorization
    if (context.endpoint.includes('/ventures/')) {
      await this.authorizeVentureAccess(payload, context);
    }

    // Dimensional experience authorization
    if (context.endpoint.includes('/dimensional/')) {
      await this.authorizeDimensionalAccess(payload, context);
    }

    // Legacy building authorization
    if (context.endpoint.includes('/legacy/')) {
      await this.authorizeLegacyAccess(payload, context);
    }
  }

  /**
   * Verify cultural context compatibility
   */
  async verifyCulturalContext(payload, context) {
    const userCulture = payload.culturalContext;
    const requestCulture = context.culturalContext;

    if (userCulture !== requestCulture && requestCulture !== 'global') {
      // Check if cultural contexts are compatible
      const compatible = await this.checkCulturalCompatibility(
        userCulture, 
        requestCulture
      );

      if (!compatible) {
        throw new SacredAuthError('CULTURAL_CONTEXT_MISMATCH', {
          context,
          userCulture,
          requestCulture,
          validation: 'cultural_compatibility'
        });
      }
    }
  }

  /**
   * Validate legacy building permissions
   */
  async validateLegacyPermissions(payload, context) {
    if (context.legacyMode && !payload.legacyPermissions.includes('legacy_building')) {
      throw new SacredAuthError('LEGACY_PERMISSION_REQUIRED', {
        context,
        required: 'legacy_building',
        validation: 'legacy_permissions'
      });
    }

    // Check ethical score for legacy operations
    if (payload.ethicalScore < 80) {
      throw new SacredAuthError('INSUFFICIENT_ETHICAL_SCORE', {
        context,
        required: 80,
        actual: payload.ethicalScore,
        validation: 'ethical_standing'
      });
    }
  }

  /**
   * Apply authentication to request object
   */
  applyAuthenticationToRequest(req, payload, context) {
    req.sacredAuth = {
      user: {
        id: payload.userId,
        spiritualLevel: payload.spiritualLevel,
        culturalContext: payload.culturalContext,
        ethicalScore: payload.ethicalScore
      },
      session: {
        id: payload.sessionId,
        consecrationTime: payload.consecrationTime,
        blessingNonce: payload.blessingNonce
      },
      permissions: {
        ventures: payload.ventureAccess,
        dimensions: payload.dimensionalAccess,
        legacy: payload.legacyPermissions
      },
      context: {
        requestId: context.requestId,
        spiritualIntent: context.spiritualIntent,
        device: context.device
      },
      audit: payload.auditTrail
    };

    // Add spiritual headers for downstream processing
    req.headers['x-spiritual-level'] = payload.spiritualLevel;
    req.headers['x-cultural-context'] = payload.culturalContext;
    req.headers['x-ethical-score'] = payload.ethicalScore;
    req.headers['x-dimensional-access'] = JSON.stringify(payload.dimensionalAccess);
  }

  /**
   * Multi-Factor Authentication Handler
   */
  async handleMFA(req, res, next) {
    const context = this.initializeAuthContext(req);
    
    try {
      const mfaType = req.body.mfaType || SACRED_AUTH_CONFIG.MFA_TYPES.SACRED_SYMBOL;
      const mfaToken = req.body.mfaToken;

      // Validate MFA based on type
      switch (mfaType) {
        case SACRED_AUTH_CONFIG.MFA_TYPES.BIOMETRIC:
          await this.validateBiometricMFA(mfaToken, context);
          break;
        case SACRED_AUTH_CONFIG.MFA_TYPES.SACRED_SYMBOL:
          await this.validateSacredSymbolMFA(mfaToken, context);
          break;
        case SACRED_AUTH_CONFIG.MFA_TYPES.PRAYER_PATTERN:
          await this.validatePrayerPatternMFA(mfaToken, context);
          break;
        case SACRED_AUTH_CONFIG.MFA_TYPES.CULTURAL_GESTURE:
          await this.validateCulturalGestureMFA(mfaToken, context);
          break;
        case SACRED_AUTH_CONFIG.MFA_TYPES.LEGACY_CODE:
          await this.validateLegacyCodeMFA(mfaToken, context);
          break;
        default:
          throw new SacredAuthError('INVALID_MFA_TYPE', { context, mfaType });
      }

      // Generate MFA blessing
      const blessing = this.generateMFABlessing(context);
      this.blessings.set(context.requestId, blessing);

      res.json({
        success: true,
        blessing,
        message: 'Multi-factor authentication successful',
        nextStep: 'complete_authentication'
      });

    } catch (error) {
      this.handleSpiritualAuthError(error, res, context);
    }
  }

  /**
   * Generate sacred JWT token
   */
  generateSacredToken(user, context) {
    const payload = new SacredTokenPayload(user, context);
    
    const token = jwt.sign(
      payload, 
      SACRED_KEYS.current.private, 
      {
        algorithm: SACRED_AUTH_CONFIG.JWT_CONFIG.ALGORITHM,
        expiresIn: SACRED_AUTH_CONFIG.JWT_CONFIG.EXPIRES_IN,
        issuer: SACRED_AUTH_CONFIG.JWT_CONFIG.ISSUER,
        audience: SACRED_AUTH_CONFIG.JWT_CONFIG.AUDIENCE
      }
    );

    // Generate spiritual blessing
    const blessing = this.generateSpiritualBlessing(payload);

    return {
      token,
      blessing,
      expiresIn: SACRED_AUTH_CONFIG.JWT_CONFIG.EXPIRES_IN,
      spiritualLevel: payload.spiritualLevel,
      dimensionalAccess: payload.dimensionalAccess
    };
  }

  /**
   * Spiritual error handling
   */
  handleSpiritualAuthError(error, res, context) {
    const sacredError = error instanceof SacredAuthError ? error : 
      new SacredAuthError('AUTHENTICATION_FAILED', { 
        context, 
        originalError: error.message 
      });

    // Log spiritual authentication failure
    this.logSpiritualAuthFailure(sacredError, context);

    // Increment rate limiting
    this.incrementAuthAttempts(context);

    // Send spiritual error response
    res.status(sacredError.statusCode).json({
      success: false,
      error: {
        code: sacredError.code,
        message: sacredError.message,
        spiritualGuidance: sacredError.spiritualGuidance,
        retryAfter: sacredError.retryAfter,
        validation: sacredError.validation
      },
      context: {
        requestId: context.requestId,
        timestamp: context.timestamp
      }
    });
  }

  // ===== HELPER METHODS =====

  extractTokenFromRequest(context) {
    // Check Authorization header
    const authHeader = context.headers?.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      return authHeader.substring(7);
    }

    // Check sacred token header
    if (context.headers?.['x-sacred-token']) {
      return context.headers['x-sacred-token'];
    }

    // Check query parameter
    if (context.query?.sacredToken) {
      return context.query.sacredToken;
    }

    return null;
  }

  validateTokenStructure(token) {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid token structure');
    }

    try {
      const header = JSON.parse(Buffer.from(parts[0], 'base64').toString());
      const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString());

      if (header.alg !== SACRED_AUTH_CONFIG.JWT_CONFIG.ALGORITHM) {
        throw new Error('Invalid token algorithm');
      }

      return { header, payload };
    } catch (error) {
      throw new Error('Malformed token structure');
    }
  }

  verifyTokenSignature(token) {
    try {
      // Try current key
      return jwt.verify(token, SACRED_KEYS.current.public, {
        algorithms: [SACRED_AUTH_CONFIG.JWT_CONFIG.ALGORITHM],
        issuer: SACRED_AUTH_CONFIG.JWT_CONFIG.ISSUER,
        audience: SACRED_AUTH_CONFIG.JWT_CONFIG.AUDIENCE
      });
    } catch (error) {
      // Try previous key if rotation is in progress
      if (SACRED_KEYS.previous.public) {
        return jwt.verify(token, SACRED_KEYS.previous.public, {
          algorithms: [SACRED_AUTH_CONFIG.JWT_CONFIG.ALGORITHM],
          issuer: SACRED_AUTH_CONFIG.JWT_CONFIG.ISSUER,
          audience: SACRED_AUTH_CONFIG.JWT_CONFIG.AUDIENCE
        });
      }
      throw error;
    }
  }

  getRequiredSpiritualLevel(endpoint) {
    const levelMap = {
      '/api/ventures': SACRED_AUTH_CONFIG.SPIRITUAL_LEVELS.DISCIPLE,
      '/api/portfolio': SACRED_AUTH_CONFIG.SPIRITUAL_LEVELS.ELDER,
      '/api/analytics/spiritual': SACRED_AUTH_CONFIG.SPIRITUAL_LEVELS.SAGE,
      '/api/admin': SACRED_AUTH_CONFIG.SPIRITUAL_LEVELS.GUARDIAN,
      '/api/dimensional': SACRED_AUTH_CONFIG.SPIRITUAL_LEVELS.ELDER,
      '/api/legacy': SACRED_AUTH_CONFIG.SPIRITUAL_LEVELS.SAGE
    };

    for (const [path, level] of Object.entries(levelMap)) {
      if (endpoint.startsWith(path)) {
        return level;
      }
    }

    return SACRED_AUTH_CONFIG.SPIRITUAL_LEVELS.SEEKER;
  }

  generateSpiritualBlessing(payload) {
    const blessingData = {
      sessionId: payload.sessionId,
      consecrationTime: payload.consecrationTime,
      spiritualLevel: payload.spiritualLevel,
      dimensionalAccess: payload.dimensionalAccess
    };

    return crypto
      .createHmac('sha256', process.env.BLESSING_SECRET)
      .update(JSON.stringify(blessingData))
      .digest('hex');
  }

  detectDeviceType(req) {
    const ua = req.get('User-Agent') || '';
    if (/mobile/i.test(ua)) return 'mobile';
    if (/tablet/i.test(ua)) return 'tablet';
    if (/tv/i.test(ua)) return 'tv';
    if (/wearable/i.test(ua)) return 'wearable';
    return 'desktop';
  }

  // ===== RATE LIMITING =====

  checkRateLimits(context) {
    const key = `${context.ip}:${context.spiritualIntent}`;
    const now = Date.now();
    
    if (!this.attempts.has(key)) {
      this.attempts.set(key, { count: 0, firstAttempt: now, lastAttempt: now });
      return { valid: true };
    }

    const attempt = this.attempts.get(key);
    attempt.count++;
    attempt.lastAttempt = now;

    // Check if blocked
    if (attempt.blockedUntil && now < attempt.blockedUntil) {
      return { 
        valid: false, 
        error: 'RATE_LIMIT_BLOCKED',
        retryAfter: attempt.blockedUntil - now
      };
    }

    // Check attempt count
    if (attempt.count > SACRED_AUTH_CONFIG.RATE_LIMITS.AUTH_ATTEMPTS) {
      attempt.blockedUntil = now + SACRED_AUTH_CONFIG.RATE_LIMITS.BLOCK_DURATION;
      return { 
        valid: false, 
        error: 'RATE_LIMIT_EXCEEDED',
        retryAfter: SACRED_AUTH_CONFIG.RATE_LIMITS.BLOCK_DURATION
      };
    }

    // Reset counter after window
    if (now - attempt.firstAttempt > SACRED_AUTH_CONFIG.RATE_LIMITS.RESET_WINDOW) {
      this.attempts.delete(key);
    }

    return { valid: true };
  }

  incrementAuthAttempts(context) {
    const key = `${context.ip}:${context.spiritualIntent}`;
    const now = Date.now();
    
    if (!this.attempts.has(key)) {
      this.attempts.set(key, { count: 1, firstAttempt: now, lastAttempt: now });
    } else {
      const attempt = this.attempts.get(key);
      attempt.count++;
      attempt.lastAttempt = now;
    }
  }

  // ===== PERFORMANCE MONITORING =====

  recordAuthMetrics(startTime, context, success) {
    const duration = performance.now() - startTime;
    const metricKey = `${context.endpoint}:${context.method}`;
    
    if (!this.performanceMetrics.has(metricKey)) {
      this.performanceMetrics.set(metricKey, {
        count: 0,
        totalDuration: 0,
        successes: 0,
        failures: 0
      });
    }

    const metric = this.performanceMetrics.get(metricKey);
    metric.count++;
    metric.totalDuration += duration;
    
    if (success) {
      metric.successes++;
    } else {
      metric.failures++;
    }

    // Clean old metrics periodically
    if (metric.count > 1000) {
      this.performanceMetrics.delete(metricKey);
    }
  }

  getPerformanceMetrics() {
    const metrics = {};
    for (const [key, data] of this.performanceMetrics.entries()) {
      metrics[key] = {
        ...data,
        averageDuration: data.totalDuration / data.count,
        successRate: (data.successes / data.count) * 100
      };
    }
    return metrics;
  }
}

/**
 * Sacred Authentication Error Class
 */
class SacredAuthError extends Error {
  constructor(code, details = {}) {
    const errorConfig = {
      // Spiritual context errors
      SPIRITUAL_CONTEXT_INVALID: {
        message: 'Request lacks proper spiritual context',
        statusCode: 400,
        spiritualGuidance: 'Set proper spiritual intent headers'
      },
      CULTURAL_CONTEXT_MISMATCH: {
        message: 'Cultural context mismatch detected',
        statusCode: 403,
        spiritualGuidance: 'Align cultural context with user preferences'
      },
      
      // Token errors
      TOKEN_MISSING: {
        message: 'Sacred authentication token required',
        statusCode: 401,
        spiritualGuidance: 'Include sacred token in authorization header'
      },
      TOKEN_INVALID: {
        message: 'Invalid or expired sacred token',
        statusCode: 401,
        spiritualGuidance: 'Renew your spiritual authentication'
      },
      
      // Authorization errors
      INSUFFICIENT_SPIRITUAL_LEVEL: {
        message: 'Insufficient spiritual level for this operation',
        statusCode: 403,
        spiritualGuidance: 'Elevate your spiritual practice to access this feature'
      },
      LEGACY_PERMISSION_REQUIRED: {
        message: 'Legacy building permissions required',
        statusCode: 403,
        spiritualGuidance: 'Request legacy building access from spiritual elders'
      },
      INSUFFICIENT_ETHICAL_SCORE: {
        message: 'Insufficient ethical score for legacy operations',
        statusCode: 403,
        spiritualGuidance: 'Improve your ethical standing through positive actions'
      },
      
      // MFA errors
      INVALID_MFA_TYPE: {
        message: 'Invalid multi-factor authentication type',
        statusCode: 400,
        spiritualGuidance: 'Choose from approved spiritual MFA methods'
      },
      
      // Rate limiting
      RATE_LIMIT_EXCEEDED: {
        message: 'Too many authentication attempts',
        statusCode: 429,
        spiritualGuidance: 'Practice patience and try again later'
      },
      RATE_LIMIT_BLOCKED: {
        message: 'Temporarily blocked due to excessive attempts',
        statusCode: 429,
        spiritualGuidance: 'Meditate and return with clear intention'
      },
      
      // General
      AUTHENTICATION_FAILED: {
        message: 'Sacred authentication failed',
        statusCode: 401,
        spiritualGuidance: 'Review your spiritual credentials and try again'
      }
    };

    const config = errorConfig[code] || errorConfig.AUTHENTICATION_FAILED;
    
    super(config.message);
    this.name = 'SacredAuthError';
    this.code = code;
    this.statusCode = config.statusCode;
    this.spiritualGuidance = config.spiritualGuidance;
    this.details = details;
    this.validation = details.validation;
    this.retryAfter = details.retryAfter;
    
    // Preserve original stack trace
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, SacredAuthError);
    }
  }

  toJSON() {
    return {
      error: this.code,
      message: this.message,
      spiritualGuidance: this.spiritualGuidance,
      validation: this.validation,
      ...(this.retryAfter && { retryAfter: this.retryAfter }),
      ...(this.details && { details: this.details })
    };
  }
}

// Export singleton instance
module.exports = new SacredAuthMiddleware();
module.exports.SacredAuthError = SacredAuthError;
module.exports.SACRED_AUTH_CONFIG = SACRED_AUTH_CONFIG;
