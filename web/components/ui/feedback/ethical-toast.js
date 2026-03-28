// Chereka Platform - Ethical Toast Notification System
// Enterprise-Grade Spiritual Feedback Component
// Version: 2.0.0 | Compliance Level: Enterprise

'use client';

import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useSpiritualTiming } from '../../core/hooks/use-spiritual-timing';
import { useEthicalValidation } from '../../core/hooks/use-ethical-validation';
import { spiritualHelpers } from '../../core/utils/spiritual-helpers';
import { ethicalConstants } from '../../core/utils/ethical-constants';

// ==================== ETHICAL TOAST CONTEXT ====================

const EthicalToastContext = createContext();

// ==================== SPIRITUAL TOAST TYPES ====================

const TOAST_TYPES = {
  SACRED_SUCCESS: {
    icon: '🌸',
    color: 'var(--sacred-success)',
    bgColor: 'var(--sacred-success-bg)',
    duration: 5000,
    priority: 1
  },
  ETHICAL_WARNING: {
    icon: '⚖️',
    color: 'var(--ethical-warning)',
    bgColor: 'var(--ethical-warning-bg)',
    duration: 7000,
    priority: 2
  },
  CULTURAL_ALERT: {
    icon: '🌍',
    color: 'var(--cultural-alert)',
    bgColor: 'var(--cultural-alert-bg)',
    duration: 6000,
    priority: 3
  },
  SPIRITUAL_MESSAGE: {
    icon: '🙏',
    color: 'var(--spiritual-message)',
    bgColor: 'var(--spiritual-message-bg)',
    duration: 8000,
    priority: 4
  },
  LEGACY_UPDATE: {
    icon: '🕊️',
    color: 'var(--legacy-update)',
    bgColor: 'var(--legacy-update-bg)',
    duration: 7500,
    priority: 5
  },
  VENTURE_NOTIFICATION: {
    icon: '🚀',
    color: 'var(--venture-notification)',
    bgColor: 'var(--venture-notification-bg)',
    duration: 5500,
    priority: 6
  },
  DIMENSIONAL_FEEDBACK: {
    icon: '🌀',
    color: 'var(--dimensional-feedback)',
    bgColor: 'var(--dimensional-feedback-bg)',
    duration: 6500,
    priority: 7
  },
  AI_BRANDING_UPDATE: {
    icon: '🎨',
    color: 'var(--ai-branding-update)',
    bgColor: 'var(--ai-branding-update-bg)',
    duration: 6000,
    priority: 8
  }
};

// ==================== STATE MANAGEMENT ====================

const toastReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TOAST':
      // Spiritual validation before adding
      const validatedToast = spiritualHelpers.validateToastContent(action.payload);
      
      if (!validatedToast.ethicallyValid) {
        console.warn('Ethical toast validation failed:', validatedToast.rejectionReason);
        return state;
      }

      const newToast = {
        id: spiritualHelpers.generateSacredId(),
        timestamp: Date.now(),
        ...validatedToast,
        visible: true,
        progress: 100
      };

      // Limit simultaneous toasts for spiritual comfort
      const updatedToasts = [newToast, ...state.toasts].slice(0, 5);

      return {
        ...state,
        toasts: updatedToasts,
        queue: state.queue.length > 0 ? state.queue.slice(1) : state.queue
      };

    case 'REMOVE_TOAST':
      return {
        ...state,
        toasts: state.toasts.filter(toast => toast.id !== action.payload)
      };

    case 'UPDATE_TOAST_PROGRESS':
      return {
        ...state,
        toasts: state.toasts.map(toast =>
          toast.id === action.payload.id
            ? { ...toast, progress: action.payload.progress }
            : toast
        )
      };

    case 'QUEUE_TOAST':
      // Cultural context validation for queued toasts
      const culturallyValidated = spiritualHelpers.validateCulturalContext(action.payload);
      
      return {
        ...state,
        queue: [...state.queue, { ...culturallyValidated, queuedAt: Date.now() }]
      };

    case 'HIDE_TOAST':
      return {
        ...state,
        toasts: state.toasts.map(toast =>
          toast.id === action.payload ? { ...toast, visible: false } : toast
        )
      };

    case 'CLEAR_ETHICAL_QUEUE':
      return {
        ...state,
        queue: []
      };

    default:
      return state;
  }
};

