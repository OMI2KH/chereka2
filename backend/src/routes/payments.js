const express = require('express');
const router = express.Router();
const { body, validationResult, header } = require('express-validator');
const { v4: uuidv4 } = require('uuid');

// Middleware imports
const { sacredAuth } = require('../middleware/sacred-auth');
const { ethicalValidation } = require('../middleware/ethical-validation');
const { spiritualLogger } = require('../middleware/spiritual-logger');
const { ventureAccess } = require('../middleware/venture-access');

// Controller imports
const { 
  processPayment, 
  createSubscription, 
  handleWebhook, 
  getPaymentHistory,
  refundPayment,
  calculateTaxes,
  generateInvoice,
  validatePaymentMethod,
  getSubscriptionStatus,
  cancelSubscription,
  updateBillingInfo,
  getRevenueAnalytics,
  processLocalPayment,
  verifyTransaction,
  syncPaymentMethods,
  getFinancialReports
} = require('../controllers/payment-controller');

// Service imports
const { ethicalValidator } = require('../services/ethical-validator');
const { spiritualAnalytics } = require('../services/spiritual-analytics');
const { ventureService } = require('../services/venture-service');

/**
 * @class PaymentRoutes
 * @description Enterprise payment routing system with spiritual compliance
 * @version 1.0.0
 * @feature COMMERCE SYSTEM (22 Features)
 */
class PaymentRoutes {
  constructor() {
    this.router = router;
    this.setupMiddleware();
    this.setupRoutes();
    this.setupWebhooks();
    this.setupAnalytics();
  }

  /**
   * Setup spiritual and ethical middleware
   */
  setupMiddleware() {
    // Spiritual authentication for all payment routes
    this.router.use(sacredAuth.authenticate);
    
    // Ethical validation for financial transactions
    this.router.use(ethicalValidation.validateFinancial);
    
    // Spiritual logging for audit trail
    this.router.use(spiritualLogger.logTransaction);
    
    // Venture access control
    this.router.use(ventureAccess.checkPaymentPermissions);
  }

