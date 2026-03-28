// web/app/studio/layout.js
'use client';

import { SacredProvider } from '../../../core/contexts/spiritual-context';
import { StudioProvider } from '../../../core/contexts/studio-context';
import { EthicalProvider } from '../../../core/contexts/ethical-context';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import SacredHeader from '../../../components/layout/sacred-header';
import SpiritualFooter from '../../../components/layout/spiritual-footer';
import EthicalToast from '../../../components/ui/feedback/ethical-toast';
import SpiritualLoading from '../../../components/ui/feedback/spiritual-loading';
import { spiritualManifesto } from '../../../config/sacred';

/**
 * ENTERPRISE STUDIO LAYOUT
 * AI Branding Studio Master Layout with Spiritual Architecture
 * Supports: Logo Generation, Color Harmony, Mockup System, Brand Strategy
 */

// Spiritual Metadata Configuration
export const metadata = {
  title: {
    default: 'Chereka AI Branding Studio | Sacred Design Technology',
    template: '%s | Chereka Studio'
  },
  description: 'Enterprise AI branding studio with spiritual integrity. Generate logos, color palettes, mockups, and brand strategies with ethical AI guardrails.',
  keywords: [
    'AI branding', 'ethical logo design', 'spiritual color harmony', 
    'cultural mockups', 'enterprise brand strategy', 'sacred design'
  ],
  authors: [{ name: 'Chereka Spiritual Technology' }],
  creator: 'Chereka AI Studio',
  publisher: 'Chereka Enterprise',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://studio.chereka.com'),
  alternates: {
    canonical: '/studio',
    languages: {
      'en-US': '/en/studio',
      'am-ET': '/am/studio',
    },
  },
  openGraph: {
    title: 'Chereka AI Branding Studio',
    description: 'Spiritual AI-powered branding with ethical guardrails',
    url: 'https://chereka.com/studio',
    siteName: 'Chereka Studio',
    images: [
      {
        url: '/og-studio.jpg',
        width: 1200,
        height: 630,
        alt: 'Chereka AI Branding Studio - Sacred Design Technology',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chereka AI Branding Studio',
    description: 'Spiritual AI-powered branding with ethical guardrails',
    creator: '@chereka',
    images: ['/twitter-studio.jpg'],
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
};

/**
 * Spiritual Studio Layout Component
 * Enterprise-grade layout with dimensional navigation and ethical validation
 */
export default function StudioLayout({ children }) {
  return (
    <html lang="en" data-spiritual-theme="sacred" data-studio-version="2.0.0">
      <head>
        <SpiritualMeta />
        <SacredScripts />
        <StudioStyles />
      </head>
      <body data-studio-mode="enterprise" data-ethical-ai="enabled">
        <SacredProviders>
          <StudioArchitecture>
            <StudioNavigation />
            <StudioMainContent>
              {children}
            </StudioMainContent>
            <StudioTools />
            <EthicalCompliance />
          </StudioArchitecture>
        </SacredProviders>
        <StudioAnalytics />
      </body>
    </html>
  );
}

/**
 * Spiritual Meta Tags with Cultural Context
 */
function SpiritualMeta() {
  return (
    <>
      <meta name="spiritual-technology" content="Chereka AI Studio" />
      <meta name="ethical-ai-version" content="2.0.0" />
      <meta name="cultural-context" content="global-african-centered" />
      <meta name="sacred-geometry" content="enabled" />
      <meta name="dimensional-ux" content="4d-scroll-enabled" />
      <link rel="preconnect" href="https://ai.chereka.com" />
      <link rel="dns-prefetch" href="https://storage.chereka.com" />
      <link
        rel="preload"
        href="/assets/fonts/sacred-sans.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
    </>
  );
}

/**
 * Sacred Scripts with Ethical AI Loading
 */
function SacredScripts() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: 'Chereka AI Branding Studio',
            description: 'Spiritual AI-powered branding studio with ethical guardrails',
            provider: {
              '@type': 'Organization',
              name: 'Chereka',
              description: 'Spiritual Technology Enterprise'
            },
            offers: {
              '@type': 'Service',
              name: 'AI Branding Services'
            }
          })
        }}
      />
      <script
        src="/lib/ai/ethical-filter.js"
        strategy="beforeInteractive"
      />
      <script
        src="/lib/ai/color-kit.js"
        strategy="beforeInteractive"
      />
    </>
  );
}

