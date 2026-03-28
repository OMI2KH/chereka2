// web/components/feedback/spiritual-loading.js

'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { sacredConstants } from '../../../core/utils/sacred-formatters';
import { spiritualHelpers } from '../../../core/utils/spiritual-helpers';

/**
 * Spiritual Loading Component
 * 
 * Enterprise-grade loading system with:
 * - Sacred geometry animations
 * - Dimensional scroll integration
 * - Ethical progress validation
 * - Spiritual timing synchronization
 * - Cultural context awareness
 */

// Sacred loading states aligned with spiritual principles
const SACRED_LOADING_STATES = {
  INITIATING: 'initiating',
  CONNECTING: 'connecting',
  HARMONIZING: 'harmonizing',
  ILLUMINATING: 'illuminating',
  COMPLETE: 'complete'
};

// Spiritual progress messages with cultural sensitivity
const SPIRITUAL_MESSAGES = {
  [SACRED_LOADING_STATES.INITIATING]: {
    message: 'Initializing sacred connection...',
    affirmation: 'We begin with pure intention',
    duration: 800
  },
  [SACRED_LOADING_STATES.CONNECTING]: {
    message: 'Connecting with universal energy...',
    affirmation: 'All things are interconnected',
    duration: 1200
  },
  [SACRED_LOADING_STATES.HARMONIZING]: {
    message: 'Harmonizing spiritual frequencies...',
    affirmation: 'Balance creates beauty',
    duration: 1000
  },
  [SACRED_LOADING_STATES.ILLUMINATING]: {
    message: 'Illuminating your path...',
    affirmation: 'Truth reveals itself',
    duration: 1500
  }
};

// Sacred geometry configurations
const SACRED_GEOMETRY = {
  FLOWER_OF_LIFE: 'flowerOfLife',
  SEED_OF_LIFE: 'seedOfLife',
  METATRONS_CUBE: 'metatronsCube',
  SRI_YANTRA: 'sriYantra'
};

