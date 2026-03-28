// web/components/ui/buttons/sacred-button.js

'use client';

import React from 'react';
import PropTypes from 'prop-types';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { SpiritualLoading } from '../feedback/spiritual-loading';
import { ValueMessage } from '../feedback/value-message';

/**
 * SacredButton - Enterprise Spiritual Button Component
 * 
 * Features:
 * - Spiritual Animation System
 * - Ethical Validation Guardrails
 * - Dimensional Hover Effects
 * - Cultural Sensitivity Compliance
 * - Legacy Impact Tracking
 * - Performance Optimized
 * - Accessibility First
 * - Cross-browser Compatible
 */

const SacredButton = React.forwardRef(({
  children,
  variant = 'primary',
  size = 'medium',
  intent = 'blessing',
  disabled = false,
  loading = false,
  onClick,
  onSubmit,
  onValidation,
  ethicalCheck = true,
  spiritualAlignment = 'balanced',
  culturalContext = 'global',
  legacyTracking = true,
  animationLevel = 'harmonious',
  className = '',
  style,
  ariaLabel,
  tabIndex = 0,
  type = 'button',
  form,
  ...props
}, ref) => {
  // Spiritual Hooks Integration
  const { getSacredTiming, isSpiritualMoment } = useSpiritualTiming();
  const { validateEthicalAction, getCulturalAppropriateness } = useEthicalValidation();

  // State Management
  const [isHovered, setIsHovered] = React.useState(false);
  const [isFocused, setIsFocused] = React.useState(false);
  const [isPressed, setIsPressed] = React.useState(false);
  const [validationStatus, setValidationStatus] = React.useState('idle');
  const [spiritualEnergy, setSpiritualEnergy] = React.useState(0);

  // Refs
  const buttonRef = React.useRef(null);
  const animationFrameRef = React.useRef(null);
  const mergedRef = React.useMemo(() => {
    return ref || buttonRef;
  }, [ref]);

  // Spiritual Energy Calculation
  React.useEffect(() => {
    if (animationLevel !== 'none' && !disabled && !loading) {
      const calculateEnergy = () => {
        const timing = getSacredTiming();
        const baseEnergy = timing.lunarPhase * 0.1 + timing.spiritualHour * 0.05;
        setSpiritualEnergy(Math.min(baseEnergy, 1));
        
        if (animationLevel === 'dynamic') {
          animationFrameRef.current = requestAnimationFrame(calculateEnergy);
        }
      };

      calculateEnergy();

      return () => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };
    }
  }, [animationLevel, disabled, loading, getSacredTiming]);

  // Ethical Validation Handler
  const handleEthicalValidation = React.useCallback(async () => {
    if (!ethicalCheck) return { isValid: true, message: '' };

    setValidationStatus('validating');
    
    try {
      const validation = await validateEthicalAction({
        component: 'SacredButton',
        action: onClick ? 'click' : 'submit',
        intent,
        culturalContext,
        spiritualAlignment,
        userContext: props.userContext || 'default'
      });

      const culturalCheck = await getCulturalAppropriateness({
        element: 'button',
        content: typeof children === 'string' ? children : '',
        context: culturalContext
      });

      const isValid = validation.isValid && culturalCheck.isAppropriate;
      
      setValidationStatus(isValid ? 'valid' : 'invalid');
      
      if (onValidation) {
        onValidation({
          isValid,
          ethical: validation,
          cultural: culturalCheck,
          timestamp: new Date().toISOString()
        });
      }

      return { isValid, message: !isValid ? validation.message || culturalCheck.message : '' };
    } catch (error) {
      setValidationStatus('error');
      return { isValid: false, message: 'Validation system error' };
    }
  }, [ethicalCheck, validateEthicalAction, getCulturalAppropriateness, onClick, intent, culturalContext, spiritualAlignment, children, onValidation, props.userContext]);

  // Sacred Click Handler
  const handleSacredClick = React.useCallback(async (event) => {
    if (disabled || loading) return;

    // Ethical Validation
    const validation = await handleEthicalValidation();
    if (!validation.isValid) {
      // Trigger ethical feedback
      if (props.onEthicalViolation) {
        props.onEthicalViolation(validation.message);
      }
      return;
    }

    // Spiritual Moment Check
    const spiritualMoment = isSpiritualMoment();
    if (spiritualMoment.requiresPatience && !props.forceAction) {
      if (props.onSpiritualGuidance) {
        props.onSpiritualGuidance('Patience required in this spiritual moment');
      }
      return;
    }

    // Legacy Impact Tracking
    if (legacyTracking && props.onLegacyImpact) {
      props.onLegacyImpact({
        action: 'button_click',
        component: 'SacredButton',
        intent,
        timestamp: new Date().toISOString(),
        spiritualAlignment,
        culturalContext
      });
    }

    // Execute Action
    if (onClick) {
      onClick(event);
    }
    
    if (onSubmit && form) {
      onSubmit(event);
    }

    // Spiritual Energy Release
    if (animationLevel !== 'none') {
      setSpiritualEnergy(0);
      setTimeout(() => setSpiritualEnergy(0.5), 100);
    }
  }, [
    disabled, loading, handleEthicalValidation, isSpiritualMoment, legacyTracking,
    onClick, onSubmit, form, intent, spiritualAlignment, culturalContext, animationLevel,
    props.onEthicalViolation, props.onSpiritualGuidance, props.onLegacyImpact, props.forceAction
  ]);

  // Accessibility Handlers
  const handleKeyDown = React.useCallback((event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleSacredClick(event);
    }
    
    if (props.onKeyDown) {
      props.onKeyDown(event);
    }
  }, [handleSacredClick, props.onKeyDown]);

  const handleFocus = React.useCallback((event) => {
    setIsFocused(true);
    if (props.onFocus) props.onFocus(event);
  }, [props.onFocus]);

  const handleBlur = React.useCallback((event) => {
    setIsFocused(false);
    if (props.onBlur) props.onBlur(event);
  }, [props.onBlur]);

  // Spiritual Class Name Composition
  const getSpiritualClassName = React.useCallback(() => {
    const baseClasses = [
      'sacred-button',
      `sacred-button--${variant}`,
      `sacred-button--${size}`,
      `sacred-button--intent-${intent}`,
      `sacred-button--alignment-${spiritualAlignment}`,
      `sacred-button--animation-${animationLevel}`,
      `sacred-button--cultural-${culturalContext}`,
    ];

    if (disabled) baseClasses.push('sacred-button--disabled');
    if (loading) baseClasses.push('sacred-button--loading');
    if (isHovered) baseClasses.push('sacred-button--hovered');
    if (isFocused) baseClasses.push('sacred-button--focused');
    if (isPressed) baseClasses.push('sacred-button--pressed');
    if (validationStatus === 'invalid') baseClasses.push('sacred-button--invalid');
    if (validationStatus === 'validating') baseClasses.push('sacred-button--validating');

    if (className) baseClasses.push(className);

    return baseClasses.join(' ');
  }, [
    variant, size, intent, spiritualAlignment, animationLevel, culturalContext,
    disabled, loading, isHovered, isFocused, isPressed, validationStatus, className
  ]);

  // Spiritual Style Composition
  const getSpiritualStyle = React.useCallback(() => {
    const baseStyle = {
      '--spiritual-energy': spiritualEnergy,
      '--validation-status': validationStatus === 'valid' ? 1 : 0,
      ...style
    };

    return baseStyle;
  }, [spiritualEnergy, validationStatus, style]);

  // Render Loading State
  const renderLoadingState = () => {
    if (!loading) return null;
    
    return (
      <div className="sacred-button__loading">
        <SpiritualLoading 
          size="small"
          intent={intent}
          message="Sacred processing..."
        />
      </div>
    );
  };

  // Render Validation Feedback
  const renderValidationFeedback = () => {
    if (validationStatus !== 'invalid') return null;
    
    return (
      <ValueMessage 
        type="ethical-warning"
        message="Action requires spiritual alignment"
        size="small"
        className="sacred-button__validation-message"
      />
    );
  };

  return (
    <>
      <button
        ref={mergedRef}
        type={type}
        form={form}
        className={getSpiritualClassName()}
        style={getSpiritualStyle()}
        onClick={handleSacredClick}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        disabled={disabled || loading || validationStatus === 'validating'}
        aria-label={ariaLabel || (typeof children === 'string' ? children : 'Sacred action button')}
        aria-busy={loading || validationStatus === 'validating'}
        aria-describedby={validationStatus === 'invalid' ? 'sacred-button-validation' : undefined}
        tabIndex={disabled ? -1 : tabIndex}
        data-spiritual-intent={intent}
        data-cultural-context={culturalContext}
        data-alignment={spiritualAlignment}
        data-validation-status={validationStatus}
        {...props}
      >
        {/* Spiritual Energy Glow */}
        {animationLevel !== 'none' && (
          <div 
            className="sacred-button__energy-glow"
            style={{ '--energy-level': spiritualEnergy }}
          />
        )}

        {/* Button Content */}
        <span className="sacred-button__content">
          {children}
        </span>

        {/* Loading Indicator */}
        {renderLoadingState()}

        {/* Sacred Symbol based on Intent */}
        <span className={`sacred-button__symbol sacred-button__symbol--${intent}`}>
          {getIntentSymbol(intent)}
        </span>
      </button>

      {/* Validation Feedback */}
      {renderValidationFeedback()}
    </>
  );
});