// ==================== PROVIDER COMPONENT ====================

export const EthicalToastProvider = ({ children }) => {
  const [state, dispatch] = useReducer(toastReducer, {
    toasts: [],
    queue: []
  });

  const { getSpiritualTiming } = useSpiritualTiming();
  const { validateEthicalContent } = useEthicalValidation();

  // Spiritual timing-based toast management
  useEffect(() => {
    const processQueue = () => {
      if (state.queue.length > 0 && state.toasts.length < 5) {
        const nextToast = state.queue[0];
        const timing = getSpiritualTiming();
        
        // Respect spiritual timing for notifications
        if (timing.isAppropriateForNotifications) {
          dispatch({ type: 'ADD_TOAST', payload: nextToast });
        }
      }
    };

    const queueInterval = setInterval(processQueue, 1000);
    return () => clearInterval(queueInterval);
  }, [state.queue, state.toasts.length, getSpiritualTiming]);

  // Progress animation with spiritual easing
  useEffect(() => {
    const updateProgress = () => {
      state.toasts.forEach(toast => {
        if (toast.visible && toast.duration > 0) {
          const elapsed = Date.now() - toast.timestamp;
          const remaining = Math.max(0, toast.duration - elapsed);
          const progress = (remaining / toast.duration) * 100;

          dispatch({
            type: 'UPDATE_TOAST_PROGRESS',
            payload: { id: toast.id, progress }
          });

          if (remaining <= 0) {
            dispatch({ type: 'HIDE_TOAST', payload: toast.id });
            setTimeout(() => {
              dispatch({ type: 'REMOVE_TOAST', payload: toast.id });
            }, 300);
          }
        }
      });
    };

    const progressInterval = setInterval(updateProgress, 50);
    return () => clearInterval(progressInterval);
  }, [state.toasts]);

  // ==================== ENTERPRISE TOAST METHODS ====================

  const showToast = useCallback(async (config) => {
    // Enterprise-grade validation
    const ethicalValidation = await validateEthicalContent({
      content: config.message,
      context: config.context || 'toast_notification',
      culturalSensitivity: config.culturalSensitivity || 'high'
    });

    if (!ethicalValidation.isApproved) {
      console.warn('Ethical toast rejected:', ethicalValidation.rejectionReason);
      return null;
    }

    const toastConfig = {
      ...config,
      type: TOAST_TYPES[config.type] || TOAST_TYPES.SPIRITUAL_MESSAGE,
      culturallyValidated: ethicalValidation.culturalScore,
      spirituallyAligned: ethicalValidation.spiritualAlignment
    };

    if (state.toasts.length >= 5) {
      dispatch({ type: 'QUEUE_TOAST', payload: toastConfig });
      return 'queued';
    }

    dispatch({ type: 'ADD_TOAST', payload: toastConfig });
    return 'shown';
  }, [validateEthicalContent, state.toasts.length]);

  // ==================== SPECIALIZED TOAST METHODS ====================

  const showSacredSuccess = useCallback((message, options = {}) => {
    return showToast({
      type: 'SACRED_SUCCESS',
      message,
      ...options,
      context: 'sacred_operation_success'
    });
  }, [showToast]);

  const showEthicalWarning = useCallback((message, options = {}) => {
    return showToast({
      type: 'ETHICAL_WARNING',
      message,
      ...options,
      context: 'ethical_compliance_warning'
    });
  }, [showToast]);

  const showCulturalAlert = useCallback((message, culturalContext, options = {}) => {
    return showToast({
      type: 'CULTURAL_ALERT',
      message,
      culturalContext,
      ...options,
      context: 'cultural_sensitivity_alert'
    });
  }, [showToast]);

  const showSpiritualMessage = useCallback((message, spiritualContext, options = {}) => {
    return showToast({
      type: 'SPIRITUAL_MESSAGE',
      message,
      spiritualContext,
      ...options,
      context: 'spiritual_guidance_message'
    });
  }, [showToast]);

  const showLegacyUpdate = useCallback((message, legacyImpact, options = {}) => {
    return showToast({
      type: 'LEGACY_UPDATE',
      message,
      legacyImpact,
      ...options,
      context: 'legacy_building_update'
    });
  }, [showToast]);

  const showVentureNotification = useCallback((message, ventureId, options = {}) => {
    return showToast({
      type: 'VENTURE_NOTIFICATION',
      message,
      ventureId,
      ...options,
      context: 'venture_ecosystem_update'
    });
  }, [showToast]);

  const showDimensionalFeedback = useCallback((message, dimension, options = {}) => {
    return showToast({
      type: 'DIMENSIONAL_FEEDBACK',
      message,
      dimension,
      ...options,
      context: 'dimensional_experience_feedback'
    });
  }, [showToast]);

  const showAIBrandingUpdate = useCallback((message, brandingContext, options = {}) => {
    return showToast({
      type: 'AI_BRANDING_UPDATE',
      message,
      brandingContext,
      ...options,
      context: 'ai_branding_studio_update'
    });
  }, [showToast]);

  const removeToast = useCallback((id) => {
    dispatch({ type: 'HIDE_TOAST', payload: id });
    setTimeout(() => {
      dispatch({ type: 'REMOVE_TOAST', payload: id });
    }, 300);
  }, []);

  const clearAllToasts = useCallback(() => {
    state.toasts.forEach(toast => {
      dispatch({ type: 'HIDE_TOAST', payload: toast.id });
    });
    setTimeout(() => {
      state.toasts.forEach(toast => {
        dispatch({ type: 'REMOVE_TOAST', payload: toast.id });
      });
    }, 300);
  }, [state.toasts]);

  // ==================== CONTEXT VALUE ====================

  const contextValue = {
    toasts: state.toasts,
    queue: state.queue,
    showToast,
    showSacredSuccess,
    showEthicalWarning,
    showCulturalAlert,
    showSpiritualMessage,
    showLegacyUpdate,
    showVentureNotification,
    showDimensionalFeedback,
    showAIBrandingUpdate,
    removeToast,
    clearAllToasts
  };

  return (
    <EthicalToastContext.Provider value={contextValue}>
      {children}
      {typeof window !== 'undefined' && createPortal(
        <EthicalToastContainer />,
        document.body
      )}
    </EthicalToastContext.Provider>
  );
};

