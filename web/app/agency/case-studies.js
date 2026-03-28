import { SacredContainer } from '@/components/layout/sacred-container';
import { EthicalGrid } from '@/components/layout/ethical-grid';
import { SpiritualReveal } from '@/components/philosophy/spiritual-reveal';
import { ValueCascade } from '@/components/philosophy/value-cascade';
import { CaseStudyModal } from '@/components/portfolio/case-study-modal';
import { ImpactMetrics } from '@/components/portfolio/impact-metrics';
import { AwardBadge } from '@/components/portfolio/award-badge';
import { ClientLogos } from '@/components/portfolio/client-logos';
import { TestimonialCarousel } from '@/components/portfolio/testimonial-carousel';
import { DimensionScroll } from '@/components/scroll/dimension-scroll';
import { useSpiritualTiming } from '@/core/hooks/use-spiritual-timing';
import { useEthicalValidation } from '@/core/hooks/use-ethical-validation';
import { portfolioService } from '@/core/services/portfolio/portfolio-service';
import { ethicalValidator } from '@/core/services/validation/ethical-validator';
import { spiritualAnalytics } from '@/core/services/analytics-dashboard';

/**
 * Enterprise Agency Case Studies Page
 * Demonstrates spiritual impact through real client transformations
 * Features dimensional storytelling with ethical validation
 */
export default function AgencyCaseStudies() {
  const { spiritualTiming, isSacredTime } = useSpiritualTiming();
  const { validateContent, ethicalScore } = useEthicalValidation();
  const { caseStudies, loading, error } = portfolioService.useCaseStudies();

  // Spiritual analytics tracking
  spiritualAnalytics.trackPageView('agency-case-studies');

  if (loading) {
    return (
      <SacredContainer>
        <SpiritualReveal>
          <div className="sacred-loading">
            <div className="spiritual-spinner" />
            <p>Loading sacred case studies with spiritual intention...</p>
          </div>
        </SpiritualReveal>
      </SacredContainer>
    );
  }

  if (error) {
    return (
      <SacredContainer>
        <div className="ethical-error">
          <h2>Sacred Content Temporarily Unavailable</h2>
          <p>Our spiritual servers are meditating. Please try again during sacred hours.</p>
        </div>
      </SacredContainer>
    );
  }

  const validatedCaseStudies = caseStudies.filter(study => 
    validateContent(study).isEthical && study.ethicalScore >= 80
  );

  return (
    <SacredContainer>
      {/* Dimensional Scroll Experience */}
      <DimensionScroll
        depth={4}
        parallaxIntensity={0.3}
        spiritualMode={isSacredTime}
      >
        
        {/* Hero Section with Spiritual Revelation */}
        <section className="case-studies-hero">
          <SpiritualReveal delay={200}>
            <h1 className="sacred-heading">
              Sacred Transformations
              <span className="ethical-badge">Ethically Validated</span>
            </h1>
          </SpiritualReveal>
          
          <SpiritualReveal delay={400}>
            <p className="spiritual-subheading">
              Witness the spiritual impact of brands transformed through truth, 
              discipline, and faith. Each case study carries our sacred promise.
            </p>
          </SpiritualReveal>

          {/* Ethical Validation Display */}
          <div className="ethical-validation-display">
            <div className="validation-score">
              <span className="score-value">{ethicalScore}%</span>
              <span className="score-label">Ethical Alignment</span>
            </div>
            <div className="spiritual-metrics">
              <span className="metric">✓ Sacred Compliant</span>
              <span className="metric">✓ Legacy Verified</span>
              <span className="metric">✓ Cultural Sensitive</span>
            </div>
          </div>
        </section>

        {/* Client Legacy Showcase */}
        <section className="legacy-showcase">
          <SpiritualReveal delay={600}>
            <h2 className="section-title">Trusted by Spiritual Pioneers</h2>
          </SpiritualReveal>
          
          <ClientLogos 
            clients={validatedCaseStudies.map(study => study.client)}
            spiritualFilter={true}
          />
        </section>

        {/* Case Studies Grid with Dimensional Layout */}
        <section className="case-studies-grid-section">
          <ValueCascade>
            <h2 className="section-title">Sacred Case Studies</h2>
            <p className="section-description">
              Each project embodies our three pillars: Truth in messaging, 
              Discipline in execution, Faith in impact.
            </p>
          </ValueCascade>

          <EthicalGrid columns={3} gap="spacious">
            {validatedCaseStudies.map((study, index) => (
              <CaseStudyCard
                key={study.id}
                study={study}
                index={index}
                spiritualTiming={spiritualTiming}
              />
            ))}
          </EthicalGrid>
        </section>

        {/* Impact Metrics Section */}
        <section className="impact-section">
          <SpiritualReveal>
            <h2 className="section-title">Spiritual Impact Measured</h2>
          </SpiritualReveal>
          
          <ImpactMetrics 
            studies={validatedCaseStudies}
            showSpiritualGrowth={true}
          />
        </section>

        {/* Client Testimonials with Sacred Validation */}
        <section className="testimonials-section">
          <SpiritualReveal>
            <h2 className="section-title">Sacred Client Voices</h2>
          </SpiritualReveal>
          
          <TestimonialCarousel
            testimonials={validatedCaseStudies
              .filter(study => study.testimonial?.ethicallyApproved)
              .map(study => study.testimonial)
            }
            autoScroll={false}
            spiritualMode={true}
          />
        </section>

      </DimensionScroll>
    </SacredContainer>
  );
}