export const SpiritualLoading = React.memo(function SpiritualLoading({
  // Core props
  isLoading = false,
  progress = 0,
  type = 'page',
  size = 'medium',
  
  // Spiritual customization
  sacredGeometry = SACRED_GEOMETRY.FLOWER_OF_LIFE,
  spiritualPrinciples = ['truth', 'discipline', 'faith'],
  culturalContext = 'universal',
  
  // Dimensional features
  enable4DScroll = true,
  depthPerception = true,
  temporalLayers = 3,
  
  // Ethical features
  validateProgress = true,
  showAffirmations = true,
  enableSpiritualAnalytics = true,
  
  // Animation properties
  animationDuration = 2.5,
  transitionType = 'sacred',
  
  // Event handlers
  onSpiritualProgress,
  onEthicalValidation,
  onDimensionalReady,
  
  // Accessibility
  ariaLabel = 'Spiritual loading in progress',
  ariaLive = 'polite',
  
  // Styling
  className = '',
  theme = 'spiritual',
  ...ethicalProps
}) {
  // State management with spiritual context
  const [currentState, setCurrentState] = useState(SACRED_LOADING_STATES.INITIATING);
  const [dimensionalProgress, setDimensionalProgress] = useState({ x: 0, y: 0, z: 0, t: 0 });
  const [ethicalScore, setEthicalScore] = useState(0);
  const [sacredElements, setSacredElements] = useState([]);

  // Custom hooks for spiritual functionality
  const { getSpiritualTiming, synchronizeWithUniversal } = useSpiritualTiming();
  const { validateEthicalProgress, checkCulturalAppropriateness } = useEthicalValidation();

  // Spiritual progress calculation
  const calculateSpiritualProgress = useCallback((rawProgress) => {
    if (!validateProgress) return rawProgress;
    
    const baseProgress = Math.min(100, Math.max(0, rawProgress));
    const spiritualMultiplier = spiritualPrinciples.length / 3;
    const ethicalBonus = ethicalScore * 0.1;
    
    return Math.min(100, baseProgress * spiritualMultiplier + ethicalBonus);
  }, [validateProgress, spiritualPrinciples.length, ethicalScore]);

  // Dimensional progress handler
  const updateDimensionalProgress = useCallback((progress) => {
    if (!enable4DScroll) return;

    const dimensionalValues = {
      x: progress * 0.8 + Math.sin(progress * 0.01) * 20,
      y: progress * 0.6 + Math.cos(progress * 0.01) * 15,
      z: progress * 0.4,
      t: progress * 0.2 + Date.now() * 0.0001
    };
    
    setDimensionalProgress(dimensionalValues);
    onDimensionalReady?.(dimensionalValues);
  }, [enable4DScroll, onDimensionalReady]);

  // Sacred geometry generator
  const generateSacredGeometry = useCallback((geometryType, progress) => {
    const elements = [];
    const baseSize = size === 'small' ? 40 : size === 'large' ? 120 : 80;
    
    switch (geometryType) {
      case SACRED_GEOMETRY.FLOWER_OF_LIFE:
        for (let i = 0; i < 19; i++) {
          const angle = (i / 19) * Math.PI * 2;
          const radius = baseSize * (0.3 + progress * 0.7);
          elements.push({
            id: i,
            x: Math.cos(angle) * radius,
            y: Math.sin(angle) * radius,
            size: baseSize * 0.1 * (1 + progress * 0.5),
            opacity: 0.3 + progress * 0.7
          });
        }
        break;
        
      case SACRED_GEOMETRY.SEED_OF_LIFE:
        for (let i = 0; i < 7; i++) {
          const angle = (i / 7) * Math.PI * 2;
          const radius = baseSize * (0.4 + progress * 0.6);
          elements.push({
            id: i,
            x: Math.cos(angle) * radius,
            y: Math.sin(angle) * radius,
            size: baseSize * 0.15,
            opacity: 0.4 + progress * 0.6
          });
        }
        break;
        
      default:
        // Default sacred pattern
        for (let i = 0; i < 12; i++) {
          const angle = (i / 12) * Math.PI * 2;
          const radius = baseSize * (0.5 + progress * 0.5);
          elements.push({
            id: i,
            x: Math.cos(angle) * radius,
            y: Math.sin(angle) * radius,
            size: baseSize * 0.12,
            opacity: 0.5 + progress * 0.5
          });
        }
    }
    
    return elements;
  }, [size]);

  // Spiritual state machine
  useEffect(() => {
    if (!isLoading) {
      setCurrentState(SACRED_LOADING_STATES.COMPLETE);
      return;
    }

    const states = Object.values(SACRED_LOADING_STATES).filter(state => state !== SACRED_LOADING_STATES.COMPLETE);
    let currentIndex = 0;

    const stateInterval = setInterval(() => {
      if (currentIndex < states.length - 1) {
        setCurrentState(states[currentIndex]);
        currentIndex++;
      } else {
        clearInterval(stateInterval);
      }
    }, SPIRITUAL_MESSAGES[states[currentIndex]]?.duration || 1000);

    return () => clearInterval(stateInterval);
  }, [isLoading]);

  // Progress and animation effects
  useEffect(() => {
    if (!isLoading) return;

    const spiritualProgress = calculateSpiritualProgress(progress);
    updateDimensionalProgress(spiritualProgress);
    
    // Generate sacred geometry based on progress
    const newElements = generateSacredGeometry(sacredGeometry, spiritualProgress / 100);
    setSacredElements(newElements);

    // Validate ethical progress
    if (validateProgress) {
      validateEthicalProgress(spiritualProgress, spiritualPrinciples)
        .then(score => {
          setEthicalScore(score);
          onEthicalValidation?.(score);
        })
        .catch(error => {
          console.warn('Ethical validation warning:', error);
        });
    }

    // Spiritual analytics
    if (enableSpiritualAnalytics) {
      spiritualHelpers.trackSpiritualProgress({
        state: currentState,
        progress: spiritualProgress,
        ethicalScore,
        dimensionalProgress,
        culturalContext
      });
    }

    onSpiritualProgress?.({
      progress: spiritualProgress,
      state: currentState,
      ethicalScore,
      dimensionalProgress
    });
  }, [
    isLoading,
    progress,
    currentState,
    sacredGeometry,
    calculateSpiritualProgress,
    updateDimensionalProgress,
    validateEthicalProgress,
    spiritualPrinciples,
    onSpiritualProgress,
    onEthicalValidation,
    enableSpiritualAnalytics,
    culturalContext,
    ethicalScore,
    dimensionalProgress,
    validateProgress
  ]);

  // Sacred geometry renderer
  const renderSacredGeometry = () => {
    return sacredElements.map((element) => (
      <motion.div
        key={element.id}
        className="sacred-geometry-element"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: 1, 
          opacity: element.opacity,
          x: element.x + dimensionalProgress.x,
          y: element.y + dimensionalProgress.y
        }}
        transition={{
          type: "spring",
          stiffness: 100 + dimensionalProgress.t * 50,
          damping: 10,
          delay: element.id * 0.1
        }}
        style={{
          position: 'absolute',
          width: element.size,
          height: element.size,
          borderRadius: '50%',
          background: `radial-gradient(circle, 
            var(--color-sacred-primary) 0%, 
            var(--color-sacred-secondary) 50%, 
            transparent 70%)`,
          filter: `blur(${dimensionalProgress.z * 0.1}px)`
        }}
      />
    ));
  };

  // Current message and affirmation
  const currentMessage = SPIRITUAL_MESSAGES[currentState];
  const spiritualProgress = calculateSpiritualProgress(progress);

  if (!isLoading && currentState === SACRED_LOADING_STATES.COMPLETE) {
    return null;
  }

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          className={`
            spiritual-loading-container
            spiritual-loading-${type}
            spiritual-loading-${size}
            spiritual-theme-${theme}
            ${className}
          `}
          role="status"
          aria-label={ariaLabel}
          aria-live={ariaLive}
          data-spiritual-state={currentState}
          data-ethical-score={ethicalScore}
          data-cultural-context={culturalContext}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{
            type: "sacred",
            duration: animationDuration * 0.5
          }}
          style={{
            '--dimensional-x': `${dimensionalProgress.x}px`,
            '--dimensional-y': `${dimensionalProgress.y}px`,
            '--dimensional-z': `${dimensionalProgress.z}px`,
            '--spiritual-progress': `${spiritualProgress}%`,
          }}
          {...ethicalProps}
        >
          {/* Dimensional Background Layers */}
          {depthPerception && (
            <div className="dimensional-background-layers">
              {Array.from({ length: temporalLayers }).map((_, index) => (
                <motion.div
                  key={index}
                  className="dimensional-layer"
                  animate={{
                    scale: 1 + index * 0.1,
                    opacity: 0.1 + index * 0.05,
                    rotateZ: dimensionalProgress.t * (index + 1) * 10
                  }}
                  transition={{
                    duration: animationDuration,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                />
              ))}
            </div>
          )}

          {/* Sacred Geometry Container */}
          <div className="sacred-geometry-container">
            {renderSacredGeometry()}
            
            {/* Central Spiritual Orb */}
            <motion.div
              className="spiritual-orb"
              animate={{
                scale: [1, 1.2, 1],
                rotateZ: dimensionalProgress.t * 50,
                boxShadow: [
                  '0 0 20px var(--color-sacred-glow)',
                  '0 0 40px var(--color-sacred-glow-bright)',
                  '0 0 20px var(--color-sacred-glow)'
                ]
              }}
              transition={{
                duration: animationDuration,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>

          {/* Progress and Messages */}
          <div className="spiritual-content">
            {/* Progress Bar with Spiritual Enhancement */}
            <div className="spiritual-progress-container">
              <motion.div
                className="spiritual-progress-track"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: spiritualProgress / 100 }}
                transition={{ type: "spring", stiffness: 50 }}
              />
              <div className="spiritual-progress-ornaments">
                {spiritualPrinciples.map((principle, index) => (
                  <motion.div
                    key={principle}
                    className={`principle-ornament principle-${principle}`}
                    animate={{
                      y: [0, -10, 0],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: animationDuration,
                      delay: index * 0.3,
                      repeat: Infinity
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Spiritual Messages */}
            <div className="spiritual-messages">
              <motion.div
                key={currentState}
                className="current-message"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
              >
                {currentMessage?.message || 'Embracing spiritual connection...'}
              </motion.div>

              {/* Affirmations */}
              {showAffirmations && currentMessage?.affirmation && (
                <motion.div
                  className="spiritual-affirmation"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.7 }}
                  transition={{ delay: 0.5 }}
                >
                  "{currentMessage.affirmation}"
                </motion.div>
              )}
            </div>

            {/* Ethical Score Indicator */}
            {validateProgress && (
              <div className="ethical-score-indicator">
                <div className="ethical-score-label">Ethical Harmony</div>
                <div className="ethical-score-value">{Math.round(ethicalScore)}%</div>
              </div>
            )}
          </div>

          {/* Spiritual Analytics Beacon */}
          {enableSpiritualAnalytics && (
            <div 
              className="spiritual-analytics-beacon" 
              data-analytics-version="1.0"
            />
          )}

          {/* CSS Variables for Dynamic Styling */}
          <style jsx>{`
            .spiritual-loading-container {
              --color-sacred-primary: #8B5CF6;
              --color-sacred-secondary: #06B6D4;
              --color-sacred-glow: rgba(139, 92, 246, 0.5);
              --color-sacred-glow-bright: rgba(6, 182, 212, 0.8);
              
              position: fixed;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background: radial-gradient(
                ellipse at center,
                rgba(15, 23, 42, 0.95) 0%,
                rgba(15, 23, 42, 0.98) 100%
              );
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              z-index: ${sacredConstants.Z_INDEX_SPIRITUAL_OVERLAY};
              backdrop-filter: blur(10px);
              font-family: var(--font-sacred);
            }

            .dimensional-background-layers {
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              pointer-events: none;
            }

            .dimensional-layer {
              position: absolute;
              top: 50%;
              left: 50%;
              width: 100vmax;
              height: 100vmax;
              border: 1px solid var(--color-sacred-primary);
              border-radius: 50%;
              transform: translate(-50%, -50%);
            }

            .sacred-geometry-container {
              position: relative;
              width: 200px;
              height: 200px;
              margin-bottom: var(--spacing-sacred-large);
            }

            .spiritual-orb {
              position: absolute;
              top: 50%;
              left: 50%;
              width: 60px;
              height: 60px;
              background: radial-gradient(
                circle at 30% 30%,
                var(--color-sacred-primary),
                var(--color-sacred-secondary)
              );
              border-radius: 50%;
              transform: translate(-50%, -50%);
            }

            .spiritual-content {
              text-align: center;
              color: var(--color-sacred-text);
              max-width: 400px;
              padding: 0 var(--spacing-sacred-medium);
            }

            .spiritual-progress-container {
              width: 300px;
              height: 4px;
              background: rgba(255, 255, 255, 0.1);
              border-radius: 2px;
              margin: var(--spacing-sacred-medium) auto;
              overflow: hidden;
              position: relative;
            }

            .spiritual-progress-track {
              width: 100%;
              height: 100%;
              background: linear-gradient(
                90deg,
                var(--color-sacred-primary),
                var(--color-sacred-secondary)
              );
              border-radius: 2px;
              transform-origin: left;
            }

            .spiritual-progress-ornaments {
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              pointer-events: none;
            }

            .principle-ornament {
              position: absolute;
              width: 8px;
              height: 8px;
              border-radius: 50%;
              background: white;
              top: -2px;
            }

            .spiritual-messages {
              margin: var(--spacing-sacred-medium) 0;
            }

            .current-message {
              font-size: 1.1em;
              font-weight: 500;
              margin-bottom: var(--spacing-sacred-small);
            }

            .spiritual-affirmation {
              font-size: 0.9em;
              font-style: italic;
              opacity: 0.7;
            }

            .ethical-score-indicator {
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-top: var(--spacing-sacred-medium);
              padding: var(--spacing-sacred-small);
              background: rgba(255, 255, 255, 0.05);
              border-radius: var(--border-radius-sacred);
            }

            /* Size variants */
            .spiritual-loading-small .sacred-geometry-container {
              width: 120px;
              height: 120px;
            }

            .spiritual-loading-large .sacred-geometry-container {
              width: 280px;
              height: 280px;
            }

            /* Type variants */
            .spiritual-loading-page {
              /* Full page overlay styles */
            }

            .spiritual-loading-component {
              position: absolute;
              background: rgba(15, 23, 42, 0.8);
            }

            /* Theme variants */
            .spiritual-theme-light {
              --color-sacred-primary: #4F46E5;
              --color-sacred-secondary: #0EA5E9;
              background: radial-gradient(
                ellipse at center,
                rgba(255, 255, 255, 0.95) 0%,
                rgba(248, 250, 252, 0.98) 100%
              );
              color: #1E293B;
            }

            /* Accessibility */
            @media (prefers-reduced-motion: reduce) {
              .spiritual-orb,
              .dimensional-layer,
              .principle-ornament {
                animation: none;
              }
              
              .spiritual-loading-container {
                backdrop-filter: none;
              }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

// Display name for debugging
SpiritualLoading.displayName = 'SpiritualLoading';

// Prop types validation
SpiritualLoading.propTypes = {
  isLoading: PropTypes.bool,
  progress: PropTypes.number,
  type: PropTypes.oneOf(['page', 'component', 'section']),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  sacredGeometry: PropTypes.oneOf(Object.values(SACRED_GEOMETRY)),
  spiritualPrinciples: PropTypes.arrayOf(PropTypes.oneOf(['truth', 'discipline', 'faith'])),
  culturalContext: PropTypes.string,
  enable4DScroll: PropTypes.bool,
  depthPerception: PropTypes.bool,
  temporalLayers: PropTypes.number,
  validateProgress: PropTypes.bool,
  showAffirmations: PropTypes.bool,
  enableSpiritualAnalytics: PropTypes.bool,
  animationDuration: PropTypes.number,
  transitionType: PropTypes.string,
  onSpiritualProgress: PropTypes.func,
  onEthicalValidation: PropTypes.func,
  onDimensionalReady: PropTypes.func,
  ariaLabel: PropTypes.string,
  ariaLive: PropTypes.oneOf(['polite', 'assertive', 'off']),
  className: PropTypes.string,
  theme: PropTypes.oneOf(['spiritual', 'light', 'dark', 'dimensional'])
};

// Default props for spiritual consistency
SpiritualLoading.defaultProps = {
  isLoading: false,
  progress: 0,
  type: 'page',
  size: 'medium',
  sacredGeometry: SACRED_GEOMETRY.FLOWER_OF_LIFE,
  spiritualPrinciples: ['truth', 'discipline', 'faith'],
  culturalContext: 'universal',
  enable4DScroll: true,
  depthPerception: true,
  temporalLayers: 3,
  validateProgress: true,
  showAffirmations: true,
  enableSpiritualAnalytics: true,
  animationDuration: 2.5,
  transitionType: 'sacred',
  ariaLabel: 'Spiritual loading in progress',
  ariaLive: 'polite',
  theme: 'spiritual'
};

export default SpiritualLoading;