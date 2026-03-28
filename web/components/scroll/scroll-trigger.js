/**
 * Chereka Platform - Enterprise Scroll Trigger System
 * Sacred Technology Integration for Dimensional Experience
 * 
 * @version 2.0.0
 * @component ScrollTrigger
 * @feature Dimensional UX (4D Scroll System)
 * @compliance Ethical Guidelines 2.0.0
 */

import { useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSpiritualContext } from '../../core/contexts/spiritual-context';
import { useEthicalValidation } from '../../core/hooks/use-ethical-validation';
import { sacredScrollValidator } from '../../core/utils/sacred-formatters';
import { dimensionalCalculator } from '../../core/utils/dimension-calculator';

// Register GSAP ScrollTrigger with spiritual configuration
gsap.registerPlugin(ScrollTrigger);

/**
 * Enterprise Scroll Trigger with Spiritual Compliance
 * Integrates 4D navigation with ethical boundaries
 */
const SacredScrollTrigger = ({
  children,
  triggerElement,
  start = 'top 80%',
  end = 'bottom 20%',
  toggleActions = 'play none none reverse',
  markers = false,
  spiritualSensitivity = 'medium',
  dimensionalDepth = 2,
  ethicalValidation = true,
  onEnter,
  onLeave,
  onEnterBack,
  onLeaveBack,
  onRefresh,
  onUpdate,
  className = '',
  ...ethicalProps
}) => {
  // Spiritual Context Integration
  const { spiritualState, updateSpiritualMetrics } = useSpiritualContext();
  const { validateEthicalContent, logSpiritualEvent } = useEthicalValidation();
  
  const triggerRef = useRef(null);
  const scrollInstance = useRef(null);
  const ethicalBoundaries = useRef({
    maxDepth: 4,
    minPerformance: 60,
    motionSafety: true
  });

  /**
   * Sacred Scroll Validation System
   * Ensures all scroll interactions maintain spiritual integrity
   */
  const validateScrollEthics = useCallback((progress, direction) => {
    const validation = sacredScrollValidator({
      progress,
      direction,
      spiritualSensitivity,
      dimensionalDepth,
      userPreferences: spiritualState.userPreferences
    });

    if (!validation.isEthical && ethicalValidation) {
      logSpiritualEvent('scroll_ethics_violation', {
        component: 'ScrollTrigger',
        violation: validation.violation,
        severity: validation.severity
      });
      
      // Apply ethical corrections
      return validation.correctedValues;
    }

    return { progress, direction };
  }, [spiritualState.userPreferences, spiritualSensitivity, dimensionalDepth, ethicalValidation, logSpiritualEvent]);

  /**
   * Dimensional Scroll Physics Engine
   * Implements 4D navigation with performance optimization
   */
  const initializeDimensionalScroll = useCallback(() => {
    if (!triggerRef.current) return;

    // Ethical performance monitoring
    const performanceMonitor = dimensionalCalculator.createPerformanceMonitor({
      targetFPS: 60,
      spiritualMode: spiritualState.spiritualMode,
      motionReduction: spiritualState.motionReduction
    });

    // Configure sacred scroll boundaries
    const sacredConfig = {
      start,
      end,
      toggleActions,
      markers: process.env.NODE_ENV === 'development' && markers,
      onEnter: (self) => {
        // Ethical validation before execution
        const validated = validateScrollEthics(self.progress, 'forward');
        
        if (ethicalValidation && !validated.progress) return;
        
        performanceMonitor.start('scroll_enter');
        
        // Spiritual event logging
        logSpiritualEvent('dimensional_scroll_enter', {
          element: triggerElement?.id || 'unknown',
          progress: validated.progress,
          depth: dimensionalDepth
        });

        // Execute user callback with ethical safeguards
        if (onEnter) {
          try {
            onEnter(self);
          } catch (error) {
            logSpiritualEvent('scroll_callback_error', {
              error: error.message,
              callback: 'onEnter'
            });
          }
        }

        performanceMonitor.end('scroll_enter');
      },
      onLeave: (self) => {
        const validated = validateScrollEthics(self.progress, 'forward');
        
        if (ethicalValidation && !validated.progress) return;

        performanceMonitor.start('scroll_leave');
        
        logSpiritualEvent('dimensional_scroll_leave', {
          element: triggerElement?.id || 'unknown',
          progress: validated.progress
        });

        if (onLeave) {
          try {
            onLeave(self);
          } catch (error) {
            logSpiritualEvent('scroll_callback_error', {
              error: error.message,
              callback: 'onLeave'
            });
          }
        }

        performanceMonitor.end('scroll_leave');
      },
      onEnterBack: (self) => {
        const validated = validateScrollEthics(self.progress, 'backward');
        
        if (ethicalValidation && !validated.progress) return;

        performanceMonitor.start('scroll_enter_back');
        
        logSpiritualEvent('dimensional_scroll_enter_back', {
          element: triggerElement?.id || 'unknown',
          progress: validated.progress
        });

        if (onEnterBack) {
          try {
            onEnterBack(self);
          } catch (error) {
            logSpiritualEvent('scroll_callback_error', {
              error: error.message,
              callback: 'onEnterBack'
            });
          }
        }

        performanceMonitor.end('scroll_enter_back');
      },
      onLeaveBack: (self) => {
        const validated = validateScrollEthics(self.progress, 'backward');
        
        if (ethicalValidation && !validated.progress) return;

        performanceMonitor.start('scroll_leave_back');
        
        logSpiritualEvent('dimensional_scroll_leave_back', {
          element: triggerElement?.id || 'unknown',
          progress: validated.progress
        });

        if (onLeaveBack) {
          try {
            onLeaveBack(self);
          } catch (error) {
            logSpiritualEvent('scroll_callback_error', {
              error: error.message,
              callback: 'onLeaveBack'
            });
          }
        }

        performanceMonitor.end('scroll_leave_back');
      },
      onRefresh: (self) => {
        performanceMonitor.start('scroll_refresh');
        
        // Update spiritual metrics
        updateSpiritualMetrics({
          scrollInteractions: (spiritualState.metrics.scrollInteractions || 0) + 1,
          lastScrollUpdate: Date.now()
        });

        if (onRefresh) {
          try {
            onRefresh(self);
          } catch (error) {
            logSpiritualEvent('scroll_callback_error', {
              error: error.message,
              callback: 'onRefresh'
            });
          }
        }

        performanceMonitor.end('scroll_refresh');
      },
      onUpdate: (self) => {
        const validated = validateScrollEthics(self.progress, self.direction);
        
        performanceMonitor.start('scroll_update');

        // Real-time ethical compliance monitoring
        if (ethicalValidation) {
          const compliance = validateEthicalContent({
            type: 'scroll_interaction',
            data: {
              progress: validated.progress,
              direction: validated.direction,
              velocity: self.getVelocity()
            }
          });

          if (!compliance.valid) {
            logSpiritualEvent('realtime_ethics_violation', {
              compliance: compliance.issues,
              action: 'scroll_update'
            });
          }
        }

        if (onUpdate) {
          try {
            onUpdate(self);
          } catch (error) {
            logSpiritualEvent('scroll_callback_error', {
              error: error.message,
              callback: 'onUpdate'
            });
          }
        }

        performanceMonitor.end('scroll_update');
      }
    };

    // Apply dimensional depth settings
    if (dimensionalDepth > 0) {
      sacredConfig.scrub = dimensionalDepth * 0.5;
      sacredConfig.duration = dimensionalDepth;
    }

    // Initialize scroll trigger with ethical boundaries
    scrollInstance.current = ScrollTrigger.create({
      trigger: triggerElement || triggerRef.current,
      ...sacredConfig
    });

    return () => {
      if (scrollInstance.current) {
        scrollInstance.current.kill();
      }
      performanceMonitor.destroy();
    };
  }, [
    triggerElement,
    start,
    end,
    toggleActions,
    markers,
    dimensionalDepth,
    spiritualState,
    validateScrollEthics,
    ethicalValidation,
    onEnter,
    onLeave,
    onEnterBack,
    onLeaveBack,
    onRefresh,
    onUpdate,
    validateEthicalContent,
    logSpiritualEvent,
    updateSpiritualMetrics
  ]);

  /**
   * Performance-Optimized Effect Management
   * With spiritual compliance checks
   */
  useEffect(() => {
    const cleanup = initializeDimensionalScroll();

    // Ethical boundary enforcement
    const enforceBoundaries = () => {
      if (dimensionalDepth > ethicalBoundaries.current.maxDepth) {
        logSpiritualEvent('dimensional_boundary_exceeded', {
          requested: dimensionalDepth,
          maxAllowed: ethicalBoundaries.current.maxDepth
        });
      }
    };

    enforceBoundaries();

    return () => {
      if (cleanup) cleanup();
    };
  }, [initializeDimensionalScroll, dimensionalDepth, logSpiritualEvent]);

  /**
   * Motion Safety System
   * Respects user preferences for reduced motion
   */
  useEffect(() => {
    if (spiritualState.motionReduction) {
      // Apply reduced motion settings
      gsap.set(triggerRef.current, { willChange: 'auto' });
      
      if (scrollInstance.current) {
        scrollInstance.current.disable();
      }
    } else {
      if (scrollInstance.current) {
        scrollInstance.current.enable();
      }
    }
  }, [spiritualState.motionReduction]);

  /**
   * Spiritual Mode Adaptation
   * Adjusts scroll behavior based on spiritual context
   */
  useEffect(() => {
    if (!scrollInstance.current) return;

    switch (spiritualState.spiritualMode) {
      case 'meditative':
        // Slower, more deliberate scrolling
        scrollInstance.current.vars.scrub = 2;
        break;
      case 'ceremonial':
        // Smooth, graceful transitions
        scrollInstance.current.vars.scrub = 1.5;
        break;
      case 'energetic':
        // Responsive, dynamic scrolling
        scrollInstance.current.vars.scrub = 0.5;
        break;
      default:
        // Balanced default
        scrollInstance.current.vars.scrub = 1;
    }

    scrollInstance.current.refresh();
  }, [spiritualState.spiritualMode]);

  /**
   * Handle spiritual context changes
   */
  useEffect(() => {
    const handleSpiritualUpdate = (event) => {
      if (event.detail?.type === 'scroll_preferences') {
        // Refresh scroll trigger with new spiritual settings
        if (scrollInstance.current) {
          scrollInstance.current.refresh();
        }
      }
    };

    window.addEventListener('spiritualContextUpdate', handleSpiritualUpdate);
    
    return () => {
      window.removeEventListener('spiritualContextUpdate', handleSpiritualUpdate);
    };
  }, []);

  /**
   * Enterprise Error Boundary Integration
   */
  const handleError = useCallback((error, errorInfo) => {
    logSpiritualEvent('scroll_trigger_error', {
      error: error.message,
      stack: errorInfo.componentStack,
      element: triggerElement?.id || 'unknown'
    });

    // Graceful degradation
    if (scrollInstance.current) {
      scrollInstance.current.disable();
    }
  }, [triggerElement, logSpiritualEvent]);

  // Render with ethical compliance wrapper
  return (
    <div
      ref={triggerRef}
      className={`sacred-scroll-trigger ${className}`}
      data-spiritual-sensitivity={spiritualSensitivity}
      data-dimensional-depth={dimensionalDepth}
      data-ethical-validation={ethicalValidation}
      onError={handleError}
      {...ethicalProps}
    >
      {children}
      
      {/* Spiritual Compliance Indicator (Development Only) */}
      {process.env.NODE_ENV === 'development' && (
        <div 
          className="spiritual-compliance-indicator"
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: ethicalValidation ? '#10B981' : '#EF4444',
            opacity: 0.6
          }}
          title={`Spiritual Compliance: ${ethicalValidation ? 'Active' : 'Inactive'}`}
        />
      )}
    </div>
  );
};

