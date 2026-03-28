// app/error.js - Enterprise Spiritual Error Handling
'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import SacredHeader from '@/components/layout/sacred-header';
import SpiritualFooter from '@/components/layout/spiritual-footer';
import EthicalDialog from '@/components/ui/modals/ethical-dialog';
import SpiritualLoading from '@/components/ui/feedback/spiritual-loading';
import ValueMessage from '@/components/ui/feedback/value-message';
import { useSpiritualTiming } from '@/core/hooks/use-spiritual-timing';
import { useEthicalValidation } from '@/core/hooks/use-ethical-validation';
import { logSpiritualError } from '@/core/services/validation/spiritual-guard';

/**
 * ENTERPRISE ERROR BOUNDARY COMPONENT
 * Spiritual Technology Error Recovery System
 * 
 * Features Integrated:
 * - Sacred Validation System
 * - Spiritual Analytics
 * - Dimensional UX Recovery
 * - Ethical Error Messaging
 * - Legacy Error Tracking
 */

export default function GlobalError({ error, reset }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { getSacredTiming } = useSpiritualTiming();
  const { validateErrorContext } = useEthicalValidation();

  // Extract error context for spiritual analysis
  const errorContext = {
    timestamp: new Date().toISOString(),
    spiritualTiming: getSacredTiming(),
    path: searchParams.get('path') || 'unknown',
    venture: searchParams.get('venture') || 'core',
    feature: searchParams.get('feature') || 'unknown',
    userRole: searchParams.get('role') || 'guest',
    dimensionalContext: searchParams.get('dimension') || '2d'
  };

  useEffect(() => {
    // Log error with spiritual context analysis
    const spiritualErrorData = {
      error: {
        message: error.message,
        stack: error.stack,
        name: error.name
      },
      context: errorContext,
      user: {
        agent: typeof window !== 'undefined' ? navigator.userAgent : 'server',
        locale: typeof window !== 'undefined' ? navigator.language : 'en',
        timezone: typeof window !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : 'UTC'
      },
      system: {
        memory: typeof window !== 'undefined' ? performance.memory : null,
        connection: typeof window !== 'undefined' ? navigator.connection : null
      }
    };

    // Send to spiritual analytics and error tracking
    logSpiritualError(spiritualErrorData);
    
    // Validate error for ethical compliance
    validateErrorContext(spiritualErrorData)
      .then(validation => {
        if (!validation.isEthical) {
          console.warn('Non-ethical error context detected:', validation.issues);
        }
      })
      .catch(validationError => {
        console.error('Error validation failed:', validationError);
      });

  }, [error, errorContext, validateErrorContext]);

  // Categorize error types for spiritual response
  const getErrorCategory = () => {
    const message = error.message.toLowerCase();
    
    if (message.includes('network') || message.includes('fetch')) {
      return 'connection';
    } else if (message.includes('authentication') || message.includes('auth')) {
      return 'spiritual_auth';
    } else if (message.includes('validation') || message.includes('ethical')) {
      return 'ethical_validation';
    } else if (message.includes('dimensional') || message.includes('scroll')) {
      return 'dimensional_ux';
    } else if (message.includes('venture') || message.includes('portfolio')) {
      return 'venture_ecosystem';
    } else if (message.includes('branding') || message.includes('logo')) {
      return 'ai_branding';
    } else if (message.includes('payment') || message.includes('currency')) {
      return 'commerce_system';
    } else {
      return 'unknown';
    }
  };

  // Get spiritual guidance based on error type
  const getSpiritualGuidance = (category) => {
    const guidance = {
      connection: {
        title: "Sacred Connection Interrupted",
        message: "The spiritual connection to our servers has been momentarily disrupted. This often happens when universal energies are realigning.",
        affirmation: "I am connected to infinite possibilities through faith and technology.",
        action: "Reconnect with intention",
        pillar: "Faith"
      },
      spiritual_auth: {
        title: "Sacred Access Reflection",
        message: "Your spiritual access requires realignment. This is an opportunity to reaffirm your connection to the platform's purpose.",
        affirmation: "My access is granted through righteous intention and ethical alignment.",
        action: "Realign with purpose",
        pillar: "Discipline"
      },
      ethical_validation: {
        title: "Ethical Boundary Encountered",
        message: "The system has encountered content that requires spiritual review. This protects the integrity of our sacred community.",
        affirmation: "I honor boundaries that protect collective spiritual growth.",
        action: "Continue with awareness",
        pillar: "Truth"
      },
      dimensional_ux: {
        title: "Dimensional Experience Adjusting",
        message: "The multi-dimensional interface is calibrating to your spiritual frequency. Higher consciousness requires precise alignment.",
        affirmation: "I flow gracefully through dimensions of experience and understanding.",
        action: "Recalibrate journey",
        pillar: "Faith"
      },
      venture_ecosystem: {
        title: "Venture Synergy Realigning",
        message: "The interconnected venture system is optimizing spiritual and resource flows. This temporary pause enhances future abundance.",
        affirmation: "My ventures align in divine timing and sacred geometry.",
        action: "Realign ventures",
        pillar: "Discipline"
      },
      ai_branding: {
        title: "Creative Spirit Recalibrating",
        message: "The AI branding studio is deepening its spiritual connection to serve your legacy-building journey more profoundly.",
        affirmation: "My brand expresses my highest truth and spiritual purpose.",
        action: "Renew creative flow",
        pillar: "Truth"
      },
      commerce_system: {
        title: "Abundance Flow Adjusting",
        message: "The financial energy flow is being spiritually optimized to ensure ethical exchange and meaningful transactions.",
        affirmation: "My transactions honor value and create positive impact.",
        action: "Realign abundance",
        pillar: "Faith"
      },
      unknown: {
        title: "Sacred Mystery Unfolding",
        message: "A spiritual teaching is being revealed through this experience. Trust the journey of growth and understanding.",
        affirmation: "I embrace mysteries as opportunities for spiritual expansion.",
        action: "Trust the journey",
        pillar: "Truth"
      }
    };

    return guidance[category] || guidance.unknown;
  };

  const errorCategory = getErrorCategory();
  const guidance = getSpiritualGuidance(errorCategory);

  // Handle error recovery with spiritual intention
  const handleSacredRecovery = async () => {
    try {
      // Add spiritual timing for recovery
      await new Promise(resolve => 
        setTimeout(resolve, getSacredTiming().recoveryDelay)
      );
      
      // Reset error boundary
      reset();
      
      // Log recovery for spiritual analytics
      logSpiritualError({
        type: 'recovery_initiated',
        category: errorCategory,
        guidance: guidance.pillar,
        timestamp: new Date().toISOString()
      });
      
    } catch (recoveryError) {
      console.error('Sacred recovery failed:', recoveryError);
      // Fallback to home navigation
      router.push('/');
    }
  };

  // Handle navigation to safe spiritual space
  const handleSacredNavigation = (path = '/') => {
    router.push(path);
  };

  return (
    <html lang="en" data-spiritual-error="true" data-error-category={errorCategory}>
      <body className="sacred-error-layout" data-dimensional-context="recovery">
        {/* Sacred Header with Error Context */}
        <SacredHeader 
          variant="error" 
          spiritualContext={errorContext}
        />
        
        <main className="spiritual-error-container">
          {/* Dimensional Error Background */}
          <div className="dimensional-error-bg" data-scroll-type="recovery">
            <div className="sacred-geometry-pattern"></div>
            <div className="spiritual-energy-flow"></div>
          </div>

          {/* Central Error Content */}
          <div className="error-content-wrapper">
            {/* Spiritual Symbol Based on Error Category */}
            <div className={`sacred-error-symbol ${errorCategory}`}>
              <div className="geometry-animation"></div>
            </div>

            {/* Guidance Content */}
            <div className="spiritual-guidance-content">
              <h1 className="error-title sacred-text-gradient">
                {guidance.title}
              </h1>
              
              <p className="error-message spiritual-paragraph">
                {guidance.message}
              </p>

              {/* Affirmation Card */}
              <div className="sacred-affirmation-card">
                <div className="affirmation-icon">🙏</div>
                <p className="affirmation-text">{guidance.affirmation}</p>
                <div className="pillar-badge" data-pillar={guidance.pillar}>
                  {guidance.pillar} Pillar
                </div>
              </div>

              {/* Action Buttons */}
              <div className="error-action-grid">
                <button
                  onClick={handleSacredRecovery}
                  className="sacred-button primary"
                  data-variant="recovery"
                >
                  <span className="button-icon">🔄</span>
                  {guidance.action}
                </button>
                
                <button
                  onClick={() => handleSacredNavigation('/')}
                  className="sacred-button secondary"
                  data-variant="navigation"
                >
                  <span className="button-icon">🏠</span>
                  Return to Sacred Space
                </button>
                
                <button
                  onClick={() => handleSacredNavigation('/philosophy')}
                  className="sacred-button outline"
                  data-variant="philosophy"
                >
                  <span className="button-icon">📜</span>
                  Reconnect with Philosophy
                </button>
              </div>

              {/* Technical Details for Development */}
              {process.env.NODE_ENV === 'development' && (
                <EthicalDialog 
                  title="Technical Insights"
                  variant="technical"
                  spiritualContext={errorContext}
                >
                  <div className="technical-details">
                    <h4>Error Details:</h4>
                    <pre className="error-stack">
                      {error.stack || error.message}
                    </pre>
                    <div className="error-context">
                      <strong>Category:</strong> {errorCategory}<br/>
                      <strong>Venture:</strong> {errorContext.venture}<br/>
                      <strong>Feature:</strong> {errorContext.feature}<br/>
                      <strong>Timing:</strong> {errorContext.spiritualTiming.phase}
                    </div>
                  </div>
                </EthicalDialog>
              )}
            </div>

            {/* Spiritual Support Links */}
            <div className="spiritual-support-grid">
              <ValueMessage 
                type="support"
                title="Need Spiritual Support?"
                message="Our ethical AI and human team are here to guide your journey"
                actions={[
                  {
                    label: "Contact Sacred Support",
                    action: () => handleSacredNavigation('/agency'),
                    variant: "support"
                  },
                  {
                    label: "Community Wisdom",
                    action: () => handleSacredNavigation('/philosophy'),
                    variant: "community"
                  }
                ]}
              />
            </div>
          </div>

          {/* Spiritual Analytics Tracking */}
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.spiritualErrorData = ${JSON.stringify({
                  category: errorCategory,
                  context: errorContext,
                  timestamp: new Date().toISOString()
                })};
                
                // Send to spiritual analytics
                if (window.trackSpiritualEvent) {
                  window.trackSpiritualEvent('error_encountered', {
                    category: '${errorCategory}',
                    pillar: '${guidance.pillar}',
                    recovery_available: true
                  });
                }
              `
            }}
          />
        </main>

        {/* Enhanced Spiritual Footer */}
        <SpiritualFooter 
          variant="error"
          showEmergencyLinks={true}
          spiritualContext={errorContext}
        />

        {/* Global Error Styles */}
        <style jsx global>{`
          .sacred-error-layout {
            min-height: 100vh;
            background: linear-gradient(135deg, var(--sacred-bg-primary) 0%, var(--sacred-bg-secondary) 100%);
            font-family: var(--font-sacred);
          }

          .spiritual-error-container {
            position: relative;
            min-height: 80vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: var(--spiritual-spacing-xl);
          }

          .dimensional-error-bg {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            overflow: hidden;
            pointer-events: none;
          }

          .sacred-geometry-pattern {
            position: absolute;
            width: 200%;
            height: 200%;
            background-image: var(--sacred-pattern-error);
            animation: spiritualFloat 20s ease-in-out infinite;
            opacity: 0.1;
          }

          .error-content-wrapper {
            position: relative;
            z-index: 10;
            text-align: center;
            max-width: 600px;
            width: 100%;
          }

          .sacred-error-symbol {
            width: 120px;
            height: 120px;
            margin: 0 auto var(--spiritual-spacing-lg);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            background: var(--sacred-gradient-primary);
            animation: spiritualPulse 2s ease-in-out infinite;
          }

          .spiritual-guidance-content {
            background: var(--sacred-surface-primary);
            backdrop-filter: var(--sacred-blur-medium);
            border-radius: var(--sacred-border-radius-xl);
            padding: var(--spiritual-spacing-xxl);
            border: 1px solid var(--sacred-border-light);
            box-shadow: var(--sacred-shadow-deep);
          }

          .error-action-grid {
            display: grid;
            gap: var(--spiritual-spacing-md);
            margin-top: var(--spiritual-spacing-xl);
          }

          .sacred-affirmation-card {
            background: var(--sacred-surface-secondary);
            border-radius: var(--sacred-border-radius-lg);
            padding: var(--spiritual-spacing-lg);
            margin: var(--spiritual-spacing-lg) 0;
            border-left: 4px solid var(--sacred-color-${guidance.pillar.toLowerCase()});
          }

          @keyframes spiritualPulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.05); opacity: 0.8; }
          }

          @keyframes spiritualFloat {
            0%, 100% { transform: translate(0, 0) rotate(0deg); }
            50% { transform: translate(-50px, -50px) rotate(180deg); }
          }

          /* Responsive Design */
          @media (max-width: 768px) {
            .spiritual-error-container {
              padding: var(--spiritual-spacing-md);
            }
            
            .spiritual-guidance-content {
              padding: var(--spiritual-spacing-lg);
            }
            
            .error-action-grid {
              grid-template-columns: 1fr;
            }
          }

          /* Reduced Motion Support */
          @media (prefers-reduced-motion: reduce) {
            .sacred-error-symbol,
            .sacred-geometry-pattern {
              animation: none;
            }
          }
        `}</style>
      </body>
    </html>
  );
}