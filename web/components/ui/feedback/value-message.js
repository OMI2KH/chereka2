// web/components/feedback/value-message.js

'use client';

import React from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpiritualContext } from '../../core/contexts/spiritual-context';
import { useEthicalValidation } from '../../core/hooks/use-ethical-validation';
import { sacredAnimationPresets } from '../../core/utils/animation-presets';
import { spiritualMessageTypes, valueAlignmentLevels } from '../../core/utils/ethical-constants';
import './value-message.css';

/**
 * Enterprise Spiritual Value Message Component
 * 
 * Features:
 * - Sacred Animation System Integration
 * - Ethical Validation Guardrails
 * - Dimensional UX Transitions
 * - Spiritual Context Awareness
 * - Value Alignment Scoring
 * - Cross-Platform Accessibility
 * - Performance Optimized
 */

const ValueMessage = React.memo(({
  id,
  message,
  type = 'spiritual',
  alignment = 'balanced',
  duration = 5000,
  position = 'top-right',
  onDismiss,
  onAction,
  actionLabel,
  sacredSymbol,
  culturalContext,
  legacyImpact = 0,
  spiritualWeight = 1,
  autoDismiss = true,
  dismissible = true,
  pauseOnHover = true,
  dimensional = true,
  auditTrail = true,
  className = '',
  ...props
}) => {
  const {
    spiritualState,
    dispatchSpiritualAction,
    trackSpiritualEvent
  } = useSpiritualContext();

  const { validateMessageEthics } = useEthicalValidation();

  const [isVisible, setIsVisible] = React.useState(true);
  const [isPaused, setIsPaused] = React.useState(false);
  const [progress, setProgress] = React.useState(100);
  const [ethicalScore, setEthicalScore] = React.useState(0);
  const [dimensionalPhase, setDimensionalPhase] = React.useState('entering');

  const timerRef = React.useRef(null);
  const progressRef = React.useRef(null);
  const messageRef = React.useRef(null);

  // Spiritual validation and ethical scoring
  React.useEffect(() => {
    const validateMessage = async () => {
      try {
        const validation = await validateMessageEthics({
          message,
          type,
          alignment,
          culturalContext,
          spiritualWeight
        });

        setEthicalScore(validation.ethicalScore);

        if (validation.requiresModification) {
          console.warn('ValueMessage: Ethical modification required', validation.feedback);
        }

        if (auditTrail) {
          trackSpiritualEvent('value_message_displayed', {
            messageId: id,
            ethicalScore: validation.ethicalScore,
            alignmentLevel: alignment,
            legacyImpact,
            validationStatus: validation.status
          });
        }
      } catch (error) {
        console.error('ValueMessage: Ethical validation failed', error);
        setEthicalScore(0);
      }
    };

    validateMessage();
  }, [message, type, alignment, culturalContext, spiritualWeight, auditTrail]);

  // Auto-dismiss functionality with spiritual timing
  React.useEffect(() => {
    if (!autoDismiss || isPaused || !isVisible) return;

    const startTime = Date.now();
    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, duration - elapsed);
      setProgress((remaining / duration) * 100);

      if (remaining <= 0) {
        handleDismiss();
      }
    };

    progressRef.current = setInterval(updateProgress, 50);

    return () => {
      if (progressRef.current) {
        clearInterval(progressRef.current);
      }
    };
  }, [autoDismiss, duration, isPaused, isVisible]);

  // Dimensional phase management
  React.useEffect(() => {
    if (dimensional) {
      const timer = setTimeout(() => {
        setDimensionalPhase('stable');
      }, 800);

      return () => clearTimeout(timer);
    }
  }, [dimensional]);

  const handleDismiss = React.useCallback(() => {
    if (!dismissible) return;

    setIsVisible(false);
    setDimensionalPhase('exiting');

    trackSpiritualEvent('value_message_dismissed', {
      messageId: id,
      ethicalScore,
      dismissalMethod: 'auto',
      displayDuration: duration
    });

    setTimeout(() => {
      onDismiss?.(id);
      dispatchSpiritualAction({
        type: 'CLEAR_MESSAGE',
        payload: { messageId: id }
      });
    }, 500);
  }, [id, dismissible, onDismiss, ethicalScore, duration, dispatchSpiritualAction]);

  const handleAction = React.useCallback(() => {
    trackSpiritualEvent('value_message_action', {
      messageId: id,
      actionType: 'user_interaction',
      ethicalScore
    });

    onAction?.(id);
    handleDismiss();
  }, [id, onAction, handleDismiss, ethicalScore]);

  const handleMouseEnter = React.useCallback(() => {
    if (pauseOnHover) {
      setIsPaused(true);
    }
  }, [pauseOnHover]);

  const handleMouseLeave = React.useCallback(() => {
    if (pauseOnHover) {
      setIsPaused(false);
    }
  }, [pauseOnHover]);

  const getMessageIcon = React.useCallback(() => {
    const baseIcons = {
      spiritual: '🙏',
      ethical: '⚖️',
      truth: '🔍',
      discipline: '🎯',
      faith: '✨',
      legacy: '🌳',
      cultural: '🌍',
      success: '✅',
      warning: '⚠️',
      error: '❌'
    };

    return sacredSymbol || baseIcons[type] || '💫';
  }, [type, sacredSymbol]);

  const getAlignmentColor = React.useCallback(() => {
    const colors = {
      harmonious: 'var(--color-spiritual-harmonious)',
      balanced: 'var(--color-spiritual-balanced)',
      challenged: 'var(--color-spiritual-challenged)',
      conflicted: 'var(--color-spiritual-conflicted)'
    };

    return colors[alignment] || colors.balanced;
  }, [alignment]);

  const getDimensionalAnimation = React.useCallback(() => {
    const baseAnimation = sacredAnimationPresets.valueMessage[type] || 
                         sacredAnimationPresets.valueMessage.default;

    if (!dimensional) return baseAnimation;

    const dimensionalVariants = {
      entering: {
        ...baseAnimation.enter,
        scale: [0.8, 1.1, 1],
        rotateY: [45, -15, 0],
        opacity: [0, 0.8, 1]
      },
      stable: {
        ...baseAnimation.visible,
        scale: 1,
        rotateY: 0,
        opacity: 1
      },
      exiting: {
        ...baseAnimation.exit,
        scale: [1, 1.1, 0.8],
        rotateY: [0, 15, -45],
        opacity: [1, 0.8, 0]
      }
    };

    return dimensionalVariants[dimensionalPhase] || dimensionalVariants.stable;
  }, [dimensional, dimensionalPhase, type]);

  // Performance optimization: Memoized message content
  const messageContent = React.useMemo(() => (
    <motion.div
      ref={messageRef}
      className={`
        value-message 
        value-message--${type}
        value-message--${alignment}
        value-message--${position}
        ${dimensional ? 'value-message--dimensional' : ''}
        ${className}
      `}
      initial="entering"
      animate={dimensionalPhase}
      variants={getDimensionalAnimation()}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-message-id={id}
      data-ethical-score={ethicalScore}
      data-spiritual-weight={spiritualWeight}
      data-legacy-impact={legacyImpact}
      role="status"
      aria-live="polite"
      aria-atomic="true"
      {...props}
    >
      {/* Ethical Score Indicator */}
      <div className="value-message__ethical-indicator">
        <div 
          className="value-message__ethical-score"
          style={{ '--ethical-score': ethicalScore / 100 }}
        />
      </div>

      {/* Spiritual Icon */}
      <div className="value-message__icon">
        <span className="value-message__symbol">
          {getMessageIcon()}
        </span>
      </div>

      {/* Message Content */}
      <div className="value-message__content">
        <div className="value-message__text">
          {message}
        </div>

        {/* Legacy Impact Badge */}
        {legacyImpact > 0 && (
          <div className="value-message__legacy-badge">
            <span className="value-message__legacy-icon">🌱</span>
            <span className="value-message__legacy-value">+{legacyImpact}</span>
          </div>
        )}
      </div>

      {/* Action Button */}
      {actionLabel && (
        <div className="value-message__actions">
          <button
            className="value-message__action-btn"
            onClick={handleAction}
            aria-label={actionLabel}
          >
            {actionLabel}
          </button>
        </div>
      )}

      {/* Dismiss Button */}
      {dismissible && (
        <button
          className="value-message__dismiss-btn"
          onClick={handleDismiss}
          aria-label="Dismiss message"
        >
          <span aria-hidden="true">×</span>
        </button>
      )}

      {/* Progress Bar */}
      {autoDismiss && !isPaused && (
        <div className="value-message__progress">
          <motion.div
            className="value-message__progress-bar"
            style={{ 
              backgroundColor: getAlignmentColor(),
              scaleX: progress / 100 
            }}
            transition={{ type: "linear" }}
          />
        </div>
      )}
    </motion.div>
  ), [
    id,
    message,
    type,
    alignment,
    position,
    dimensional,
    className,
    dimensionalPhase,
    getDimensionalAnimation,
    handleMouseEnter,
    handleMouseLeave,
    ethicalScore,
    spiritualWeight,
    legacyImpact,
    getMessageIcon,
    actionLabel,
    handleAction,
    dismissible,
    handleDismiss,
    autoDismiss,
    isPaused,
    progress,
    getAlignmentColor,
    props
  ]);

  // Portal to body for proper z-index management
  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <AnimatePresence mode="sync">
      {isVisible && messageContent}
    </AnimatePresence>,
    document.body
  );
});

// Display name for debugging
ValueMessage.displayName = 'ValueMessage';

// Prop types for development and validation
ValueMessage.propTypes = {
  id: PropTypes.string.isRequired,
  message: PropTypes.oneOfType([PropTypes.string, PropTypes.node]).isRequired,
  type: PropTypes.oneOf(Object.values(spiritualMessageTypes)),
  alignment: PropTypes.oneOf(Object.values(valueAlignmentLevels)),
  duration: PropTypes.number,
  position: PropTypes.oneOf([
    'top-right', 'top-left', 'top-center',
    'bottom-right', 'bottom-left', 'bottom-center'
  ]),
  onDismiss: PropTypes.func,
  onAction: PropTypes.func,
  actionLabel: PropTypes.string,
  sacredSymbol: PropTypes.string,
  culturalContext: PropTypes.string,
  legacyImpact: PropTypes.number,
  spiritualWeight: PropTypes.number,
  autoDismiss: PropTypes.bool,
  dismissible: PropTypes.bool,
  pauseOnHover: PropTypes.bool,
  dimensional: PropTypes.bool,
  auditTrail: PropTypes.bool,
  className: PropTypes.string
};

export default ValueMessage;