/**
 * Individual Case Study Card with Spiritual Enhancements
 */
function CaseStudyCard({ study, index, spiritualTiming }) {
  const [showModal, setShowModal] = useState(false);
  const { validateVisuals } = useEthicalValidation();

  const handleCardClick = () => {
    // Spiritual analytics tracking
    spiritualAnalytics.trackCaseStudyView(study.id);
    
    if (validateVisuals(study.visuals).isAppropriate) {
      setShowModal(true);
    }
  };

  return (
    <>
      <SpiritualReveal delay={index * 100} threshold={0.1}>
        <article 
          className={`case-study-card ${study.legacyLevel}`}
          onClick={handleCardClick}
          role="button"
          tabIndex={0}
        >
          {/* Sacred Visual Container */}
          <div className="card-visual">
            <img 
              src={study.featuredImage} 
              alt={study.title}
              className="sacred-image"
              loading="lazy"
            />
            
            {/* Ethical Badges */}
            <div className="ethical-badges">
              {study.awards?.map(award => (
                <AwardBadge 
                  key={award.id}
                  award={award}
                  size="small"
                />
              ))}
              {study.legacyLevel === 'generational' && (
                <span className="legacy-badge">Generational Impact</span>
              )}
            </div>

            {/* Spiritual Overlay */}
            <div className="spiritual-overlay">
              <div className="pillar-indicators">
                {study.pillars.map(pillar => (
                  <span key={pillar} className={`pillar ${pillar}`}>
                    {pillar}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Content with Sacred Typography */}
          <div className="card-content">
            <h3 className="card-title">{study.title}</h3>
            <p className="card-client">{study.client.name}</p>
            <p className="card-excerpt">{study.excerpt}</p>
            
            {/* Impact Metrics Preview */}
            <div className="impact-preview">
              <div className="metric">
                <span className="value">{study.impactScore}%</span>
                <span className="label">Spiritual Impact</span>
              </div>
              <div className="metric">
                <span className="value">{study.legacyScore}</span>
                <span className="label">Legacy Score</span>
              </div>
            </div>

            {/* Sacred CTA */}
            <button className="sacred-cta">
              Explore Sacred Journey
              <span className="cta-arrow">↗</span>
            </button>
          </div>
        </article>
      </SpiritualReveal>

      {/* Modal for Detailed View */}
      {showModal && (
        <CaseStudyModal
          study={study}
          onClose={() => setShowModal(false)}
          spiritualTiming={spiritualTiming}
        />
      )}
    </>
  );
}

/**
 * Spiritual Performance Optimization
 */
export async function generateMetadata() {
  const spiritualManifesto = await import('@/config/sacred.js');
  
  return {
    title: 'Sacred Case Studies - Chereka Agency',
    description: 'Ethically validated brand transformations demonstrating spiritual impact through truth, discipline, and faith.',
    keywords: ['spiritual case studies', 'ethical branding', 'legacy projects', 'sacred transformations'],
    authors: [{ name: 'Chereka Spiritual Team' }],
    
    // Spiritual Open Graph
    openGraph: {
      title: 'Sacred Case Studies - Spiritual Brand Transformations',
      description: 'Witness ethically validated brand journeys with measurable spiritual impact.',
      type: 'website',
      locale: 'en_US',
      siteName: 'Chereka Platform',
      images: [
        {
          url: '/sacred-og-case-studies.jpg',
          width: 1200,
          height: 630,
          alt: 'Chereka Sacred Case Studies - Spiritual Impact Visualization'
        }
      ],
    },
    
    // Sacred Twitter Card
    twitter: {
      card: 'summary_large_image',
      title: 'Sacred Case Studies - Chereka Agency',
      description: 'Ethically validated brand transformations with spiritual impact measurement.',
      creator: '@chereka_spiritual',
      images: ['/sacred-twitter-case-studies.jpg'],
    },
    
    // Spiritual Manifesto Integration
    manifest: '/spiritual-manifesto.json',
    
    // Ethical Verification
    verification: {
      ethical: 'chereka-sacred-verification',
      spiritual: spiritualManifesto.verificationToken,
    },
  };
}

/**
 * Static Generation with Spiritual Validation
 */
export async function generateStaticParams() {
  const studies = await portfolioService.getStaticCaseStudies();
  
  // Ethical filtering during build
  const validatedStudies = studies.filter(study => 
    ethicalValidator.validateCaseStudy(study).isApproved
  );

  return validatedStudies.map((study) => ({
    slug: study.slug,
    category: study.category,
  }));
}

/**
 * Performance Optimization Configuration
 */
export const dynamic = 'force-static';
export const revalidate = 3600; // 1 hour - sacred timing alignment
export const dynamicParams = false;

// Spiritual Error Boundary
export const ErrorBoundary = ({ error }) => (
  <SacredContainer>
    <div className="spiritual-error">
      <h2>Sacred Content Encountered Spiritual Resistance</h2>
      <p>Our ethical AI is purifying the energy. Please meditate and try again.</p>
      <button 
        className="sacred-retry"
        onClick={() => window.location.reload()}
      >
        Reconnect with Spiritual Source
      </button>
    </div>
  </SacredContainer>
);

// Loading Spiritual Component
export const Loading = () => (
  <SacredContainer>
    <div className="sacred-loading-state">
      <div className="spiritual-animation">
        <div className="pillar truth"></div>
        <div className="pillar discipline"></div>
        <div className="pillar faith"></div>
      </div>
      <p>Loading sacred case studies with spiritual intention...</p>
    </div>
  </SacredContainer>
);