import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';

// Spiritual & Ethical Imports
import { sacredAuth } from '@/core/services/validation/sacred-auth';
import { ethicalValidator } from '@/core/services/validation/ethical-validator';
import { spiritualGuard } from '@/core/services/validation/spiritual-guard';

// Service Imports
import { portfolioService } from '@/core/services/portfolio/portfolio-service';
import { analyticsDashboard } from '@/core/services/portfolio/analytics-dashboard';
import { caseStudyGenerator } from '@/core/services/portfolio/case-study-generator';

// AI & Analytics Imports
import { brandAnalyzer } from '@/core/services/ai/brand-analyzer';
import { ethicalAI } from '@/core/services/ai/ethical-ai';

// Utilities
import { spiritualHelpers } from '@/core/utils/spiritual-helpers';
import { ventureMapper } from '@/core/utils/venture-mapper';

/**
 * @typedef {Object} PortfolioRequest
 * @property {string} id - Dynamic portfolio ID
 * @property {string} [category] - Project category filter
 * @property {string} [venture] - Venture association
 * @property {boolean} [includeAnalytics] - Include spiritual analytics
 * @property {boolean} [generateCaseStudy] - Generate AI case study
 */

/**
 * @typedef {Object} SpiritualMetrics
 * @property {number} ethicalAlignment - Ethical compliance score (0-100)
 * @property {number} culturalImpact - Cultural contribution index
 * @property {number} legacyValue - Legacy building progress
 * @property {number} soulfulEngagement - User engagement with spiritual depth
 */

/**
 * Enterprise-level Portfolio Dynamic ID API Route
 * Handles dynamic portfolio project retrieval with spiritual analytics and AI enhancements
 */
