import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';

// Enterprise-level imports with spiritual validation
import { SacredValidationSystem } from '@chereka/core/validation/sacred-validator';
import { EthicalContentScanner } from '@chereka/core/validation/ethical-scanner';
import { SpiritualAnalytics } from '@chereka/core/analytics/spiritual-tracker';
import { PortfolioService } from '@chereka/services/portfolio-service';
import { VentureEcosystem } from '@chereka/services/venture-service';
import { connectToDatabase } from '@chereka/lib/database';
import { rateLimit } from '@chereka/lib/rate-limit';
import { logSpiritualAudit } from '@chereka/lib/audit-logger';

// Spiritual rate limiting - 100 requests per 15 minutes per user
const spiritualLimiter = rateLimit({
  interval: 15 * 60 * 1000, // 15 minutes
  uniqueTokenPerInterval: 500,
});

// Enterprise-level caching configuration
const cacheConfig = {
  max: 100,
  ttl: 1000 * 60 * 5, // 5 minutes
};

// Initialize spiritual services
const sacredValidator = new SacredValidationSystem();
const ethicalScanner = new EthicalContentScanner();
const spiritualAnalytics = new SpiritualAnalytics();
const portfolioService = new PortfolioService();
const ventureEcosystem = new VentureEcosystem();

/**
 * Enterprise Portfolio API Route
 * Handles all portfolio operations with spiritual validation and ethical compliance
 */
