'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useSpiritualContext } from '../../../core/contexts/spiritual-context';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { sacredButtonStyles, ethicalAnimationPresets } from '../../../config/sacred';
import './ethical-toggle.css';

/**
 * Enterprise-Grade Ethical Toggle Component
 * 
 * @component
 * @description Sacred-compliant toggle switch with spiritual validation
 * @param {Object} props - Component properties
 * @param {boolean} props.initialValue - Initial toggle state
 * @param {Function} props.onChange - Ethical change handler
 * @param {string} props.ethicalContext - Spiritual context for validation
 * @param {string} props.size - Toggle size (sacred-sm, sacred-md, sacred-lg)
 * @param {string} props.variant - Spiritual variant (faith, discipline, truth)
 * @param {boolean} props.requireValidation - Whether to require ethical validation
 * @param {string} props.culturalTheme - Cultural adaptation theme
 * @param {Object} props.legacySettings - Legacy building configuration
 * @returns {JSX.Element} Rendered ethical toggle
 * 
 * @example
 * <EthicalToggle
 *   initialValue={true}
 *   onChange={(value, validation) => console.log(value, validation)}
 *   ethicalContext="user_preferences"
 *   size="sacred-md"
 *   variant="faith"
 *   requireValidation={true}
 *   culturalTheme="ethiopian_heritage"
 *   legacySettings={{ trackImpact: true, generationalConsideration: true }}
 * />
 */

