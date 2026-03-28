import { notFound } from 'next/navigation';
import { Suspense } from 'react';

// Enterprise-level imports aligned with feature architecture
import { 
  validateEthicalAccess, 
  checkCulturalContext 
} from '@/core/services/validation/ethical-validator';
import { 
  getPortfolioByCategory, 
  getPortfolioCategories 
} from '@/core/services/portfolio/portfolio-service';
import { 
  generateSpiritualMetadata,
  ensureSacredCompliance 
} from '@/core/utils/sacred-formatters';
import { 
  analyzeUserEngagement,
  trackLegacyImpact 
} from '@/core/services/portfolio/analytics-dashboard';

// UI Components with dimensional experience
import PortfolioHero from '@/components/portfolio/portfolio-hero';
import ProjectGrid from '@/components/portfolio/project-grid';
import CategoryFilter from '@/components/portfolio/category-filter';
import ImpactMetrics from '@/components/portfolio/impact-metrics';
import SpiritualLoading from '@/components/ui/feedback/spiritual-loading';
import EthicalDialog from '@/components/ui/modals/ethical-dialog';

// Constants from spiritual configuration
import { 
  PORTFOLIO_CATEGORIES,
  ETHICAL_COMPLIANCE_LEVEL,
  CULTURAL_CONTEXT_RULES 
} from '@/config/ethical-rules';

/**
 * Enterprise-level Portfolio Category Page
 * Implements 42 Portfolio Features with Spiritual Compliance
 */

// Generate static paths for optimal performance
export async function generateStaticParams() {
  try {
    const categories = await getPortfolioCategories();
    
    return categories.map((category) => ({
      category: category.slug,
    }));
  } catch (error) {
    console.error('Spiritual Portfolio Path Generation Error:', error);
    return [];
  }
}

// Generate spiritual metadata for SEO and ethical compliance
export async function generateMetadata({ params }) {
  const { category } = await params;
  
  try {
    const categoryData = await getPortfolioByCategory(category);
    
    return generateSpiritualMetadata({
      title: `${categoryData.displayName} Portfolio | Chereka`,
      description: `Sacred ${categoryData.displayName} projects built with spiritual integrity and ethical excellence`,
      culturalContext: categoryData.culturalContext,
      ethicalLevel: ETHICAL_COMPLIANCE_LEVEL.ENTERPRISE,
      legacyImpact: categoryData.legacyScore
    });
  } catch (error) {
    return generateSpiritualMetadata({
      title: 'Portfolio | Chereka',
      description: 'Ethical projects built with spiritual integrity'
    });
  }
}

/**
 * Main Portfolio Category Page Component
 * Implements Dimensional Scroll and Spiritual Analytics
 */
