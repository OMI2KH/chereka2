import { notFound } from 'next/navigation';
import { Suspense } from 'react';

// Core imports
import { sacredAuth } from '@/core/services/validation/sacred-auth';
import { ethicalValidator } from '@/core/services/validation/ethical-validator';
import { useSpiritualTiming } from '@/core/hooks/use-spiritual-timing';
import { portfolioService } from '@/core/services/portfolio/portfolio-service';
import { spiritualAnalytics } from '@/core/services/analytics-dashboard';

// Components
import SacredLoading from '@/components/ui/feedback/spiritual-loading';
import EthicalDialog from '@/components/ui/modals/ethical-dialog';
import DimensionTransition from '@/components/ventures/dimension-transition';
import ProjectShowcase from '@/components/portfolio/project-showcase';
import CaseStudyModal from '@/components/portfolio/case-study-modal';
import ImpactMetrics from '@/components/portfolio/impact-metrics';
import TestimonialCarousel from '@/components/portfolio/testimonial-carousel';
import AwardBadge from '@/components/portfolio/award-badge';
import ClientLogos from '@/components/portfolio/client-logos';

// Styles
import '@/styles/dimensions.css';
import '@/styles/spiritual-animations.css';

/**
 * Sacred Portfolio Detail Page - Enterprise Level
 * 
 * @param {Object} params - Route parameters
 * @param {string} params.id - Project identifier with spiritual validation
 * 
 * @returns {JSX.Element} Rendered portfolio project with dimensional experience
 */
