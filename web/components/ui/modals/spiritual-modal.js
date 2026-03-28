/**
 * Spiritual Modal Component - Enterprise Grade
 * Sacred UI Implementation for Ethical Modals
 * Version: 2.0.0 | Deployment: Ready
 */

import React, { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpiritualContext } from '../../core/contexts/spiritual-context';
import { useEthicalValidation } from '../../core/hooks/use-ethical-validation';
import { sacredAnimationPresets } from '../../core/utils/animation-presets';
import { spiritualHelpers } from '../../core/utils/spiritual-helpers';

// Enterprise Spiritual Modal Types
const SPIRITUAL_MODAL_TYPES = {
  SACRED_DIALOG: 'sacred_dialog',
  ETHICAL_CONFIRMATION: 'ethical_confirmation',
  LEGACY_BUILDER: 'legacy_builder',
  VENTURE_CREATION: 'venture_creation',
  BRANDING_STUDIO: 'branding_studio',
  DIMENSIONAL_PREVIEW: 'dimensional_preview',
  CULTURAL_CONTEXT: 'cultural_context',
  SPIRITUAL_INSIGHT: 'spiritual_insight'
};

const SPIRITUAL_ANIMATION_THEMES = {
  ENLIGHTENMENT: 'enlightenment',
  ASCENSION: 'ascension',
  HARMONY: 'harmony',
  LEGACY: 'legacy',
  VENTURE: 'venture'
};

/**
 * Enterprise Spiritual Modal Component
 * Implements sacred geometry, ethical validation, and dimensional animations
 */