/**
 * Higher-Order Component for Sacred Scroll Integration
 */
export const withSacredScroll = (WrappedComponent, scrollConfig = {}) => {
  return function SacredScrollWrapper(props) {
    const spiritualContext = useSpiritualContext();
    
    return (
      <SacredScrollTrigger {...scrollConfig}>
        <WrappedComponent {...props} spiritualContext={spiritualContext} />
      </SacredScrollTrigger>
    );
  };
};

/**
 * Custom Hook for Advanced Scroll Management
 */
export const useSacredScrollTrigger = (config = {}) => {
  const [scrollState, setScrollState] = useState({
    progress: 0,
    direction: 1,
    isActive: false,
    spiritualCompliance: true
  });

  const { logSpiritualEvent } = useEthicalValidation();

  const sacredScroll = useCallback((element, options = {}) => {
    const sacredOptions = {
      ...config,
      ...options,
      onUpdate: (self) => {
        const validated = sacredScrollValidator({
          progress: self.progress,
          direction: self.direction,
          spiritualSensitivity: config.spiritualSensitivity || 'medium'
        });

        setScrollState({
          progress: validated.progress,
          direction: validated.direction,
          isActive: self.isActive,
          spiritualCompliance: validated.isEthical
        });

        if (options.onUpdate) {
          options.onUpdate(self);
        }
      }
    };

    return ScrollTrigger.create({
      trigger: element,
      ...sacredOptions
    });
  }, [config]);

  return {
    scrollState,
    sacredScroll,
    updateConfig: (newConfig) => {
      // Ethical configuration validation
      const validation = validateEthicalContent({
        type: 'scroll_config',
        data: newConfig
      });

      if (validation.valid) {
        Object.assign(config, newConfig);
      } else {
        logSpiritualEvent('scroll_config_validation_failed', {
          config: newConfig,
          issues: validation.issues
        });
      }
    }
  };
};

