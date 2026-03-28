const express = require('express');
const router = express.Router();
const { body, validationResult, param } = require('express-validator');
const { 
  ethicalValidation, 
  spiritualCompliance, 
  culturalContextCheck 
} = require('../middleware/ethical-validation');
const { sacredAuth } = require('../middleware/sacred-auth');
const { dimensionTracking } = require('../middleware/dimension-tracking');
const { spiritualLogger } = require('../middleware/spiritual-logger');
const brandingController = require('../controllers/branding-controller');

/**
 * @api {post} /api/branding/logo/generate Generate Ethical AI Logo
 * @apiName GenerateLogo
 * @apiGroup Branding
 * @apiVersion 1.0.0
 * 
 * @apiDescription Generate logos with spiritual compliance and cultural sensitivity
 * 
 * @apiHeader {String} Authorization Sacred authentication token
 * @apiHeader {String} X-Spiritual-Dimension 4D/3D/2D/1D experience level
 * 
 * @apiBody {String} brandName Required. Name of the brand
 * @apiBody {String} industry Industry category
 * @apiBody {Array} values Spiritual values array
 * @apiBody {String} culturalContext Cultural context for appropriateness
 * @apiBody {Object} stylePreferences Design preferences
 * @apiBody {Array} sacredSymbols Approved spiritual symbols
 * 
 * @apiSuccess {String} status Success status
 * @apiSuccess {Object} logo Generated logo data
 * @apiSuccess {String} logo.id Unique logo identifier
 * @apiSuccess {String} logo.svg SVG logo data
 * @apiSuccess {Object} logo.metadata Logo metadata and compliance info
 * @apiSuccess {Number} logo.ethicalScore Ethical compliance score
 * @apiSuccess {Array} logo.culturalApproval Cultural approval status
 * 
 * @apiError (400) ValidationError Input validation failed
 * @apiError (401) Unauthorized Sacred authentication failed
 * @apiError (403) Forbidden Ethical compliance violation
 * @apiError (500) InternalError AI generation failed
 */
router.post(
  '/logo/generate',
  [
    sacredAuth,
    dimensionTracking,
    spiritualLogger,
    ethicalValidation,
    body('brandName')
      .notEmpty()
      .withMessage('Brand name is required')
      .isLength({ min: 2, max: 50 })
      .withMessage('Brand name must be between 2-50 characters')
      .matches(/^[a-zA-Z0-9\s\-&]+$/)
      .withMessage('Brand name contains invalid characters'),
    body('industry')
      .optional()
      .isIn(['technology', 'healthcare', 'education', 'spiritual', 'nonprofit', 'creative', 'finance', 'other'])
      .withMessage('Invalid industry category'),
    body('values')
      .isArray({ min: 1, max: 10 })
      .withMessage('Values must be an array with 1-10 items'),
    body('culturalContext')
      .notEmpty()
      .withMessage('Cultural context is required for ethical compliance'),
    body('stylePreferences')
      .optional()
      .isObject()
      .withMessage('Style preferences must be an object'),
    body('sacredSymbols')
      .optional()
      .isArray()
      .withMessage('Sacred symbols must be an array')
  ],
  async (req, res) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: errors.array(),
          spiritualGuidance: 'Please review your input with spiritual consideration'
        });
      }

      // Additional spiritual compliance check
      const complianceResult = await spiritualCompliance(req.body);
      if (!complianceResult.approved) {
        return res.status(403).json({
          status: 'rejected',
          message: 'Spiritual compliance violation',
          violations: complianceResult.violations,
          guidance: complianceResult.guidance,
          ethicalScore: complianceResult.score
        });
      }

      const result = await brandingController.generateLogo(req.body);
      
      res.status(201).json({
        status: 'success',
        message: 'Logo generated with spiritual integrity',
        data: {
          logo: result.logo,
          metadata: {
            ethicalScore: result.ethicalScore,
            culturalAppropriateness: result.culturalAppropriateness,
            spiritualAlignment: result.spiritualAlignment,
            generationId: result.generationId,
            timestamp: new Date().toISOString(),
            dimension: req.dimensionContext
          }
        }
      });
    } catch (error) {
      console.error('Logo generation error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to generate logo',
        spiritualGuidance: 'Consider refining your spiritual intentions',
        error: process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message
      });
    }
  }
);

/**
 * @api {post} /api/branding/logo/:id/customize Customize Generated Logo
 * @apiName CustomizeLogo
 * @apiGroup Branding
 * @apiVersion 1.0.0
 */
