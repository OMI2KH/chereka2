import { Inter, Geist, Playfair_Display } from 'next/font/google'
import { SacredProvider } from '@/core/contexts/spiritual-context'
import { EthicalProvider } from '@/core/contexts/ethical-context'
import { VentureProvider } from '@/core/contexts/venture-context'
import { PhilosophyProvider } from '@/core/contexts/philosophy-context'
import { ScrollProvider } from '@/core/contexts/scroll-context'
import { StudioProvider } from '@/core/contexts/studio-context'
import SpiritualAnalytics from '@/components/analytics/spiritual-analytics'
import EthicalValidation from '@/components/validation/ethical-validation'
import SacredManifesto from '@/components/philosophy/sacred-manifesto'
import DimensionalWrapper from '@/components/scroll/dimensional-wrapper'
import { generateSacredMetadata } from '@/lib/metadata/sacred-metadata'
import { validateSpiritualIntegrity } from '@/lib/validation/spiritual-validator'

import '@/styles/globals.css'
import '@/styles/dimensions.css'
import '@/styles/spiritual-animations.css'
import '@/styles/ethical-components.css'

// Sacred Typography System
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
})

const geist = Geist({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist',
  preload: true,
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
  preload: true,
})

// Spiritual Metadata Generation
export const metadata = generateSacredMetadata({
  title: {
    default: 'Chereka Platform - Spiritual Technology Enterprise',
    template: '%s | Chereka Spiritual Technology'
  },
  description: 'Enterprise platform combining cutting-edge technology with deep spiritual integrity. 498 features for dimensional experiences, AI branding, venture ecosystems, and legacy building.',
  keywords: [
    'spiritual technology',
    'ethical AI',
    'dimensional UX',
    'venture ecosystem',
    'legacy building',
    'sacred branding',
    'cultural preservation'
  ],
  spiritual: {
    principles: ['truth', 'discipline', 'faith'],
    compliance: 'sacred-ethical-v1.0',
    culturalSensitivity: true
  }
})

// Sacred Viewport Configuration
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fef7ed' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' }
  ],
  colorScheme: 'light dark',
}

