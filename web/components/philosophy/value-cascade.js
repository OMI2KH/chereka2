/**
 * Value Cascade Component - Enterprise Grade
 * Spiritual Architecture: Three Pillars Integration
 * Dimensional Experience: 4D Scroll System
 * Legacy Building: Generational Impact Visualization
 */

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDimensionScroll } from '../../../core/hooks/use-dimension-scroll';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { spiritualHelpers } from '../../../core/utils/spiritual-helpers';
import { ethicalConstants } from '../../../core/utils/ethical-constants';

// Enterprise Constants
const CASCADE_CONFIG = {
  // Spiritual Architecture
  PILLARS: {
    FAITH: { level: 0, color: '#8B5CF6', weight: 0.4 },
    DISCIPLINE: { level: 1, color: '#10B981', weight: 0.35 },
    TRUTH: { level: 2, color: '#F59E0B', weight: 0.25 }
  },
  
  // Dimensional Scroll Integration
  SCROLL_DEPTHS: {
    SURFACE: 0,
    SHALLOW: 0.25,
    DEEP: 0.5,
    PROFOUND: 0.75,
    TRANSFORMATIVE: 1
  },
  
  // Animation Presets
  TEMPORAL_FLOW: {
    DURATION: {
      ENTER: 1200,
      EXIT: 800,
      CASCADE: 400,
      LEGACY: 2000
    },
    EASING: {
      SPIRITUAL: [0.4, 0.0, 0.2, 1.0],
      CASCADE: [0.65, 0.05, 0.36, 1.0]
    }
  }
};

/**
 * Enterprise Value Cascade Component
 * Implements spiritual architecture with dimensional UX
 */