  /**
   * Setup main payment routes
   */
  setupRoutes() {
    // ==================== PAYMENT PROCESSING ROUTES ====================
    
    /**
     * @route POST /api/payments/process
     * @description Process multi-currency payment with spiritual validation
     * @feature Multi-Currency Support (5 features)
     */
    this.router.post('/process', 
      [
        // Spiritual validation
        body('amount').isFloat({ min: 0.01 }).withMessage('Invalid payment amount'),
        body('currency').isIn(['ETB', 'USD', 'EUR', 'GBP']).withMessage('Unsupported currency'),
        body('ventureId').isMongoId().withMessage('Valid venture ID required'),
        
        // Ethical validation
        body('purpose').isLength({ min: 1, max: 500 }).withMessage('Payment purpose required'),
        body('ethicalCompliance').isBoolean().withMessage('Ethical compliance confirmation required'),
        
        // Spiritual context
        body('spiritualIntent').isLength({ min: 1 }).withMessage('Spiritual intent declaration required'),
        body('culturalContext').isLength({ min: 1 }).withMessage('Cultural context required')
      ],
      this.validateRequest,
      this.ensureEthicalCompliance,
      async (req, res) => {
        try {
          const paymentResult = await processPayment(req.body);
          
          // Log spiritual transaction
          await spiritualAnalytics.logPayment({
            ...req.body,
            userId: req.user.id,
            spiritualScore: await this.calculateSpiritualScore(req.body),
            ethicalImpact: await this.calculateEthicalImpact(req.body)
          });

          res.status(200).json({
            success: true,
            message: 'Payment processed with spiritual integrity',
            data: paymentResult,
            spiritual: {
              blessing: this.generateSpiritualBlessing(),
              ethicalScore: paymentResult.ethicalScore,
              legacyImpact: paymentResult.legacyImpact
            }
          });
        } catch (error) {
          await this.handlePaymentError(error, req, res);
        }
      }
    );

    /**
     * @route POST /api/payments/local/telebirr
     * @description Process Telebirr payment with Ethiopian specific features
     * @feature Telebirr Integration
     */
    this.router.post('/local/telebirr',
      [
        body('phone').isMobilePhone('et-ET').withMessage('Valid Ethiopian phone number required'),
        body('amount').isFloat({ min: 1 }).withMessage('Minimum amount 1 ETB'),
        body('purpose').isLength({ min: 1 }).withMessage('Payment purpose required')
      ],
      this.validateRequest,
      this.validateEthiopianCompliance,
      async (req, res) => {
        try {
          const result = await processLocalPayment('telebirr', req.body);
          
          res.status(200).json({
            success: true,
            message: 'TeleBirr payment initiated',
            data: result,
            local: {
              provider: 'TeleBirr',
              localCompliance: true,
              culturalAlignment: await this.checkCulturalAlignment(req.body)
            }
          });
        } catch (error) {
          await this.handleLocalPaymentError(error, req, res);
        }
      }
    );

    /**
     * @route POST /api/payments/local/cbe-birr
     * @description Process CBE Birr payment
     * @feature CBE Birr Support
     */
    this.router.post('/local/cbe-birr',
      [
        body('account').isLength({ min: 10 }).withMessage('Valid CBE account required'),
        body('amount').isFloat({ min: 1 }).withMessage('Minimum amount 1 ETB')
      ],
      this.validateRequest,
      async (req, res) => {
        try {
          const result = await processLocalPayment('cbe-birr', req.body);
          
          res.status(200).json({
            success: true,
            message: 'CBE Birr payment processed',
            data: result
          });
        } catch (error) {
          await this.handleLocalPaymentError(error, req, res);
        }
      }
    );

    /**
     * @route POST /api/payments/local/chapa
     * @description Process Chapa payment
     * @feature Chapa Payment Processing
     */
    this.router.post('/local/chapa',
      [
        body('email').isEmail().withMessage('Valid email required'),
        body('amount').isFloat({ min: 1 }).withMessage('Minimum amount 1 ETB'),
        body('currency').equals('ETB').withMessage('Chapa only supports ETB')
      ],
      this.validateRequest,
      async (req, res) => {
        try {
          const result = await processLocalPayment('chapa', req.body);
          
          res.status(200).json({
            success: true,
            message: 'Chapa payment initiated',
            data: result
          });
        } catch (error) {
          await this.handleLocalPaymentError(error, req, res);
        }
      }
    );

    // ==================== SUBSCRIPTION MANAGEMENT ROUTES ====================
    
    /**
     * @route POST /api/payments/subscriptions
     * @description Create spiritual-aligned subscription
     * @feature Subscription Management (5 features)
     */
    this.router.post('/subscriptions',
      [
        body('planId').isMongoId().withMessage('Valid plan ID required'),
        body('paymentMethodId').isLength({ min: 1 }).withMessage('Payment method required'),
        body('ventureId').isMongoId().withMessage('Venture ID required'),
        body('spiritualCommitment').isBoolean().withMessage('Spiritual commitment required')
      ],
      this.validateRequest,
      this.validateSubscriptionEthics,
      async (req, res) => {
        try {
          const subscription = await createSubscription(req.body);
          
          // Track spiritual subscription metrics
          await spiritualAnalytics.trackSubscription({
            subscriptionId: subscription.id,
            userId: req.user.id,
            ventureId: req.body.ventureId,
            spiritualAlignment: subscription.spiritualAlignment,
            ethicalImpact: subscription.ethicalImpact
          });

          res.status(201).json({
            success: true,
            message: 'Subscription created with spiritual alignment',
            data: subscription,
            spiritual: {
              commitmentLevel: subscription.spiritualCommitment,
              ethicalScore: subscription.ethicalScore,
              legacyBuilding: subscription.legacyBuilding
            }
          });
        } catch (error) {
          await this.handleSubscriptionError(error, req, res);
        }
      }
    );

    /**
     * @route GET /api/payments/subscriptions/:id
     * @description Get subscription status with spiritual metrics
     */
    this.router.get('/subscriptions/:id',
      [
        header('x-venture-id').isMongoId().withMessage('Venture ID required')
      ],
      this.validateRequest,
      async (req, res) => {
        try {
          const subscription = await getSubscriptionStatus(req.params.id, req.headers['x-venture-id']);
          
          res.status(200).json({
            success: true,
            data: subscription,
            spiritual: {
              alignment: subscription.spiritualAlignment,
              impact: subscription.ethicalImpact,
              growth: subscription.spiritualGrowth
            }
          });
        } catch (error) {
          await this.handleError(error, req, res);
        }
      }
    );

    /**
     * @route PATCH /api/payments/subscriptions/:id/cancel
     * @description Cancel subscription with spiritual consideration
     */
    this.router.patch('/subscriptions/:id/cancel',
      [
        body('reason').isLength({ min: 1 }).withMessage('Cancellation reason required'),
        body('spiritualReflection').isLength({ min: 1 }).withMessage('Spiritual reflection required')
      ],
      this.validateRequest,
      async (req, res) => {
        try {
          const result = await cancelSubscription(req.params.id, req.body);
          
          res.status(200).json({
            success: true,
            message: 'Subscription cancelled with spiritual reflection',
            data: result,
            spiritual: {
              reflection: req.body.spiritualReflection,
              learning: result.spiritualLearning,
              futureAlignment: result.futureAlignment
            }
          });
        } catch (error) {
          await this.handleError(error, req, res);
        }
      }
    );

    // ==================== BUSINESS TOOLS ROUTES ====================
    
    /**
     * @route POST /api/payments/invoices
     * @description Generate spiritually-aligned invoice
     * @feature Invoice Generation
     */
    this.router.post('/invoices',
      [
        body('paymentId').isMongoId().withMessage('Valid payment ID required'),
        body('ventureId').isMongoId().withMessage('Venture ID required'),
        body('includeSpiritualMessage').isBoolean().withMessage('Spiritual message preference required')
      ],
      this.validateRequest,
      async (req, res) => {
        try {
          const invoice = await generateInvoice(req.body);
          
          res.status(201).json({
            success: true,
            message: 'Invoice generated with spiritual integrity',
            data: invoice,
            spiritual: {
              message: invoice.spiritualMessage,
              blessing: invoice.spiritualBlessing,
              ethicalDeclaration: invoice.ethicalDeclaration
            }
          });
        } catch (error) {
          await this.handleError(error, req, res);
        }
      }
    );

    /**
     * @route GET /api/payments/analytics/revenue
     * @description Get revenue analytics with spiritual impact
     * @feature Revenue Analytics
     */
    this.router.get('/analytics/revenue',
      [
        header('x-venture-id').isMongoId().withMessage('Venture ID required'),
        query('period').isIn(['day', 'week', 'month', 'quarter', 'year']).withMessage('Valid period required'),
        query('includeSpiritualMetrics').isBoolean().withMessage('Spiritual metrics preference required')
      ],
      this.validateRequest,
      async (req, res) => {
        try {
          const analytics = await getRevenueAnalytics({
            ventureId: req.headers['x-venture-id'],
            period: req.query.period,
            includeSpiritualMetrics: req.query.includeSpiritualMetrics
          });

          res.status(200).json({
            success: true,
            data: analytics,
            spiritual: {
              impactScore: analytics.spiritualImpact,
              ethicalROI: analytics.ethicalROI,
              legacyContribution: analytics.legacyContribution
            }
          });
        } catch (error) {
          await this.handleError(error, req, res);
        }
      }
    );

    /**
     * @route GET /api/payments/reports/financial
     * @description Get comprehensive financial reports
     * @feature Financial Reporting
     */
    this.router.get('/reports/financial',
      [
        header('x-venture-id').isMongoId().withMessage('Venture ID required'),
        query('startDate').isISO8601().withMessage('Valid start date required'),
        query('endDate').isISO8601().withMessage('Valid end date required'),
        query('reportType').isIn(['spiritual', 'ethical', 'financial', 'comprehensive']).withMessage('Valid report type required')
      ],
      this.validateRequest,
      async (req, res) => {
        try {
          const report = await getFinancialReports({
            ventureId: req.headers['x-venture-id'],
            startDate: req.query.startDate,
            endDate: req.query.endDate,
            reportType: req.query.reportType
          });

          res.status(200).json({
            success: true,
            message: 'Financial report generated with spiritual context',
            data: report,
            spiritual: {
              overallAlignment: report.spiritualAlignment,
              ethicalCompliance: report.ethicalCompliance,
              legacyImpact: report.legacyImpact
            }
          });
        } catch (error) {
          await this.handleError(error, req, res);
        }
      }
    );

    // ==================== PAYMENT MANAGEMENT ROUTES ====================
    
    /**
     * @route GET /api/payments/history
     * @description Get payment history with spiritual context
     * @feature Receipt Management
     */
    this.router.get('/history',
      [
        header('x-venture-id').isMongoId().withMessage('Venture ID required'),
        query('page').isInt({ min: 1 }).optional(),
        query('limit').isInt({ min: 1, max: 100 }).optional(),
        query('includeSpiritual').isBoolean().optional()
      ],
      this.validateRequest,
      async (req, res) => {
        try {
          const history = await getPaymentHistory({
            ventureId: req.headers['x-venture-id'],
            userId: req.user.id,
            page: req.query.page || 1,
            limit: req.query.limit || 20,
            includeSpiritual: req.query.includeSpiritual || true
          });

          res.status(200).json({
            success: true,
            data: history,
            spiritual: {
              totalBlessings: history.totalBlessings,
              ethicalContributions: history.ethicalContributions,
              spiritualGrowth: history.spiritualGrowth
            }
          });
        } catch (error) {
          await this.handleError(error, req, res);
        }
      }
    );

    /**
     * @route POST /api/payments/refund
     * @description Process refund with ethical consideration
     * @feature Ethical Refund Processing
     */
    this.router.post('/refund',
      [
        body('paymentId').isMongoId().withMessage('Valid payment ID required'),
        body('reason').isLength({ min: 1 }).withMessage('Refund reason required'),
        body('ethicalJustification').isLength({ min: 1 }).withMessage('Ethical justification required'),
        body('spiritualConsideration').isLength({ min: 1 }).withMessage('Spiritual consideration required')
      ],
      this.validateRequest,
      async (req, res) => {
        try {
          const refund = await refundPayment(req.body);

          res.status(200).json({
            success: true,
            message: 'Refund processed with ethical consideration',
            data: refund,
            spiritual: {
              consideration: req.body.spiritualConsideration,
              learning: refund.spiritualLearning,
              futureAlignment: refund.futureAlignment
            }
          });
        } catch (error) {
          await this.handleError(error, req, res);
        }
      }
    );
  }

