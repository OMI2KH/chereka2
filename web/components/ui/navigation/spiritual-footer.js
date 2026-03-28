// web/components/navigation/spiritual-footer.js
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSpiritualContext } from '../../core/contexts/spiritual-context';
import { useEthicalContext } from '../../core/contexts/ethical-context';
import { useVentureContext } from '../../core/contexts/venture-context';
import SacredButton from '../ui/buttons/sacred-button';
import EthicalToast from '../ui/feedback/ethical-toast';

/**
 * ENTERPRISE-GRADE SPIRITUAL FOOTER COMPONENT
 * 
 * Features Integrated:
 * - Spiritual Architecture Framework
 * - Dimensional Experience Technology
 * - Venture Ecosystem Management
 * - Ethical Compliance System
 * - Legacy Building Integration
 */

const SpiritualFooter = () => {
  const { 
    spiritualAlignment, 
    ethicalScore, 
    updateSpiritualMetrics,
    currentPillar 
  } = useSpiritualContext();
  
  const { 
    ethicalCompliance, 
    culturalContext,
    validateContent 
  } = useEthicalContext();
  
  const { 
    activeVentures, 
    ventureEcosystem,
    portfolioMetrics 
  } = useVentureContext();

  const [footerData, setFooterData] = useState({
    spiritualMetrics: {
      alignment: 0,
      impact: 0,
      legacy: 0
    },
    ventureStatus: {
      active: 0,
      completed: 0,
      planned: 0
    },
    ethicalCompliance: {
      score: 0,
      status: 'validating'
    }
  });

  const [showLegacyModal, setShowLegacyModal] = useState(false);
  const [culturalNotice, setCulturalNotice] = useState('');

  // Real-time spiritual metrics calculation
  useEffect(() => {
    const calculateSpiritualMetrics = async () => {
      const metrics = await updateSpiritualMetrics({
        component: 'spiritual-footer',
        timestamp: new Date().toISOString(),
        culturalContext: culturalContext.current
      });

      setFooterData(prev => ({
        ...prev,
        spiritualMetrics: metrics,
        ethicalCompliance: {
          score: ethicalScore,
          status: ethicalCompliance.status
        },
        ventureStatus: {
          active: activeVentures.length,
          completed: portfolioMetrics.completedVentures,
          planned: 10 - activeVentures.length // 10-venture portfolio
        }
      }));
    };

    calculateSpiritualMetrics();
    
    // Continuous monitoring for ethical compliance
    const complianceInterval = setInterval(async () => {
      const validation = await validateContent('footer', {
        culturalContext: culturalContext.current,
        spiritualAlignment: spiritualAlignment
      });
      
      if (!validation.valid) {
        setCulturalNotice(validation.message);
      }
    }, 30000);

    return () => clearInterval(complianceInterval);
  }, [spiritualAlignment, ethicalScore, activeVentures, culturalContext]);

  // Dimensional scroll integration
  const handleSacredNavigation = (destination, dimension = '2D') => {
    // Spiritual validation before navigation
    validateContent(`navigation-to-${destination}`, {
      dimension,
      spiritualContext: currentPillar,
      culturalAppropriateness: true
    }).then(validation => {
      if (validation.valid) {
        // Trigger dimensional transition
        window.dispatchEvent(new CustomEvent('sacred-navigation', {
          detail: {
            destination,
            dimension,
            spiritualContext: currentPillar,
            timestamp: new Date().toISOString()
          }
        }));
      } else {
        setCulturalNotice(validation.message);
      }
    });
  };

  // Legacy building integration
  const renderLegacyMetrics = () => (
    <div className="legacy-metrics-grid">
      <div className="metric-item">
        <span className="metric-value">{footerData.spiritualMetrics.legacy}%</span>
        <span className="metric-label">Legacy Impact</span>
      </div>
      <div className="metric-item">
        <span className="metric-value">{footerData.ventureStatus.active}/10</span>
        <span className="metric-label">Active Ventures</span>
      </div>
      <div className="metric-item">
        <span className="metric-value">{footerData.ethicalCompliance.score}</span>
        <span className="metric-label">Ethical Score</span>
      </div>
    </div>
  );

  // Cultural context rendering
  const renderCulturalContext = () => {
    const context = culturalContext.current;
    return (
      <div className="cultural-context-section">
        <div className="cultural-badge">
          <span className={`cultural-status ${context.sensitivityLevel}`}>
            {context.region} • {context.sensitivityLevel}
          </span>
        </div>
        {context.notices.map((notice, index) => (
          <div key={index} className="cultural-notice">
            {notice.message}
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      <footer 
        className="spiritual-footer" 
        role="contentinfo"
        data-spiritual-alignment={footerData.spiritualMetrics.alignment}
        data-ethical-compliance={footerData.ethicalCompliance.status}
        data-cultural-context={culturalContext.current.region}
      >
        {/* Dimensional Scroll Enhancement */}
        <div className="dimensional-scroll-indicator">
          <div className="scroll-dimension" data-dimension="4D">
            <span>4D Experience</span>
          </div>
          <div className="scroll-dimension" data-dimension="3D">
            <span>3D Spatial</span>
          </div>
          <div className="scroll-dimension active" data-dimension="2D">
            <span>2D Enhanced</span>
          </div>
          <div className="scroll-dimension" data-dimension="1D">
            <span>1D Accessible</span>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="footer-main-content">
          
          {/* Spiritual Architecture Section */}
          <section className="spiritual-architecture" aria-labelledby="spiritual-principles">
            <h3 id="spiritual-principles">Sacred Principles</h3>
            <div className="pillars-grid">
              <div className="pillar faith">
                <h4>Faith</h4>
                <p>Respect all spiritual paths</p>
                <div className="pillar-metric">
                  <span>Alignment: {footerData.spiritualMetrics.alignment}%</span>
                </div>
              </div>
              <div className="pillar discipline">
                <h4>Discipline</h4>
                <p>Ethical consistency</p>
                <div className="pillar-metric">
                  <span>Score: {footerData.ethicalCompliance.score}</span>
                </div>
              </div>
              <div className="pillar truth">
                <h4>Truth</h4>
                <p>Transparent operations</p>
                <div className="pillar-metric">
                  <span>Impact: {footerData.spiritualMetrics.impact}%</span>
                </div>
              </div>
            </div>
          </section>

          {/* Venture Ecosystem Navigation */}
          <section className="venture-ecosystem" aria-labelledby="venture-portfolio">
            <h3 id="venture-portfolio">Venture Portfolio</h3>
            <nav className="venture-navigation">
              <div className="venture-category">
                <h5>Active Ventures</h5>
                <ul>
                  {activeVentures.slice(0, 3).map(venture => (
                    <li key={venture.id}>
                      <Link 
                        href={`/ventures/${venture.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleSacredNavigation(`venture-${venture.slug}`, '3D');
                        }}
                        className="venture-link"
                      >
                        {venture.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="venture-category">
                <h5>Portfolio</h5>
                <ul>
                  <li>
                    <Link 
                      href="/portfolio"
                      onClick={(e) => {
                        e.preventDefault();
                        handleSacredNavigation('portfolio-showcase', '4D');
                      }}
                    >
                      Project Showcase
                    </Link>
                  </li>
                  <li>
                    <Link 
                      href="/studio"
                      onClick={(e) => {
                        e.preventDefault();
                        handleSacredNavigation('ai-branding-studio', '3D');
                      }}
                    >
                      AI Branding Studio
                    </Link>
                  </li>
                  <li>
                    <button 
                      onClick={() => setShowLegacyModal(true)}
                      className="legacy-button"
                    >
                      Legacy Builder
                    </button>
                  </li>
                </ul>
              </div>
            </nav>
            {renderLegacyMetrics()}
          </section>

          {/* Cultural & Ethical Compliance */}
          <section className="ethical-compliance" aria-labelledby="compliance-status">
            <h3 id="compliance-status">Ethical Compliance</h3>
            {renderCulturalContext()}
            <div className="compliance-badges">
              <div className="compliance-badge gdpr">
                <span>GDPR Compliant</span>
              </div>
              <div className="compliance-badge spiritual">
                <span>Spiritually Validated</span>
              </div>
              <div className="compliance-badge cultural">
                <span>Cultural Sensitive</span>
              </div>
            </div>
          </section>

          {/* Business & Contact */}
          <section className="business-info" aria-labelledby="business-contact">
            <h3 id="business-contact">Sacred Business</h3>
            <div className="contact-grid">
              <div className="contact-method">
                <h5>Agency Services</h5>
                <SacredButton
                  onClick={() => handleSacredNavigation('agency-booking', '2D')}
                  spiritualContext="discipline"
                  size="small"
                >
                  Book Consultation
                </SacredButton>
              </div>
              <div className="contact-method">
                <h5>Payment Methods</h5>
                <div className="payment-methods">
                  <span className="payment-method teletirr">Telebirr</span>
                  <span className="payment-method cbe">CBE Birr</span>
                  <span className="payment-method chapa">Chapa</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Legacy & Copyright */}
        <div className="footer-legacy">
          <div className="legacy-statement">
            <p>
              Built with sacred intention • Measuring {footerData.spiritualMetrics.legacy}% generational impact • 
              Ethical compliance score: {footerData.ethicalCompliance.score}
            </p>
          </div>
          <div className="copyright">
            <p>
              &copy; {new Date().getFullYear()} Chereka Platform • 
              Spiritual Technology Enterprise • 
              All rights reserved with ethical consideration
            </p>
          </div>
        </div>
      </footer>

      {/* Legacy Building Modal */}
      {showLegacyModal && (
        <div className="legacy-modal-overlay">
          <div className="legacy-modal">
            <h3>Legacy Building System</h3>
            <div className="legacy-metrics">
              {renderLegacyMetrics()}
            </div>
            <button 
              onClick={() => setShowLegacyModal(false)}
              className="close-modal"
            >
              Close Legacy View
            </button>
          </div>
        </div>
      )}

      {/* Cultural Notices */}
      {culturalNotice && (
        <EthicalToast
          message={culturalNotice}
          type="cultural"
          onClose={() => setCulturalNotice('')}
          duration={5000}
        />
      )}

      <style jsx>{`
        .spiritual-footer {
          background: linear-gradient(135deg, var(--sacred-dark) 0%, var(--spiritual-deep) 100%);
          color: var(--sacred-light);
          padding: var(--spacious) 0;
          border-top: 1px solid var(--sacred-gold);
          position: relative;
          overflow: hidden;
        }

        .dimensional-scroll-indicator {
          display: flex;
          justify-content: center;
          gap: var(--spacing-medium);
          margin-bottom: var(--spacing-large);
        }

        .scroll-dimension {
          padding: var(--spacing-small) var(--spacing-medium);
          border: 1px solid var(--sacred-gold);
          border-radius: var(--border-radius-sacred);
          opacity: 0.6;
          transition: all 0.3s var(--ease-sacred);
        }

        .scroll-dimension.active {
          opacity: 1;
          background: var(--sacred-gold);
          color: var(--sacred-dark);
        }

        .footer-main-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--spacing-large);
          max-width: var(--container-enterprise);
          margin: 0 auto;
          padding: 0 var(--spacing-medium);
        }

        .pillars-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: var(--spacing-medium);
        }

        .pillar {
          padding: var(--spacing-medium);
          border: 1px solid var(--sacred-border);
          border-radius: var(--border-radius-sacred);
          text-align: center;
        }

        .pillar.faith { border-color: var(--faith-color); }
        .pillar.discipline { border-color: var(--discipline-color); }
        .pillar.truth { border-color: var(--truth-color); }

        .legacy-metrics-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: var(--spacing-small);
          margin-top: var(--spacing-medium);
        }

        .metric-item {
          text-align: center;
          padding: var(--spacing-small);
          background: var(--sacred-transparent);
          border-radius: var(--border-radius-sacred);
        }

        .metric-value {
          display: block;
          font-size: 1.2em;
          font-weight: bold;
          color: var(--sacred-gold);
        }

        .cultural-context-section {
          margin: var(--spacing-medium) 0;
        }

        .cultural-badge {
          display: inline-block;
          padding: var(--spacing-small) var(--spacing-medium);
          background: var(--cultural-context);
          border-radius: var(--border-radius-sacred);
          margin-bottom: var(--spacing-small);
        }

        .compliance-badges {
          display: flex;
          gap: var(--spacing-small);
          flex-wrap: wrap;
        }

        .compliance-badge {
          padding: var(--spacing-small) var(--spacing-medium);
          background: var(--ethical-compliant);
          border-radius: var(--border-radius-sacred);
          font-size: 0.8em;
        }

        .footer-legacy {
          text-align: center;
          margin-top: var(--spacing-large);
          padding-top: var(--spacing-medium);
          border-top: 1px solid var(--sacred-border);
        }

        .legacy-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .legacy-modal {
          background: var(--sacred-dark);
          padding: var(--spacing-large);
          border-radius: var(--border-radius-sacred);
          border: 2px solid var(--sacred-gold);
          max-width: 500px;
          width: 90%;
        }

        /* Spiritual Animations */
        @keyframes sacredGlow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }

        .spiritual-footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, 
            var(--faith-color), 
            var(--discipline-color), 
            var(--truth-color));
          animation: sacredGlow 3s ease-in-out infinite;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .footer-main-content {
            grid-template-columns: 1fr;
          }
          
          .pillars-grid {
            grid-template-columns: 1fr;
          }
          
          .legacy-metrics-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Accessibility */
        @media (prefers-reduced-motion: reduce) {
          .spiritual-footer::before {
            animation: none;
          }
        }
      `}</style>
    </>
  );
};

// Export with spiritual validation
export default React.memo(SpiritualFooter);