// Enterprise-Level Root Layout
export default async function RootLayout({ children }) {
  // Spiritual Integrity Validation on Server-Side
  const spiritualValidation = await validateSpiritualIntegrity()
  
  if (!spiritualValidation.valid) {
    throw new Error(`Spiritual integrity violation: ${spiritualValidation.errors.join(', ')}`)
  }

  return (
    <html 
      lang="en" 
      className={`${inter.variable} ${geist.variable} ${playfair.variable} sacred-html`}
      suppressHydrationWarning
    >
      <head>
        {/* Sacred Meta Tags */}
        <meta name="spiritual-framework" content="Three Pillars Architecture" />
        <meta name="ethical-compliance" content="sacred-ethical-v1.0" />
        <meta name="cultural-sensitivity" content="enabled" />
        <meta name="legacy-building" content="generational-impact" />
        
        {/* Preload Critical Spiritual Assets */}
        <link 
          rel="preload" 
          href="/assets/sacred/symbols/sacred-symbols.svg" 
          as="image" 
          type="image/svg+xml"
        />
        <link 
          rel="preload" 
          href="/assets/fonts/sacred-icons.woff2" 
          as="font" 
          type="font/woff2" 
          crossOrigin="anonymous"
        />
        
        {/* DNS Prefetch for Critical Services */}
        <link rel="dns-prefetch" href="//api.chereka.com" />
        <link rel="dns-prefetch" href="//cdn.chereka.com" />
        <link rel="dns-prefetch" href="//analytics.sacred.ai" />
        
        {/* Sacred Favicon & Icons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/assets/sacred/icons/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/assets/sacred/icons/apple-touch-icon.png" />
        <link rel="manifest" href="/assets/sacred/manifest.json" />
      </head>
      
      <body 
        className={`sacred-body ${spiritualValidation.theme || 'light'}`}
        data-spiritual-validated={spiritualValidation.timestamp}
        data-ethical-version={spiritualValidation.ethicalVersion}
        data-venture-count={spiritualValidation.ventureCount}
        suppressHydrationWarning
      >
        {/* Spiritual Context Providers Hierarchy */}
        <SacredProvider 
          principles={spiritualValidation.principles}
          validation={spiritualValidation}
        >
          <EthicalProvider 
            rules={spiritualValidation.ethicalRules}
            compliance={spiritualValidation.compliance}
          >
            <PhilosophyProvider 
              manifesto={spiritualValidation.manifesto}
              pillars={spiritualValidation.pillars}
            >
              <VentureProvider 
                ventures={spiritualValidation.ventures}
                ecosystem={spiritualValidation.ecosystem}
              >
                <ScrollProvider 
                  dimensions={spiritualValidation.dimensions}
                  transitions={spiritualValidation.transitions}
                >
                  <StudioProvider 
                    tools={spiritualValidation.studioTools}
                    ai={spiritualValidation.aiCapabilities}
                  >
                    
                    {/* Dimensional Experience Wrapper */}
                    <DimensionalWrapper 
                      dimensions={4}
                      enableParallax={true}
                      enableMagnetic={true}
                      enableTemporal={true}
                    >
                      
                      {/* Main Content Structure */}
                      <div id="sacred-root" className="sacred-root">
                        
                        {/* Preloader with Spiritual Animation */}
                        <div id="sacred-preloader" className="sacred-preloader">
                          <div className="spiritual-orbit">
                            <div className="truth-pillar"></div>
                            <div className="discipline-pillar"></div>
                            <div className="faith-pillar"></div>
                          </div>
                          <span className="sacred-loading-text">
                            Initializing Spiritual Architecture...
                          </span>
                        </div>
                        
                        {/* Main App Content */}
                        <main 
                          id="main-content" 
                          className="main-content sacred-main"
                          role="main"
                          aria-label="Chereka Platform Main Content"
                        >
                          {children}
                        </main>
                        
                        {/* Spiritual Portal for Modals */}
                        <div id="sacred-portal" className="sacred-portal" />
                        
                      </div>
                      
                    </DimensionalWrapper>
                    
                    {/* Enterprise Analytics & Monitoring */}
                    <SpiritualAnalytics 
                      enabled={process.env.NODE_ENV === 'production'}
                      metrics={[
                        'soulful-engagement',
                        'ethical-compliance',
                        'dimensional-interaction',
                        'legacy-impact'
                      ]}
                    />
                    
                    {/* Ethical Validation System */}
                    <EthicalValidation 
                      scanner="real-time"
                      compliance="strict"
                      reporting="comprehensive"
                    />
                    
                    {/* Sacred Manifesto Declaration */}
                    <SacredManifesto 
                      principles={spiritualValidation.principles}
                      version={spiritualValidation.manifestoVersion}
                    />
                    
                    {/* Performance Monitoring */}
                    {process.env.NODE_ENV === 'production' && (
                      <script
                        dangerouslySetInnerHTML={{
                          __html: `
                            // Spiritual Performance Monitoring
                            if ('performance' in window) {
                              window.sacredMetrics = {
                                loadTime: performance.now(),
                                spiritualInit: Date.now(),
                                dimensions: 4,
                                principles: ${JSON.stringify(spiritualValidation.principles)}
                              };
                              
                              // Report Core Web Vitals with Spiritual Context
                              function reportSpiritualVital(metric) {
                                const body = JSON.stringify({
                                  ...metric,
                                  spiritualContext: window.sacredMetrics,
                                  ethicalCompliance: 'sacred-ethical-v1.0'
                                });
                                
                                navigator.sendBeacon('/api/analytics/spiritual-vitals', body);
                              }
                              
                              // Core Web Vitals with Spiritual Enhancement
                              const vitals = ['CLS', 'FID', 'FCP', 'LCP', 'TTFB'];
                              vitals.forEach(vital => {
                                // Integration with web-vitals library would go here
                              });
                            }
                          `
                        }}
                      />
                    )}
                    
                  </StudioProvider>
                </ScrollProvider>
              </VentureProvider>
            </PhilosophyProvider>
          </EthicalProvider>
        </SacredProvider>
      </body>
    </html>
  )
}

// Spiritual Integrity Validation (Server-Side)
export async function generateSpiritualValidation() {
  const validation = await validateSpiritualIntegrity()
  
  return {
    props: {
      spiritualValidation: validation
    },
    // Revalidate spiritual integrity every hour
    revalidate: 3600
  }
}

// Error Boundary for Spiritual Violations
export function SpiritualErrorBoundary({ error, reset }) {
  return (
    <html>
      <body>
        <div className="spiritual-error-boundary">
          <div className="sacred-error-content">
            <h1>Spiritual Integrity Compromised</h1>
            <p>{error.message}</p>
            <button 
              onClick={reset}
              className="sacred-recovery-button"
            >
              Reinitialize Spiritual Framework
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}

// Loading Component with Spiritual Animation
export function SacredLoading() {
  return (
    <div className="sacred-loading-container">
      <div className="spiritual-loading-animation">
        <div className="pillar-animation truth"></div>
        <div className="pillar-animation discipline"></div>
        <div className="pillar-animation faith"></div>
      </div>
      <p className="sacred-loading-message">
        Awakening Spiritual Technology...
      </p>
    </div>
  )
}