/**
 * Studio-Specific Styles with Spiritual Themes
 */
function StudioStyles() {
  return (
    <>
      <style jsx global>{`
        :root {
          --studio-primary: var(--sacred-gold);
          --studio-secondary: var(--sacred-blue);
          --studio-accent: var(--sacred-green);
          --studio-background: var(--sacred-white);
          --studio-foreground: var(--sacred-black);
        }
        
        [data-studio-mode="enterprise"] {
          --ai-border-radius: 12px;
          --tool-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
          --transition-spiritual: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .studio-gradient {
          background: linear-gradient(
            135deg,
            var(--studio-primary) 0%,
            var(--studio-secondary) 50%,
            var(--studio-accent) 100%
          );
        }
      `}</style>
      <link rel="stylesheet" href="/styles/ethical-components.css" />
      <link rel="stylesheet" href="/styles/spiritual-animations.css" />
      <link rel="stylesheet" href="/styles/dimensions.css" />
    </>
  );
}

/**
 * Master Provider Stack for Studio Ecosystem
 */
function SacredProviders({ children }) {
  const { spiritualCycle, isSacredTime } = useSpiritualTiming();
  const { ethicalReady, complianceStatus } = useEthicalValidation();

  return (
    <EthicalProvider 
      config={{
        scannerLevel: 'ENTERPRISE',
        culturalContext: 'GLOBAL_AFRICAN',
        complianceMode: 'STRICT'
      }}
    >
      <SacredProvider
        cycle={spiritualCycle}
        sacredTime={isSacredTime}
        manifesto={spiritualManifesto}
      >
        <StudioProvider
          features={[
            'LOGO_GENERATION',
            'COLOR_HARMONY', 
            'MOCKUP_SYSTEM',
            'BRAND_STRATEGY',
            'CULTURAL_CONTEXT',
            'ETHICAL_VALIDATION'
          ]}
          mode="ENTERPRISE"
        >
          <StudioErrorBoundary>
            {ethicalReady && complianceStatus === 'COMPLIANT' ? (
              children
            ) : (
              <SpiritualLoading 
                message="Initializing Sacred AI Systems..."
                type="studio"
              />
            )}
          </StudioErrorBoundary>
        </StudioProvider>
      </SacredProvider>
    </EthicalProvider>
  );
}

/**
 * Studio Architecture with Dimensional Navigation
 */
function StudioArchitecture({ children }) {
  return (
    <div className="studio-architecture" data-dimensional="enabled">
      <div className="studio-grid" data-columns="4">
        <div className="studio-sidebar" data-role="tools">
          <ToolNavigation />
        </div>
        <div className="studio-main" data-role="workspace">
          <StudioWorkspace>
            {children}
          </StudioWorkspace>
        </div>
        <div className="studio-preview" data-role="preview">
          <LivePreview />
        </div>
        <div className="studio-properties" data-role="properties">
          <PropertyPanel />
        </div>
      </div>
    </div>
  );
}

/**
 * Studio Navigation with Spiritual Context
 */
function StudioNavigation() {
  return (
    <SacredHeader 
      mode="studio"
      features={[
        {
          name: 'Logo Generator',
          path: '/studio/logo',
          icon: 'sacred-symbol',
          description: 'AI-powered logo design with spiritual symbolism'
        },
        {
          name: 'Color Harmony',
          path: '/studio/colors', 
          icon: 'palette',
          description: 'Cultural color palettes with emotional intelligence'
        },
        {
          name: 'Mockup System',
          path: '/studio/mockups',
          icon: 'template',
          description: '100+ ethical templates with cultural context'
        },
        {
          name: 'Brand Strategy',
          path: '/studio/strategy',
          icon: 'strategy',
          description: 'AI brand audit and legacy planning'
        }
      ]}
    />
  );
}

/**
 * Main Content Area with Studio Tools
 */
function StudioMainContent({ children }) {
  return (
    <main className="studio-main-content" id="studio-main">
      <div className="studio-container" data-layout="enterprise">
        <StudioToolbar />
        <div className="studio-content-area">
          <AICanvas>
            {children}
          </AICanvas>
        </div>
      </div>
    </main>
  );
}

/**
 * AI Canvas for Generative Workspace
 */
