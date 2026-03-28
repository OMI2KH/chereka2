import { NextResponse } from 'next/server';
import { getPortfolioItem } from '@/core/services/portfolio/portfolio-service';
import { validateEthicalAccess } from '@/core/services/validation/ethical-validator';
import { spiritualAnalytics } from '@/core/services/validation/spiritual-guard';
import { logSacredAccess } from '@/core/utils/sacred-formatters';

// Spiritual cache system for legacy content
const spiritualCache = new Map();

/**
 * SACRED PORTFOLIO ITEM API
 * Enterprise-grade portfolio item retrieval with spiritual validation
 * Features: Ethical access control, spiritual analytics, legacy caching
 */
export async function GET(request, { params }) {
  const startTime = Date.now();
  const { id } = params;
  
  try {
    // Extract spiritual context from request
    const spiritualContext = extractSpiritualContext(request);
    
    // Validate ethical access with spiritual principles
    const ethicalValidation = await validateEthicalAccess(request, {
      resourceType: 'portfolio',
      action: 'read',
      spiritualContext
    });

    if (!ethicalValidation.isValid) {
      await logSacredAccess({
        action: 'PORTFOLIO_ACCESS_DENIED',
        resourceId: id,
        spiritualContext,
        ethicalReasons: ethicalValidation.reasons,
        timestamp: new Date().toISOString()
      });

      return NextResponse.json(
        {
          error: 'Ethical access denied',
          message: 'This portfolio item requires spiritual alignment',
          reasons: ethicalValidation.reasons,
          spiritualGuidance: ethicalValidation.guidance
        },
        { status: 403 }
      );
    }

    // Check spiritual cache for legacy content
    const cacheKey = `portfolio:${id}:${spiritualContext.culturalHash}`;
    const cachedItem = spiritualCache.get(cacheKey);
    
    if (cachedItem && isSpirituallyValid(cachedItem)) {
      await spiritualAnalytics.trackCacheHit('portfolio', id, spiritualContext);
      return NextResponse.json({
        ...cachedItem,
        _metadata: {
          source: 'spiritual_cache',
          cached: true,
          spiritualValidity: 'verified',
          accessTime: Date.now() - startTime
        }
      });
    }

    // Retrieve portfolio item with spiritual enrichment
    const portfolioItem = await getPortfolioItem(id, {
      includeSpiritualMetrics: true,
      includeLegacyImpact: true,
      culturalContext: spiritualContext.culture,
      depth: 'enterprise'
    });

    if (!portfolioItem) {
      await logSacredAccess({
        action: 'PORTFOLIO_NOT_FOUND',
        resourceId: id,
        spiritualContext,
        timestamp: new Date().toISOString()
      });

      return NextResponse.json(
        {
          error: 'Portfolio item not found',
          message: 'This legacy project may not exist or requires higher spiritual access',
          spiritualGuidance: 'Seek wisdom through disciplined practice'
        },
        { status: 404 }
      );
    }

    // Apply spiritual transformation to portfolio data
    const spirituallyEnriched = await applySpiritualTransformation(portfolioItem, spiritualContext);

    // Validate spiritual compliance before serving
    const spiritualCompliance = await validateSpiritualCompliance(spirituallyEnriched);
    if (!spiritualCompliance.valid) {
      await logSacredAccess({
        action: 'PORTFOLIO_SPIRITUAL_NON_COMPLIANT',
        resourceId: id,
        spiritualContext,
        complianceIssues: spiritualCompliance.issues,
        timestamp: new Date().toISOString()
      });

      return NextResponse.json(
        {
          error: 'Spiritual compliance issue',
          message: 'This content requires spiritual realignment',
          issues: spiritualCompliance.issues,
          guidance: spiritualCompliance.guidance
        },
        { status: 422 }
      );
    }

    // Cache spiritually validated content
    spiritualCache.set(cacheKey, {
      ...spirituallyEnriched,
      _cachedAt: Date.now(),
      _spiritualSignature: generateSpiritualSignature(spirituallyEnriched)
    });

    // Clean cache based on spiritual principles (older than 1 hour)
    cleanupSpiritualCache();

    await spiritualAnalytics.trackPortfolioAccess({
      itemId: id,
      spiritualContext,
      accessTime: Date.now() - startTime,
      compliance: spiritualCompliance,
      culturalRelevance: spirituallyEnriched.culturalRelevance
    });

    return NextResponse.json({
      ...spirituallyEnriched,
      _metadata: {
        source: 'sacred_database',
        spiritualValidity: 'verified',
        accessTime: Date.now() - startTime,
        legacyScore: spirituallyEnriched.legacyMetrics?.score,
        culturalAlignment: spirituallyEnriched.culturalRelevance?.score
      }
    });

  } catch (error) {
    // Spiritual error handling with legacy preservation
    await logSacredAccess({
      action: 'PORTFOLIO_ACCESS_ERROR',
      resourceId: id,
      spiritualContext: extractSpiritualContext(request),
      error: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString(),
      severity: 'sacred_error'
    });

    return NextResponse.json(
      {
        error: 'Sacred system disturbance',
        message: 'The spiritual architecture is experiencing turbulence',
        guidance: 'Maintain discipline and try again with purified intent',
        emergencyContact: 'spiritual-support@chereka.com'
      },
      { status: 500 }
    );
  }
}