  /**
   * Setup webhook endpoints for payment providers
   */
  setupWebhooks() {
    /**
     * @route POST /api/payments/webhooks/stripe
     * @description Stripe webhook handler with spiritual validation
     */
    this.router.post('/webhooks/stripe',
      express.raw({ type: 'application/json' }),
      async (req, res) => {
        try {
          const result = await handleWebhook('stripe', req.body, req.headers);
          
          res.status(200).json({
            success: true,
            message: 'Stripe webhook processed',
            spiritual: {
              validation: result.spiritualValidation,
              ethicalCheck: result.ethicalCheck
            }
          });
        } catch (error) {
          console.error('Stripe webhook error:', error);
          res.status(400).json({ success: false, error: 'Webhook processing failed' });
        }
      }
    );

    /**
     * @route POST /api/payments/webhooks/telebirr
     * @description Telebirr webhook handler
     */
    this.router.post('/webhooks/telebirr',
      express.json(),
      async (req, res) => {
        try {
          const result = await handleWebhook('telebirr', req.body, req.headers);
          
          res.status(200).json({
            success: true,
            message: 'TeleBirr webhook processed',
            local: {
              culturalValidation: result.culturalValidation,
              localCompliance: result.localCompliance
            }
          });
        } catch (error) {
          console.error('TeleBirr webhook error:', error);
          res.status(400).json({ success: false, error: 'Webhook processing failed' });
        }
      }
    );
  }