const ValueCascade = ({ 
  values = [],
  onValueSelect,
  spiritualMode = 'balanced',
  culturalContext = 'universal',
  legacyMode = false,
  className = ''
}) => {
  // Refs for dimensional calculations
  const containerRef = useRef(null);
  const cascadeRef = useRef(null);
  const pillarRefs = useRef([]);
  
  // Enterprise State Management
  const [activePillar, setActivePillar] = useState(null);
  const [cascadeProgress, setCascadeProgress] = useState(0);
  const [dimensionalDepth, setDimensionalDepth] = useState(0);
  const [ethicalStatus, setEthicalStatus] = useState('validating');
  
  // Enterprise Hooks Integration
  const { scrollY, scrollDirection, velocity } = useDimensionScroll();
  const { spiritualCycle, sacredTiming } = useSpiritualTiming();
  const { validateContent, culturalAppropriateness } = useEthicalValidation();
  
  /**
   * Spiritual Value Validation - Enterprise Grade
   */
  const validateValues = useCallback(async (values) => {
    try {
      setEthicalStatus('validating');
      
      const validationResults = await Promise.all(
        values.map(async (value) => {
          const ethicalCheck = await validateContent({
            content: value.content,
            context: 'spiritual_cascade',
            culturalContext,
            spiritualMode
          });
          
          const culturalCheck = await culturalAppropriateness({
            symbols: value.symbols,
            colors: value.colors,
            culturalContext
          });
          
          return {
            ...value,
            ethicalScore: ethicalCheck.score,
            culturalAppropriate: culturalCheck.appropriate,
            validationHash: spiritualHelpers.generateSpiritualHash(value)
          };
        })
      );
      
      const allValid = validationResults.every(v => 
        v.ethicalScore >= ethicalConstants.MIN_ETHICAL_SCORE && 
        v.culturalAppropriate
      );
      
      setEthicalStatus(allValid ? 'valid' : 'requires_review');
      return validationResults;
      
    } catch (error) {
      console.error('Value validation failed:', error);
      setEthicalStatus('validation_error');
      return values;
    }
  }, [validateContent, culturalAppropriateness, culturalContext, spiritualMode]);

  /**
   * Dimensional Scroll Integration - 4D Experience
   */
  useEffect(() => {
    if (!containerRef.current) return;
    
    const handleDimensionalScroll = () => {
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const elementTop = rect.top;
      const elementVisible = viewportHeight - elementTop;
      
      if (elementVisible > 0) {
        const progress = Math.max(0, Math.min(1, 
          (viewportHeight - elementTop) / (viewportHeight + rect.height)
        ));
        
        setDimensionalDepth(progress);
        
        // Update cascade based on scroll depth
        const depthLevel = Object.entries(CASCADE_CONFIG.SCROLL_DEPTHS)
          .find(([_, threshold]) => progress >= threshold);
        
        if (depthLevel) {
          setCascadeProgress(progress);
        }
      }
    };
    
    // Enhanced scroll listener with performance optimization
    let ticking = false;
    const scrollHandler = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleDimensionalScroll();
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', scrollHandler, { passive: true });
    handleDimensionalScroll();
    
    return () => window.removeEventListener('scroll', scrollHandler);
  }, []);

  /**
   * Spiritual Cascade Animation Engine
   */
  const getCascadeVariants = (pillar, index) => {
    const baseDelay = index * CASCADE_CONFIG.TEMPORAL_FLOW.DURATION.CASCADE;
    const scrollModifier = dimensionalDepth * 500;
    const spiritualModifier = sacredTiming.cyclePosition * 200;
    
    return {
      initial: {
        opacity: 0,
        y: 50,
        scale: 0.8,
        rotateX: -45
      },
      enter: {
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        transition: {
          duration: CASCADE_CONFIG.TEMPORAL_FLOW.DURATION.ENTER / 1000,
          delay: (baseDelay + scrollModifier + spiritualModifier) / 1000,
          ease: CASCADE_CONFIG.TEMPORAL_FLOW.EASING.SPIRITUAL,
          type: "spring",
          stiffness: 80,
          damping: 12
        }
      },
      exit: {
        opacity: 0,
        y: -50,
        scale: 0.9,
        rotateX: 25,
        transition: {
          duration: CASCADE_CONFIG.TEMPORAL_FLOW.DURATION.EXIT / 1000,
          ease: CASCADE_CONFIG.TEMPORAL_FLOW.EASING.CASCADE
        }
      },
      active: {
        scale: 1.05,
        y: -10,
        boxShadow: `0 20px 40px ${pillar.color}40`,
        transition: {
          duration: 0.3,
          ease: "easeOut"
        }
      },
      cascade: {
        y: [0, -5, 0],
        transition: {
          duration: 2,
          ease: "easeInOut",
          repeat: Infinity,
          delay: index * 0.2
        }
      }
    };
  };

  /**
   * Legacy Building Visualization
   */
  const renderLegacyImpact = (value, pillar) => {
    if (!legacyMode) return null;
    
    const legacyScore = spiritualHelpers.calculateLegacyImpact({
      valueWeight: pillar.weight,
      ethicalScore: value.ethicalScore,
      temporalDepth: dimensionalDepth
    });
    
    return (
      <motion.div 
        className="legacy-impact-indicator"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="legacy-ring" 
             style={{ 
               '--legacy-score': legacyScore,
               '--pillar-color': pillar.color 
             }} />
        <span className="legacy-value">
          {Math.round(legacyScore * 100)}%
        </span>
      </motion.div>
    );
  };

  /**
   * Enterprise Event Handlers
   */
  const handlePillarInteraction = useCallback((pillar, value, event) => {
    // Spiritual validation before interaction
    if (ethicalStatus !== 'valid') {
      console.warn('Interaction blocked: Ethical validation pending');
      return;
    }
    
    setActivePillar(pillar.level);
    
    // Dimensional feedback
    if (cascadeRef.current) {
      cascadeRef.current.style.setProperty('--active-color', pillar.color);
    }
    
    // Spiritual analytics tracking
    spiritualHelpers.trackSpiritualInteraction({
      type: 'pillar_selection',
      pillar: pillar.level,
      value: value.id,
      depth: dimensionalDepth,
      timing: sacredTiming
    });
    
    // Call parent handler with enriched data
    if (onValueSelect) {
      onValueSelect({
        ...value,
        pillar,
        dimensionalContext: {
          depth: dimensionalDepth,
          scrollVelocity: velocity,
          spiritualCycle: spiritualCycle.current
        }
      });
    }
  }, [ethicalStatus, dimensionalDepth, velocity, spiritualCycle, sacredTiming, onValueSelect]);

  /**
   * Effect: Initialize Spiritual Validation
   */
  useEffect(() => {
    validateValues(values);
  }, [values, validateValues]);

  // Render nothing if ethical validation fails
  if (ethicalStatus === 'validation_error') {
    return (
      <div className="ethical-validation-error">
        <div className="sacred-symbol">⚠️</div>
        <p>Spiritual validation required for value display</p>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className={`
        value-cascade-enterprise
        ${className}
        depth-${Math.floor(dimensionalDepth * 4)}
        spiritual-mode-${spiritualMode}
        ${ethicalStatus}
        ${legacyMode ? 'legacy-enabled' : ''}
      `}
      data-spiritual-cycle={spiritualCycle.current}
      data-ethical-status={ethicalStatus}
    >
      {/* Dimensional Background Effects */}
      <div className="dimensional-background">
        <motion.div 
          className="depth-plane surface"
          animate={{ 
            opacity: dimensionalDepth > CASCADE_CONFIG.SCROLL_DEPTHS.SURFACE ? 0.1 : 0 
          }}
        />
        <motion.div 
          className="depth-plane shallow"
          animate={{ 
            opacity: dimensionalDepth > CASCADE_CONFIG.SCROLL_DEPTHS.SHALLOW ? 0.2 : 0 
          }}
        />
        <motion.div 
          className="depth-plane deep"
          animate={{ 
            opacity: dimensionalDepth > CASCADE_CONFIG.SCROLL_DEPTHS.DEEP ? 0.3 : 0 
          }}
        />
      </div>

      {/* Main Cascade Container */}
      <div 
        ref={cascadeRef}
        className="cascade-container"
        style={{
          '--cascade-progress': cascadeProgress,
          '--dimensional-depth': dimensionalDepth,
          '--scroll-velocity': Math.min(velocity, 1)
        }}
      >
        <AnimatePresence mode="wait">
          {/* Three Pillars Integration */}
          {Object.entries(CASCADE_CONFIG.PILLARS).map(([pillarName, pillar], pillarIndex) => {
            const pillarValues = values.filter(v => v.pillar === pillarName.toLowerCase());
            
            return (
              <motion.div
                key={pillarName}
                ref={el => pillarRefs.current[pillarIndex] = el}
                className={`
                  pillar-column
                  pillar-${pillarName.toLowerCase()}
                  ${activePillar === pillar.level ? 'active' : ''}
                `}
                style={{
                  '--pillar-color': pillar.color,
                  '--pillar-weight': pillar.weight,
                  '--pillar-index': pillarIndex
                }}
                variants={{
                  initial: { opacity: 0, x: -50 },
                  enter: { 
                    opacity: 1, 
                    x: 0,
                    transition: {
                      delay: pillarIndex * 0.2,
                      duration: 0.8
                    }
                  }
                }}
                initial="initial"
                animate="enter"
              >
                {/* Pillar Header */}
                <motion.div 
                  className="pillar-header"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <h3 className="pillar-name">{pillarName}</h3>
                  <div 
                    className="pillar-weight"
                    data-weight={pillar.weight}
                  >
                    {Math.round(pillar.weight * 100)}%
                  </div>
                </motion.div>

                {/* Values Cascade */}
                <div className="values-cascade">
                  <AnimatePresence>
                    {pillarValues.map((value, valueIndex) => (
                      <motion.div
                        key={value.id}
                        className={`
                          value-card
                          ${value.ethicalScore >= 0.9 ? 'ethically-excellent' : ''}
                          ${value.culturalAppropriate ? 'culturally-appropriate' : ''}
                        `}
                        variants={getCascadeVariants(pillar, valueIndex)}
                        initial="initial"
                        animate={['enter', dimensionalDepth > 0.3 ? 'cascade' : '']}
                        exit="exit"
                        whileHover="active"
                        onClick={(e) => handlePillarInteraction(pillar, value, e)}
                        data-ethical-score={value.ethicalScore}
                        data-cultural-appropriate={value.culturalAppropriate}
                      >
                        {/* Value Content */}
                        <div className="value-content">
                          <div className="value-symbol">
                            {value.symbol || spiritualHelpers.getSacredSymbol(value.type)}
                          </div>
                          <h4 className="value-title">{value.title}</h4>
                          <p className="value-description">{value.description}</p>
                          
                          {/* Ethical Badge */}
                          {value.ethicalScore && (
                            <div 
                              className="ethical-badge"
                              style={{ 
                                '--ethical-score': value.ethicalScore 
                              }}
                            >
                              {Math.round(value.ethicalScore * 100)}%
                            </div>
                          )}
                        </div>

                        {/* Legacy Impact Visualization */}
                        {legacyMode && renderLegacyImpact(value, pillar)}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Spiritual Progress Indicator */}
      <motion.div 
        className="spiritual-progress"
        animate={{ 
          scaleX: cascadeProgress,
          opacity: cascadeProgress > 0 ? 1 : 0
        }}
        transition={{ type: "spring", stiffness: 100 }}
      />

      {/* Enterprise CSS Variables for Dynamic Styling */}
      <style jsx>{`
        .value-cascade-enterprise {
          --pillar-count: 3;
          --cascade-timing: ${CASCADE_CONFIG.TEMPORAL_FLOW.DURATION.CASCADE}ms;
          --spiritual-easing: ${CASCADE_CONFIG.TEMPORAL_FLOW.EASING.SPIRITUAL};
          --dimensional-parallax: calc(var(--dimensional-depth) * 100px);
          
          position: relative;
          min-height: 100vh;
          padding: 4rem 2rem;
          background: linear-gradient(
            calc(var(--dimensional-depth) * 180deg),
            var(--sacred-bg-primary),
            var(--sacred-bg-secondary)
          );
          overflow: hidden;
        }

        .dimensional-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
        }

        .depth-plane {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--sacred-gradient-dimensional);
          transition: opacity 0.6s var(--spiritual-easing);
        }

        .cascade-container {
          display: grid;
          grid-template-columns: repeat(var(--pillar-count), 1fr);
          gap: 2rem;
          max-width: 1400px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
          transform: translateY(calc(var(--dimensional-parallax) * 0.5));
        }

        .pillar-column {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          padding: 2rem;
          border-radius: 24px;
          background: var(--sacred-bg-card);
          backdrop-filter: blur(20px);
          border: 1px solid var(--sacred-border);
          transition: all 0.4s var(--spiritual-easing);
          position: relative;
        }

        .pillar-column.active {
          transform: translateY(-10px);
          box-shadow: 0 20px 60px color-mix(in srgb, var(--pillar-color) 20%, transparent);
        }

        .pillar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 1rem;
          border-bottom: 2px solid color-mix(in srgb, var(--pillar-color) 30%, transparent);
          cursor: pointer;
        }

        .pillar-name {
          color: var(--pillar-color);
          font-size: 1.5rem;
          font-weight: 700;
          margin: 0;
        }

        .pillar-weight {
          background: var(--pillar-color);
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.875rem;
          font-weight: 600;
        }

        .values-cascade {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .value-card {
          background: var(--sacred-bg-value);
          border: 1px solid color-mix(in srgb, var(--pillar-color) 15%, transparent);
          border-radius: 16px;
          padding: 1.5rem;
          cursor: pointer;
          position: relative;
          transition: all 0.3s var(--spiritual-easing);
        }

        .value-card:hover {
          border-color: color-mix(in srgb, var(--pillar-color) 40%, transparent);
          transform: translateY(-2px);
        }

        .value-card.ethically-excellent {
          border-left: 4px solid var(--ethical-excellent);
        }

        .value-card.culturally-appropriate::after {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          width: 12px;
          height: 12px;
          background: var(--cultural-appropriate);
          border-radius: 50%;
        }

        .value-content {
          position: relative;
        }

        .value-symbol {
          font-size: 2rem;
          margin-bottom: 1rem;
          opacity: 0.8;
        }

        .value-title {
          color: var(--sacred-text-primary);
          font-size: 1.125rem;
          font-weight: 600;
          margin: 0 0 0.5rem 0;
        }

        .value-description {
          color: var(--sacred-text-secondary);
          font-size: 0.875rem;
          line-height: 1.5;
          margin: 0;
        }

        .ethical-badge {
          position: absolute;
          top: 0;
          right: 0;
          background: linear-gradient(
            45deg,
            color-mix(in srgb, var(--ethical-good) calc(var(--ethical-score) * 100%), transparent),
            color-mix(in srgb, var(--ethical-excellent) calc(var(--ethical-score) * 100%), transparent)
          );
          color: white;
          padding: 0.25rem 0.5rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .legacy-impact-indicator {
          position: absolute;
          bottom: 1rem;
          right: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .legacy-ring {
          width: 24px;
          height: 24px;
          border: 2px solid color-mix(in srgb, var(--pillar-color) 50%, transparent);
          border-radius: 50%;
          position: relative;
        }

        .legacy-ring::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 16px;
          height: 16px;
          background: conic-gradient(
            var(--pillar-color) 0% calc(var(--legacy-score) * 100%),
            transparent calc(var(--legacy-score) * 100%) 100%
          );
          border-radius: 50%;
          mask: radial-gradient(transparent 55%, black 56%);
        }

        .legacy-value {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--pillar-color);
        }

        .spiritual-progress {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #8B5CF6, #10B981, #F59E0B);
          transform-origin: left;
          z-index: 1000;
        }

        .ethical-validation-error {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 4rem 2rem;
          text-align: center;
          background: var(--sacred-bg-error);
          border-radius: 16px;
          border: 1px solid var(--sacred-border-error);
        }

        .sacred-symbol {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        /* Reduced Motion Support */
        @media (prefers-reduced-motion: reduce) {
          .value-cascade-enterprise {
            --dimensional-parallax: 0px;
          }
          
          .value-card {
            transition: none;
          }
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .cascade-container {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          
          .pillar-column {
            padding: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

// Enterprise Prop Validation
ValueCascade.propTypes = {
  values: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    pillar: PropTypes.oneOf(['faith', 'discipline', 'truth']).isRequired,
    symbol: PropTypes.string,
    type: PropTypes.string,
    content: PropTypes.object,
    symbols: PropTypes.array,
    colors: PropTypes.array
  })).isRequired,
  onValueSelect: PropTypes.func,
  spiritualMode: PropTypes.oneOf(['balanced', 'devotional', 'contemplative']),
  culturalContext: PropTypes.string,
  legacyMode: PropTypes.bool,
  className: PropTypes.string
};

ValueCascade.defaultProps = {
  spiritualMode: 'balanced',
  culturalContext: 'universal',
  legacyMode: false
};

export default React.memo(ValueCascade);