const EthicalToggle = ({
  initialValue = false,
  onChange,
  ethicalContext = 'general',
  size = 'sacred-md',
  variant = 'faith',
  requireValidation = true,
  culturalTheme = 'universal',
  legacySettings = {},
  disabled = false,
  className = '',
  ...spiritualProps
}) => {
  // Spiritual Context Integration
  const { 
    spiritualState, 
    updateEthicalPreference,
    logSpiritualAction 
  } = useSpiritualContext();

  // Ethical Validation Hook
  const { 
    validateEthicalAction, 
    getCulturalGuidelines,
    checkSpiritualCompliance 
  } = useEthicalValidation();

  // State Management with Spiritual Considerations
  const [isOn, setIsOn] = useState(initialValue);
  const [isValidating, setIsValidating] = useState(false);
  const [ethicalStatus, setEthicalStatus] = useState({
    compliant: true,
    message: '',
    level: 'sacred_approved',
    culturalAppropriate: true
  });
  const [spiritualAnimation, setSpiritualAnimation] = useState({
    active: false,
    type: '',
    duration: 0
  });

  // Cultural Theme Configuration
  const culturalConfig = {
    universal: {
      colors: {
        faith: { on: '#10B981', off: '#6B7280' },
        discipline: { on: '#F59E0B', off: '#6B7280' },
        truth: { on: '#3B82F6', off: '#6B7280' }
      },
      symbols: { on: '✓', off: '✗' }
    },
    ethiopian_heritage: {
      colors: {
        faith: { on: '#2D5016', off: '#8C7853' },
        discipline: { on: '#BA5C12', off: '#8C7853' },
        truth: { on: '#1A365D', off: '#8C7853' }
      },
      symbols: { on: 'መ', off: 'እ' } // Ge'ez symbols for Yes/No
    },
    global_spiritual: {
      colors: {
        faith: { on: '#059669', off: '#475569' },
        discipline: { on: '#D97706', off: '#475569' },
        truth: { on: '#2563EB', off: '#475569' }
      },
      symbols: { on: '☯', off: '〇' }
    }
  };

  // Effect: Initial Ethical Validation
  useEffect(() => {
    const performInitialValidation = async () => {
      if (requireValidation) {
        await validateToggleState(initialValue);
      }
    };

    performInitialValidation();
  }, [initialValue, ethicalContext]);

  // Spiritual Animation Handler
  const triggerSpiritualAnimation = useCallback((type) => {
    const animationConfig = ethicalAnimationPresets[type] || ethicalAnimationPresets.default;
    
    setSpiritualAnimation({
      active: true,
      type,
      duration: animationConfig.duration
    });

    setTimeout(() => {
      setSpiritualAnimation({ active: false, type: '', duration: 0 });
    }, animationConfig.duration);
  }, []);

  // Ethical Validation Engine
  const validateToggleState = async (value) => {
    if (!requireValidation) {
      return { compliant: true, message: 'Validation not required' };
    }

    setIsValidating(true);

    try {
      const validationResult = await validateEthicalAction({
        action: 'toggle_state_change',
        context: ethicalContext,
        newValue: value,
        previousValue: isOn,
        spiritualContext: spiritualState,
        culturalTheme,
        timestamp: new Date().toISOString()
      });

      const culturalGuidelines = getCulturalGuidelines(culturalTheme);
      const spiritualCompliance = await checkSpiritualCompliance({
        action: 'toggle_interaction',
        value,
        context: ethicalContext
      });

      const ethicalStatusUpdate = {
        compliant: validationResult.compliant && spiritualCompliance.approved,
        message: validationResult.message || spiritualCompliance.message,
        level: validationResult.level,
        culturalAppropriate: culturalGuidelines.approved
      };

      setEthicalStatus(ethicalStatusUpdate);

      // Log spiritual action for legacy tracking
      if (legacySettings.trackImpact) {
        logSpiritualAction({
          type: 'ethical_toggle_interaction',
          context: ethicalContext,
          value,
          ethicalStatus: ethicalStatusUpdate,
          culturalTheme,
          legacyConsideration: legacySettings.generationalConsideration
        });
      }

      return ethicalStatusUpdate;
    } catch (error) {
      console.error('Ethical validation error:', error);
      const errorStatus = {
        compliant: false,
        message: 'Ethical validation failed',
        level: 'sacred_rejected',
        culturalAppropriate: false
      };
      setEthicalStatus(errorStatus);
      return errorStatus;
    } finally {
      setIsValidating(false);
    }
  };

  // Sacred Toggle Handler
  const handleToggle = async (event) => {
    if (disabled || isValidating) return;

    const newValue = !isOn;

    // Trigger spiritual animation
    triggerSpiritualAnimation(newValue ? 'sacred_activation' : 'sacred_deactivation');

    // Perform ethical validation
    if (requireValidation) {
      const validation = await validateToggleState(newValue);

      if (!validation.compliant) {
        triggerSpiritualAnimation('ethical_violation');
        return; // Prevent toggle if not ethically compliant
      }
    }

    // Update state
    setIsOn(newValue);

    // Update spiritual context
    updateEthicalPreference(ethicalContext, newValue);

    // Call onChange with comprehensive data
    if (onChange) {
      onChange(newValue, {
        ethicalStatus,
        spiritualContext: spiritualState,
        culturalTheme,
        timestamp: new Date().toISOString(),
        legacyImpact: legacySettings.trackImpact ? {
          generationalConsideration: legacySettings.generationalConsideration,
          impactScore: calculateLegacyImpact(newValue)
        } : null
      });
    }

    // Analytics for spiritual growth tracking
    if (process.env.NODE_ENV === 'production') {
      logSpiritualAction({
        type: 'toggle_state_changed',
        context: ethicalContext,
        from: isOn,
        to: newValue,
        ethicalCompliance: ethicalStatus,
        culturalAppropriateness: ethicalStatus.culturalAppropriate
      });
    }
  };

  // Legacy Impact Calculator
  const calculateLegacyImpact = (value) => {
    if (!legacySettings.generationalConsideration) return 0;

    const impactFactors = {
      user_preferences: 0.1,
      content_filtering: 0.8,
      privacy_settings: 0.9,
      spiritual_practices: 1.0
    };

    const baseImpact = impactFactors[ethicalContext] || 0.3;
    return value ? baseImpact : -baseImpact * 0.5;
  };

  // Accessibility Support
  const handleKeyPress = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleToggle(event);
    }
  };

  // Cultural Theme Application
  const theme = culturalConfig[culturalTheme] || culturalConfig.universal;
  const currentColors = theme.colors[variant] || theme.colors.faith;
  const currentSymbols = theme.symbols;

  // Sacred Dimensions based on size
  const sizeConfig = {
    'sacred-sm': { width: 40, height: 20, knobSize: 16 },
    'sacred-md': { width: 52, height: 26, knobSize: 22 },
    'sacred-lg': { width: 64, height: 32, knobSize: 28 }
  };

  const dimensions = sizeConfig[size] || sizeConfig['sacred-md'];

  // Spiritual CSS Classes
  const spiritualClasses = [
    'ethical-toggle',
    `ethical-toggle--${size}`,
    `ethical-toggle--${variant}`,
    `ethical-toggle--${culturalTheme}`,
    isOn ? 'ethical-toggle--on' : 'ethical-toggle--off',
    ethicalStatus.compliant ? 'ethical-toggle--compliant' : 'ethical-toggle--non-compliant',
    spiritualAnimation.active ? `ethical-toggle--animating-${spiritualAnimation.type}` : '',
    disabled ? 'ethical-toggle--disabled' : '',
    isValidating ? 'ethical-toggle--validating' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={spiritualClasses}>
      {/* Ethical Status Indicator */}
      {requireValidation && (
        <div 
          className={`ethical-toggle__status ethical-toggle__status--${ethicalStatus.level}`}
          role="status"
          aria-live="polite"
        >
          {isValidating ? (
            <div className="ethical-toggle__spinner">
              <div className="sacred-spinner"></div>
            </div>
          ) : (
            <span className="ethical-toggle__status-message">
              {ethicalStatus.message}
            </span>
          )}
        </div>
      )}

      {/* Main Toggle Element */}
      <button
        type="button"
        role="switch"
        aria-checked={isOn}
        aria-label={`Toggle ${ethicalContext}. Current state: ${isOn ? 'on' : 'off'}`}
        disabled={disabled || isValidating}
        onClick={handleToggle}
        onKeyPress={handleKeyPress}
        className="ethical-toggle__button"
        style={{
          '--toggle-width': `${dimensions.width}px`,
          '--toggle-height': `${dimensions.height}px`,
          '--knob-size': `${dimensions.knobSize}px`,
          '--color-on': currentColors.on,
          '--color-off': currentColors.off,
          '--animation-duration': `${spiritualAnimation.duration}ms`
        }}
        {...spiritualProps}
      >
        {/* Toggle Track */}
        <div className="ethical-toggle__track">
          {/* Cultural Symbols */}
          <span className="ethical-toggle__symbol ethical-toggle__symbol--on">
            {currentSymbols.on}
          </span>
          <span className="ethical-toggle__symbol ethical-toggle__symbol--off">
            {currentSymbols.off}
          </span>
        </div>

        {/* Toggle Knob with Spiritual Effects */}
        <div className="ethical-toggle__knob">
          {spiritualAnimation.active && (
            <div className={`ethical-toggle__glow ethical-toggle__glow--${spiritualAnimation.type}`} />
          )}
        </div>

        {/* Spiritual Energy Wave */}
        {spiritualAnimation.active && (
          <div className={`ethical-toggle__energy ethical-toggle__energy--${spiritualAnimation.type}`} />
        )}
      </button>

      {/* Legacy Impact Indicator */}
      {legacySettings.trackImpact && (
        <div className="ethical-toggle__legacy-indicator">
          <div 
            className="ethical-toggle__impact-bar"
            style={{ 
              '--impact-level': calculateLegacyImpact(isOn) 
            }}
          />
          <span className="ethical-toggle__impact-label">
            Legacy Impact: {calculateLegacyImpact(isOn).toFixed(1)}
          </span>
        </div>
      )}
    </div>
  );
};

// Prop Types for Spiritual Validation
EthicalToggle.propTypes = {
  initialValue: (props, propName, componentName) => {
    if (typeof props[propName] !== 'boolean') {
      return new Error(
        `Invalid prop \`${propName}\` supplied to \`${componentName}\`. ` +
        `Expected boolean, received ${typeof props[propName]}.`
      );
    }
  },
  onChange: (props, propName, componentName) => {
    if (props[propName] && typeof props[propName] !== 'function') {
      return new Error(
        `Invalid prop \`${propName}\` supplied to \`${componentName}\`. ` +
        `Expected function, received ${typeof props[propName]}.`
      );
    }
  },
  ethicalContext: (props, propName, componentName) => {
    const validContexts = [
      'user_preferences', 
      'content_filtering', 
      'privacy_settings', 
      'spiritual_practices',
      'cultural_adaptation',
      'general'
    ];
    if (props[propName] && !validContexts.includes(props[propName])) {
      return new Error(
        `Invalid prop \`${propName}\` supplied to \`${componentName}\`. ` +
        `Expected one of [${validContexts.join(', ')}], received ${props[propName]}.`
      );
    }
  }
};

export default React.memo(EthicalToggle);