export async function GET(request, { params }) {
  try {
    const startTime = Date.now();
    
    // Spiritual Authentication & Validation
    const session = await getServerSession();
    const spiritualValidation = await sacredAuth.validateSession(session);
    
    if (!spiritualValidation.isValid) {
      return NextResponse.json(
        {
          error: 'Spiritual authentication required',
          message: 'Please connect with spiritual integrity to access portfolio',
          code: 'SACRED_AUTH_REQUIRED'
        },
        { status: 401 }
      );
    }

    // Extract and validate dynamic ID
    const { id } = await params;
    const searchParams = request.nextUrl.searchParams;
    
    const portfolioRequest = {
      id: spiritualHelpers.sanitizeId(id),
      category: searchParams.get('category'),
      venture: searchParams.get('venture'),
      includeAnalytics: searchParams.get('analytics') === 'true',
      generateCaseStudy: searchParams.get('caseStudy') === 'true',
      spiritualSession: spiritualValidation.session
    };

    // Ethical Content Validation
    const ethicalValidation = await ethicalValidator.validatePortfolioAccess(
      portfolioRequest, 
      spiritualValidation.user
    );

    if (!ethicalValidation.approved) {
      await spiritualGuard.logEthicalViolation({
        request: portfolioRequest,
        user: spiritualValidation.user,
        violation: ethicalValidation.violations
      });

      return NextResponse.json(
        {
          error: 'Ethical access violation',
          violations: ethicalValidation.violations,
          message: 'Portfolio access does not align with spiritual principles',
          code: 'ETHICAL_ACCESS_DENIED'
        },
        { status: 403 }
      );
    }

    // Retrieve Portfolio Project with Spiritual Enhancement
    const project = await portfolioService.getProjectById(
      portfolioRequest.id,
      {
        includeSpiritualMetrics: true,
        includeVentureContext: true,
        includeCulturalAnalysis: true
      }
    );

    if (!project) {
      return NextResponse.json(
        {
          error: 'Portfolio project not found',
          message: 'The requested project does not exist or has been spiritually archived',
          code: 'PROJECT_NOT_FOUND'
        },
        { status: 404 }
      );
    }

    // Spiritual Compliance Check
    const spiritualCompliance = await spiritualGuard.validateProjectIntegrity(project);
    if (!spiritualCompliance.isCompliant) {
      return NextResponse.json(
        {
          error: 'Spiritual compliance issue',
          message: 'Project requires spiritual realignment',
          issues: spiritualCompliance.issues,
          code: 'SPIRITUAL_COMPLIANCE_REQUIRED'
        },
        { status: 422 }
      );
    }

    // Enhanced Response Data Structure
    let responseData = {
      project: {
        ...project,
        // Spiritual Metadata Enhancement
        spiritualMetadata: {
          lastBlessed: project.spiritualMetadata?.lastBlessed || new Date().toISOString(),
          ethicalScore: spiritualCompliance.ethicalScore,
          culturalAppropriateness: spiritualCompliance.culturalScore,
          legacyAlignment: spiritualCompliance.legacyScore
        }
      },
      metadata: {
        requestId: spiritualHelpers.generateSacredId(),
        timestamp: new Date().toISOString(),
        spiritualSession: spiritualValidation.sessionId,
        processingTime: Date.now() - startTime
      }
    };

    // AI-Powered Case Study Generation
    if (portfolioRequest.generateCaseStudy && project.caseStudyConfig) {
      try {
        const aiCaseStudy = await caseStudyGenerator.generateEnhancedCaseStudy({
          project,
          template: 'spiritual_showcase',
          includeMetrics: true,
          culturalContext: spiritualValidation.user.culturalContext
        });

        responseData.caseStudy = {
          ...aiCaseStudy,
          generatedAt: new Date().toISOString(),
          aiModel: 'Ethical-AI-Spiritual-v2.0'
        };
      } catch (caseStudyError) {
        // Log but don't fail the request for case study generation
        await spiritualGuard.logAIError({
          context: 'case_study_generation',
          error: caseStudyError,
          projectId: portfolioRequest.id
        });
      }
    }

    // Spiritual Analytics Integration
    if (portfolioRequest.includeAnalytics) {
      const spiritualAnalytics = await analyticsDashboard.getProjectSpiritualMetrics({
        projectId: portfolioRequest.id,
        timeRange: 'all',
        includeComparative: true
      });

      responseData.analytics = {
        spiritualMetrics: spiritualAnalytics.metrics,
        engagementInsights: spiritualAnalytics.insights,
        legacyProjection: spiritualAnalytics.legacy,
        recommendation: spiritualAnalytics.recommendations
      };
    }

    // Venture Ecosystem Integration
    if (project.ventureId) {
      const ventureContext = await ventureMapper.getVentureEcosystemContext(project.ventureId);
      responseData.ventureContext = {
        ecosystem: ventureContext.ecosystem,
        synergy: ventureContext.synergy,
        resourceSharing: ventureContext.resources,
        growthAlignment: ventureContext.growth
      };
    }

    // Brand Analysis Enhancement
    if (project.brandElements) {
      const brandAnalysis = await brandAnalyzer.analyzeSpiritualBrandAlignment(
        project.brandElements,
        spiritualValidation.user.values
      );

      responseData.brandAnalysis = {
        alignment: brandAnalysis.alignment,
        recommendations: brandAnalysis.recommendations,
        spiritualSymbolism: brandAnalysis.symbolism,
        culturalAppropriateness: brandAnalysis.cultural
      };
    }

    // Ethical AI Content Guardrails
    const ethicalContentCheck = await ethicalAI.validateContentIntegrity({
      content: responseData,
      context: 'portfolio_showcase',
      user: spiritualValidation.user
    });

    if (!ethicalContentCheck.approved) {
      responseData = ethicalContentCheck.sanitizedData;
      responseData.ethicalNotice = 'Content spiritually optimized for your journey';
    }

    // Spiritual Performance Metrics
    const performanceMetrics = {
      processingTime: Date.now() - startTime,
      spiritualOperations: spiritualHelpers.getOperationMetrics(),
      cacheEfficiency: await portfolioService.getCacheMetrics(),
      aiEnhancements: responseData.caseStudy ? 1 : 0
    };

    responseData.performance = performanceMetrics;

    // Headers for Spiritual Technology
    const headers = {
      'X-Spiritual-API-Version': '2.0.0',
      'X-Ethical-Validation': 'completed',
      'X-Legacy-Compatible': 'true',
      'X-Cultural-Context': spiritualValidation.user.culturalContext || 'global',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      'CDN-Cache-Control': 'public, s-maxage=7200',
      'Vercel-CDN-Cache-Control': 'public, s-maxage=7200'
    };

    // Log Spiritual Access
    await spiritualGuard.logPortfolioAccess({
      projectId: portfolioRequest.id,
      userId: spiritualValidation.user.id,
      accessType: 'dynamic_view',
      spiritualMetrics: spiritualCompliance,
      timestamp: new Date().toISOString()
    });

    return NextResponse.json(responseData, { headers });

  } catch (error) {
    // Spiritual Error Handling
    await spiritualGuard.logSystemError({
      context: 'portfolio_dynamic_api',
      error: error,
      request: { id: params?.id },
      severity: 'high'
    });

    // User-friendly error with spiritual guidance
    return NextResponse.json(
      {
        error: 'Spiritual connection interrupted',
        message: 'Our sacred servers are meditating on this request',
        guidance: 'Take a deep breath and try again with renewed spiritual focus',
        code: 'SACRED_SERVER_MEDITATION'
      },
      { 
        status: 500,
        headers: {
          'X-Spiritual-Recovery': 'in-progress',
          'Retry-After': '30'
        }
      }
    );
  }
}