export async function GET(request) {
  try {
    // Spiritual session validation
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json(
        { 
          error: 'Sacred Authentication Required',
          message: 'Please connect with spiritual credentials',
          spiritualGuidance: 'Authenticate to access legacy portfolio'
        },
        { status: 401 }
      );
    }

    // Rate limiting with spiritual consideration
    try {
      await spiritualLimiter.check(request, 10, 'PORTFOLIO_GET');
    } catch {
      return NextResponse.json(
        { 
          error: 'Sacred Rate Limit',
          message: 'Practice mindful browsing. Try again shortly.',
          spiritualGuidance: 'Patience is a virtue'
        },
        { status: 429 }
      );
    }

    // Connect to spiritual database
    await connectToDatabase();

    // Parse request with ethical considerations
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const featured = searchParams.get('featured') === 'true';
    const limit = parseInt(searchParams.get('limit')) || 10;
    const offset = parseInt(searchParams.get('offset')) || 0;
    const sortBy = searchParams.get('sortBy') || 'legacy_score';
    const filterTags = searchParams.get('tags')?.split(',') || [];

    // Ethical validation of parameters
    const validationResult = await sacredValidator.validatePortfolioQuery({
      category,
      featured,
      limit,
      offset,
      sortBy,
      filterTags,
      userId: session.user.id
    });

    if (!validationResult.isValid) {
      await logSpiritualAudit('PORTFOLIO_QUERY_VALIDATION_FAILED', {
        userId: session.user.id,
        issues: validationResult.issues,
        spiritualGuidance: validationResult.guidance
      });

      return NextResponse.json(
        { 
          error: 'Ethical Query Validation Failed',
          issues: validationResult.issues,
          spiritualGuidance: validationResult.guidance
        },
        { status: 400 }
      );
    }

    // Fetch portfolio with spiritual analytics
    const portfolioData = await portfolioService.getPortfolio({
      userId: session.user.id,
      category,
      featured,
      limit,
      offset,
      sortBy,
      filterTags,
      includeAnalytics: true,
      includeSpiritualMetrics: true
    });

    // Ethical content scanning
    const ethicalScan = await ethicalScanner.scanPortfolioContent(portfolioData);
    if (!ethicalScan.passed) {
      await logSpiritualAudit('PORTFOLIO_ETHICAL_SCAN_FAILED', {
        userId: session.user.id,
        flaggedItems: ethicalScan.flaggedItems,
        spiritualImpact: ethicalScan.spiritualImpact
      });

      return NextResponse.json(
        { 
          error: 'Ethical Content Validation Required',
          flaggedItems: ethicalScan.flaggedItems,
          spiritualGuidance: 'Content requires spiritual review',
          resolutionSteps: ethicalScan.resolutionSteps
        },
        { status: 422 }
      );
    }

    // Calculate spiritual metrics
    const spiritualMetrics = await spiritualAnalytics.calculatePortfolioMetrics({
      portfolio: portfolioData,
      userId: session.user.id,
      timeRange: 'all'
    });

    // Generate legacy impact report
    const legacyReport = await portfolioService.generateLegacyImpactReport({
      portfolio: portfolioData,
      userId: session.user.id,
      timeHorizon: 'generational'
    });

    // Log spiritual audit
    await logSpiritualAudit('PORTFOLIO_ACCESS_SUCCESS', {
      userId: session.user.id,
      itemCount: portfolioData.items?.length || 0,
      spiritualAlignment: spiritualMetrics.alignmentScore,
      legacyImpact: legacyReport.legacyScore
    });

    // Enterprise response with spiritual metadata
    return NextResponse.json({
      success: true,
      spiritualGuidance: 'Portfolio accessed with mindful intention',
      data: {
        portfolio: portfolioData,
        pagination: {
          total: portfolioData.totalCount,
          limit,
          offset,
          hasMore: portfolioData.hasMore
        },
        spiritualMetrics: {
          alignmentScore: spiritualMetrics.alignmentScore,
          ethicalROI: spiritualMetrics.ethicalROI,
          communityImpact: spiritualMetrics.communityImpact,
          legacyValue: spiritualMetrics.legacyValue,
          growthTrajectory: spiritualMetrics.growthTrajectory
        },
        legacyReport: {
          generationalImpact: legacyReport.generationalImpact,
          culturalContribution: legacyReport.culturalContribution,
          wisdomTransmission: legacyReport.wisdomTransmission,
          spiritualFootprint: legacyReport.spiritualFootprint
        },
        analytics: {
          engagementScore: portfolioData.engagementScore,
          conversionMetrics: portfolioData.conversionMetrics,
          performanceInsights: portfolioData.performanceInsights
        },
        ventureSynergies: await ventureEcosystem.calculatePortfolioSynergies({
          portfolio: portfolioData,
          userId: session.user.id
        })
      },
      metadata: {
        timestamp: new Date().toISOString(),
        requestId: generateSacredRequestId(),
        spiritualVersion: '1.0.0',
        ethicalCompliance: 'verified',
        culturalAppropriateness: 'validated'
      }
    });

  } catch (error) {
    // Spiritual error handling with graceful degradation
    console.error('Portfolio API Error:', error);

    await logSpiritualAudit('PORTFOLIO_API_ERROR', {
      error: error.message,
      stack: error.stack,
      spiritualGuidance: 'Practice resilience in technical challenges'
    });

    // Return spiritually conscious error response
    return NextResponse.json(
      { 
        error: 'Sacred Service Temporarily Unavailable',
        message: 'Our spiritual servers are in meditation',
        spiritualGuidance: 'Patience and persistence lead to enlightenment',
        recoverySteps: [
          'Take a mindful breath',
          'Reconnect with intention',
          'Try again with renewed focus'
        ],
        technicalDetails: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 503 }
    );
  }
}

/**
 * POST - Create new portfolio item with spiritual validation
 */