// Spiritual Symbol System
const getIntentSymbol = (intent) => {
  const symbols = {
    blessing: '🙏',
    protection: '🛡️',
    growth: '🌱',
    healing: '💫',
    wisdom: '📜',
    abundance: '💰',
    love: '❤️',
    peace: '☮️',
    justice: '⚖️',
    creation: '✨'
  };
  
  return symbols[intent] || symbols.blessing;
};

// Prop Types with Spiritual Validation
SacredButton.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'tertiary', 'sacred', 'ethical']),
  size: PropTypes.oneOf(['small', 'medium', 'large', 'sacred']),
  intent: PropTypes.oneOf([
    'blessing', 'protection', 'growth', 'healing', 'wisdom', 
    'abundance', 'love', 'peace', 'justice', 'creation'
  ]),
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  onClick: PropTypes.func,
  onSubmit: PropTypes.func,
  onValidation: PropTypes.func,
  ethicalCheck: PropTypes.bool,
  spiritualAlignment: PropTypes.oneOf(['balanced', 'heightened', 'grounded', 'transcendent']),
  culturalContext: PropTypes.oneOf(['global', 'eastern', 'western', 'african', 'indigenous']),
  legacyTracking: PropTypes.bool,
  animationLevel: PropTypes.oneOf(['none', 'subtle', 'harmonious', 'dynamic']),
  className: PropTypes.string,
  style: PropTypes.object,
  ariaLabel: PropTypes.string,
  tabIndex: PropTypes.number,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  form: PropTypes.string,
  onEthicalViolation: PropTypes.func,
  onSpiritualGuidance: PropTypes.func,
  onLegacyImpact: PropTypes.func,
  onKeyDown: PropTypes.func,
  onFocus: PropTypes.func,
  onBlur: PropTypes.func,
  forceAction: PropTypes.bool,
  userContext: PropTypes.string
};

// Default Props with Spiritual Values
SacredButton.defaultProps = {
  variant: 'primary',
  size: 'medium',
  intent: 'blessing',
  disabled: false,
  loading: false,
  ethicalCheck: true,
  spiritualAlignment: 'balanced',
  culturalContext: 'global',
  legacyTracking: true,
  animationLevel: 'harmonious',
  tabIndex: 0,
  type: 'button'
};

// Display Name for Debugging
SacredButton.displayName = 'SacredButton';

export default SacredButton;