export default SacredScrollTrigger;

/**
 * Enterprise Performance Optimizations
 */

// Memoized spiritual validators
const memoizedValidators = new Map();

export const getSacredValidator = (sensitivity) => {
  if (!memoizedValidators.has(sensitivity)) {
    memoizedValidators.set(sensitivity, sacredScrollValidator);
  }
  return memoizedValidators.get(sensitivity);
};

// Scroll performance analytics
export const scrollAnalytics = {
  trackPerformance: (metric, value) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'scroll_performance', {
        metric,
        value,
        spiritual_mode: spiritualState?.spiritualMode || 'default'
      });
    }
  },
  
  trackEthicalCompliance: (complianceData) => {
    // Log to spiritual analytics dashboard
    logSpiritualEvent('scroll_ethical_compliance', complianceData);
  }
};

/**
 * Prop Types with Ethical Validation
 */
SacredScrollTrigger.propTypes = {
  children: PropTypes.node,
  triggerElement: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  start: PropTypes.string,
  end: PropTypes.string,
  toggleActions: PropTypes.string,
  markers: PropTypes.bool,
  spiritualSensitivity: PropTypes.oneOf(['low', 'medium', 'high', 'sacred']),
  dimensionalDepth: PropTypes.number,
  ethicalValidation: PropTypes.bool,
  onEnter: PropTypes.func,
  onLeave: PropTypes.func,
  onEnterBack: PropTypes.func,
  onLeaveBack: PropTypes.func,
  onRefresh: PropTypes.func,
  onUpdate: PropTypes.func,
  className: PropTypes.string
};

SacredScrollTrigger.defaultProps = {
  spiritualSensitivity: 'medium',
  dimensionalDepth: 2,
  ethicalValidation: true
};