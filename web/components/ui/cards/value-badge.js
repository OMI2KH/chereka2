'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useSpiritualContext } from '../../core/contexts/spiritual-context';
import { useEthicalValidation } from '../../core/hooks/use-ethical-validation';
import './value-badge.css';

/**
 * Enterprise-Grade Value Badge Component
 * Displays spiritual values with ethical validation and dimensional animations
 * Part of Chereka's Sacred Design System
 */

const ValueBadge = ({
  value,
  intensity = 'medium',
  size = 'medium',
  animation = 'sacred-pulse',
  interactive = true,
  showValidation = true,
  culturalContext = 'global',
  legacyImpact = false,
  onValueSelect,
  className = '',
  ...props
}) => {
  // Spiritual Context Integration
  const { spiritualPrinciples, currentPillar, ethicalMode } = useSpiritualContext();
  
  // Ethical Validation Hook
  const { validateValue, getCulturalAppropriateness } = useEthicalValidation();
  
  // State for dynamic behavior
  const [isValidated, setIsValidated] = React.useState(false);
  const [culturalScore, setCulturalScore] = React.useState(0);
  const [isActive, setIsActive] = React.useState(false);

  // Enterprise-level validation on mount
  React.useEffect(() => {
    const validateBadge = async () => {
      try {
        // Spiritual compliance check
        const validation = await validateValue({
          value,
          context: 'badge_display',
          culturalContext,
          intensity
        });

        // Cultural sensitivity scoring
        const culturalValidation = await getCulturalAppropriateness({
          content: value,
          context: 'visual_display',
          region: culturalContext
        });

        setIsValidated(validation.isApproved);
        setCulturalScore(culturalValidation.appropriatenessScore);
        
        // Log validation for spiritual audit trail
        if (ethicalMode === 'strict' && !validation.isApproved) {
          console.warn(`[ValueBadge] Value "${value}" failed ethical validation:`, validation.reasons);
        }
      } catch (error) {
        console.error('[ValueBadge] Ethical validation failed:', error);
        // Fallback to safe mode
        setIsValidated(true);
        setCulturalScore(0.8);
      }
    };

    validateBadge();
  }, [value, culturalContext, intensity, validateValue, getCulturalAppropriateness, ethicalMode]);

  // Spiritual value intensity mapping
  const getIntensityConfig = () => {
    const intensities = {
      low: {
        glow: 'var(--sacred-glow-subtle)',
        animation: { scale: 1.02, duration: 4 },
        color: 'var(--value-color-soft)'
      },
      medium: {
        glow: 'var(--sacred-glow-medium)',
        animation: { scale: 1.05, duration: 3 },
        color: 'var(--value-color-standard)'
      },
      high: {
        glow: 'var(--sacred-glow-intense)',
        animation: { scale: 1.08, duration: 2 },
        color: 'var(--value-color-intense)'
      },
      sacred: {
        glow: 'var(--sacred-glow-divine)',
        animation: { scale: 1.1, duration: 1.5 },
        color: 'var(--value-color-sacred)'
      }
    };

    return intensities[intensity] || intensities.medium;
  };

  // Size configuration for responsive design
  const getSizeConfig = () => {
    const sizes = {
      small: {
        padding: 'var(--space-2) var(--space-3)',
        fontSize: 'var(--text-xs)',
        borderRadius: 'var(--radius-sm)'
      },
      medium: {
        padding: 'var(--space-3) var(--space-4)',
        fontSize: 'var(--text-sm)',
        borderRadius: 'var(--radius-md)'
      },
      large: {
        padding: 'var(--space-4) var(--space-6)',
        fontSize: 'var(--text-base)',
        borderRadius: 'var(--radius-lg)'
      }
    };

    return sizes[size] || sizes.medium;
  };

  // Animation variants for spiritual motion
  const animationVariants = {
    'sacred-pulse': {
      animate: {
        scale: [1, getIntensityConfig().animation.scale, 1],
        boxShadow: [
          `0 0 0px ${getIntensityConfig().glow}`,
          `0 0 20px ${getIntensityConfig().glow}`,
          `0 0 0px ${getIntensityConfig().glow}`
        ],
        transition: {
          duration: getIntensityConfig().animation.duration,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }
    },
    'ethical-glow': {
      animate: {
        backgroundColor: [
          'var(--ethical-color-base)',
          'var(--ethical-color-glow)',
          'var(--ethical-color-base)'
        ],
        transition: {
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }
    },
    'dimensional-float': {
      animate: {
        y: [0, -5, 0],
        rotateZ: [0, 0.5, 0],
        transition: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }
    },
    'legacy-pulse': {
      animate: {
        opacity: [0.8, 1, 0.8],
        scale: [1, 1.02, 1],
        transition: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }
    }
  };

  // Cultural context styling
  const getCulturalStyle = () => {
    const culturalStyles = {
      ethiopian: {
        border: '1px solid var(--cultural-ethiopian-accent)',
        fontFamily: 'var(--font-ethiopian)',
        background: 'linear-gradient(135deg, var(--cultural-ethiopian-primary), transparent)'
      },
      global: {
        border: '1px solid var(--cultural-global-accent)',
        fontFamily: 'var(--font-global)'
      },
      eastern: {
        border: '1px solid var(--cultural-eastern-accent)',
        fontFamily: 'var(--font-eastern)',
        background: 'linear-gradient(135deg, var(--cultural-eastern-primary), transparent)'
      },
      western: {
        border: '1px solid var(--cultural-western-accent)',
        fontFamily: 'var(--font-western)'
      }
    };

    return culturalStyles[culturalContext] || culturalStyles.global;
  };

  // Handle value selection with spiritual context
  const handleInteraction = (event) => {
    if (!interactive || !isValidated) return;

    setIsActive(true);
    
    // Spiritual impact tracking
    if (onValueSelect) {
      onValueSelect({
        value,
        intensity,
        culturalContext,
        timestamp: new Date().toISOString(),
        spiritualContext: currentPillar,
        legacyImpact
      });
    }

    // Reset active state after animation
    setTimeout(() => setIsActive(false), 300);
  };

  // Render validation indicator
  const renderValidationIndicator = () => {
    if (!showValidation || !isValidated) return null;

    return (
      <motion.div 
        className="value-badge-validation"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div 
          className="validation-dot"
          style={{
            backgroundColor: culturalScore > 0.8 ? 
              'var(--validation-approved)' : 
              culturalScore > 0.6 ? 
              'var(--validation-warning)' : 
              'var(--validation-pending)'
          }}
          title={`Cultural Appropriateness: ${Math.round(culturalScore * 100)}%`}
        />
      </motion.div>
    );
  };

  // Render legacy impact indicator
  const renderLegacyIndicator = () => {
    if (!legacyImpact) return null;

    return (
      <motion.div 
        className="value-badge-legacy"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z"/>
        </svg>
      </motion.div>
    );
  };

  // Don't render if validation fails in strict mode
  if (ethicalMode === 'strict' && !isValidated) {
    return null;
  }

  const intensityConfig = getIntensityConfig();
  const sizeConfig = getSizeConfig();
  const culturalStyle = getCulturalStyle();

  return (
    <motion.div
      className={`
        value-badge 
        value-badge--${size}
        value-badge--${intensity}
        value-badge--${culturalContext}
        ${isActive ? 'value-badge--active' : ''}
        ${isValidated ? 'value-badge--validated' : 'value-badge--pending'}
        ${legacyImpact ? 'value-badge--legacy' : ''}
        ${className}
      `}
      variants={animationVariants[animation]}
      animate="animate"
      whileHover={interactive ? { 
        scale: 1.05, 
        y: -2,
        transition: { duration: 0.2 }
      } : {}}
      whileTap={interactive ? { 
        scale: 0.95,
        transition: { duration: 0.1 }
      } : {}}
      onClick={handleInteraction}
      style={{
        ...sizeConfig,
        ...culturalStyle,
        color: intensityConfig.color,
        cursor: interactive ? 'pointer' : 'default'
      }}
      role={interactive ? "button" : "status"}
      aria-label={`Value: ${value}. Intensity: ${intensity}. ${!isValidated ? 'Pending validation' : ''}`}
      data-spiritual-value={value}
      data-cultural-context={culturalContext}
      data-intensity={intensity}
      data-validated={isValidated}
      {...props}
    >
      {/* Main value display */}
      <span className="value-badge-text">
        {value}
      </span>

      {/* Validation indicator */}
      {renderValidationIndicator()}

      {/* Legacy impact indicator */}
      {renderLegacyIndicator()}

      {/* Spiritual aura effect */}
      {intensity !== 'low' && (
        <motion.div 
          className="value-badge-aura"
          animate={{
            opacity: [0.3, 0.7, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: getIntensityConfig().animation.duration * 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}
    </motion.div>
  );
};

// Prop validation with spiritual compliance
ValueBadge.propTypes = {
  value: (props, propName, componentName) => {
    if (typeof props[propName] !== 'string' || props[propName].trim().length === 0) {
      return new Error(
        `Invalid prop '${propName}' supplied to '${componentName}'. ` +
        `Value must be a non-empty string representing a spiritual principle.`
      );
    }
    
    // Check for potentially problematic values
    const problematicValues = ['hate', 'discrimination', 'violence'];
    if (problematicValues.some(problem => props[propName].toLowerCase().includes(problem))) {
      console.warn(
        `[Spiritual Compliance] Value "${props[propName]" may violate ethical guidelines. ` +
        `This will be validated by the ethical system.`
      );
    }
  },
  intensity: (props, propName, componentName) => {
    const validIntensities = ['low', 'medium', 'high', 'sacred'];
    if (!validIntensities.includes(props[propName])) {
      return new Error(
        `Invalid prop '${propName}' supplied to '${componentName}'. ` +
        `Must be one of: ${validIntensities.join(', ')}`
      );
    }
  },
  size: (props, propName, componentName) => {
    const validSizes = ['small', 'medium', 'large'];
    if (!validSizes.includes(props[propName])) {
      return new Error(
        `Invalid prop '${propName}' supplied to '${componentName}'. ` +
        `Must be one of: ${validSizes.join(', ')}`
      );
    }
  },
  animation: (props, propName, componentName) => {
    const validAnimations = ['sacred-pulse', 'ethical-glow', 'dimensional-float', 'legacy-pulse'];
    if (!validAnimations.includes(props[propName])) {
      return new Error(
        `Invalid prop '${propName}' supplied to '${componentName}'. ` +
        `Must be one of: ${validAnimations.join(', ')}`
      );
    }
  },
  culturalContext: (props, propName, componentName) => {
    const validContexts = ['global', 'ethiopian', 'eastern', 'western'];
    if (!validContexts.includes(props[propName])) {
      return new Error(
        `Invalid prop '${propName}' supplied to '${componentName}'. ` +
        `Must be one of: ${validContexts.join(', ')}`
      );
    }
  },
  interactive: (props, propName, componentName) => {
    if (typeof props[propName] !== 'boolean') {
      return new Error(
        `Invalid prop '${propName}' supplied to '${componentName}'. ` +
        `Must be a boolean indicating interactive capability.`
      );
    }
  },
  showValidation: (props, propName, componentName) => {
    if (typeof props[propName] !== 'boolean') {
      return new Error(
        `Invalid prop '${propName}' supplied to '${componentName}'. ` +
        `Must be a boolean indicating validation visibility.`
      );
    }
  },
  legacyImpact: (props, propName, componentName) => {
    if (typeof props[propName] !== 'boolean') {
      return new Error(
        `Invalid prop '${propName}' supplied to '${componentName}'. ` +
        `Must be a boolean indicating legacy building impact.`
      );
    }
  },
  onValueSelect: (props, propName, componentName) => {
    if (props[propName] && typeof props[propName] !== 'function') {
      return new Error(
        `Invalid prop '${propName}' supplied to '${componentName}'. ` +
        `Must be a function for value selection handling.`
      );
    }
  },
  className: (props, propName, componentName) => {
    if (props[propName] && typeof props[propName] !== 'string') {
      return new Error(
        `Invalid prop '${propName}' supplied to '${componentName}'. ` +
        `Must be a string for additional CSS classes.`
      );
    }
  }
};

export default React.memo(ValueBadge);

// Export for enterprise testing and documentation
export { ValueBadge as SacredValueBadge };