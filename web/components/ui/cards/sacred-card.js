// web/components/cards/sacred-card.js

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useSpiritualContext } from '../../../core/contexts/spiritual-context';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { sacredCardAnimations } from '../../../core/utils/animation-presets';
import { validateSpiritualContent } from '../../../core/services/validation/spiritual-guard';
import './sacred-card.css';

/**
 * SacredCard - Enterprise Spiritual Card Component
 * 
 * Features:
 * - Spiritual validation system integration
 * - Dimensional animation framework
 * - Ethical content screening
 * - Legacy impact tracking
 * - Cultural context awareness
 * 
 * @component
 * @param {Object} props
 * @param {ReactNode} props.children - Card content
 * @param {string} props.variant - Spiritual variant (wisdom, legacy, truth, discipline, faith)
 * @param {number} props.dimensionalLevel - 1D to 4D experience level
 * @param {Object} props.spiritualMetadata - Spiritual content metadata
 * @param {Function} props.onSacredInteraction - Spiritual interaction callback
 * @param {boolean} props.ethicalValidation - Enable ethical content screening
 * @param {string} props.culturalContext - Cultural context for validation
 * @param {Object} props.legacyImpact - Legacy building impact data
 * @returns {JSX.Element}
 */

const SacredCard = ({
  children,
  variant = 'wisdom',
  dimensionalLevel = 2,
  spiritualMetadata = {},
  onSacredInteraction = () => {},
  ethicalValidation = true,
  culturalContext = 'global',
  legacyImpact = {},
  className = '',
  ...props
}) => {
  // Spiritual Context Integration
  const { 
    spiritualState, 
    dispatchSpiritualAction,
    trackSacredEngagement 
  } = useSpiritualContext();

  // Ethical Validation Hook
  const { 
    validateContent, 
    validationState,
    ethicalScore 
  } = useEthicalValidation();

  // State Management
  const [isValidated, setIsValidated] = React.useState(false);
  const [spiritualEnergy, setSpiritualEnergy] = React.useState(0);
  const [dimensionalPhase, setDimensionalPhase] = React.useState('resting');

  // Spiritual Content Validation
  React.useEffect(() => {
    const validateSpiritualContent = async () => {
      if (ethicalValidation && spiritualMetadata.content) {
        try {
          const validationResult = await validateContent(
            spiritualMetadata.content,
            {
              culturalContext,
              spiritualPrinciples: spiritualState.activePrinciples,
              dimensionalLevel
            }
          );

          setIsValidated(validationResult.isValid);
          
          if (validationResult.isValid) {
            trackSacredEngagement({
              type: 'content_validation_success',
              component: 'SacredCard',
              variant,
              ethicalScore: validationResult.ethicalScore
            });
          }
        } catch (error) {
          console.error('SacredCard: Spiritual validation failed:', error);
          trackSacredEngagement({
            type: 'content_validation_failed',
            component: 'SacredCard',
            variant,
            error: error.message
          });
        }
      }
    };

    validateSpiritualContent();
  }, [
    spiritualMetadata.content, 
    ethicalValidation, 
    culturalContext, 
    dimensionalLevel,
    spiritualState.activePrinciples
  ]);

  // Dimensional Animation Handler
  const handleDimensionalInteraction = (interactionType, intensity = 1) => {
    const phaseMap = {
      hover: 'hovering',
      tap: 'activating',
      focus: 'focusing',
      leave: 'resting'
    };

    setDimensionalPhase(phaseMap[interactionType] || 'resting');
    
    // Calculate spiritual energy based on interaction
    const energyCalculation = {
      hover: intensity * 0.3,
      tap: intensity * 0.7,
      focus: intensity * 0.5,
      leave: 0
    };

    setSpiritualEnergy(energyCalculation[interactionType] || 0);

    // Track spiritual engagement
    trackSacredEngagement({
      type: `dimensional_${interactionType}`,
      component: 'SacredCard',
      variant,
      intensity,
      dimensionalLevel
    });

    // Call external interaction handler
    onSacredInteraction({
      type: interactionType,
      spiritualEnergy: energyCalculation[interactionType] || 0,
      dimensionalPhase: phaseMap[interactionType],
      timestamp: new Date().toISOString()
    });
  };

  // Spiritual Variant Configuration
  const variantConfig = {
    wisdom: {
      colorScheme: 'var(--sacred-wisdom-gradient)',
      icon: '🧠',
      principle: 'truth',
      animationProfile: 'contemplative'
    },
    legacy: {
      colorScheme: 'var(--sacred-legacy-gradient)',
      icon: '🌳',
      principle: 'faith',
      animationProfile: 'enduring'
    },
    truth: {
      colorScheme: 'var(--sacred-truth-gradient)',
      icon: '⚖️',
      principle: 'truth',
      animationProfile: 'revealing'
    },
    discipline: {
      colorScheme: 'var(--sacred-discipline-gradient)',
      icon: '🛡️',
      principle: 'discipline',
      animationProfile: 'structured'
    },
    faith: {
      colorScheme: 'var(--sacred-faith-gradient)',
      icon: '✨',
      principle: 'faith',
      animationProfile: 'transcendent'
    }
  };

  const currentVariant = variantConfig[variant] || variantConfig.wisdom;

  // Dimensional Animation Properties
  const getDimensionalAnimations = () => {
    const baseAnimations = sacredCardAnimations.base;
    const dimensionalAnimations = {
      1: { ...baseAnimations, scale: 1 },
      2: { 
        ...baseAnimations, 
        scale: [1, 1.02, 1],
        rotateZ: [0, -0.5, 0.5, 0]
      },
      3: {
        ...baseAnimations,
        scale: [1, 1.05, 1],
        rotateZ: [0, -1, 1, 0],
        rotateX: [0, 5, -5, 0],
        transition: { duration: 0.6 }
      },
      4: {
        ...baseAnimations,
        scale: [1, 1.08, 1],
        rotateZ: [0, -2, 2, 0],
        rotateX: [0, 10, -10, 0],
        rotateY: [0, 5, -5, 0],
        transition: { 
          duration: 0.8,
          ease: "easeInOut"
        }
      }
    };

    return dimensionalAnimations[Math.min(dimensionalLevel, 4)] || dimensionalAnimations[2];
  };

  // Spiritual Energy Visual Effects
  const spiritualEnergyEffects = {
    transform: `translateZ(${spiritualEnergy * 10}px)`,
    filter: `brightness(${1 + spiritualEnergy * 0.2})`,
    boxShadow: `
      0 0 ${spiritualEnergy * 20}px 
      color-mix(in srgb, ${currentVariant.colorScheme} ${spiritualEnergy * 100}%, transparent)
    `
  };

  // Ethical Validation Badge Component
  const EthicalValidationBadge = () => {
    if (!ethicalValidation || !spiritualMetadata.content) return null;

    return (
      <div className="sacred-card-validation-badge">
        <motion.div
          className={`validation-indicator ${isValidated ? 'validated' : 'pending'}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {isValidated ? '✓' : '⋯'}
        </motion.div>
        <span className="ethical-score">
          Ethical Score: {ethicalScore}/100
        </span>
      </div>
    );
  };

  // Legacy Impact Display
  const LegacyImpactDisplay = () => {
    if (!legacyImpact || Object.keys(legacyImpact).length === 0) return null;

    return (
      <div className="sacred-card-legacy-impact">
        <div className="legacy-icon">{currentVariant.icon}</div>
        <div className="legacy-metrics">
          {legacyImpact.generations && (
            <span>Generations: {legacyImpact.generations}</span>
          )}
          {legacyImpact.communityImpact && (
            <span>Community: {legacyImpact.communityImpact}%</span>
          )}
        </div>
      </div>
    );
  };

  return (
    <motion.div
      className={`
        sacred-card 
        sacred-card--${variant}
        sacred-card--dimensional-${dimensionalLevel}
        sacred-card--${dimensionalPhase}
        ${className}
        ${isValidated ? 'sacred-card--validated' : 'sacred-card--pending'}
      `}
      style={spiritualEnergyEffects}
      initial="initial"
      animate="animate"
      whileHover="hover"
      whileTap="tap"
      variants={getDimensionalAnimations()}
      onHoverStart={() => handleDimensionalInteraction('hover', 0.7)}
      onHoverEnd={() => handleDimensionalInteraction('leave')}
      onTapStart={() => handleDimensionalInteraction('tap', 1)}
      onFocus={() => handleDimensionalInteraction('focus', 0.5)}
      onBlur={() => handleDimensionalInteraction('leave')}
      data-spiritual-variant={variant}
      data-dimensional-level={dimensionalLevel}
      data-ethical-validated={isValidated}
      data-cultural-context={culturalContext}
      {...props}
    >
      {/* Spiritual Energy Field */}
      <div 
        className="sacred-card-energy-field"
        style={{
          '--spiritual-energy': spiritualEnergy,
          '--variant-color': currentVariant.colorScheme
        }}
      />

      {/* Main Card Content */}
      <div className="sacred-card-content">
        {/* Header with Spiritual Metadata */}
        <div className="sacred-card-header">
          <div className="sacred-card-variant-indicator">
            <span className="variant-icon">{currentVariant.icon}</span>
            <span className="variant-name">{variant}</span>
          </div>
          
          <EthicalValidationBadge />
        </div>

        {/* Children Content Container */}
        <div className="sacred-card-body">
          {children}
        </div>

        {/* Footer with Legacy Impact */}
        <div className="sacred-card-footer">
          <LegacyImpactDisplay />
          
          {/* Spiritual Principle Indicator */}
          <div className="sacred-card-principle">
            Principle: {currentVariant.principle}
          </div>
        </div>
      </div>

      {/* Dimensional Interaction Overlay */}
      <motion.div
        className="sacred-card-dimensional-overlay"
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: spiritualEnergy * 0.3,
          scale: 1 + spiritualEnergy * 0.1
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

// Prop Types for Spiritual Validation
SacredCard.propTypes = {
  children: PropTypes.node,
  variant: PropTypes.oneOf(['wisdom', 'legacy', 'truth', 'discipline', 'faith']),
  dimensionalLevel: PropTypes.oneOf([1, 2, 3, 4]),
  spiritualMetadata: PropTypes.shape({
    content: PropTypes.string,
    principle: PropTypes.string,
    culturalContext: PropTypes.string,
    ethicalScore: PropTypes.number
  }),
  onSacredInteraction: PropTypes.func,
  ethicalValidation: PropTypes.bool,
  culturalContext: PropTypes.string,
  legacyImpact: PropTypes.shape({
    generations: PropTypes.number,
    communityImpact: PropTypes.number,
    spiritualAlignment: PropTypes.number
  }),
  className: PropTypes.string
};

// Default Props for Spiritual Safety
SacredCard.defaultProps = {
  variant: 'wisdom',
  dimensionalLevel: 2,
  spiritualMetadata: {},
  onSacredInteraction: () => {},
  ethicalValidation: true,
  culturalContext: 'global',
  legacyImpact: {},
  className: ''
};

// Export with Spiritual Enhancement
export default React.memo(SacredCard);

// Higher Order Component for Spiritual Enhancement
export const withSpiritualEnhancement = (WrappedComponent) => {
  return function SpirituallyEnhancedCard(props) {
    const spiritualContext = useSpiritualContext();
    
    return (
      <SacredCard
        {...props}
        spiritualState={spiritualContext.spiritualState}
        onSacredInteraction={(interaction) => {
          spiritualContext.trackSacredEngagement(interaction);
          props.onSacredInteraction?.(interaction);
        }}
      >
        <WrappedComponent {...props} />
      </SacredCard>
    );
  };
};

// Utility Functions for Sacred Card
export const SacredCardUtils = {
  // Validate spiritual content before rendering
  validateContentForCard: async (content, options = {}) => {
    return await validateSpiritualContent(content, {
      culturalContext: options.culturalContext || 'global',
      spiritualPrinciples: options.principles || ['truth', 'discipline', 'faith'],
      dimensionalLevel: options.dimensionalLevel || 2,
      ...options
    });
  },

  // Calculate spiritual energy based on interaction
  calculateSpiritualEnergy: (interactionType, intensity, variant) => {
    const energyBase = {
      wisdom: 0.7,
      legacy: 0.9,
      truth: 0.8,
      discipline: 0.6,
      faith: 1.0
    };

    const intensityMultiplier = {
      hover: 0.3,
      tap: 0.7,
      focus: 0.5,
      leave: 0
    };

    return energyBase[variant] * intensityMultiplier[interactionType] * intensity;
  },

  // Generate spiritual metadata from content
  generateSpiritualMetadata: (content) => {
    return {
      content,
      principle: 'truth', // Default, can be enhanced with AI analysis
      culturalContext: 'global',
      timestamp: new Date().toISOString(),
      ethicalScore: 85 // Default, should be calculated
    };
  }
};

export default SacredCard;