router.post(
  '/logo/:id/customize',
  [
    sacredAuth,
    dimensionTracking,
    spiritualLogger,
    param('id').isMongoId().withMessage('Invalid logo ID'),
    body('customizations')
      .isObject()
      .withMessage('Customizations must be an object'),
    body('customizations.colors')
      .optional()
      .isArray()
      .withMessage('Colors must be an array'),
    body('customizations.typography')
      .optional()
      .isObject()
      .withMessage('Typography must be an object'),
    body('customizations.layout')
      .optional()
      .isObject()
      .withMessage('Layout must be an object')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          status: 'error',
          message: 'Customization validation failed',
          errors: errors.array()
        });
      }

      const result = await brandingController.customizeLogo(
        req.params.id, 
        req.body.customizations,
        req.user.id
      );

      res.json({
        status: 'success',
        message: 'Logo customized successfully',
        data: {
          logo: result.logo,
          customizations: result.appliedCustomizations,
          complianceCheck: result.complianceCheck
        }
      });
    } catch (error) {
      console.error('Logo customization error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Logo customization failed',
        error: process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message
      });
    }
  }
);

/**
 * @api {post} /api/branding/color-palette/generate Generate Spiritual Color Palette
 * @apiName GenerateColorPalette
 * @apiGroup Branding
 * @apiVersion 1.0.0
 */
router.post(
  '/color-palette/generate',
  [
    sacredAuth,
    dimensionTracking,
    spiritualLogger,
    body('brandValues').isArray({ min: 1 }).withMessage('Brand values are required'),
    body('industry').notEmpty().withMessage('Industry is required'),
    body('culturalContext').notEmpty().withMessage('Cultural context is required'),
    body('emotionalTone').isIn(['calm', 'energetic', 'trustworthy', 'creative', 'spiritual', 'professional']),
    body('accessibilityLevel').optional().isIn(['AA', 'AAA', 'basic']).withMessage('Invalid accessibility level')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          status: 'error',
          message: 'Color palette generation validation failed',
          errors: errors.array()
        });
      }

      const result = await brandingController.generateColorPalette(req.body);

      res.status(201).json({
        status: 'success',
        message: 'Color palette generated with spiritual harmony',
        data: {
          palette: result.palette,
          spiritualMeanings: result.spiritualMeanings,
          culturalContext: result.culturalContext,
          accessibility: result.accessibility,
          emotionalImpact: result.emotionalImpact
        }
      });
    } catch (error) {
      console.error('Color palette generation error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Color palette generation failed',
        error: process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message
      });
    }
  }
);

/**
 * @api {post} /api/branding/mockup/generate Generate Ethical Mockup
 * @apiName GenerateMockup
 * @apiGroup Branding
 * @apiVersion 1.0.0
 */
router.post(
  '/mockup/generate',
  [
    sacredAuth,
    dimensionTracking,
    spiritualLogger,
    body('logoId').isMongoId().withMessage('Valid logo ID required'),
    body('templateId').notEmpty().withMessage('Template ID required'),
    body('content').optional().isObject().withMessage('Content must be object'),
    body('dimensions').optional().isObject().withMessage('Dimensions must be object'),
    body('platform').isIn(['web', 'mobile', 'print', 'social', 'ar-vr']).withMessage('Invalid platform')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          status: 'error',
          message: 'Mockup generation validation failed',
          errors: errors.array()
        });
      }

      const result = await brandingController.generateMockup(req.body);

      res.status(201).json({
        status: 'success',
        message: 'Mockup generated successfully',
        data: {
          mockup: result.mockup,
          previews: result.previews,
          downloadUrls: result.downloadUrls,
          compliance: result.compliance
        }
      });
    } catch (error) {
      console.error('Mockup generation error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Mockup generation failed',
        error: process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message
      });
    }
  }
);

/**
 * @api {post} /api/branding/strategy/audit Perform Spiritual Brand Audit
 * @apiName BrandAudit
 * @apiGroup Branding
 * @apiVersion 1.0.0
 */
router.post(
  '/strategy/audit',
  [
    sacredAuth,
    dimensionTracking,
    spiritualLogger,
    body('brandName').notEmpty().withMessage('Brand name required'),
    body('currentAssets').optional().isObject().withMessage('Current assets must be object'),
    body('targetAudience').optional().isObject().withMessage('Target audience must be object'),
    body('spiritualGoals').isArray({ min: 1 }).withMessage('Spiritual goals required')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          status: 'error',
          message: 'Brand audit validation failed',
          errors: errors.array()
        });
      }

      const result = await brandingController.performBrandAudit(req.body);

      res.json({
        status: 'success',
        message: 'Brand audit completed with spiritual insight',
        data: {
          audit: result.audit,
          recommendations: result.recommendations,
          spiritualAlignment: result.spiritualAlignment,
          legacyPotential: result.legacyPotential,
          growthOpportunities: result.growthOpportunities
        }
      });
    } catch (error) {
      console.error('Brand audit error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Brand audit failed',
        error: process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message
      });
    }
  }
);

/**
 * @api {get} /api/branding/symbols Get Sacred Symbols Library
 * @apiName GetSacredSymbols
 * @apiGroup Branding
 * @apiVersion 1.0.0
 */
