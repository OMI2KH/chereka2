// web/components/ui/buttons/animated-button.js

'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { sacredButtonValidation } from '../../../core/utils/sacred-formatters';

/**
 * Enterprise-Grade Animated Button Component
 * 
 * Features:
 * - Spiritual Animation System
 * - Dimensional Hover Effects
 * - Ethical Content Validation
 * - Sacred Geometry Integration
 * - Performance Optimized
 * - Accessibility Compliant
 * - Cross-browser Compatible
 */

// Animation presets aligned with spiritual principles
const ANIMATION_PRESETS = {
  // Truth Pillar - Clear, honest interactions
  truth: {
    hover: {
      scale: 1.02,
      boxShadow: '0 8px 25px rgba(74, 144, 226, 0.15)',
      transition: { duration: 0.3, ease: 'easeInOut' }
    },
    tap: {
      scale: 0.98,
      transition: { duration: 0.1, ease: 'easeInOut' }
    },
    ripple: {
      scale: 2.5,
      opacity: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  },
  
  // Discipline Pillar - Structured, reliable interactions
  discipline: {
    hover: {
      y: -2,
      boxShadow: '0 4px 20px rgba(46, 204, 113, 0.2)',
      transition: { duration: 0.2, ease: 'circOut' }
    },
    tap: {
      y: 1,
      transition: { duration: 0.1, ease: 'easeInOut' }
    },
    ripple: {
      scale: 3,
      opacity: 0,
      transition: { duration: 0.5, ease: 'circInOut' }
    }
  },
  
  // Faith Pillar - Inspiring, uplifting interactions
  faith: {
    hover: {
      scale: 1.05,
      rotate: 1,
      boxShadow: '0 10px 30px rgba(155, 89, 182, 0.25)',
      transition: { duration: 0.4, ease: 'easeOut' }
    },
    tap: {
      scale: 0.95,
      rotate: -1,
      transition: { duration: 0.15, ease: 'easeInOut' }
    },
    ripple: {
      scale: 4,
      opacity: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  },
  
  // Dimensional Scroll Integration
  dimensional: {
    hover: {
      scale: 1.03,
      y: -3,
      boxShadow: [
        '0 0 0 0 rgba(74, 144, 226, 0.4)',
        '0 0 0 10px rgba(74, 144, 226, 0)',
        '0 0 0 20px rgba(74, 144, 226, 0)'
      ],
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    },
    tap: {
      scale: 0.97,
      transition: { duration: 0.1 }
    },
    ripple: {
      scale: 2.8,
      opacity: 0,
      transition: { duration: 0.7, ease: 'circOut' }
    }
  }
};

// Sacred color schemes aligned with spiritual architecture
const SACRED_COLORS = {
  primary: {
    light: 'bg-sacred-blue-500 hover:bg-sacred-blue-600 text-white',
    dark: 'bg-sacred-blue-400 hover:bg-sacred-blue-300 text-sacred-gray-900'
  },
  secondary: {
    light: 'bg-sacred-green-500 hover:bg-sacred-green-600 text-white',
    dark: 'bg-sacred-green-400 hover:bg-sacred-green-300 text-sacred-gray-900'
  },
  spiritual: {
    light: 'bg-sacred-purple-500 hover:bg-sacred-purple-600 text-white',
    dark: 'bg-sacred-purple-400 hover:bg-sacred-purple-300 text-sacred-gray-900'
  },
  ethical: {
    light: 'bg-sacred-orange-500 hover:bg-sacred-orange-600 text-white',
    dark: 'bg-sacred-orange-400 hover:bg-sacred-orange-300 text-sacred-gray-900'
  }
};

/**
 * Enterprise Animated Button Component
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Button content
 * @param {string} props.variant - Button style variant
 * @param {string} props.pillar - Spiritual pillar alignment
 * @param {string} props.size - Button size
 * @param {boolean} props.disabled - Disabled state
 * @param {boolean} props.loading - Loading state
 * @param {Function} props.onClick - Click handler
 * @param {string} props.type - HTML button type
 * @param {string} props.href - Optional href for link buttons
 * @param {boolean} props.external - External link flag
 * @param {Object} props.animation - Custom animation overrides
 * @param {boolean} props.ripple - Ripple effect enabled
 * @param {string} props.ariaLabel - Accessibility label
 * @param {string} props.testId - Testing identifier
 * @param {Object} props.validation - Ethical validation rules
 */
const AnimatedButton = React.forwardRef(({
  children,
  variant = 'primary',
  pillar = 'truth',
  size = 'medium',
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  href,
  external = false,
  animation,
  ripple = true,
  ariaLabel,
  testId = 'animated-button',
  validation = {},
  className = '',
  ...props
}, ref) => {
  const buttonRef = useRef(null);
  const [rippleEffect, setRippleEffect] = useState(null);
  const [isMounted, setIsMounted] = useState(false);
  
  // Spiritual timing hooks for synchronized animations
  const { getSacredTiming } = useSpiritualTiming();
  
  // Ethical validation for button content and behavior
  const { validateContent, validateAction } = useEthicalValidation();
  
  // Combined refs for external and internal usage
  const combinedRef = ref || buttonRef;

  // Mount state for SSR compatibility
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Ethical content validation
  useEffect(() => {
    if (isMounted && children) {
      const contentValidation = validateContent(
        typeof children === 'string' ? children : 'button content',
        { type: 'button', ...validation }
      );
      
      if (!contentValidation.isValid) {
        console.warn('Ethical validation warning:', contentValidation.message);
      }
    }
  }, [children, isMounted, validateContent, validation]);

  /**
   * Handle button click with spiritual animation and ethical validation
   */
  const handleClick = async (event) => {
    if (disabled || loading) return;

    // Ethical action validation
    const actionValidation = await validateAction('button_click', {
      element: 'animated_button',
      variant,
      pillar,
      context: 'user_interaction'
    });

    if (!actionValidation.isValid) {
      console.warn('Action blocked by ethical validation:', actionValidation.message);
      return;
    }

    // Create ripple effect if enabled
    if (ripple && isMounted && combinedRef.current) {
      const button = combinedRef.current;
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = event.clientX - rect.left - size / 2;
      const y = event.clientY - rect.top - size / 2;

      setRippleEffect({
        x,
        y,
        size,
        key: Date.now()
      });
    }

    // Execute original onClick handler with sacred timing
    if (onClick) {
      const sacredDelay = getSacredTiming('button_click');
      setTimeout(() => {
        onClick(event);
      }, sacredDelay);
    }
  };

  /**
   * Handle ripple animation completion
   */
  const handleRippleComplete = () => {
    setRippleEffect(null);
  };

  // Get animation preset based on spiritual pillar
  const getAnimationPreset = () => {
    return animation || ANIMATION_PRESETS[pillar] || ANIMATION_PRESETS.truth;
  };

  // Size classes with spiritual proportions
  const sizeClasses = {
    small: 'px-3 py-2 text-sm min-h-9',
    medium: 'px-6 py-3 text-base min-h-12',
    large: 'px-8 py-4 text-lg min-h-14',
    sacred: 'px-8 py-4 text-lg min-h-16' // Golden ratio proportions
  };

  // Base classes with spiritual design system
  const baseClasses = `
    relative
    overflow-hidden
    rounded-sacred
    font-semibold
    tracking-wide
    transition-all
    duration-300
    focus:outline-none
    focus:ring-2
    focus:ring-offset-2
    focus:ring-sacred-blue-300
    disabled:opacity-50
    disabled:cursor-not-allowed
    disabled:transform-none
    disabled:hover:scale-100
    active:transform
    border
    border-transparent
    ${sizeClasses[size]}
    ${SACRED_COLORS[variant]?.light || SACRED_COLORS.primary.light}
    dark:${SACRED_COLORS[variant]?.dark || SACRED_COLORS.primary.dark}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  // Loading spinner component
  const LoadingSpinner = () => (
    <motion.div
      className="absolute inset-0 flex items-center justify-center bg-inherit"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="w-5 h-5 border-2 border-current border-t-transparent rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
    </motion.div>
  );

  // Ripple effect component
  const Ripple = () => {
    if (!rippleEffect) return null;

    return (
      <motion.span
        key={rippleEffect.key}
        className="absolute bg-white rounded-full pointer-events-none opacity-40"
        style={{
          left: rippleEffect.x,
          top: rippleEffect.y,
          width: rippleEffect.size,
          height: rippleEffect.size,
        }}
        initial={{ scale: 0, opacity: 0.6 }}
        animate={getAnimationPreset().ripple}
        onAnimationComplete={handleRippleComplete}
      />
    );
  };

  // Button content with loading state
  const ButtonContent = () => (
    <>
      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingSpinner key="loading" />
        ) : (
          <motion.span
            key="content"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="flex items-center justify-center gap-2"
          >
            {children}
          </motion.span>
        )}
      </AnimatePresence>
      
      {ripple && <Ripple />}
    </>
  );

  // Render as link if href is provided
  if (href) {
    return (
      <motion.a
        ref={combinedRef}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={baseClasses}
        onClick={handleClick}
        aria-label={ariaLabel}
        data-testid={testId}
        data-pillar={pillar}
        data-variant={variant}
        whileHover={getAnimationPreset().hover}
        whileTap={getAnimationPreset().tap}
        {...props}
      >
        <ButtonContent />
      </motion.a>
    );
  }

  // Render as button
  return (
    <motion.button
      ref={combinedRef}
      type={type}
      disabled={disabled || loading}
      className={baseClasses}
      onClick={handleClick}
      aria-label={ariaLabel}
      aria-busy={loading}
      data-testid={testId}
      data-pillar={pillar}
      data-variant={variant}
      whileHover={disabled ? undefined : getAnimationPreset().hover}
      whileTap={disabled ? undefined : getAnimationPreset().tap}
      {...props}
    >
      <ButtonContent />
    </motion.button>
  );
});

// Display name for dev tools
AnimatedButton.displayName = 'AnimatedButton';

// Prop types validation
AnimatedButton.propTypes = {
  children: PropTypes.node,
  variant: PropTypes.oneOf(['primary', 'secondary', 'spiritual', 'ethical']),
  pillar: PropTypes.oneOf(['truth', 'discipline', 'faith', 'dimensional']),
  size: PropTypes.oneOf(['small', 'medium', 'large', 'sacred']),
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  onClick: PropTypes.func,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  href: PropTypes.string,
  external: PropTypes.bool,
  animation: PropTypes.object,
  ripple: PropTypes.bool,
  ariaLabel: PropTypes.string,
  testId: PropTypes.string,
  validation: PropTypes.object,
  className: PropTypes.string,
};

export default React.memo(AnimatedButton);

/**
 * Usage Examples:
 * 
 * 1. Basic Spiritual Button:
 *    <AnimatedButton pillar="truth">
 *      Discover Truth
 *    </AnimatedButton>
 * 
 * 2. Loading State:
 *    <AnimatedButton loading={true} variant="spiritual">
 *      Processing...
 *    </AnimatedButton>
 * 
 * 3. Dimensional Link Button:
 *    <AnimatedButton 
 *      href="/ventures" 
 *      pillar="dimensional"
 *      variant="primary"
 *    >
 *      Explore Ventures
 *    </AnimatedButton>
 * 
 * 4. Ethical Validation Button:
 *    <AnimatedButton
 *      validation={{ ethicalLevel: 'high', culturalCheck: true }}
 *      variant="ethical"
 *    >
 *      Ethically Validated Action
 *    </AnimatedButton>
 */