  /**
   * Setup analytics and monitoring endpoints
   */
  setupAnalytics() {
    /**
     * @route GET /api/payments/analytics/spiritual-impact
     * @description Get spiritual impact analytics for payments
     */
    this.router.get('/analytics/spiritual-impact',
      [
        header('x-venture-id').isMongoId().withMessage('Venture ID required')
      ],
      this.validateRequest,
      async (req, res) => {
        try {
          const impact = await spiritualAnalytics.getPaymentImpact({
            ventureId: req.headers['x-venture-id'],
            userId: req.user.id
          });

          res.status(200).json({
            success: true,
            data: impact,
            spiritual: {
              overallImpact: impact.overallImpact,
              ethicalAlignment: impact.ethicalAlignment,
              legacyBuilding: impact.legacyBuilding
            }
          });
        } catch (error) {
          await this.handleError(error, req, res);
        }
      }
    );
  }

  // ==================== UTILITY METHODS ====================

  /**
   * Validate request using express-validator
   */
  async validateRequest(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
        spiritual: {
          guidance: 'Please review your request with spiritual consideration'
        }
      });
    }
    next();
  }

  /**
   * Ensure ethical compliance before payment processing
   */
  async ensureEthicalCompliance(req, res, next) {
    try {
      const isEthical = await ethicalValidator.validatePayment(req.body);
      if (!isEthical) {
        return res.status(403).json({
          success: false,
          message: 'Payment failed ethical compliance check',
          spiritual: {
            guidance: 'Please align your payment with spiritual principles',
            recommendation: 'Review payment purpose and intent'
          }
        });
      }
      next();
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Ethical validation service unavailable',
        error: error.message
      });
    }
  }

  /**
   * Validate Ethiopian payment compliance
   */
  async validateEthiopianCompliance(req, res, next) {
    try {
      const compliance = await ethicalValidator.validateEthiopianPayment(req.body);
      if (!compliance.valid) {
        return res.status(403).json({
          success: false,
          message: 'Local payment compliance failed',
          details: compliance.issues,
          spiritual: {
            guidance: 'Please ensure compliance with local regulations and cultural norms'
          }
        });
      }
      next();
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Local compliance validation failed',
        error: error.message
      });
    }
  }

  /**
   * Validate subscription ethics
   */
  async validateSubscriptionEthics(req, res, next) {
    try {
      const ethical = await ethicalValidator.validateSubscription(req.body);
      if (!ethical.valid) {
        return res.status(403).json({
          success: false,
          message: 'Subscription failed ethical validation',
          issues: ethical.issues,
          spiritual: {
            guidance: 'Ensure subscription aligns with spiritual growth principles'
          }
        });
      }
      next();
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Subscription ethical validation failed',
        error: error.message
      });
    }
  }

  /**
   * Calculate spiritual score for payment
   */
  async calculateSpiritualScore(paymentData) {
    // Implementation of spiritual scoring algorithm
    const scores = {
      intent: await this.scoreIntent(paymentData.spiritualIntent),
      purpose: await this.scorePurpose(paymentData.purpose),
      cultural: await this.scoreCulturalAlignment(paymentData.culturalContext),
      ethical: await this.scoreEthicalImpact(paymentData)
    };
    
    return Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length;
  }

  /**
   * Calculate ethical impact
   */
  async calculateEthicalImpact(paymentData) {
    // Implementation of ethical impact calculation
    return await ethicalValidator.calculateImpact(paymentData);
  }

  /**
   * Generate spiritual blessing for payment
   */
  generateSpiritualBlessing() {
    const blessings = [
      "May this transaction bring spiritual growth and ethical prosperity",
      "Blessed exchange fostering truth, discipline, and faith",
      "Sacred commerce building legacy and community impact",
      "Ethical transaction aligned with higher purpose and values"
    ];
    return blessings[Math.floor(Math.random() * blessings.length)];
  }

  /**
   * Check cultural alignment for local payments
   */
  async checkCulturalAlignment(paymentData) {
    // Implementation of cultural alignment checking
    return await ethicalValidator.checkCulturalContext(paymentData);
  }

  /**
   * Handle payment errors with spiritual context
   */
  async handlePaymentError(error, req, res) {
    await spiritualAnalytics.logPaymentError({
      error: error.message,
      userId: req.user.id,
      ventureId: req.body.ventureId,
      paymentData: req.body,
      spiritualContext: 'payment_processing_error'
    });

    res.status(500).json({
      success: false,
      message: 'Payment processing failed',
      error: error.message,
      spiritual: {
        guidance: 'Please reflect on this transaction and try again with renewed intent',
        learning: 'Every transaction is an opportunity for spiritual growth'
      }
    });
  }

  /**
   * Handle local payment errors
   */
  async handleLocalPaymentError(error, req, res) {
    await spiritualAnalytics.logPaymentError({
      error: error.message,
      userId: req.user.id,
      paymentType: 'local',
      provider: req.path.split('/').pop(),
      spiritualContext: 'local_payment_error'
    });

    res.status(500).json({
      success: false,
      message: 'Local payment processing failed',
      error: error.message,
      local: {
        culturalGuidance: 'Please ensure compliance with local payment regulations'
      }
    });
  }

  /**
   * Handle subscription errors
   */
  async handleSubscriptionError(error, req, res) {
    await spiritualAnalytics.logPaymentError({
      error: error.message,
      userId: req.user.id,
      ventureId: req.body.ventureId,
      subscriptionData: req.body,
      spiritualContext: 'subscription_error'
    });

    res.status(500).json({
      success: false,
      message: 'Subscription processing failed',
      error: error.message,
      spiritual: {
        guidance: 'Reflect on your subscription commitment and spiritual alignment'
      }
    });
  }

  /**
   * Generic error handler
   */
  async handleError(error, req, res) {
    await spiritualAnalytics.logPaymentError({
      error: error.message,
      userId: req.user?.id,
      ventureId: req.headers['x-venture-id'],
      spiritualContext: 'payment_system_error'
    });

    res.status(500).json({
      success: false,
      message: 'Payment system error',
      error: error.message,
      spiritual: {
        guidance: 'System undergoing spiritual realignment. Please try again later.'
      }
    });
  }

  // Spiritual scoring algorithms (simplified implementations)
  async scoreIntent(intent) { return 0.8; }
  async scorePurpose(purpose) { return 0.9; }
  async scoreCulturalAlignment(context) { return 0.85; }
  async scoreEthicalImpact(data) { return 0.9; }
}

/**
 * Export configured router instance
 */
module.exports = new PaymentRoutes().router;