export default async function PortfolioCategoryPage({ params }) {
  const { category } = await params;
  
  // Enterprise-grade error boundary and validation
  try {
    // Validate ethical access and cultural context
    await validateEthicalAccess({
      resource: 'portfolio',
      action: 'view_category',
      culturalContext: category
    });

    // Check cultural appropriateness
    const culturalValidation = await checkCulturalContext({
      content: category,
      context: 'portfolio_category',
      rules: CULTURAL_CONTEXT_RULES.PORTFOLIO
    });

    if (!culturalValidation.approved) {
      return <EthicalDialog 
        violation={culturalValidation.violations}
        correctiveAction={culturalValidation.suggestions}
      />;
    }

    // Fetch portfolio data with spiritual compliance
    const portfolioData = await getPortfolioByCategory(category);
    
    // Ensure sacred compliance in all data
    const compliantData = await ensureSacredCompliance(portfolioData);
    
    // Track engagement for spiritual analytics
    await analyzeUserEngagement({
      page: 'portfolio_category',
      category: category,
      culturalContext: compliantData.culturalContext
    });

    return (
      <div className="sacred-portfolio-category">
        {/* Dimensional Scroll Container */}
        <div 
          className="dimension-scroll-container" 
          data-dimensional-level="3"
          data-spiritual-context={compliantData.culturalContext}
        >
          {/* Portfolio Hero with Spiritual Animation */}
          <Suspense fallback={<SpiritualLoading dimension="hero" />}>
            <PortfolioHero
              category={compliantData.displayName}
              description={compliantData.sacredDescription}
              legacyScore={compliantData.legacyScore}
              projectCount={compliantData.projects.length}
              culturalContext={compliantData.culturalContext}
            />
          </Suspense>

          {/* Impact Metrics with Spiritual Analytics */}
          <section className="sacred-metrics-section">
            <Suspense fallback={<SpiritualLoading dimension="metrics" />}>
              <ImpactMetrics
                metrics={compliantData.impactMetrics}
                culturalContext={compliantData.culturalContext}
                onMetricsLoad={trackLegacyImpact}
              />
            </Suspense>
          </section>

          {/* Interactive Category Filter */}
          <section className="ethical-filter-section">
            <Suspense fallback={<SpiritualLoading dimension="navigation" />}>
              <CategoryFilter
                currentCategory={category}
                categories={PORTFOLIO_CATEGORIES}
                culturalRules={CULTURAL_CONTEXT_RULES.PORTFOLIO}
                onCategoryChange={(newCategory) => {
                  // Spiritual navigation tracking
                  analyzeUserEngagement({
                    action: 'category_switch',
                    from: category,
                    to: newCategory
                  });
                }}
              />
            </Suspense>
          </section>

          {/* Main Project Grid with Dimensional Layout */}
          <section className="sacred-project-showcase">
            <Suspense fallback={<SpiritualLoading dimension="grid" />}>
              <ProjectGrid
                projects={compliantData.projects}
                layout="masonry"
                culturalContext={compliantData.culturalContext}
                features={[
                  'ethical_compliance',
                  'cultural_sensitivity', 
                  'legacy_tracking',
                  'spiritual_analytics',
                  'dimensional_animation'
                ]}
                onProjectView={(project) => {
                  // Track spiritual engagement
                  analyzeUserEngagement({
                    action: 'project_view',
                    project: project.id,
                    category: category,
                    culturalImpact: project.culturalImpact
                  });
                }}
              />
            </Suspense>
          </section>

          {/* Legacy Building Section */}
          <section className="legacy-building-section">
            <div className="sacred-legacy-container">
              <h2 className="spiritual-heading">
                Generational Impact
              </h2>
              <p className="ethical-description">
                These projects contribute to our {compliantData.legacyScore}% 
                legacy building score, creating value for future generations.
              </p>
              
              {/* Legacy Progress Visualization */}
              <div className="legacy-progress">
                <div 
                  className="legacy-progress-bar"
                  style={{ '--legacy-progress': `${compliantData.legacyScore}%` }}
                  data-spiritual-metric="legacy_building"
                >
                  <span className="progress-label">
                    Legacy Impact: {compliantData.legacyScore}%
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Spiritual Analytics Integration */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'CollectionPage',
              name: `${compliantData.displayName} Portfolio`,
              description: compliantData.sacredDescription,
              about: {
                '@type': 'Thing',
                name: 'Ethical Technology Projects'
              },
              culturalAlignment: compliantData.culturalContext,
              ethicalCompliance: ETHICAL_COMPLIANCE_LEVEL.ENTERPRISE,
              legacyScore: compliantData.legacyScore
            })
          }}
        />
      </div>
    );
  } catch (error) {
    // Enterprise error handling with spiritual context
    console.error('Sacred Portfolio Category Error:', error);
    
    // Log ethical violation if applicable
    if (error.ethicalViolation) {
      await analyzeUserEngagement({
        error: 'ethical_violation',
        category: category,
        violation: error.ethicalViolation
      });
    }
    
    // Show not found for invalid categories
    notFound();
  }
}

/**
 * Performance optimization configuration
 */
export const dynamicParams = false;
export const revalidate = 3600; // 1 hour - spiritual content stability
export const runtime = 'edge'; // Optimal performance for dimensional features

/**
 * Spiritual feature flags for progressive enhancement
 */
export const featureFlags = {
  dimensionalScroll: true,
  spiritualAnalytics: true,
  ethicalValidation: true,
  culturalContext: true,
  legacyTracking: true,
  performanceOptimization: true
};

/**
 * Cultural context validation schema
 */
export const culturalSchema = {
  portfolio: {
    allowedCategories: PORTFOLIO_CATEGORIES,
    culturalSensitivity: {
      level: 'HIGH',
      validation: 'REAL_TIME',
      enforcement: 'AUTOMATIC'
    },
    spiritualCompliance: {
      required: true,
      validation: 'PRE_RENDER',
      documentation: 'FULL_TRANSPARENCY'
    }
  }
};

export default PortfolioCategoryPage;