// ==================== TOAST CONTAINER COMPONENT ====================

const EthicalToastContainer = () => {
  const { toasts, removeToast } = useContext(EthicalToastContext);
  const { getCurrentSpiritualTheme } = useSpiritualTiming();

  const spiritualTheme = getCurrentSpiritualTheme();

  return (
    <div 
      className={`ethical-toast-container spiritual-theme-${spiritualTheme}`}
      data-ethical-component="toast-container"
      data-spiritual-theme={spiritualTheme}
    >
      <style jsx>{`
        .ethical-toast-container {
          position: fixed;
          top: 20px;
          right: 20px;
          z-index: ${ethicalConstants.Z_INDEX.TOAST_CONTAINER};
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-width: 400px;
          pointer-events: none;
        }

        @media (max-width: 768px) {
          .ethical-toast-container {
            top: 10px;
            right: 10px;
            left: 10px;
            max-width: none;
          }
        }
      `}</style>
      
      {toasts.map((toast) => (
        <EthicalToast
          key={toast.id}
          toast={toast}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
};

// ==================== INDIVIDUAL TOAST COMPONENT ====================

const EthicalToast = ({ toast, onClose }) => {
  const { getSpiritualAnimation } = useSpiritualTiming();

  const handleToastClick = useCallback(() => {
    if (toast.action) {
      toast.action.onClick();
    }
    onClose();
  }, [toast, onClose]);

  const spiritualAnimation = getSpiritualAnimation('toast');

  return (
    <div
      className={`ethical-toast ${toast.visible ? 'visible' : 'hidden'} ${toast.type}`}
      data-toast-type={toast.type}
      data-cultural-validated={toast.culturallyValidated}
      data-spiritually-aligned={toast.spirituallyAligned}
      onClick={handleToastClick}
      style={{
        '--toast-color': toast.type.color,
        '--toast-bg-color': toast.type.bgColor,
        '--progress-width': `${toast.progress}%`
      }}
    >
      <style jsx>{`
        .ethical-toast {
          position: relative;
          background: var(--toast-bg-color);
          color: var(--sacred-text-primary);
          padding: 16px 20px;
          border-radius: 12px;
          border-left: 4px solid var(--toast-color);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
          backdrop-filter: blur(20px);
          pointer-events: all;
          cursor: ${toast.action ? 'pointer' : 'default'};
          transform: translateX(100%);
          opacity: 0;
          transition: all 0.3s ${spiritualAnimation.easing};
          max-width: 100%;
          overflow: hidden;
        }

        .ethical-toast.visible {
          transform: translateX(0);
          opacity: 1;
        }

        .ethical-toast.hidden {
          transform: translateX(100%);
          opacity: 0;
        }

        .ethical-toast:hover {
          transform: translateX(0) scale(1.02);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
        }

        .toast-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 8px;
        }

        .toast-icon {
          font-size: 1.5em;
          flex-shrink: 0;
        }

        .toast-title {
          font-weight: 600;
          font-size: 0.95em;
          color: var(--toast-color);
          margin: 0;
        }

        .toast-message {
          font-size: 0.9em;
          line-height: 1.4;
          margin: 0;
          color: var(--sacred-text-secondary);
        }

        .toast-progress {
          position: absolute;
          bottom: 0;
          left: 0;
          height: 3px;
          background: var(--toast-color);
          width: var(--progress-width);
          transition: width 0.1s linear;
          border-radius: 0 0 0 8px;
        }

        .toast-close {
          position: absolute;
          top: 12px;
          right: 12px;
          background: none;
          border: none;
          color: var(--sacred-text-secondary);
          cursor: pointer;
          padding: 4px;
          border-radius: 4px;
          transition: all 0.2s ease;
          opacity: 0.7;
        }

        .toast-close:hover {
          opacity: 1;
          background: rgba(0, 0, 0, 0.1);
        }

        .cultural-badge {
          position: absolute;
          top: -6px;
          right: -6px;
          background: var(--cultural-alert);
          color: white;
          border-radius: 50%;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7em;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }

        @media (max-width: 768px) {
          .ethical-toast {
            padding: 14px 16px;
            border-radius: 10px;
          }
          
          .toast-header {
            gap: 10px;
          }
          
          .toast-icon {
            font-size: 1.3em;
          }
        }
      `}</style>

      {/* Cultural Validation Badge */}
      {toast.culturallyValidated >= 0.9 && (
        <div className="cultural-badge" title="Culturally Validated">
          ✓
        </div>
      )}

      {/* Close Button */}
      <button 
        className="toast-close" 
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close notification"
      >
        ×
      </button>

      {/* Toast Content */}
      <div className="toast-header">
        <span className="toast-icon">{toast.type.icon}</span>
        <h4 className="toast-title">
          {toast.title || spiritualHelpers.getDefaultTitle(toast.type)}
        </h4>
      </div>
      
      <p className="toast-message">{toast.message}</p>

      {/* Action Button */}
      {toast.action && (
        <button
          className="toast-action"
          onClick={(e) => {
            e.stopPropagation();
            toast.action.onClick();
            onClose();
          }}
        >
          {toast.action.label}
        </button>
      )}

      {/* Progress Bar */}
      {toast.duration > 0 && (
        <div className="toast-progress" />
      )}
    </div>
  );
};

// ==================== HOOK FOR COMPONENT USAGE ====================

export const useEthicalToast = () => {
  const context = useContext(EthicalToastContext);
  
  if (!context) {
    throw new Error('useEthicalToast must be used within an EthicalToastProvider');
  }

  return context;
};

// ==================== ENTERPRISE EXPORTS ====================

export default {
  EthicalToastProvider,
  useEthicalToast,
  TOAST_TYPES
};