async function PortfolioDetailPage({ params }) {
  const { id } = await params;
  
  // Spiritual timing for performance optimization
  const { startTiming, endTiming } = useSpiritualTiming('portfolio-detail-load');
  startTiming();

  try {
    // Sacred authentication and ethical validation
    await sacredAuth.validateSession();
    await ethicalValidator.validatePortfolioAccess(id);

    // Fetch project data with spiritual compliance
    const project = await portfolioService.getProjectById(id, {
      includeMetrics: true,
      includeTestimonials: true,
      includeCaseStudy: true,
      spiritualValidation: true
    });

    // Validate project exists and meets ethical standards
    if (!project || !ethicalValidator.validateProjectContent(project)) {
      await spiritualAnalytics.trackAccessViolation({
        projectId: id,
        reason: 'invalid_or_unethical_content',
        timestamp: new Date().toISOString()
      });
      notFound();
    }

    // Track spiritual engagement
    await spiritualAnalytics.trackPortfolioView({
      projectId: id,
      projectCategory: project.category,
      impactScore: project.impactMetrics?.spiritualAlignment,
      timestamp: new Date().toISOString()
    });

    endTiming();

    return (
      <DimensionTransition 
        type="portfolio-reveal"
        duration={1200}
        spiritualMode={true}
      >
        <div className="sacred-portfolio-detail">
          {/* Spiritual Header Section */}
          <section className="portfolio-hero-section">
            <ProjectShowcase 
              project={project}
              enable3D={true}
              spiritualMode={true}
              dimensionalScroll={true}
            />
          </section>

          {/* Ethical Impact Metrics */}
          {project.impactMetrics && (
            <section className="impact-metrics-section">
              <ImpactMetrics 
                metrics={project.impactMetrics}
                spiritualAlignment={project.spiritualAlignment}
                culturalImpact={project.culturalImpact}
                legacyScore={project.legacyScore}
              />
            </section>
          )}

          {/* Case Study with Sacred Reveal */}
          {project.caseStudy && (
            <section className="case-study-section">
              <CaseStudyModal 
                caseStudy={project.caseStudy}
                projectId={id}
                spiritualReveal={true}
                ethicalValidation={true}
              />
            </section>
          )}

          {/* Client Testimonials with Spiritual Validation */}
          {project.testimonials && project.testimonials.length > 0 && (
            <section className="testimonials-section">
              <TestimonialCarousel 
                testimonials={project.testimonials}
                ethicalFilter={true}
                spiritualValidation={true}
                autoScroll={false}
              />
            </section>
          )}

          {/* Awards & Recognition */}
          {project.awards && project.awards.length > 0 && (
            <section className="awards-section">
              <div className="sacred-awards-grid">
                {project.awards.map((award, index) => (
                  <AwardBadge 
                    key={award.id}
                    award={award}
                    index={index}
                    spiritualAnimation={true}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Technology Stack with Ethical Compliance */}
          {project.technologyStack && (
            <section className="technology-section">
              <h2 className="sacred-section-title">Sacred Technology Stack</h2>
              <div className="tech-stack-grid">
                {project.technologyStack.map((tech, index) => (
                  <div 
                    key={tech.name}
                    className="tech-item sacred-card"
                    data-spiritual-index={index}
                  >
                    <div className="tech-icon">{tech.icon}</div>
                    <div className="tech-info">
                      <h3 className="tech-name">{tech.name}</h3>
                      <p className="tech-description">{tech.description}</p>
                      {tech.ethicalCompliance && (
                        <span className="ethical-badge">Ethically Compliant</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Client Logos with Cultural Sensitivity */}
          {project.clientLogos && (
            <section className="clients-section">
              <ClientLogos 
                logos={project.clientLogos}
                culturalSensitivity={true}
                spiritualAlignment={true}
              />
            </section>
          )}

          {/* Legacy Building Metrics */}
          <section className="legacy-section">
            <div className="legacy-metrics sacred-card">
              <h2 className="sacred-section-title">Generational Impact</h2>
              <div className="legacy-grid">
                <div className="legacy-metric">
                  <span className="metric-value">
                    {project.legacyMetrics?.generationalValue || '0'}
                  </span>
                  <span className="metric-label">Generational Value</span>
                </div>
                <div className="legacy-metric">
                  <span className="metric-value">
                    {project.legacyMetrics?.culturalPreservation || '0'}%
                  </span>
                  <span className="metric-label">Cultural Preservation</span>
                </div>
                <div className="legacy-metric">
                  <span className="metric-value">
                    {project.legacyMetrics?.wisdomTransmission || '0'}
                  </span>
                  <span className="metric-label">Wisdom Transmission</span>
                </div>
              </div>
            </div>
          </section>

          {/* Spiritual Call to Action */}
          <section className="sacred-cta-section">
            <EthicalDialog 
              trigger={
                <button className="sacred-button legacy-button">
                  Start Your Sacred Project
                </button>
              }
              title="Begin Your Legacy Journey"
              description="Let's build something that matters for generations to come."
              spiritualMode={true}
            />
          </section>
        </div>
      </DimensionTransition>
    );
  } catch (error) {
    // Spiritual error handling with ethical logging
    await spiritualAnalytics.trackError({
      location: 'portfolio-detail-page',
      error: error.message,
      projectId: id,
      severity: 'high',
      timestamp: new Date().toISOString()
    });

    endTiming();

    // Sacred error page with dimensional transition
    return (
      <DimensionTransition type="error-reveal" duration={800}>
        <div className="sacred-error-page">
          <div className="error-content sacred-card">
            <h1 className="error-title">Sacred Journey Interrupted</h1>
            <p className="error-message">
              Our spiritual guides are realigning the energy. Please try again with pure intention.
            </p>
            <button 
              className="sacred-button retry-button"
              onClick={() => window.location.reload()}
            >
              Realign Energy
            </button>
          </div>
        </div>
      </DimensionTransition>
    );
  }
}

/**
 * Loading component with spiritual animation
 */
function PortfolioLoading() {
  return (
    <div className="portfolio-loading-container">
      <SacredLoading 
        type="dimensional"
        message="Aligning spiritual energies..."
        size="large"
      />
      <div className="loading-orbs">
        <div className="spiritual-orb"></div>
        <div className="spiritual-orb"></div>
        <div className="spiritual-orb"></div>
      </div>
    </div>
  );
}

/**
 * Main exported component with Suspense boundary
 * and spiritual error handling
 */
export default function PortfolioDetailPageWrapper({ params }) {
  return (
    <Suspense fallback={<PortfolioLoading />}>
      <PortfolioDetailPage params={params} />
    </Suspense>
  );
}

/**
 * Spiritual metadata generation for SEO and ethical compliance
 */
export async function generateMetadata({ params }) {
  const { id } = await params;
  
  try {
    const project = await portfolioService.getProjectById(id, {
      basicInfoOnly: true,
      spiritualValidation: true
    });

    if (!project) {
      return {
        title: 'Project Not Found - Chereka Platform',
        description: 'This sacred project path has been realigned.'
      };
    }

    return {
      title: `${project.title} - Sacred Portfolio | Chereka Platform`,
      description: project.metaDescription || `${project.title} - A spiritually aligned project built with ethical technology and cultural sensitivity.`,
      keywords: [
        ...project.tags || [],
        'spiritual technology',
        'ethical design',
        'cultural preservation',
        'legacy building',
        'sacred portfolio'
      ],
      authors: [{ name: 'Chereka Spiritual Team' }],
      creator: 'Chereka Platform',
      publisher: 'Chereka Enterprise',
      formatDetection: {
        email: false,
        address: false,
        telephone: false,
      },
      metadataBase: new URL('https://chereka.com'),
      alternates: {
        canonical: `/portfolio/${id}`,
      },
      openGraph: {
        title: project.title,
        description: project.metaDescription || project.description,
        url: `https://chereka.com/portfolio/${id}`,
        siteName: 'Chereka Platform',
        images: [
          {
            url: project.coverImage || '/sacred-og-image.jpg',
            width: 1200,
            height: 630,
            alt: `Sacred project: ${project.title}`
          }
        ],
        locale: 'en_US',
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: project.title,
        description: project.metaDescription || project.description,
        creator: '@cherekaplatform',
        images: [project.coverImage || '/sacred-twitter-image.jpg'],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
      verification: {
        ethical: 'chereka-spiritual-verification',
        spiritual: 'three-pillars-aligned'
      }
    };
  } catch (error) {
    return {
      title: 'Sacred Portfolio - Chereka Platform',
      description: 'Explore spiritually aligned projects built with ethical technology and cultural preservation.',
    };
  }
}

/**
 * Generate static paths for spiritual optimization
 */
export async function generateStaticParams() {
  try {
    const projects = await portfolioService.getFeaturedProjects({
      spiritualValidation: true,
      includeHidden: false
    });

    return projects.map((project) => ({
      id: project.id,
    }));
  } catch (error) {
    // Sacred fallback - return empty array for dynamic generation
    await spiritualAnalytics.trackError({
      location: 'generate-static-params',
      error: error.message,
      severity: 'medium',
      timestamp: new Date().toISOString()
    });
    
    return [];
  }
}

/**
 * Spiritual revalidation configuration
 */
export const revalidate = 3600; // 1 hour - aligned with spiritual cycles
export const dynamicParams = true;
export const dynamic = 'force-static';