function AICanvas({ children }) {
  return (
    <div className="ai-canvas" data-ai-mode="generative">
      <div className="canvas-background" data-pattern="sacred-geometry" />
      <div className="canvas-content">
        <EthicalAIGuard>
          {children}
        </EthicalAIGuard>
      </div>
      <CanvasControls />
    </div>
  );
}

/**
 * Ethical AI Guard for Content Generation
 */
function EthicalAIGuard({ children }) {
  const { validateContent, culturalCheck } = useEthicalValidation();

  return (
    <div 
      className="ethical-guard" 
      data-validation-level="enterprise"
      onInput={(e) => validateContent(e.target.value)}
    >
      <div className="ethical-overlay" data-scanning="continuous" />
      {children}
    </div>
  );
}

/**
 * Studio Tools Panel
 */
function StudioTools() {
  return (
    <aside className="studio-tools-panel" data-position="right">
      <ToolSection title="Logo Tools">
        <SymbolLibrary />
        <TypographySystem />
        <LayoutTools />
      </ToolSection>
      
      <ToolSection title="Color System">
        <PaletteGenerator />
        <HarmonyTools />
        <ContrastChecker />
      </ToolSection>
      
      <ToolSection title="Mockup Engine">
        <TemplateLibrary />
        <DevicePreview />
        <ExportSettings />
      </ToolSection>
    </aside>
  );
}

/**
 * Ethical Compliance Monitor
 */
function EthicalCompliance() {
  return (
    <div className="ethical-compliance-monitor" data-visible="always">
      <div className="compliance-status" data-status="monitoring">
        <span className="status-indicator" />
        <span className="status-text">Ethical AI Active</span>
      </div>
      <div className="cultural-context" data-region="auto-detected">
        Cultural Sensitivity: Enabled
      </div>
    </div>
  );
}

/**
 * Studio Analytics with Spiritual Metrics
 */
function StudioAnalytics() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.studioAnalytics = {
              track: function(event, data) {
                if (typeof gtag !== 'undefined') {
                  gtag('event', event, {
                    ...data,
                    spiritual_context: 'studio',
                    ethical_ai: 'enabled'
                  });
                }
              }
            };
            
            // Track studio session start
            studioAnalytics.track('studio_session_start', {
              tools_loaded: ['logo', 'color', 'mockup', 'strategy'],
              ethical_mode: 'enterprise'
            });
          `
        }}
      />
    </>
  );
}

/**
 * Error Boundary for Studio Operations
 */
class StudioErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      errorInfo: errorInfo
    });
    
    // Log to spiritual analytics
    if (window.studioAnalytics) {
      window.studioAnalytics.track('studio_error', {
        error: error.message,
        component: errorInfo.componentStack
      });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="studio-error-fallback">
          <div className="error-content">
            <div className="error-icon">⚡</div>
            <h3>Sacred System Realignment</h3>
            <p>Our spiritual AI is recalibrating. Please refresh to continue.</p>
            <button 
              onClick={() => window.location.reload()}
              className="sacred-button"
            >
              Reinitialize Studio
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Static generation configuration
export const dynamic = 'force-static';
export const revalidate = 3600; // 1 hour
export const dynamicParams = true;
export const runtime = 'nodejs';
export const preferredRegion = 'auto';

// Studio-specific performance optimizations
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' }
  ],
};

// Generate static params for studio routes
export async function generateStaticParams() {
  return [
    { tool: 'logo' },
    { tool: 'colors' },
    { tool: 'mockups' },
    { tool: 'strategy' }
  ];
}

// Generate metadata for SEO
export async function generateMetadata({ params }) {
  const tool = params.tool;
  
  const toolMetadata = {
    logo: {
      title: 'AI Logo Generator | Spiritual Symbolism',
      description: 'Generate ethical logos with AI-powered spiritual symbolism and cultural context'
    },
    colors: {
      title: 'Color Harmony Engine | Cultural Palettes', 
      description: 'Create culturally appropriate color palettes with emotional intelligence and accessibility'
    },
    mockups: {
      title: 'Mockup Generator | 100+ Templates',
      description: 'Generate professional mockups with 100+ ethical templates and cultural adaptations'
    },
    strategy: {
      title: 'Brand Strategy AI | Legacy Planning',
      description: 'Develop spiritual brand strategies with AI-powered audits and legacy building tools'
    }
  };
  
  return toolMetadata[tool] || toolMetadata.logo;
}