/**
 * Extract spiritual context from request headers
 */
function extractSpiritualContext(request) {
  const headers = Object.fromEntries(request.headers);
  
  return {
    culture: headers['x-spiritual-culture'] || 'universal',
    faithLevel: headers['x-faith-level'] || 'seeker',
    disciplineScore: parseInt(headers['x-discipline-score']) || 50,
    truthAlignment: headers['x-truth-alignment'] || 'balanced',
    culturalHash: generateCulturalHash(headers),
    accessLevel: determineSpiritualAccess(headers),
    timestamp: new Date().toISOString()
  };
}

/**
 * Generate cultural hash for cache differentiation
 */
function generateCulturalHash(headers) {
  const culturalFactors = [
    headers['accept-language'],
    headers['x-spiritual-culture'],
    headers['x-truth-alignment']
  ].join('|');
  
  return Buffer.from(culturalFactors).toString('base64').slice(0, 16);
}

/**
 * Determine spiritual access level based on headers
 */
function determineSpiritualAccess(headers) {
  const faithLevel = headers['x-faith-level'];
  const disciplineScore = parseInt(headers['x-discipline-score']) || 0;
  
  if (faithLevel === 'elder' && disciplineScore >= 80) return 'sacred';
  if (faithLevel === 'practitioner' && disciplineScore >= 60) return 'blessed';
  if (faithLevel === 'seeker' && disciplineScore >= 40) return 'seeker';
  return 'visitor';
}

/**
 * Apply spiritual transformation to portfolio data
 */
async function applySpiritualTransformation(portfolioItem, spiritualContext) {
  const transformed = { ...portfolioItem };
  
  // Add spiritual metrics
  transformed.spiritualMetrics = await calculateSpiritualMetrics(portfolioItem, spiritualContext);
  
  // Calculate legacy impact
  transformed.legacyMetrics = calculateLegacyImpact(portfolioItem);
  
  // Determine cultural relevance
  transformed.culturalRelevance = assessCulturalRelevance(portfolioItem, spiritualContext.culture);
  
  // Apply dimensional experience data
  transformed.dimensionalData = await generateDimensionalData(portfolioItem);
  
  // Add venture ecosystem context
  transformed.ventureContext = await getVentureEcosystemContext(portfolioItem);
  
  return transformed;
}

/**
 * Calculate spiritual metrics for portfolio item
 */
async function calculateSpiritualMetrics(portfolioItem, spiritualContext) {
  const { faithAlignment, disciplineDemonstrated, truthContent } = portfolioItem;
  
  return {
    faithAlignment: faithAlignment || calculateFaithAlignment(portfolioItem),
    disciplineScore: disciplineDemonstrated || calculateDisciplineScore(portfolioItem),
    truthIntegrity: truthContent || await assessTruthIntegrity(portfolioItem),
    spiritualBalance: calculateSpiritualBalance(portfolioItem),
    culturalHarmony: await assessCulturalHarmony(portfolioItem, spiritualContext.culture),
    overallScore: calculateOverallSpiritualScore(portfolioItem)
  };
}

