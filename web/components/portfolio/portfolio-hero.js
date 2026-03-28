// web/components/portfolio/portfolio-hero.js

'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { useDimensionScroll } from '../../../core/hooks/use-dimension-scroll';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import SacredButton from '../../ui/buttons/sacred-button';
import ValueBadge from '../../ui/cards/value-badge';
import SpiritualLoading from '../../ui/feedback/spiritual-loading';
import EthicalToast from '../../ui/feedback/ethical-toast';

/**
 * Enterprise Portfolio Hero Component
 * Features: 4D Scroll, Spiritual Analytics, Ethical Validation, Dimensional Animations
 */

const PortfolioHero = ({ 
  portfolioData = {},
  onVentureSelect,
  onCaseStudyOpen,
  spiritualMetrics = {}
}) => {
  // Refs for dimensional scroll calculations
  const heroRef = useRef(null);
  const containerRef = useRef(null);
  const orbRef = useRef(null);
  
  // Spiritual and state management
  const { getSacredTiming } = useSpiritualTiming();
  const { registerScrollElement, getScrollProgress } = useDimensionScroll();
  const { validateContent, getEthicalScore } = useEthicalValidation();
  
  const [ethicalStatus, setEthicalStatus] = useState('validating');
  const [dimensionalProgress, setDimensionalProgress] = useState(0);
  const [activeOrb, setActiveOrb] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // 4D Scroll Integration
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  // Dimensional Transformations
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -100]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [0, 15]);
  const blur = useTransform(scrollYProgress, [0, 0.5], [0, 10]);

  // Spiritual Analytics Integration
  useEffect(() => {
    const validatePortfolio = async () => {
      try {
        setIsLoading(true);
        
        // Ethical content validation
        const validation = await validateContent({
          content: portfolioData,
          type: 'portfolio_hero',
          culturalContext: portfolioData.culturalContext,
          spiritualPrinciples: ['truth', 'discipline', 'faith']
        });

        setEthicalStatus(validation.status);
        
        if (validation.status === 'valid') {
          // Register for dimensional scroll tracking
          registerScrollElement('portfolio_hero', heroRef.current, {
            dimension: '4d',
            spiritualWeight: portfolioData.spiritualImpact || 0,
            legacyValue: portfolioData.legacyScore || 0
          });
        }

        // Track spiritual engagement
        trackSpiritualEngagement('portfolio_hero_view');
        
      } catch (error) {
        console.error('Ethical validation failed:', error);
        setEthicalStatus('error');
      } finally {
        setIsLoading(false);
      }
    };

    validatePortfolio();
  }, [portfolioData, validateContent, registerScrollElement]);

  // Dimensional Orb Animation System
  useEffect(() => {
    if (!orbRef.current) return;

    const interval = setInterval(() => {
      setActiveOrb(prev => (prev + 1) % (portfolioData.ventures?.length || 1));
    }, getSacredTiming('orb_rotation'));

    return () => clearInterval(interval);
  }, [portfolioData.ventures, getSacredTiming]);

  // Real-time Scroll Progress Tracking
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      setDimensionalProgress(latest);
      updateSpiritualMetrics(latest);
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  /**
   * Spiritual Analytics Tracking
   */
  const trackSpiritualEngagement = (action) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', action, {
        event_category: 'spiritual_engagement',
        event_label: 'portfolio_hero',
        ethical_score: getEthicalScore(),
        spiritual_alignment: portfolioData.spiritualAlignment || 0,
        legacy_value: portfolioData.legacyValue || 0
      });
    }
  };

  const updateSpiritualMetrics = (progress) => {
    // Update spiritual analytics in real-time
    const engagementMetric = progress * (portfolioData.spiritualImpact || 1);
    
    if (spiritualMetrics.onUpdate) {
      spiritualMetrics.onUpdate({
        dimensionalEngagement: engagementMetric,
        scrollDepth: progress,
        ethicalStatus,
        timestamp: new Date().toISOString()
      });
    }
  };

  /**
   * Venture Orb Interaction Handler
   */
  const handleOrbClick = (venture, index) => {
    setActiveOrb(index);
    trackSpiritualEngagement('venture_orb_interaction');
    
    if (onVentureSelect) {
      onVentureSelect(venture, {
        dimensionalContext: dimensionalProgress,
        spiritualContext: {
          alignment: venture.spiritualAlignment,
          impact: venture.ethicalImpact,
          legacy: venture.legacyScore
        }
      });
    }
  };

  /**
   * Case Study Launch with Spiritual Context
   */
  const handleCaseStudyLaunch = (caseStudy) => {
    trackSpiritualEngagement('case_study_launch');
    
    if (onCaseStudyOpen) {
      onCaseStudyOpen(caseStudy, {
        dimensionalProgress,
        ethicalStatus,
        spiritualMetrics: {
          engagement: dimensionalProgress * 100,
          alignment: portfolioData.spiritualAlignment,
          impact: portfolioData.communityImpact
        }
      });
    }
  };

  // Loading State with Spiritual Animation
  if (isLoading) {
    return (
      <div className="sacred-loading-container">
        <SpiritualLoading 
          message="Validating Spiritual Integrity..."
          type="orbital"
          size="large"
        />
      </div>
    );
  }

  // Error State with Ethical Recovery
  if (ethicalStatus === 'error') {
    return (
      <div className="ethical-error-container">
        <EthicalToast 
          type="error"
          message="Spiritual validation incomplete"
          action={{
            label: "Revalidate",
            onClick: () => window.location.reload()
          }}
        />
      </div>
    );
  }

  return (
    <motion.section 
      ref={heroRef}
      className="portfolio-hero sacred-section"
      style={{
        opacity,
        scale,
        y,
        rotateX,
        filter: `blur(${blur}px)`
      }}
      data-dimensional-layer="hero"
      data-spiritual-status={ethicalStatus}
    >
      {/* Dimensional Background System */}
      <div className="dimensional-background">
        <div className="sacred-gradient" />
        <div className="spiritual-particles" />
        <div className="legacy-orbits">
          {portfolioData.ventures?.map((venture, index) => (
            <motion.div
              key={venture.id}
              className={`venture-orb ${index === activeOrb ? 'active' : ''}`}
              style={{
                x: Math.cos(index * 2 * Math.PI / (portfolioData.ventures?.length || 1)) * 200,
                y: Math.sin(index * 2 * Math.PI / (portfolioData.ventures?.length || 1)) * 200
              }}
              animate={{
                scale: index === activeOrb ? 1.2 : 0.8,
                opacity: index === activeOrb ? 1 : 0.6
              }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 30
              }}
              onClick={() => handleOrbClick(venture, index)}
            >
              <div className="orb-content">
                <img 
                  src={venture.logo} 
                  alt={venture.name}
                  className="venture-logo"
                />
                <ValueBadge 
                  value={venture.ethicalImpact}
                  type="impact"
                  size="small"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Main Hero Content */}
      <div ref={containerRef} className="hero-content sacred-container">
        
        {/* Ethical Status Indicator */}
        <div className="ethical-status-indicator">
          <ValueBadge 
            value={getEthicalScore()}
            type="ethical"
            status={ethicalStatus}
          />
        </div>

        {/* Spiritual Metrics Display */}
        <div className="spiritual-metrics-grid">
          <ValueBadge 
            value={portfolioData.spiritualAlignment || 0}
            type="alignment"
            label="Spiritual Alignment"
          />
          <ValueBadge 
            value={portfolioData.legacyScore || 0}
            type="legacy"
            label="Legacy Score"
          />
          <ValueBadge 
            value={portfolioData.communityImpact || 0}
            type="community"
            label="Community Impact"
          />
        </div>

        {/* Main Title with Dimensional Effects */}
        <motion.div 
          className="hero-title-container"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="sacred-title dimensional-text">
            {portfolioData.title || "Sacred Portfolio"}
          </h1>
          <motion.p 
            className="hero-subtitle spiritual-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {portfolioData.subtitle || "Building Legacy Through Spiritual Technology"}
          </motion.p>
        </motion.div>

        {/* Venture Statistics with Spiritual Context */}
        <div className="venture-stats sacred-grid">
          <div className="stat-item">
            <motion.span 
              className="stat-value spiritual-number"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.7 }}
            >
              {portfolioData.ventureCount || 0}
            </motion.span>
            <span className="stat-label">Sacred Ventures</span>
          </div>
          
          <div className="stat-item">
            <motion.span 
              className="stat-value spiritual-number"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.8 }}
            >
              {portfolioData.legacyYears || 0}+
            </motion.span>
            <span className="stat-label">Legacy Years</span>
          </div>
          
          <div className="stat-item">
            <motion.span 
              className="stat-value spiritual-number"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.9 }}
            >
              {portfolioData.positiveImpact || 0}K+
            </motion.span>
            <span className="stat-label">Lives Impacted</span>
          </div>
        </div>

        {/* Action Buttons with Spiritual Intent */}
        <motion.div 
          className="hero-actions sacred-actions"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <SacredButton
            intent="primary"
            size="large"
            spiritualPrinciple="faith"
            onClick={() => handleCaseStudyLaunch(portfolioData.featuredCaseStudy)}
          >
            Explore Sacred Work
          </SacredButton>
          
          <SacredButton
            intent="secondary"
            size="large"
            spiritualPrinciple="truth"
            onClick={() => trackSpiritualEngagement('dimensional_scroll_initiated')}
          >
            Begin Dimensional Journey
          </SacredButton>
        </motion.div>

        {/* Scroll Indicator with Spiritual Animation */}
        <motion.div 
          className="scroll-indicator sacred-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="indicator-orb" />
          <span className="indicator-text spiritual-caption">
            Scroll to Discover Legacy
          </span>
        </motion.div>
      </div>

      {/* Ethical Validation Toast */}
      {ethicalStatus !== 'valid' && (
        <EthicalToast 
          type={ethicalStatus === 'warning' ? 'warning' : 'error'}
          message={`Content validation: ${ethicalStatus}`}
          position="bottom-right"
        />
      )}

      <style jsx>{`
        .portfolio-hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: linear-gradient(135deg, var(--sacred-primary) 0%, var(--sacred-secondary) 100%);
        }

        .dimensional-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .sacred-gradient {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at 30% 20%, var(--sacred-glow) 0%, transparent 50%);
        }

        .spiritual-particles {
          position: absolute;
          width: 100%;
          height: 100%;
          background-image: var(--sacred-pattern);
          opacity: 0.1;
        }

        .legacy-orbits {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 600px;
          height: 600px;
        }

        .venture-orb {
          position: absolute;
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: var(--sacred-surface);
          border: 2px solid var(--sacred-border);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s var(--sacred-timing);
        }

        .venture-orb:hover {
          transform: scale(1.3);
          border-color: var(--sacred-glow);
          box-shadow: 0 0 30px var(--sacred-glow);
        }

        .venture-orb.active {
          border-color: var(--sacred-highlight);
          box-shadow: 0 0 50px var(--sacred-highlight);
        }

        .orb-content {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .venture-logo {
          width: 40px;
          height: 40px;
          object-fit: contain;
        }

        .hero-content {
          position: relative;
          z-index: 10;
          text-align: center;
          max-width: 1200px;
          padding: 0 2rem;
        }

        .ethical-status-indicator {
          position: absolute;
          top: 2rem;
          right: 2rem;
        }

        .spiritual-metrics-grid {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3rem;
        }

        .hero-title-container {
          margin-bottom: 3rem;
        }

        .sacred-title {
          font-size: 4rem;
          font-weight: 700;
          background: linear-gradient(135deg, var(--sacred-text) 0%, var(--sacred-highlight) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 1rem;
        }

        .hero-subtitle {
          font-size: 1.5rem;
          color: var(--sacred-text-secondary);
          max-width: 600px;
          margin: 0 auto;
        }

        .venture-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 3rem;
          margin-bottom: 4rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .stat-value {
          font-size: 3rem;
          font-weight: 700;
          color: var(--sacred-highlight);
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 1rem;
          color: var(--sacred-text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .hero-actions {
          display: flex;
          gap: 2rem;
          justify-content: center;
          margin-bottom: 4rem;
        }

        .scroll-indicator {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          color: var(--sacred-text-secondary);
        }

        .indicator-orb {
          width: 4px;
          height: 40px;
          background: var(--sacred-highlight);
          border-radius: 2px;
        }

        .sacred-loading-container,
        .ethical-error-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @media (max-width: 768px) {
          .sacred-title {
            font-size: 2.5rem;
          }

          .hero-subtitle {
            font-size: 1.2rem;
          }

          .venture-stats {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .hero-actions {
            flex-direction: column;
            align-items: center;
          }

          .legacy-orbits {
            width: 400px;
            height: 400px;
          }

          .venture-orb {
            width: 60px;
            height: 60px;
          }

          .venture-logo {
            width: 30px;
            height: 30px;
          }
        }
      `}</style>
    </motion.section>
  );
};

export default PortfolioHero;