// web/components/modals/ethical-dialog.js

'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useEthicalContext } from '../../core/contexts/ethical-context';
import { useSpiritualContext } from '../../core/contexts/spiritual-context';
import { useDimensionScroll } from '../../core/hooks/use-dimension-scroll';
import { sacredFormatters } from '../../core/utils/sacred-formatters';
import { ethicalConstants } from '../../core/utils/ethical-constants';

/**
 * Enterprise-Grade Ethical Dialog Modal
 * 
 * Features:
 * - Spiritual Architecture Integration
 * - Dimensional Animation System
 * - Ethical Validation Framework
 * - Accessibility Compliance (WCAG 2.1 AA)
 * - Cross-browser Compatibility
 * - Performance Optimized
 * - Touch & Gesture Support
 * - Keyboard Navigation
 * - Screen Reader Support
 */

const EthicalDialog = ({
  isOpen = false,
  onClose,
  onConfirm,
  onCancel,
  title = 'Ethical Validation Required',
  message,
  type = 'ethical',
  severity = 'medium',
  actions = [],
  showCloseButton = true,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  maxWidth = '500px',
  spiritualAnimation = true,
  dimensionalDepth = 2,
  children
}) => {
  // Context Integration
  const { ethicalState, dispatchEthicalAction } = useEthicalContext();
  const { spiritualState } = useSpiritualContext();
  const { scrollLock, releaseScroll } = useDimensionScroll();
  
  // Refs
  const dialogRef = useRef(null);
  const previousActiveElement = useRef(null);
  const overlayRef = useRef(null);

  // Constants
  const DIALOG_TYPES = ethicalConstants.DIALOG_TYPES;
  const SEVERITY_LEVELS = ethicalConstants.SEVERITY_LEVELS;
  const ANIMATION_PRESETS = ethicalConstants.ANIMATION_PRESETS;

  // Spiritual Theme Configuration
  const getSpiritualTheme = useCallback(() => {
    const themes = {
      ethical: {
        primary: spiritualState.theme.colors.sacred.primary,
        secondary: spiritualState.theme.colors.sacred.secondary,
        background: spiritualState.theme.colors.ethical.background,
        border: spiritualState.theme.colors.ethical.border
      },
      warning: {
        primary: spiritualState.theme.colors.warning.primary,
        secondary: spiritualState.theme.colors.warning.secondary,
        background: spiritualState.theme.colors.warning.background,
        border: spiritualState.theme.colors.warning.border
      },
      critical: {
        primary: spiritualState.theme.colors.critical.primary,
        secondary: spiritualState.theme.colors.critical.secondary,
        background: spiritualState.theme.colors.critical.background,
        border: spiritualState.theme.colors.critical.border
      },
      success: {
        primary: spiritualState.theme.colors.success.primary,
        secondary: spiritualState.theme.colors.success.secondary,
        background: spiritualState.theme.colors.success.background,
        border: spiritualState.theme.colors.success.border
      }
    };
    return themes[type] || themes.ethical;
  }, [type, spiritualState.theme]);

  // Severity Configuration
  const getSeverityConfig = useCallback(() => {
    const configs = {
      low: {
        icon: '🛡️',
        tone: 'calm',
        vibration: 'soft'
      },
      medium: {
        icon: '⚖️',
        tone: 'balanced',
        vibration: 'moderate'
      },
      high: {
        icon: '🚨',
        tone: 'urgent',
        vibration: 'strong'
      },
      critical: {
        icon: '🔴',
        tone: 'emergency',
        vibration: 'intense'
      }
    };
    return configs[severity] || configs.medium;
  }, [severity]);

  // Animation Presets
  const getAnimationConfig = useCallback(() => {
    if (!spiritualAnimation) return ANIMATION_PRESETS.minimal;

    const presets = {
      ethical: ANIMATION_PRESETS.sacred,
      warning: ANIMATION_PRESETS.attentive,
      critical: ANIMATION_PRESETS.urgent,
      success: ANIMATION_PRESETS.celebratory
    };

    return {
      ...presets[type],
      depth: dimensionalDepth
    };
  }, [type, spiritualAnimation, dimensionalDepth, ANIMATION_PRESETS]);

  // Spiritual Vibration Effect
  const applySpiritualVibration = useCallback((intensity) => {
    if (!spiritualState.features.hapticFeedback) return;

    const vibrations = {
      soft: [50, 50, 50],
      moderate: [100, 50, 100],
      strong: [150, 100, 150],
      intense: [200, 150, 200]
    };

    const pattern = vibrations[intensity] || vibrations.moderate;
    
    // Spiritual haptic feedback simulation
    if (navigator.vibrate) {
      navigator.vibrate(pattern);
    }
  }, [spiritualState.features.hapticFeedback]);

  // Accessibility & Focus Management
  const trapFocus = useCallback((event) => {
    if (!dialogRef.current) return;

    const focusableElements = dialogRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.key === 'Tab') {
      if (event.shiftKey) {
        if (document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    }
  }, []);

  // Event Handlers
  const handleClose = useCallback(() => {
    applySpiritualVibration('soft');
    releaseScroll();
    
    if (onClose) {
      onClose();
    }
    
    // Restore focus to previous element
    if (previousActiveElement.current) {
      previousActiveElement.current.focus();
    }
  }, [onClose, applySpiritualVibration, releaseScroll]);

  const handleConfirm = useCallback(() => {
    applySpiritualVibration(getSeverityConfig().vibration);
    
    if (onConfirm) {
      onConfirm();
    }
    handleClose();
  }, [onConfirm, handleClose, applySpiritualVibration, getSeverityConfig]);

  const handleCancel = useCallback(() => {
    applySpiritualVibration('soft');
    
    if (onCancel) {
      onCancel();
    }
    handleClose();
  }, [onCancel, handleClose, applySpiritualVibration]);

  const handleOverlayClick = useCallback((event) => {
    if (event.target === overlayRef.current && closeOnOverlayClick) {
      handleClose();
    }
  }, [closeOnOverlayClick, handleClose]);

  const handleKeyDown = useCallback((event) => {
    if (closeOnEscape && event.key === 'Escape') {
      event.preventDefault();
      handleClose();
    }

    if (event.key === 'Enter' && event.ctrlKey) {
      event.preventDefault();
      handleConfirm();
    }
  }, [closeOnEscape, handleClose, handleConfirm]);

  // Effects
  useEffect(() => {
    if (isOpen) {
      // Store current active element
      previousActiveElement.current = document.activeElement;
      
      // Lock scroll
      scrollLock();
      
      // Add event listeners
      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('keydown', trapFocus);

      // Spiritual analytics event
      dispatchEthicalAction({
        type: 'DIALOG_OPENED',
        payload: {
          dialogType: type,
          severity,
          timestamp: new Date().toISOString()
        }
      });

      // Apply initial vibration
      applySpiritualVibration(getSeverityConfig().vibration);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keydown', trapFocus);
    };
  }, [isOpen, handleKeyDown, trapFocus, scrollLock, type, severity, dispatchEthicalAction, applySpiritualVibration, getSeverityConfig]);

  // Spiritual Content Formatter
  const formatMessage = useCallback((msg) => {
    if (typeof msg !== 'string') return msg;
    
    return sacredFormatters.formatEthicalMessage(msg, {
      tone: getSeverityConfig().tone,
      context: type,
      culturalSensitivity: spiritualState.culturalContext
    });
  }, [type, getSeverityConfig, spiritualState.culturalContext]);

  // Render Actions
  const renderActions = () => {
    const defaultActions = [
      {
        label: 'Cancel',
        action: handleCancel,
        variant: 'secondary',
        spiritualWeight: 'light'
      },
      {
        label: 'Confirm',
        action: handleConfirm,
        variant: 'primary',
        spiritualWeight: 'heavy'
      }
    ];

    const actionSet = actions.length > 0 ? actions : defaultActions;

    return actionSet.map((action, index) => (
      <motion.button
        key={index}
        className={`
          ethical-dialog__action 
          ethical-dialog__action--${action.variant || 'primary'}
          ethical-dialog__action--${action.spiritualWeight || 'medium'}
        `}
        onClick={action.action}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        data-spiritual-weight={action.spiritualWeight}
        data-ethical-action={action.label.toLowerCase()}
      >
        {sacredFormatters.formatActionLabel(action.label, spiritualState.culturalContext)}
      </motion.button>
    ));
  };

  // Animation Variants
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        duration: getAnimationConfig().overlay.duration,
        ease: getAnimationConfig().overlay.ease
      }
    }
  };

  const dialogVariants = {
    hidden: { 
      opacity: 0,
      scale: getAnimationConfig().dialog.initialScale,
      y: getAnimationConfig().dialog.initialY,
      rotateX: getAnimationConfig().dialog.initialRotateX
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: getAnimationConfig().dialog.stiffness,
        damping: getAnimationConfig().dialog.damping,
        mass: getAnimationConfig().dialog.mass
      }
    }
  };

  // Spiritual Depth Effect
  const renderDimensionalDepth = () => {
    if (dimensionalDepth <= 0) return null;

    return Array.from({ length: dimensionalDepth }, (_, index) => (
      <div
        key={index}
        className="ethical-dialog__depth-layer"
        style={{
          '--depth-index': index,
          '--total-depth': dimensionalDepth,
        }}
      />
    ));
  };

  if (typeof window === 'undefined') return null;

  return createPortal(
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            ref={overlayRef}
            className="ethical-dialog__overlay"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={handleOverlayClick}
            data-ethical-overlay
            data-spiritual-layer="backdrop"
          />
          
          {/* Dialog Container */}
          <div className="ethical-dialog__portal">
            <motion.div
              ref={dialogRef}
              className={`
                ethical-dialog 
                ethical-dialog--${type}
                ethical-dialog--${severity}
                ethical-dialog--depth-${dimensionalDepth}
                ${spiritualAnimation ? 'ethical-dialog--animated' : ''}
              `}
              variants={dialogVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              role="dialog"
              aria-labelledby="ethical-dialog-title"
              aria-describedby="ethical-dialog-message"
              aria-modal="true"
              data-ethical-dialog
              data-spiritual-layer="dialog"
              style={{ 
                '--max-width': maxWidth,
                '--theme-primary': getSpiritualTheme().primary,
                '--theme-secondary': getSpiritualTheme().secondary,
                '--theme-background': getSpiritualTheme().background,
                '--theme-border': getSpiritualTheme().border
              }}
            >
              {/* Dimensional Depth Layers */}
              {renderDimensionalDepth()}
              
              {/* Header Section */}
              <div className="ethical-dialog__header">
                <div className="ethical-dialog__icon" data-severity-icon>
                  {getSeverityConfig().icon}
                </div>
                <h2 
                  id="ethical-dialog-title"
                  className="ethical-dialog__title"
                  data-spiritual-text="heading"
                >
                  {sacredFormatters.formatTitle(title, spiritualState.culturalContext)}
                </h2>
                {showCloseButton && (
                  <motion.button
                    className="ethical-dialog__close"
                    onClick={handleClose}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Close dialog"
                    data-ethical-close
                  >
                    <span aria-hidden="true">×</span>
                  </motion.button>
                )}
              </div>

              {/* Content Section */}
              <div className="ethical-dialog__content">
                {message && (
                  <p 
                    id="ethical-dialog-message"
                    className="ethical-dialog__message"
                    data-spiritual-text="body"
                  >
                    {formatMessage(message)}
                  </p>
                )}
                {children && (
                  <div className="ethical-dialog__children">
                    {children}
                  </div>
                )}
              </div>

              {/* Actions Section */}
              <div className="ethical-dialog__actions">
                {renderActions()}
              </div>

              {/* Spiritual Guidance Footer */}
              <div className="ethical-dialog__guidance">
                <small data-spiritual-text="guidance">
                  {sacredFormatters.getEthicalGuidance(type, severity, spiritualState.culturalContext)}
                </small>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
};

// Prop Types Validation
EthicalDialog.propTypes = {
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
  onConfirm: PropTypes.func,
  onCancel: PropTypes.func,
  title: PropTypes.string,
  message: PropTypes.node,
  type: PropTypes.oneOf(['ethical', 'warning', 'critical', 'success', 'info']),
  severity: PropTypes.oneOf(['low', 'medium', 'high', 'critical']),
  actions: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    action: PropTypes.func.isRequired,
    variant: PropTypes.oneOf(['primary', 'secondary', 'tertiary']),
    spiritualWeight: PropTypes.oneOf(['light', 'medium', 'heavy'])
  })),
  showCloseButton: PropTypes.bool,
  closeOnOverlayClick: PropTypes.bool,
  closeOnEscape: PropTypes.bool,
  maxWidth: PropTypes.string,
  spiritualAnimation: PropTypes.bool,
  dimensionalDepth: PropTypes.number,
  children: PropTypes.node
};

// Default Props
EthicalDialog.defaultProps = {
  isOpen: false,
  type: 'ethical',
  severity: 'medium',
  actions: [],
  showCloseButton: true,
  closeOnOverlayClick: true,
  closeOnEscape: true,
  maxWidth: '500px',
  spiritualAnimation: true,
  dimensionalDepth: 2
};

// Performance Optimization
export default React.memo(EthicalDialog, (prevProps, nextProps) => {
  return (
    prevProps.isOpen === nextProps.isOpen &&
    prevProps.title === nextProps.title &&
    prevProps.message === nextProps.message &&
    prevProps.type === nextProps.type &&
    prevProps.severity === nextProps.severity &&
    prevProps.spiritualAnimation === nextProps.spiritualAnimation &&
    prevProps.dimensionalDepth === nextProps.dimensionalDepth
  );
});