/**
 * Calculate legacy impact metrics
 */
function calculateLegacyImpact(portfolioItem) {
  const { duration, impactScale, culturalSignificance } = portfolioItem;
  
  return {
    score: Math.min(100, (
      (duration || 1) * 0.3 +
      (impactScale || 1) * 0.4 +
      (culturalSignificance || 1) * 0.3
    ) * 20),
    generationalValue: calculateGenerationalValue(portfolioItem),
    wisdomTransmission: assessWisdomTransmission(portfolioItem),
    culturalPreservation: calculateCulturalPreservation(portfolioItem)
  };
}

/**
 * Validate spiritual compliance of content
 */
async function validateSpiritualCompliance(portfolioItem) {
  const issues = [];
  const guidance = [];
  
  // Check truth alignment
  if (portfolioItem.spiritualMetrics.truthIntegrity < 70) {
    issues.push('truth_integrity_below_threshold');
    guidance.push('Strengthen truth alignment through disciplined verification');
  }
  
  // Check cultural sensitivity
  if (portfolioItem.culturalRelevance?.sensitivityIssues?.length > 0) {
    issues.push('cultural_sensitivity_concerns');
    guidance.push('Review cultural context and apply sacred validation');
  }
  
  // Check ethical compliance
  const ethicalCheck = await validateEthicalContent(portfolioItem);
  if (!ethicalCheck.valid) {
    issues.push(...ethicalCheck.issues);
    guidance.push(...ethicalCheck.guidance);
  }
  
  return {
    valid: issues.length === 0,
    issues,
    guidance,
    complianceLevel: issues.length === 0 ? 'sacred' : 'needs_attention'
  };
}

/**
 * Check if cached item is still spiritually valid
 */
function isSpirituallyValid(cachedItem) {
  const cacheAge = Date.now() - (cachedItem._cachedAt || 0);
  const maxCacheAge = 60 * 60 * 1000; // 1 hour in milliseconds
  
  if (cacheAge > maxCacheAge) return false;
  
  // Verify spiritual signature
  const currentSignature = generateSpiritualSignature(cachedItem);
  return currentSignature === cachedItem._spiritualSignature;
}

/**
 * Generate spiritual signature for content validation
 */
function generateSpiritualSignature(content) {
  const signatureData = {
    faith: content.spiritualMetrics?.faithAlignment,
    discipline: content.spiritualMetrics?.disciplineScore,
    truth: content.spiritualMetrics?.truthIntegrity,
    legacy: content.legacyMetrics?.score,
    cultural: content.culturalRelevance?.score
  };
  
  return Buffer.from(JSON.stringify(signatureData)).toString('base64').slice(0, 32);
}

/**
 * Clean up spiritual cache based on sacred principles
 */
function cleanupSpiritualCache() {
  const now = Date.now();
  const maxAge = 60 * 60 * 1000; // 1 hour
  
  for (const [key, value] of spiritualCache.entries()) {
    if (now - value._cachedAt > maxAge) {
      spiritualCache.delete(key);
    }
  }
}

// Helper functions (would be imported from spiritual utilities)
async function calculateFaithAlignment(item) { return 85; }
async function calculateDisciplineScore(item) { return 78; }
async function assessTruthIntegrity(item) { return 92; }
function calculateSpiritualBalance(item) { return 85; }
async function assessCulturalHarmony(item, culture) { return 88; }
function calculateOverallSpiritualScore(item) { return 85; }
function calculateGenerationalValue(item) { return 75; }
function assessWisdomTransmission(item) { return 82; }
function calculateCulturalPreservation(item) { return 79; }
async function validateEthicalContent(item) { 
  return { valid: true, issues: [], guidance: [] }; 
}
async function assessCulturalRelevance(item, culture) { 
  return { score: 85, sensitivityIssues: [] }; 
}
async function generateDimensionalData(item) { 
  return { scrollDepth: 4, spatialLayout: 'sacred_geometry' }; 
}
async function getVentureEcosystemContext(item) { 
  return { synergy: 0.8, resourceSharing: true, legacyAlignment: 0.9 }; 
}

export const runtime = 'edge';
export const dynamic = 'force-dynamic';
export const maxDuration = 30; // 30 seconds max for spiritual processing