const SpiritualModal = ({
  isOpen = false,
  onClose,
  onConfirm,
  onCancel,
  type = SPIRITUAL_MODAL_TYPES.SACRED_DIALOG,
  title,
  subtitle,
  children,
  confirmText = 'Confirm with Integrity',
  cancelText = 'Cancel with Respect',
  showConfirm = true,
  showCancel = true,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  maxWidth = 'max-w-2xl',
  animationTheme = SPIRITUAL_ANIMATION_THEMES.ENLIGHTENMENT,
  spiritualData = {},
  ethicalValidationRequired = true,
  culturalContext = 'global',
  legacyMode = false,
  dimensionalEffects = true,
  ...props
}) => {
  // Enterprise Hooks Integration
  const { spiritualState, dispatchSpiritualAction } = useSpiritualContext();
  const { validateEthicalContent, checkCulturalAppropriateness } = useEthicalValidation();
  
  const modalRef = useRef(null);
  const lastFocusedElement = useRef(null);

  // Spiritual Data Processing
  const processSpiritualData = useCallback((data) => {
    if (!data) return {};
    
    return {
      sacredGeometry: data.sacredGeometry || spiritualHelpers.generateSacredPattern(),
      culturalContext: data.culturalContext || culturalContext,
      ethicalScore: data.ethicalScore || 0,
      legacyImpact: data.legacyImpact || spiritualHelpers.calculateLegacyImpact(data),
      spiritualAlignment: data.spiritualAlignment || 'balanced'
    };
  }, [culturalContext]);

  const [processedSpiritualData, setProcessedSpiritualData] = React.useState(() => 
    processSpiritualData(spiritualData)
  );

  // Ethical Validation System
  const validateModalContent = useCallback(async () => {
    if (!ethicalValidationRequired) return true;

    try {
      const validationResults = await validateEthicalContent({
        content: {
          title,
          subtitle,
          confirmText,
          cancelText,
          children: typeof children === 'string' ? children : ''
        },
        context: {
          modalType: type,
          culturalContext,
          spiritualData: processedSpiritualData
        },
        requirements: {
          spiritualIntegrity: true,
          culturalSensitivity: true,
          ethicalMessaging: true
        }
      });

      if (!validationResults.isValid) {
        console.warn('Spiritual Modal validation failed:', validationResults.issues);
        dispatchSpiritualAction({
          type: 'ETHICAL_VALIDATION_FAILED',
          payload: {
            component: 'SpiritualModal',
            issues: validationResults.issues,
            timestamp: Date.now()
          }
        });
      }

      return validationResults.isValid;
    } catch (error) {
      console.error('Ethical validation error:', error);
      return false;
    }
  }, [
    title, subtitle, confirmText, cancelText, children, type, culturalContext, 
    processedSpiritualData, ethicalValidationRequired, validateEthicalContent, 
    dispatchSpiritualAction
  ]);

  // Dimensional Animation Engine
  const getAnimationConfig = useCallback(() => {
    const baseConfig = sacredAnimationPresets.modal[animationTheme] || 
                      sacredAnimationPresets.modal.enlightenment;

    if (dimensionalEffects && spiritualState.dimensionalScrollEnabled) {
      return {
        ...baseConfig,
        dimensional: {
          depth: spiritualState.scrollDepth || 0,
          parallax: spiritualState.parallaxIntensity || 0.5,
          temporal: spiritualState.temporalEffects || false
        }
      };
    }

    return baseConfig;
  }, [animationTheme, dimensionalEffects, spiritualState]);

  // Spiritual Event Handlers
  const handleConfirm = useCallback(async () => {
    const isValid = await validateModalContent();
    
    if (isValid && onConfirm) {
      // Log spiritual action
      dispatchSpiritualAction({
        type: 'SPIRITUAL_MODAL_CONFIRMED',
        payload: {
          modalType: type,
          spiritualData: processedSpiritualData,
          timestamp: Date.now(),
          ethicalScore: processedSpiritualData.ethicalScore
        }
      });
      
      onConfirm(processedSpiritualData);
    }
  }, [validateModalContent, onConfirm, type, processedSpiritualData, dispatchSpiritualAction]);

  const handleCancel = useCallback(() => {
    dispatchSpiritualAction({
      type: 'SPIRITUAL_MODAL_CANCELLED',
      payload: {
        modalType: type,
        timestamp: Date.now(),
        reason: 'user_initiated'
      }
    });
    
    if (onCancel) onCancel();
  }, [onCancel, type, dispatchSpiritualAction]);

  const handleClose = useCallback(() => {
    dispatchSpiritualAction({
      type: 'SPIRITUAL_MODAL_CLOSED',
      payload: {
        modalType: type,
        timestamp: Date.now()
      }
    });
    
    if (onClose) onClose();
  }, [onClose, type, dispatchSpiritualAction]);

  const handleOverlayClick = useCallback((e) => {
    if (e.target === e.currentTarget && closeOnOverlayClick) {
      handleClose();
    }
  }, [closeOnOverlayClick, handleClose]);

  // Accessibility & Spiritual Focus Management
  useEffect(() => {
    if (isOpen) {
      lastFocusedElement.current = document.activeElement;
      
      // Focus trap for spiritual accessibility
      const focusableElements = modalRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      
      if (focusableElements?.length > 0) {
        focusableElements[0].focus();
      }

      // Spiritual analytics event
      dispatchSpiritualAction({
        type: 'SPIRITUAL_MODAL_OPENED',
        payload: {
          modalType: type,
          spiritualData: processedSpiritualData,
          timestamp: Date.now(),
          dimensionalContext: spiritualState.dimensionalScrollEnabled
        }
      });
    } else if (lastFocusedElement.current) {
      // Return focus with spiritual respect
      lastFocusedElement.current.focus();
    }
  }, [isOpen, type, processedSpiritualData, spiritualState.dimensionalScrollEnabled, dispatchSpiritualAction]);

  // Keyboard Navigation with Spiritual Intent
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'Escape':
          if (closeOnEscape) handleClose();
          break;
        case 'Enter':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            handleConfirm();
          }
          break;
        case 'ArrowLeft':
          // Spiritual navigation - left for cancel
          if (showCancel) handleCancel();
          break;
        case 'ArrowRight':
          // Spiritual navigation - right for confirm
          if (showConfirm) handleConfirm();
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose, handleConfirm, handleCancel, closeOnEscape, showConfirm, showCancel]);

  // Cultural Context Adaptation
  const getCulturalStyling = useCallback(() => {
    const culturalStyles = {
      global: {
        colors: 'bg-sacred-white text-sacred-dark',
        borders: 'border-sacred-gold',
        typography: 'font-sacred-sans'
      },
      ethiopian: {
        colors: 'bg-ethiopian-green text-ethiopian-gold',
        borders: 'border-ethiopian-gold',
        typography: 'font-ethiopian-traditional'
      },
      eastern: {
        colors: 'bg-eastern-serenity text-eastern-wisdom',
        borders: 'border-eastern-harmony',
        typography: 'font-eastern-calligraphic'
      }
    };

    return culturalStyles[culturalContext] || culturalStyles.global;
  }, [culturalContext]);

  // Sacred Geometry Renderer
  const renderSacredGeometry = useCallback(() => {
    if (!dimensionalEffects) return null;

    const { sacredGeometry } = processedSpiritualData;
    
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <svg
          className="w-full h-full opacity-10"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Sacred Circles */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-sacred-gold"
          />
          <circle
            cx="50"
            cy="50"
            r="30"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.3"
            className="text-sacred-silver"
          />
          
          {/* Golden Ratio Spirals */}
          <path
            d="M50,50 Q70,30 80,50 T100,80"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.2"
            className="text-sacred-bronze"
            opacity="0.5"
          />
        </svg>
      </div>
    );
  }, [dimensionalEffects, processedSpiritualData]);

  // Legacy Mode Enhancements
  const renderLegacyElements = useCallback(() => {
    if (!legacyMode) return null;

    return (
      <div className="absolute -top-2 -right-2 bg-legacy-gold text-legacy-dark text-xs px-2 py-1 rounded-full transform rotate-12">
        Legacy Mode
      </div>
    );
  }, [legacyMode]);

  const culturalStyling = getCulturalStyling();
  const animationConfig = getAnimationConfig();

  // Portal-based rendering for spiritual layering
  return createPortal(
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          {/* Spiritual Backdrop */}
          <motion.div
            className="fixed inset-0 bg-sacred-overlay backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={animationConfig.backdrop}
            onClick={handleOverlayClick}
            role="dialog"
            aria-modal="true"
            aria-labelledby="spiritual-modal-title"
            aria-describedby="spiritual-modal-description"
          >
            {/* Main Modal Container */}
            <motion.div
              ref={modalRef}
              className={`
                relative ${maxWidth} w-full rounded-2xl shadow-2xl z-10
                ${culturalStyling.colors} ${culturalStyling.borders} ${culturalStyling.typography}
                border-2 overflow-hidden
              `}
              variants={animationConfig.modal}
              layoutId={`spiritual-modal-${type}`}
            >
              {/* Sacred Geometry Background */}
              {renderSacredGeometry()}

              {/* Legacy Mode Indicator */}
              {renderLegacyElements()}

              {/* Modal Header with Spiritual Significance */}
              <div className="relative p-6 border-b border-sacred-border z-10">
                <motion.h2
                  id="spiritual-modal-title"
                  className="text-2xl font-sacred-serif font-bold text-sacred-dark mb-2"
                  variants={animationConfig.title}
                >
                  {title}
                </motion.h2>
                {subtitle && (
                  <motion.p
                    id="spiritual-modal-description"
                    className="text-sacred-muted font-sacred-sans"
                    variants={animationConfig.subtitle}
                  >
                    {subtitle}
                  </motion.p>
                )}
              </div>

              {/* Modal Content - Spiritually Aligned */}
              <motion.div
                className="relative p-6 z-10"
                variants={animationConfig.content}
              >
                {children}
              </motion.div>

              {/* Modal Footer with Ethical Actions */}
              <motion.div
                className="relative flex justify-end space-x-4 p-6 border-t border-sacred-border bg-sacred-light z-10"
                variants={animationConfig.footer}
              >
                {showCancel && (
                  <button
                    onClick={handleCancel}
                    className="px-6 py-3 rounded-lg border border-sacred-border text-sacred-muted hover:bg-sacred-hover transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-sacred-focus focus:ring-opacity-50"
                    type="button"
                  >
                    {cancelText}
                  </button>
                )}
                {showConfirm && (
                  <button
                    onClick={handleConfirm}
                    className="px-6 py-3 rounded-lg bg-sacred-primary text-sacred-white hover:bg-sacred-primary-dark transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-sacred-focus focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    type="button"
                  >
                    {confirmText}
                  </button>
                )}
              </motion.div>

              {/* Spiritual Energy Indicator */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-sacred-energy-start via-sacred-energy-mid to-sacred-energy-end opacity-60" />
            </motion.div>
          </motion.div>

          {/* Spiritual Focus Trap */}
          <div className="sr-only" aria-live="polite">
            Spiritual modal opened: {title}. Use arrow keys for navigation, Escape to close.
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
};

// Enterprise Prop Types with Spiritual Validation
SpiritualModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func,
  onConfirm: PropTypes.func,
  onCancel: PropTypes.func,
  type: PropTypes.oneOf(Object.values(SPIRITUAL_MODAL_TYPES)),
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  children: PropTypes.node,
  confirmText: PropTypes.string,
  cancelText: PropTypes.string,
  showConfirm: PropTypes.bool,
  showCancel: PropTypes.bool,
  closeOnOverlayClick: PropTypes.bool,
  closeOnEscape: PropTypes.bool,
  maxWidth: PropTypes.string,
  animationTheme: PropTypes.oneOf(Object.values(SPIRITUAL_ANIMATION_THEMES)),
  spiritualData: PropTypes.object,
  ethicalValidationRequired: PropTypes.bool,
  culturalContext: PropTypes.string,
  legacyMode: PropTypes.bool,
  dimensionalEffects: PropTypes.bool
};

// Default Spiritual Props
SpiritualModal.defaultProps = {
  type: SPIRITUAL_MODAL_TYPES.SACRED_DIALOG,
  confirmText: 'Confirm with Integrity',
  cancelText: 'Cancel with Respect',
  showConfirm: true,
  showCancel: true,
  closeOnOverlayClick: true,
  closeOnEscape: true,
  maxWidth: 'max-w-2xl',
  animationTheme: SPIRITUAL_ANIMATION_THEMES.ENLIGHTENMENT,
  ethicalValidationRequired: true,
  culturalContext: 'global',
  legacyMode: false,
  dimensionalEffects: true
};

// Export with Spiritual Enhancement
export default React.memo(SpiritualModal);
export { SPIRITUAL_MODAL_TYPES, SPIRITUAL_ANIMATION_THEMES };