/**
 * POST - Update portfolio project with spiritual validation
 */
export async function POST(request, { params }) {
  try {
    const session = await getServerSession();
    const spiritualValidation = await sacredAuth.validateSession(session);

    if (!spiritualValidation.isValid || !spiritualValidation.user.canEdit) {
      return NextResponse.json(
        {
          error: 'Spiritual editing permissions required',
          message: 'Your spiritual journey does not include editing rights',
          code: 'SACRED_EDIT_DENIED'
        },
        { status: 403 }
      );
    }

    const { id } = await params;
    const updateData = await request.json();

    // Spiritual Content Validation
    const ethicalUpdateCheck = await ethicalValidator.validatePortfolioUpdate(
      updateData,
      spiritualValidation.user
    );

    if (!ethicalUpdateCheck.approved) {
      return NextResponse.json(
        {
          error: 'Ethical update violation',
          violations: ethicalUpdateCheck.violations,
          message: 'Updates must align with spiritual principles',
          code: 'ETHICAL_UPDATE_REJECTED'
        },
        { status: 422 }
      );
    }

    // Apply spiritual blessings to update
    const blessedUpdate = await spiritualHelpers.applySpiritualBlessings(updateData);

    const updatedProject = await portfolioService.updateProject(
      id,
      blessedUpdate,
      spiritualValidation.user
    );

    // Generate spiritual update analytics
    await analyticsDashboard.trackSpiritualUpdate({
      projectId: id,
      userId: spiritualValidation.user.id,
      updateType: 'content_enhancement',
      spiritualImpact: ethicalUpdateCheck.spiritualImpact
    });

    return NextResponse.json({
      project: updatedProject,
      spiritualUpdate: {
        blessedAt: new Date().toISOString(),
        ethicalScore: ethicalUpdateCheck.ethicalScore,
        legacyImpact: ethicalUpdateCheck.legacyImpact
      }
    });

  } catch (error) {
    await spiritualGuard.logSystemError({
      context: 'portfolio_update_api',
      error: error,
      severity: 'medium'
    });

    return NextResponse.json(
      {
        error: 'Spiritual update failed',
        message: 'The universe resisted this change',
        code: 'SACRED_UPDATE_FAILED'
      },
      { status: 500 }
    );
  }
}

/**
 * DELETE - Spiritual archiving of portfolio project
 */
export async function DELETE(request, { params }) {
  try {
    const session = await getServerSession();
    const spiritualValidation = await sacredAuth.validateSession(session);

    if (!spiritualValidation.isValid || !spiritualValidation.user.canDelete) {
      return NextResponse.json(
        {
          error: 'Spiritual archiving permissions required',
          message: 'Your spiritual path does not include deletion rights',
          code: 'SACRED_DELETE_DENIED'
        },
        { status: 403 }
      );
    }

    const { id } = await params;

    // Spiritual archiving process
    const archiveResult = await portfolioService.spiritualArchiveProject(
      id,
      spiritualValidation.user
    );

    // Log spiritual transition
    await spiritualGuard.logSpiritualTransition({
      projectId: id,
      transition: 'archived',
      user: spiritualValidation.user,
      timestamp: new Date().toISOString()
    });

    return NextResponse.json({
      message: 'Project spiritually archived',
      archiveId: archiveResult.archiveId,
      spiritualNote: 'This project now rests in the sacred archives',
      canRestore: true,
      restoreUntil: archiveResult.restoreDeadline
    });

  } catch (error) {
    await spiritualGuard.logSystemError({
      context: 'portfolio_archive_api',
      error: error,
      severity: 'high'
    });

    return NextResponse.json(
      {
        error: 'Spiritual archiving failed',
        message: 'The project remains in the physical realm',
        code: 'SACRED_ARCHIVE_FAILED'
      },
      { status: 500 }
    );
  }
}

// Configuration for API route
export const runtime = 'edge';
export const dynamic = 'force-dynamic';
export const revalidate = 3600; // 1 hour spiritual refresh

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb' // For enhanced spiritual content
    },
    responseLimit: '10mb',
    externalResolver: true
  }
};