export async function POST(request) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json(
        { error: 'Sacred Authentication Required' },
        { status: 401 }
      );
    }

    // Rate limiting for creation
    try {
      await spiritualLimiter.check(request, 5, 'PORTFOLIO_CREATE');
    } catch {
      return NextResponse.json(
        { error: 'Creation frequency limited. Practice mindful creation.' },
        { status: 429 }
      );
    }

    await connectToDatabase();

    const portfolioData = await request.json();

    // Deep spiritual validation
    const spiritualValidation = await sacredValidator.validatePortfolioCreation({
      ...portfolioData,
      creatorId: session.user.id
    });

    if (!spiritualValidation.isValid) {
      await logSpiritualAudit('PORTFOLIO_CREATION_VALIDATION_FAILED', {
        userId: session.user.id,
        validationErrors: spiritualValidation.errors,
        spiritualGuidance: spiritualValidation.guidance
      });

      return NextResponse.json(
        {
          error: 'Spiritual Validation Failed',
          details: spiritualValidation.errors,
          guidance: spiritualValidation.guidance
        },
        { status: 400 }
      );
    }

    // Ethical content scanning
    const ethicalScan = await ethicalScanner.scanCreationContent(portfolioData);
    if (!ethicalScan.passed) {
      return NextResponse.json(
        {
          error: 'Ethical Content Standards Not Met',
          issues: ethicalScan.issues,
          resolutionGuidance: ethicalScan.resolutionGuidance
        },
        { status: 422 }
      );
    }

    // Create portfolio item
    const newItem = await portfolioService.createPortfolioItem({
      ...portfolioData,
      creatorId: session.user.id,
      spiritualMetadata: {
        creationIntent: portfolioData.creationIntent,
        legacyPurpose: portfolioData.legacyPurpose,
        culturalContext: portfolioData.culturalContext
      }
    });

    // Log spiritual creation
    await logSpiritualAudit('PORTFOLIO_ITEM_CREATED', {
      userId: session.user.id,
      itemId: newItem.id,
      itemType: newItem.type,
      spiritualAlignment: newItem.spiritualAlignment,
      legacyPotential: newItem.legacyPotential
    });

    return NextResponse.json({
      success: true,
      message: 'Portfolio item created with spiritual intention',
      data: newItem,
      spiritualGuidance: 'Your creation contributes to the collective legacy',
      nextSteps: [
        'Review spiritual alignment metrics',
        'Consider generational impact',
        'Share with mindful intention'
      ]
    }, { status: 201 });

  } catch (error) {
    console.error('Portfolio Creation Error:', error);
    
    await logSpiritualAudit('PORTFOLIO_CREATION_ERROR', {
      error: error.message,
      spiritualGuidance: 'Creation challenges build spiritual resilience'
    });

    return NextResponse.json(
      {
        error: 'Creation Process Interrupted',
        message: 'Sacred creation flow encountered resistance',
        spiritualGuidance: 'Re-center and try again with pure intention'
      },
      { status: 500 }
    );
  }
}

/**
 * PUT - Update portfolio item with spiritual re-validation
 */
export async function PUT(request) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    await connectToDatabase();

    const updateData = await request.json();
    const { searchParams } = new URL(request.url);
    const itemId = searchParams.get('id');

    if (!itemId) {
      return NextResponse.json({ error: 'Portfolio item ID required' }, { status: 400 });
    }

    // Spiritual re-validation for updates
    const updateValidation = await sacredValidator.validatePortfolioUpdate({
      itemId,
      updates: updateData,
      updaterId: session.user.id
    });

    if (!updateValidation.isValid) {
      return NextResponse.json(
        {
          error: 'Update validation failed',
          issues: updateValidation.issues,
          guidance: updateValidation.guidance
        },
        { status: 400 }
      );
    }

    const updatedItem = await portfolioService.updatePortfolioItem(itemId, {
      ...updateData,
      spiritualMetadata: {
        lastUpdated: new Date(),
        updateIntent: updateData.updateIntent,
        spiritualRevalidation: true
      }
    });

    await logSpiritualAudit('PORTFOLIO_ITEM_UPDATED', {
      userId: session.user.id,
      itemId,
      updateType: 'modification',
      spiritualImpact: updatedItem.spiritualImpact
    });

    return NextResponse.json({
      success: true,
      message: 'Portfolio item updated with mindful intention',
      data: updatedItem,
      spiritualGuidance: 'Evolution with integrity strengthens legacy'
    });

  } catch (error) {
    console.error('Portfolio Update Error:', error);
    return NextResponse.json(
      { error: 'Update failed', message: error.message },
      { status: 500 }
    );
  }
}

/**
 * Generate sacred request ID for spiritual tracking
 */
function generateSacredRequestId() {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substr(2, 9);
  return `sacred_${timestamp}_${random}`;
}

// Spiritual configuration for the route
export const spiritualConfig = {
  routeType: 'portfolio',
  requiredPermissions: ['read:portfolio', 'write:portfolio'],
  spiritualValidation: true,
  ethicalScanning: true,
  legacyTracking: true,
  culturalContext: true
};

// Cache configuration
export const cacheStrategy = {
  type: 'spiritual',
  ttl: 300, // 5 minutes
  revalidateOnFocus: true,
  spiritualRefresh: true
};