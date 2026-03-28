// web/app/portfolio/layout.js
'use client';

import { SacredProvider } from '../../../core/contexts/spiritual-context';
import { PortfolioProvider } from '../../../core/contexts/portfolio-context';
import { EthicalValidationProvider } from '../../../core/contexts/ethical-context';
import { DimensionalScrollProvider } from '../../../core/contexts/scroll-context';

import { SpiritualHeader } from '../../../components/layout/sacred-header';
import { SpiritualFooter } from '../../../components/layout/spiritual-footer';
import { DimensionContainer } from '../../../components/layout/dimension-container';
import { ValueGrid } from '../../../components/layout/value-grid';

import { spiritualManifesto } from '../../../config/sacred';
import { portfolioConfig } from '../../../config/ventures';
import { ethicalRules } from '../../../config/ethical-rules';

/**
 * ENTERPRISE PORTFOLIO LAYOUT
 * Sacred Architecture for Venture Showcase System
 * 
 * @param {Object} props - Layout properties
 * @param {React.ReactNode} props.children - Portfolio pages
 * @returns {JSX.Element} Enterprise portfolio layout
 */
export default function PortfolioLayout({ children }) {
  // Spiritual Analytics Initialization
  const initializeSpiritualAnalytics = () => {
    if (typeof window !== 'undefined') {
      // Legacy Impact Tracking
      window.spiritualAnalytics = {
        portfolioViews: 0,
        ventureEngagements: 0,
        ethicalCompliance: 'ACTIVE',
        culturalContext: 'VALIDATED'
      };

      // Dimensional Scroll Performance
      window.performance.mark('portfolio-layout-init');
    }
  };

  // Ethical Content Validation
  const validatePortfolioContent = async () => {
    try {
      const ethicalScanner = await import('../../../core/services/validation/ethical-validator');
      return await ethicalScanner.validatePortfolioContent({
        complianceLevel: 'ENTERPRISE',
        culturalContext: 'GLOBAL',
        spiritualIntegrity: 'SACRED'
      });
    } catch (error) {
      console.error('Ethical validation failed:', error);
      return { valid: false, errors: ['Ethical validation system offline'] };
    }
  };

  // Venture Ecosystem Configuration
  const ventureEcosystemConfig = {
    // 10-Venture Portfolio Management
    maxVentures: 10,
    portfolioStructure: {
      categorization: 'DYNAMIC',
      tagging: 'AI_ENHANCED',
      featuredSystem: 'PRIORITY_WEIGHTED',
      archiveManagement: 'AUTOMATED'
    },
    
    // Display Modes Configuration
    displayModes: {
      grid: 'RESPONSIVE_ADAPTIVE',
      masonry: 'PERFORMANCE_OPTIMIZED',
      timeline: 'CHRONOLOGICAL_INTELLIGENT',
      category: 'AI_CLUSTERED',
      search: 'SEMANTIC_DISCOVERY'
    },

    // Case Study System
    caseStudyFramework: {
      challengeSolution: 'STRUCTURED_NARRATIVE',
      testimonials: 'VERIFIED_AUTHENTIC',
      impactMetrics: 'QUANTITATIVE_QUALITATIVE',
      technologyStack: 'COMPREHENSIVE_DISPLAY',
      awards: 'CONTEXTUAL_SHOWCASE'
    },

    // Interactive Elements
    interactivity: {
      modals: 'DIMENSIONAL_ANIMATED',
      galleries: 'HIGH_PERFORMANCE_LAZY',
      video: 'ADAPTIVE_STREAMING',
      comparisons: 'SMOOTH_TRANSITIONS',
      demos: 'IMMERSIVE_EXPERIENCE'
    }
  };

  // Spiritual Performance Optimization
  const performanceConfig = {
    spiritualLoading: 'GRADUAL_REVEAL',
    ethicalLazyLoading: 'CONTEXT_AWARE',
    dimensionalAnimations: 'OPTIMIZED_FRAMERATE',
    legacyCompatibility: 'PROGRESSIVE_ENHANCEMENT'
  };

  return (
    <SacredProvider
      manifesto={spiritualManifesto}
      complianceLevel="ENTERPRISE"
      onInit={initializeSpiritualAnalytics}
    >
      <EthicalValidationProvider
        rules={ethicalRules}
        validationLevel="STRICT"
        onValidate={validatePortfolioContent}
      >
        <DimensionalScrollProvider
          dimensions={4}
          performanceMode="OPTIMIZED"
          accessibilityFallback={true}
        >
          <PortfolioProvider
            config={ventureEcosystemConfig}
            performance={performanceConfig}
          >
            {/* Sacred Layout Architecture */}
            <DimensionContainer
              level={3}
              performance={performanceConfig}
            >
              {/* Spiritual Navigation Header */}
              <SpiritualHeader
                ventureCount={10}
                portfolioMode="DYNAMIC"
                ethicalCompliance="ACTIVE"
                onSacredNavigation={(path) => {
                  // Dimensional navigation handling
                  window.dimensionalNavigation?.transitionTo(path);
                }}
              />

              {/* Value-Based Grid System */}
              <ValueGrid
                columns={{ mobile: 1, tablet: 2, desktop: 3, wide: 4 }}
                spacing="sacred"
                alignment="spiritual"
              >
                {/* Portfolio Content with Ethical Guardrails */}
                <main 
                  id="portfolio-main"
                  className="sacred-portfolio-main"
                  data-ethical-validated="true"
                  data-cultural-context="global"
                  data-spiritual-integrity="maintained"
                >
                  {children}
                </main>
              </ValueGrid>

              {/* Legacy Footer with Spiritual Continuity */}
              <SpiritualFooter
                legacyMode="ACTIVE"
                culturalContext="AFROCENTRIC"
                spiritualContinuity={true}
                onLegacyEngagement={(action) => {
                  // Legacy building interactions
                  window.legacyTracker?.recordEngagement(action);
                }}
              />
            </DimensionContainer>

            {/* Enterprise Analytics Integration */}
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  // Spiritual Analytics Initialization
                  (function() {
                    ${initializeSpiritualAnalytics.toString()}
                    initializeSpiritualAnalytics();
                    
                    // Portfolio Performance Monitoring
                    window.portfolioMetrics = {
                      startTime: performance.now(),
                      ventureInteractions: 0,
                      caseStudyViews: 0,
                      ethicalValidations: 0
                    };

                    // Dimensional Scroll Integration
                    if (window.dimensionalScroll) {
                      window.dimensionalScroll.configurePortfolio({
                        parallaxDepth: 3,
                        temporalLayering: true,
                        spiritualReveal: 'gradual'
                      });
                    }

                    // Legacy Building Tracking
                    window.legacyTracker = {
                      recordEngagement: function(action) {
                        if (window.gtag) {
                          gtag('event', 'legacy_engagement', {
                            action: action,
                            venture_context: 'portfolio',
                            spiritual_integrity: 'maintained'
                          });
                        }
                      }
                    };
                  })();
                `
              }}
            />

            {/* Ethical Compliance Monitoring */}
            <script
              async
              src="/scripts/ethical-compliance-monitor.js"
              data-portfolio-mode="enterprise"
              onError={() => {
                console.warn('Ethical compliance monitor failed to load');
              }}
            />

            {/* Performance Optimization */}
            <link
              rel="preload"
              href="/assets/fonts/sacred-symbols.woff2"
              as="font"
              type="font/woff2"
              crossOrigin="anonymous"
            />
          </PortfolioProvider>
        </DimensionalScrollProvider>
      </EthicalValidationProvider>
    </SacredProvider>
  );
}

// Spiritual Metadata Configuration
export const metadata = {
  title: {
    default: 'Sacred Portfolio | Chereka Venture Ecosystem',
    template: '%s | Spiritual Technology Portfolio'
  },
  description: 'Enterprise-grade portfolio showcasing 10 ventures built with spiritual integrity, ethical AI, and dimensional user experiences. Featuring 42 portfolio system features with cultural context and legacy building.',
  keywords: [
    'spiritual technology',
    'ethical portfolio',
    'venture ecosystem',
    'dimensional design',
    'legacy building',
    'cultural context',
    'enterprise showcase'
  ],
  authors: [{ name: 'Chereka Spiritual Technology' }],
  creator: 'Chereka AI Branding Studio',
  publisher: 'Chereka Venture Ecosystem',
  
  // Spiritual Metadata Extensions
  spiritual: {
    integrity: 'sacred',
    compliance: 'enterprise',
    legacy: 'generational',
    cultural: 'afrocentric'
  },

  // Open Graph with Ethical Enhancements
  openGraph: {
    title: 'Chereka Sacred Portfolio',
    description: 'Venture showcase with spiritual integrity and ethical compliance',
    url: 'https://chereka.com/portfolio',
    siteName: 'Chereka Spiritual Technology',
    images: [
      {
        url: '/assets/sacred/portfolio-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Chereka Portfolio - Spiritual Technology Ventures',
        ethicalValidated: true,
        culturalAppropriate: true
      }
    ],
    locale: 'en_US',
    type: 'website',
  },

  // Twitter with Cultural Context
  twitter: {
    card: 'summary_large_image',
    title: 'Chereka Sacred Portfolio',
    description: 'Enterprise ventures built with spiritual technology principles',
    creator: '@chereka_tech',
    images: ['/assets/sacred/portfolio-twitter.jpg'],
  },

  // Enterprise Verification
  verification: {
    ethical: 'chereka-ethical-verification',
    spiritual: 'sacred-technology-covenant',
    venture: '10-portfolio-ecosystem'
  },

  // Robots with Ethical Guidelines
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
    ethicalGuidelines: 'follow-sacred-principles'
  },

  // Manifest with Spiritual Context
  manifest: '/manifest.json',
  themeColor: '#0A2F35',
  backgroundColor: '#FAF5E8',
};

// Performance Optimization Configuration
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  
  // Spiritual Theme Support
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF5E8' },
    { media: '(prefers-color-scheme: dark)', color: '#0A2F35' }
  ],
  
  // Dimensional Viewport Enhancements
  dimensionalSupport: true,
  spiritualCompatibility: 'enhanced'
};

// Generate Static Params for Enterprise Portfolio
export async function generateStaticParams() {
  const { getPortfolioVentures } = await import('../../../core/services/portfolio/portfolio-service');
  
  try {
    const ventures = await getPortfolioVentures({
      includeArchived: false,
      culturalContext: 'GLOBAL',
      ethicalValidation: 'STRICT'
    });

    return ventures.map((venture) => ({
      slug: venture.slug,
      category: venture.category,
      id: venture.id.toString()
    }));
  } catch (error) {
    console.error('Failed to generate static portfolio params:', error);
    return [];
  }
}

// Spiritual Performance Budget
export const performanceBudget = {
  spiritualLoading: '2.5s',
  ethicalValidation: '1s',
  dimensionalRender: '3s',
  ventureDisplay: '1.5s'
};

// Error Boundary Enhancement
export const errorBoundaryConfig = {
  spiritualFallback: true,
  ethicalRecovery: true,
  dimensionalGraceful: true
};

export default PortfolioLayout;