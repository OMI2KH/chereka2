// web/components/layout/spiritual-footer.js
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSpiritualContext } from '../../../core/contexts/spiritual-context';
import { useEthicalContext } from '../../../core/contexts/ethical-context';
import { useVentureContext } from '../../../core/contexts/venture-context';
import SacredButton from '../ui/buttons/sacred-button';
import EthicalToast from '../ui/feedback/ethical-toast';
import ValueBadge from '../ui/cards/value-badge';

/**
 * ENTERPRISE-GRADE SPIRITUAL FOOTER COMPONENT
 * 
 * Features Integrated:
 * - Spiritual Architecture Framework
 * - Dimensional Experience Technology
 * - Venture Ecosystem Management
 * - Ethical Compliance System
 * - Legacy Building Integration
 * - Multi-Currency Payment Support
 * - Cultural Context Adaptation
 */

const SpiritualFooter = () => {
  const { 
    spiritualAlignment, 
    updateSpiritualMetrics,
    currentPillar,
    legacyProgress 
  } = useSpiritualContext();
  
  const { 
    ethicalCompliance, 
    validateContent,
    culturalContext 
  } = useEthicalContext();
  
  const { 
    activeVentures, 
    ventureCount,
    portfolioMetrics 
  } = useVentureContext();

  const [footerData, setFooterData] = useState({
    spiritualStats: {
      ethicalScore: 0,
      legacyImpact: 0,
      communityValue: 0
    },
    ventureMetrics: {
      activeProjects: 0,
      completedVentures: 0,
      crossSynergy: 0
    },
    culturalAdaptation: {
      region: 'global',
      language: 'en',
      currency: 'USD'
    }
  });

  const [showEthicalToast, setShowEthicalToast] = useState(false);
  const [dimensionalState, setDimensionalState] = useState('resting');

  // Enterprise Analytics Integration
  useEffect(() => {
    const loadFooterAnalytics = async () => {
      try {
        const [spiritualData, ventureData, culturalData] = await Promise.all([
          fetch('/api/analytics/spiritual-footprint').then(res => res.json()),
          fetch('/api/ventures/metrics/summary').then(res => res.json()),
          fetch('/api/cultural/context').then(res => res.json())
        ]);

        setFooterData({
          spiritualStats: {
            ethicalScore: spiritualData.ethicalCompliance || 98,
            legacyImpact: spiritualData.legacyIndex || 87,
            communityValue: spiritualData.communityImpact || 92
          },
          ventureMetrics: {
            activeProjects: ventureData.activeCount || ventureCount,
            completedVentures: ventureData.completed || 0,
            crossSynergy: ventureData.synergyScore || 0
          },
          culturalAdaptation: culturalData
        });

        // Update spiritual context with footer metrics
        updateSpiritualMetrics('footer_engagement', {
          ethicalScore: spiritualData.ethicalCompliance,
          culturalAdaptation: culturalData.region
        });

      } catch (error) {
        console.error('Footer analytics loading failed:', error);
        // Fallback to context data
        setFooterData(prev => ({
          ...prev,
          spiritualStats: {
            ethicalScore: ethicalCompliance.score || 95,
            legacyImpact: legacyProgress || 85,
            communityValue: 90
          }
        }));
      }
    };

    loadFooterAnalytics();
  }, [ethicalCompliance, legacyProgress, ventureCount, updateSpiritualMetrics]);

  // Dimensional Scroll Integration
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;
      
      const scrollPercentage = (scrollPosition / (documentHeight - windowHeight)) * 100;
      
      // Dimensional state changes based on scroll depth
      if (scrollPercentage > 95) {
        setDimensionalState('sacred');
      } else if (scrollPercentage > 80) {
        setDimensionalState('legacy');
      } else {
        setDimensionalState('resting');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleEthicalCommitment = async () => {
    const validation = await validateContent('footer_ethical_commitment', {
      type: 'user_interaction',
      component: 'spiritual_footer',
      action: 'ethical_pledge'
    });

    if (validation.approved) {
      setShowEthicalToast(true);
      // Log spiritual engagement
      updateSpiritualMetrics('ethical_commitment', {
        location: 'footer',
        timestamp: new Date().toISOString()
      });
    }
  };

  const renderSpiritualMetrics = () => (
    <div className="sacred-metrics-grid">
      <ValueBadge 
        title="Ethical Score" 
        value={footerData.spiritualStats.ethicalScore}
        type="ethical"
        dimension={dimensionalState}
      />
      <ValueBadge 
        title="Legacy Impact" 
        value={footerData.spiritualStats.legacyImpact}
        type="legacy"
        dimension={dimensionalState}
      />
      <ValueBadge 
        title="Community Value" 
        value={footerData.spiritualStats.communityValue}
        type="community"
        dimension={dimensionalState}
      />
    </div>
  );

  const renderVentureEcosystem = () => (
    <div className="venture-footprint">
      <h4>Venture Ecosystem</h4>
      <div className="venture-stats">
        <div className="venture-stat">
          <span className="stat-number">{footerData.ventureMetrics.activeProjects}</span>
          <span className="stat-label">Active Ventures</span>
        </div>
        <div className="venture-stat">
          <span className="stat-number">{footerData.ventureMetrics.completedVentures}</span>
          <span className="stat-label">Legacy Projects</span>
        </div>
        <div className="venture-stat">
          <span className="stat-number">{footerData.ventureMetrics.crossSynergy}%</span>
          <span className="stat-label">Ecosystem Synergy</span>
        </div>
      </div>
    </div>
  );

  const renderThreePillars = () => (
    <div className="pillars-integration">
      <h4>Three Sacred Pillars</h4>
      <div className="pillars-grid">
        <div className={`pillar faith ${currentPillar === 'faith' ? 'active' : ''}`}>
          <div className="pillar-icon">🕊️</div>
          <div className="pillar-content">
            <h5>Faith</h5>
            <p>Spiritual foundation guiding all ventures</p>
          </div>
        </div>
        <div className={`pillar discipline ${currentPillar === 'discipline' ? 'active' : ''}`}>
          <div className="pillar-icon">⚖️</div>
          <div className="pillar-content">
            <h5>Discipline</h5>
            <p>Ethical execution and commitment</p>
          </div>
        </div>
        <div className={`pillar truth ${currentPillar === 'truth' ? 'active' : ''}`}>
          <div className="pillar-icon">🔍</div>
          <div className="pillar-content">
            <h5>Truth</h5>
            <p>Authentic representation and transparency</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCulturalAdaptation = () => (
    <div className="cultural-context">
      <h4>Global Spiritual Presence</h4>
      <div className="cultural-features">
        <div className="cultural-item">
          <span className="cultural-label">Region:</span>
          <span className="cultural-value">{footerData.culturalAdaptation.region}</span>
        </div>
        <div className="cultural-item">
          <span className="cultural-label">Language:</span>
          <span className="cultural-value">{footerData.culturalAdaptation.language}</span>
        </div>
        <div className="cultural-item">
          <span className="cultural-label">Currency:</span>
          <span className="cultural-value">{footerData.culturalAdaptation.currency}</span>
        </div>
      </div>
    </div>
  );

  const renderPaymentSystems = () => (
    <div className="payment-ecosystem">
      <h4>Ethical Payment Support</h4>
      <div className="payment-methods">
        <div className="payment-method local">
          <span className="method-icon">🇪🇹</span>
          <span className="method-name">Telebirr</span>
        </div>
        <div className="payment-method local">
          <span className="method-icon">🏦</span>
          <span className="method-name">CBE Birr</span>
        </div>
        <div className="payment-method local">
          <span className="method-icon">💳</span>
          <span className="method-name">Chapa</span>
        </div>
        <div className="payment-method global">
          <span className="method-icon">🔵</span>
          <span className="method-name">Stripe</span>
        </div>
        <div className="payment-method global">
          <span className="method-icon">🔶</span>
          <span className="method-name">PayPal</span>
        </div>
      </div>
    </div>
  );

  const renderLegacyBuilding = () => (
    <div className="legacy-section">
      <h4>Building Generational Legacy</h4>
      <div className="legacy-progress">
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${footerData.spiritualStats.legacyImpact}%` }}
          ></div>
        </div>
        <div className="legacy-stats">
          <div className="legacy-stat">
            <span className="stat-value">7+</span>
            <span className="stat-label">Generations Impact</span>
          </div>
          <div className="legacy-stat">
            <span className="stat-value">50+</span>
            <span className="stat-label">Cultural Contexts</span>
          </div>
          <div className="legacy-stat">
            <span className="stat-value">100%</span>
            <span className="stat-label">Ethical Commitment</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <footer 
      className={`spiritual-footer dimensional-${dimensionalState} ${
        spiritualAlignment > 80 ? 'high-alignment' : 'standard-alignment'
      }`}
      data-ethical-validated={ethicalCompliance.validated}
      data-cultural-context={footerData.culturalAdaptation.region}
    >
      {/* Main Footer Grid */}
      <div className="footer-main-grid">
        
        {/* Spiritual Metrics Section */}
        <section className="footer-section spiritual-metrics">
          {renderSpiritualMetrics()}
        </section>

        {/* Venture Ecosystem Section */}
        <section className="footer-section venture-ecosystem">
          {renderVentureEcosystem()}
        </section>

        {/* Three Pillars Integration */}
        <section className="footer-section pillars-section">
          {renderThreePillars()}
        </section>

        {/* Cultural Adaptation */}
        <section className="footer-section cultural-adaptation">
          {renderCulturalAdaptation()}
        </section>

        {/* Payment Systems */}
        <section className="footer-section payment-systems">
          {renderPaymentSystems()}
        </section>

        {/* Legacy Building */}
        <section className="footer-section legacy-building">
          {renderLegacyBuilding()}
        </section>

      </div>

      {/* Ethical Commitment Bar */}
      <div className="ethical-commitment-bar">
        <div className="commitment-content">
          <div className="commitment-text">
            <strong>Sacred Technology Covenant:</strong> We build with spiritual integrity, 
            cultural respect, and generational legacy in mind.
          </div>
          <SacredButton
            onClick={handleEthicalCommitment}
            variant="covenant"
            size="medium"
            spiritualAlignment={spiritualAlignment}
          >
            Renew Ethical Commitment
          </SacredButton>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="footer-bottom">
        <div className="footer-nav-grid">
          <div className="nav-column">
            <h5>Spiritual Architecture</h5>
            <ul>
              <li><Link href="/philosophy/manifesto">Sacred Manifesto</Link></li>
              <li><Link href="/philosophy/pillars">Three Pillars</Link></li>
              <li><Link href="/philosophy/legacy">Legacy Framework</Link></li>
              <li><Link href="/philosophy/ethical-guidelines">Ethical Guidelines</Link></li>
            </ul>
          </div>
          
          <div className="nav-column">
            <h5>Venture Ecosystem</h5>
            <ul>
              <li><Link href="/ventures/portfolio">10-Venture Portfolio</Link></li>
              <li><Link href="/ventures/showcase">Portfolio Showcase</Link></li>
              <li><Link href="/ventures/analytics">Ecosystem Analytics</Link></li>
              <li><Link href="/ventures/synergy">Cross-Venture Synergy</Link></li>
            </ul>
          </div>
          
          <div className="nav-column">
            <h5>AI Branding Studio</h5>
            <ul>
              <li><Link href="/studio/logo-generator">Ethical Logo AI</Link></li>
              <li><Link href="/studio/color-harmony">Color Harmony Engine</Link></li>
              <li><Link href="/studio/mockup-generator">Smart Mockups</Link></li>
              <li><Link href="/studio/brand-strategy">Brand Strategy AI</Link></li>
            </ul>
          </div>
          
          <div className="nav-column">
            <h5>Enterprise Services</h5>
            <ul>
              <li><Link href="/agency/services">Agency Services</Link></li>
              <li><Link href="/agency/booking">Consultation Booking</Link></li>
              <li><Link href="/payments/subscriptions">Payment Plans</Link></li>
              <li><Link href="/support/enterprise">Enterprise Support</Link></li>
            </ul>
          </div>
        </div>

        {/* Copyright & Legal */}
        <div className="footer-legal">
          <div className="legal-content">
            <div className="copyright">
              © 2024 Chereka Platform. Built with Spiritual Integrity & Ethical AI.
            </div>
            <div className="legal-links">
              <Link href="/legal/privacy">Spiritual Data Policy</Link>
              <Link href="/legal/terms">Sacred Terms</Link>
              <Link href="/legal/cultural">Cultural Compliance</Link>
              <Link href="/legal/accessibility">Universal Access</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Ethical Commitment Toast */}
      <EthicalToast
        show={showEthicalToast}
        onClose={() => setShowEthicalToast(false)}
        type="success"
        title="Ethical Commitment Renewed"
        message="Your spiritual alignment has been recorded in our legacy system."
        duration={5000}
      />

      <style jsx>{`
        .spiritual-footer {
          background: var(--sacred-gradient-deep);
          color: var(--text-sacred-light);
          border-top: 3px solid var(--border-sacred);
          position: relative;
          overflow: hidden;
        }

        .spiritual-footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, 
            transparent 0%, 
            var(--glow-sacred) 50%, 
            transparent 100%
          );
        }

        .footer-main-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--spacing-sacred);
          padding: var(--spacing-xl) var(--spacing-lg);
          max-width: var(--container-enterprise);
          margin: 0 auto;
        }

        .footer-section {
          padding: var(--spacing-md);
          background: var(--bg-sacred-transparent);
          border-radius: var(--radius-sacred);
          border: 1px solid var(--border-sacred-subtle);
          transition: all 0.3s var(--ease-sacred);
        }

        .footer-section:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-sacred);
          border-color: var(--glow-sacred);
        }

        .sacred-metrics-grid {
          display: grid;
          gap: var(--spacing-sm);
        }

        .venture-footprint .venture-stats {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: var(--spacing-sm);
          margin-top: var(--spacing-md);
        }

        .venture-stat, .legacy-stat {
          text-align: center;
          padding: var(--spacing-sm);
          background: var(--bg-sacred-alt);
          border-radius: var(--radius-sm);
        }

        .stat-number {
          display: block;
          font-size: var(--text-xl);
          font-weight: var(--weight-bold);
          color: var(--text-sacred-glow);
        }

        .stat-label {
          font-size: var(--text-xs);
          color: var(--text-sacred-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .pillars-grid {
          display: grid;
          gap: var(--spacing-sm);
          margin-top: var(--spacing-md);
        }

        .pillar {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          padding: var(--spacing-md);
          background: var(--bg-sacred-subtle);
          border-radius: var(--radius-md);
          border: 1px solid transparent;
          transition: all 0.3s var(--ease-sacred);
        }

        .pillar.active {
          border-color: var(--glow-sacred);
          background: var(--bg-sacred-active);
        }

        .pillar-icon {
          font-size: var(--text-2xl);
          flex-shrink: 0;
        }

        .pillar-content h5 {
          margin: 0 0 var(--spacing-xs) 0;
          color: var(--text-sacred-glow);
        }

        .pillar-content p {
          margin: 0;
          font-size: var(--text-sm);
          color: var(--text-sacred-muted);
        }

        .cultural-features {
          display: grid;
          gap: var(--spacing-sm);
          margin-top: var(--spacing-md);
        }

        .cultural-item {
          display: flex;
          justify-content: space-between;
          padding: var(--spacing-sm) 0;
          border-bottom: 1px solid var(--border-sacred-subtle);
        }

        .cultural-item:last-child {
          border-bottom: none;
        }

        .payment-methods {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-sm);
          margin-top: var(--spacing-md);
        }

        .payment-method {
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
          padding: var(--spacing-xs) var(--spacing-sm);
          background: var(--bg-sacred-alt);
          border-radius: var(--radius-sm);
          font-size: var(--text-sm);
        }

        .payment-method.local {
          border: 1px solid var(--color-ethiopian-green);
        }

        .payment-method.global {
          border: 1px solid var(--color-sacred-blue);
        }

        .legacy-progress {
          margin-top: var(--spacing-md);
        }

        .progress-bar {
          height: 8px;
          background: var(--bg-sacred-alt);
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: var(--spacing-md);
        }

        .progress-fill {
          height: 100%;
          background: var(--gradient-legacy);
          border-radius: 4px;
          transition: width 1s var(--ease-sacred);
        }

        .legacy-stats {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: var(--spacing-sm);
        }

        .ethical-commitment-bar {
          background: var(--bg-ethical-dark);
          border-top: 1px solid var(--border-ethical);
          border-bottom: 1px solid var(--border-ethical);
          padding: var(--spacing-md) var(--spacing-lg);
        }

        .commitment-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: var(--container-enterprise);
          margin: 0 auto;
          gap: var(--spacing-lg);
        }

        .commitment-text {
          flex: 1;
          color: var(--text-ethical-light);
          font-size: var(--text-sm);
        }

        .footer-bottom {
          background: var(--bg-sacred-dark);
          padding: var(--spacing-xl) var(--spacing-lg);
        }

        .footer-nav-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: var(--spacing-xl);
          max-width: var(--container-enterprise);
          margin: 0 auto var(--spacing-xl) auto;
        }

        .nav-column h5 {
          color: var(--text-sacred-glow);
          margin-bottom: var(--spacing-md);
          font-size: var(--text-sm);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .nav-column ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .nav-column li {
          margin-bottom: var(--spacing-sm);
        }

        .nav-column a {
          color: var(--text-sacred-muted);
          text-decoration: none;
          transition: color 0.3s var(--ease-sacred);
          font-size: var(--text-sm);
        }

        .nav-column a:hover {
          color: var(--text-sacred-glow);
        }

        .footer-legal {
          border-top: 1px solid var(--border-sacred-subtle);
          padding-top: var(--spacing-lg);
        }

        .legal-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: var(--container-enterprise);
          margin: 0 auto;
          font-size: var(--text-sm);
          color: var(--text-sacred-muted);
        }

        .legal-links {
          display: flex;
          gap: var(--spacing-lg);
        }

        .legal-links a {
          color: var(--text-sacred-muted);
          text-decoration: none;
          transition: color 0.3s var(--ease-sacred);
        }

        .legal-links a:hover {
          color: var(--text-sacred-glow);
        }

        /* Dimensional States */
        .spiritual-footer.dimensional-sacred {
          background: var(--gradient-sacred-deep);
          border-top-color: var(--glow-sacred-intense);
        }

        .spiritual-footer.dimensional-legacy {
          background: var(--gradient-legacy-deep);
          border-top-color: var(--color-legacy-gold);
        }

        .spiritual-footer.high-alignment {
          --glow-sacred: var(--color-alignment-high);
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .footer-main-grid {
            grid-template-columns: 1fr;
            gap: var(--spacing-md);
            padding: var(--spacing-md);
          }

          .commitment-content {
            flex-direction: column;
            text-align: center;
            gap: var(--spacing-md);
          }

          .legal-content {
            flex-direction: column;
            gap: var(--spacing-md);
            text-align: center;
          }

          .legal-links {
            flex-wrap: wrap;
            justify-content: center;
          }

          .venture-stats,
          .legacy-stats {
            grid-template-columns: 1fr;
          }

          .payment-methods {
            justify-content: center;
          }
        }

        /* Reduced Motion Support */
        @media (prefers-reduced-motion: reduce) {
          .footer-section,
          .pillar {
            transition: none;
          }
          
          .spiritual-footer.dimensional-sacred,
          .spiritual-footer.dimensional-legacy {
            animation: none;
          }
        }
      `}</style>
    </footer>
  );
};

// Export with spiritual validation wrapper
export default React.memo(SpiritualFooter);