router.get(
  '/symbols',
  [
    sacredAuth,
    spiritualLogger
  ],
  async (req, res) => {
    try {
      const { culturalContext, spiritualTradition } = req.query;
      
      const symbols = await brandingController.getSacredSymbols({
        culturalContext,
        spiritualTradition
      });

      res.json({
        status: 'success',
        message: 'Sacred symbols retrieved with cultural respect',
        data: {
          symbols: symbols.library,
          culturalGuidelines: symbols.guidelines,
          usageRestrictions: symbols.restrictions,
          spiritualContext: symbols.context
        }
      });
    } catch (error) {
      console.error('Sacred symbols retrieval error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to retrieve sacred symbols',
        error: process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message
      });
    }
  }
);

/**
 * @api {post} /api/branding/export/brand-kit Export Complete Brand Kit
 * @apiName ExportBrandKit
 * @apiGroup Branding
 * @apiVersion 1.0.0
 */
router.post(
  '/export/brand-kit',
  [
    sacredAuth,
    dimensionTracking,
    spiritualLogger,
    body('logoId').isMongoId().withMessage('Valid logo ID required'),
    body('colorPaletteId').optional().isMongoId().withMessage('Valid color palette ID'),
    body('typographyId').optional().isMongoId().withMessage('Valid typography ID'),
    body('exportFormats').isArray({ min: 1 }).withMessage('Export formats required'),
    body('includeGuidelines').optional().isBoolean().withMessage('Include guidelines must be boolean')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          status: 'error',
          message: 'Brand kit export validation failed',
          errors: errors.array()
        });
      }

      const result = await brandingController.exportBrandKit(req.body);

      res.json({
        status: 'success',
        message: 'Brand kit exported successfully',
        data: {
          downloadUrl: result.downloadUrl,
          files: result.files,
          formats: result.formats,
          guidelines: result.guidelines,
          spiritualCompliance: result.compliance
        }
      });
    } catch (error) {
      console.error('Brand kit export error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Brand kit export failed',
        error: process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message
      });
    }
  }
);

/**
 * @api {get} /api/branding/analytics/:ventureId Get Branding Analytics
 * @apiName GetBrandingAnalytics
 * @apiGroup Branding
 * @apiVersion 1.0.0
 */
router.get(
  '/analytics/:ventureId',
  [
    sacredAuth,
    spiritualLogger,
    param('ventureId').isMongoId().withMessage('Valid venture ID required')
  ],
  async (req, res) => {
    try {
      const { period = '30d' } = req.query;
      
      const analytics = await brandingController.getBrandAnalytics(
        req.params.ventureId, 
        period
      );

      res.json({
        status: 'success',
        message: 'Brand analytics retrieved',
        data: {
          ventureId: req.params.ventureId,
          period: period,
          performance: analytics.performance,
          spiritualImpact: analytics.spiritualImpact,
          recommendations: analytics.recommendations,
          legacyScore: analytics.legacyScore
        }
      });
    } catch (error) {
      console.error('Brand analytics error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to retrieve brand analytics',
        error: process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message
      });
    }
  }
);

/**
 * @api {post} /api/branding/validate/compliance Validate Brand Compliance
 * @apiName ValidateCompliance
 * @apiGroup Branding
 * @apiVersion 1.0.0
 */
router.post(
  '/validate/compliance',
  [
    sacredAuth,
    spiritualLogger,
    body('brandAssets').isObject().withMessage('Brand assets required'),
    body('targetMarkets').isArray({ min: 1 }).withMessage('Target markets required'),
    body('spiritualPrinciples').isArray({ min: 1 }).withMessage('Spiritual principles required')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          status: 'error',
          message: 'Compliance validation failed',
          errors: errors.array()
        });
      }

      const compliance = await brandingController.validateBrandCompliance(req.body);

      res.json({
        status: 'success',
        message: 'Brand compliance validation completed',
        data: {
          overallScore: compliance.overallScore,
          ethicalCompliance: compliance.ethicalCompliance,
          culturalAppropriateness: compliance.culturalAppropriateness,
          spiritualAlignment: compliance.spiritualAlignment,
          violations: compliance.violations,
          recommendations: compliance.recommendations
        }
      });
    } catch (error) {
      console.error('Compliance validation error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Compliance validation failed',
        error: process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message
      });
    }
  }
);

// Health check endpoint for branding services
router.get('/health', async (req, res) => {
  try {
    const health = await brandingController.getServiceHealth();
    
    res.json({
      status: 'success',
      message: 'Branding services operational',
      timestamp: new Date().toISOString(),
      services: health.services,
      spiritualStatus: health.spiritualStatus,
      aiServices: health.aiServices,
      uptime: process.uptime()
    });
  } catch (error) {
    res.status(503).json({
      status: 'error',
      message: 'Branding services degraded',
      timestamp: new Date().toISOString(),
      error: error.message
    });
  }
});

module.exports = router;
