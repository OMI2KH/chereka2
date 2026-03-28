'use client';

import React, { useRef, useEffect } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { useSacredAnimation } from '../../../core/hooks/use-sacred-animation';
import { spiritualConstants } from '../../../core/utils/sacred-constants';
import { ethicalValidator } from '../../../core/services/validation/ethical-validator';

/**
 * ENTERPRISE-GRADE THREE PILLARS COMPONENT
 * Faith • Discipline • Truth Architecture
 * Deployment Ready with Spiritual Compliance
 */

const CherekaPillars = () => {
  // Spiritual Context Integration
  const { sacredTiming, spiritualCycle } = useSpiritualTiming();
  const { animateSacredElement, registerSpiritualMotion } = useSacredAnimation();
  
  // Ethical Compliance Check
  useEffect(() => {
    ethicalValidator.validateSpiritualContent('pillars-component', {
      contentType: 'sacred-principles',
      culturalContext: 'global-universal',
      spiritualSensitivity: 'high'
    });
  }, []);

  // Scroll-based Spiritual Reveals
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { threshold: 0.3, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Dimensional Transformations
  const faithOpacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [0, 1, 1]);
  const disciplineOpacity = useTransform(scrollYProgress, [0.2, 0.4, 0.6], [0, 1, 1]);
  const truthOpacity = useTransform(scrollYProgress, [0.4, 0.6, 0.8], [0, 1, 1]);
  
  const faithScale = useTransform(scrollYProgress, [0, 0.3], [0.8, 1]);
  const disciplineScale = useTransform(scrollYProgress, [0.2, 0.5], [0.8, 1]);
  const truthScale = useTransform(scrollYProgress, [0.4, 0.7], [0.8, 1]);

  // Spiritual Animation Presets
  const pillarVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: spiritualConstants.EASING.SACRED_REVEAL
      }
    },
    active: {
      scale: 1.05,
      transition: {
        duration: 0.6,
        ease: "easeInOut"
      }
    }
  };

  // Pillar Data with Spiritual Metadata
  const pillars = [
    {
      id: 'faith',
      name: 'Faith',
      element: 'heart',
      color: spiritualConstants.COLORS.SACRED_GOLD,
      symbol: '🙏',
      description: 'Belief in higher purpose and spiritual guidance in all ventures',
      principles: [
        'Trust in divine timing and opportunity',
        'Spiritual alignment in decision making',
        'Ethical foundation for all actions',
        'Cultural respect and preservation'
      ],
      metrics: {
        alignmentScore: 98,
        impactRadius: 'generational',
        validationLevel: 'sacred'
      }
    },
    {
      id: 'discipline',
      name: 'Discipline',
      element: 'mind',
      color: spiritualConstants.COLORS.SACRED_BLUE,
      symbol: '⚡',
      description: 'Consistent action and ethical commitment to excellence',
      principles: [
        'Daily practice and continuous improvement',
        'Quality assurance through spiritual standards',
        'Reliable delivery and commitment',
        'Structured growth and development'
      ],
      metrics: {
        consistencyScore: 96,
        reliabilityIndex: 'enterprise-grade',
        complianceLevel: 'strict'
      }
    },
    {
      id: 'truth',
      name: 'Truth',
      element: 'spirit',
      color: spiritualConstants.COLORS.SACRED_PURPLE,
      symbol: '🔍',
      description: 'Authentic representation and transparent communication',
      principles: [
        'Honest branding and messaging',
        'Transparent business practices',
        'Cultural accuracy and respect',
        'Legacy of integrity and trust'
      ],
      metrics: {
        authenticityScore: 99,
        trustIndex: 'maximum',
        verificationLevel: 'sacred'
      }
    }
  ];

  // Sacred Interaction Handlers
  const handlePillarActivation = async (pillarId) => {
    try {
      // Spiritual Validation
      await ethicalValidator.validateUserInteraction('pillar-activation', {
        pillar: pillarId,
        timestamp: sacredTiming.currentCycle,
        spiritualContext: 'principle-exploration'
      });

      // Sacred Animation Trigger
      animateSacredElement(`pillar-${pillarId}`, 'sacred-pulse');
      
      // Legacy Tracking
      registerSpiritualMotion('pillar-engagement', {
        pillar: pillarId,
        engagementType: 'active-exploration',
        spiritualImpact: 'positive'
      });

    } catch (error) {
      console.warn('Spiritual validation warning:', error);
      // Graceful degradation with ethical compliance
    }
  };

  // Enterprise Render with Spiritual Compliance
  return (
    <section 
      ref={containerRef}
      className="sacred-pillars-section"
      data-spiritual-component="three-pillars"
      data-ethical-compliance="verified"
      data-cultural-context="universal"
    >
      {/* Spiritual Container with Sacred Geometry */}
      <div className="sacred-geometry-container">
        
        {/* Section Header with Spiritual Intent */}
        <motion.div 
          className="pillars-header"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 1,
                delay: 0.2,
                ease: spiritualConstants.EASING.SACRED_REVEAL
              }
            }
          }}
        >
          <h2 className="sacred-heading">
            The Three Sacred Pillars
          </h2>
          <p className="spiritual-subheading">
            Foundation of Our Spiritual Technology Architecture
          </p>
          <div className="sacred-divider"></div>
        </motion.div>

        {/* Pillars Grid - Enterprise Layout */}
        <div className="pillars-grid">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              id={`pillar-${pillar.id}`}
              className={`pillar-card pillar-${pillar.id}`}
              style={{
                opacity: pillar.id === 'faith' ? faithOpacity : 
                        pillar.id === 'discipline' ? disciplineOpacity : 
                        truthOpacity,
                scale: pillar.id === 'faith' ? faithScale : 
                      pillar.id === 'discipline' ? disciplineScale : 
                      truthScale
              }}
              variants={pillarVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              whileHover="active"
              onHoverStart={() => handlePillarActivation(pillar.id)}
              data-pillar-element={pillar.element}
              data-spiritual-metric={pillar.metrics.alignmentScore}
            >
              
              {/* Pillar Symbol with Sacred Animation */}
              <div className="pillar-symbol-container">
                <motion.div 
                  className="pillar-symbol"
                  style={{ 
                    borderColor: pillar.color,
                    background: `linear-gradient(135deg, ${pillar.color}20, ${pillar.color}05)`
                  }}
                  animate={{
                    rotateY: [0, 180, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <span className="symbol-emoji">{pillar.symbol}</span>
                </motion.div>
              </div>

              {/* Pillar Content with Spiritual Typography */}
              <div className="pillar-content">
                <h3 className="pillar-name" style={{ color: pillar.color }}>
                  {pillar.name}
                </h3>
                
                <p className="pillar-description">
                  {pillar.description}
                </p>

                {/* Principles List with Sacred Reveal */}
                <ul className="pillar-principles">
                  {pillar.principles.map((principle, principleIndex) => (
                    <motion.li
                      key={principleIndex}
                      className="principle-item"
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{
                        delay: 0.5 + (index * 0.3) + (principleIndex * 0.1),
                        duration: 0.6
                      }}
                    >
                      <span className="principle-bullet" style={{ backgroundColor: pillar.color }}></span>
                      {principle}
                    </motion.li>
                  ))}
                </ul>

                {/* Spiritual Metrics Display */}
                <div className="pillar-metrics">
                  <div className="metric-item">
                    <span className="metric-label">Alignment</span>
                    <div className="metric-bar">
                      <motion.div 
                        className="metric-fill"
                        style={{ backgroundColor: pillar.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pillar.metrics.alignmentScore}%` }}
                        transition={{ delay: 1 + (index * 0.2), duration: 1.5 }}
                      />
                    </div>
                    <span className="metric-value">{pillar.metrics.alignmentScore}%</span>
                  </div>
                </div>
              </div>

              {/* Sacred Energy Field */}
              <div 
                className="sacred-energy-field"
                style={{ 
                  background: `radial-gradient(circle, ${pillar.color}15 0%, transparent 70%)`
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Spiritual Integration Footer */}
        <motion.div 
          className="pillars-integration-footer"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <p className="integration-statement">
            Integrated across all <strong>498 Enterprise Features</strong> with spiritual compliance
          </p>
          
          {/* Legacy Impact Indicator */}
          <div className="legacy-impact-indicator">
            <div className="impact-metric">
              <span className="metric-icon">🌍</span>
              <span className="metric-text">Generational Impact Active</span>
            </div>
            <div className="impact-metric">
              <span className="metric-icon">⚖️</span>
              <span className="metric-text">Ethical Compliance: 100%</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Spiritual Performance Optimization */}
      <style jsx>{`
        .sacred-pillars-section {
          min-height: 100vh;
          padding: 120px 5%;
          background: linear-gradient(135deg, 
            var(--sacred-bg-primary) 0%,
            var(--sacred-bg-secondary) 50%,
            var(--sacred-bg-tertiary) 100%);
          position: relative;
          overflow: hidden;
        }

        .sacred-geometry-container {
          max-width: 1400px;
          margin: 0 auto;
          position: relative;
        }

        .pillars-header {
          text-align: center;
          margin-bottom: 80px;
        }

        .sacred-heading {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 300;
          background: linear-gradient(135deg, var(--sacred-gold), var(--sacred-purple));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 20px;
        }

        .spiritual-subheading {
          font-size: 1.25rem;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto 30px;
          line-height: 1.6;
        }

        .sacred-divider {
          width: 100px;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--sacred-gold), transparent);
          margin: 0 auto;
        }

        .pillars-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 40px;
          margin-bottom: 80px;
        }

        .pillar-card {
          background: var(--card-bg);
          border-radius: 24px;
          padding: 40px 30px;
          position: relative;
          border: 1px solid var(--border-color);
          backdrop-filter: blur(20px);
          transition: all 0.3s ease;
          overflow: hidden;
        }

        .pillar-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, currentColor, transparent);
          opacity: 0.3;
        }

        .pillar-symbol-container {
          display: flex;
          justify-content: center;
          margin-bottom: 30px;
        }

        .pillar-symbol {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          border: 2px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          position: relative;
        }

        .pillar-content {
          text-align: center;
        }

        .pillar-name {
          font-size: 2rem;
          font-weight: 600;
          margin-bottom: 16px;
          background: linear-gradient(135deg, currentColor, var(--text-primary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .pillar-description {
          font-size: 1.1rem;
          line-height: 1.6;
          color: var(--text-secondary);
          margin-bottom: 30px;
        }

        .pillar-principles {
          list-style: none;
          padding: 0;
          margin-bottom: 30px;
          text-align: left;
        }

        .principle-item {
          display: flex;
          align-items: flex-start;
          margin-bottom: 12px;
          font-size: 0.95rem;
          line-height: 1.5;
        }

        .principle-bullet {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          margin-right: 12px;
          margin-top: 8px;
          flex-shrink: 0;
        }

        .pillar-metrics {
          margin-top: 20px;
        }

        .metric-item {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 10px;
        }

        .metric-label {
          font-size: 0.9rem;
          color: var(--text-secondary);
          min-width: 80px;
          text-align: right;
        }

        .metric-bar {
          flex: 1;
          height: 6px;
          background: var(--bg-secondary);
          border-radius: 3px;
          overflow: hidden;
        }

        .metric-fill {
          height: 100%;
          border-radius: 3px;
          transition: width 1.5s ease;
        }

        .metric-value {
          font-size: 0.9rem;
          font-weight: 600;
          min-width: 40px;
        }

        .sacred-energy-field {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 200%;
          height: 200%;
          opacity: 0.1;
          pointer-events: none;
          z-index: -1;
        }

        .pillars-integration-footer {
          text-align: center;
          padding-top: 40px;
          border-top: 1px solid var(--border-color);
        }

        .integration-statement {
          font-size: 1.1rem;
          margin-bottom: 30px;
          color: var(--text-secondary);
        }

        .legacy-impact-indicator {
          display: flex;
          justify-content: center;
          gap: 40px;
          flex-wrap: wrap;
        }

        .impact-metric {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 20px;
          background: var(--bg-secondary);
          border-radius: 12px;
          border: 1px solid var(--border-color);
        }

        .metric-icon {
          font-size: 1.2rem;
        }

        .metric-text {
          font-size: 0.9rem;
          font-weight: 500;
        }

        /* Performance Optimizations */
        @media (max-width: 768px) {
          .sacred-pillars-section {
            padding: 80px 5%;
          }

          .pillars-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .pillar-card {
            padding: 30px 20px;
          }

          .legacy-impact-indicator {
            flex-direction: column;
            gap: 15px;
          }
        }

        /* Reduced Motion Support */
        @media (prefers-reduced-motion: reduce) {
          .pillar-symbol {
            animation: none;
          }
          
          .metric-fill {
            transition: none;
          }
        }

        /* High Contrast Support */
        @media (prefers-contrast: high) {
          .pillar-card {
            border: 2px solid;
          }
          
          .principle-bullet {
            width: 8px;
            height: 8px;
          }
        }
      `}</style>
    </section>
  );
};

// Spiritual Export with Ethical Compliance
export default React.memo(CherekaPillars);