/**
 * Chereka Platform - Dimensional Scroll Context
 * Enterprise-Grade 4D Navigation System
 * 
 * @version 2.0.0
 * @module ScrollContext
 * @description Advanced scroll management for 4D dimensional experiences
 */

import React, { createContext, useContext, useReducer, useRef, useCallback, useEffect } from 'react';
import { spiritualTiming } from '../hooks/use-spiritual-timing';
import { ethicalValidation } from '../services/validation/ethical-validator';

// Dimensional Scroll State Types
export const SCROLL_DIMENSIONS = {
  D1_LINEAR: '1d_linear',
  D2_PLANAR: '2d_planar', 
  D3_SPATIAL: '3d_spatial',
  D4_TEMPORAL: '4d_temporal'
};

export const SCROLL_MODES = {
  STANDARD: 'standard',
  MAGNETIC: 'magnetic',
  GRAVITY: 'gravity',
  PARALLAX: 'parallax',
  DIMENSIONAL: 'dimensional'
};

export const SCROLL_ETHICS = {
  MOTION_SAFE: 'motion_safe',
  PERFORMANCE_OPTIMIZED: 'performance_optimized',
  ACCESSIBLE: 'accessible',
  SPIRITUALLY_ALIGNED: 'spiritually_aligned'
};

// Initial State with Enterprise Defaults
const initialState = {
  // Core Scroll State
  currentDimension: SCROLL_DIMENSIONS.D1_LINEAR,
  scrollMode: SCROLL_MODES.STANDARD,
  scrollPosition: {
    x: 0,
    y: 0,
    z: 0,
    time: 0
  },
  
  // Performance & Ethics
  performance: {
    fps: 60,
    memoryUsage: 0,
    smoothScrolling: true,
    reducedMotion: false
  },
  
  // Dimensional Features
  dimensional: {
    parallaxDepth: 0.5,
    magneticStrength: 0.7,
    gravityIntensity: 0.3,
    temporalFlow: 1.0
  },
  
  // Spiritual Compliance
  spiritual: {
    ethicalAlignment: 100,
    culturalContext: 'global',
    motionComfort: 'high',
    accessibilityLevel: 'aaa'
  },
  
  // Venture Integration
  venture: {
    currentVenture: null,
    ventureTransition: false,
    orbNavigation: false
  },
  
  // System State
  system: {
    isInitialized: false,
    isAnimating: false,
    lastUpdate: 0,
    error: null
  }
};

// Action Types for Enterprise Scroll Management
export const SCROLL_ACTIONS = {
  // Dimensional Control
  SET_DIMENSION: 'SET_DIMENSION',
  UPDATE_SCROLL_POSITION: 'UPDATE_SCROLL_POSITION',
  CHANGE_SCROLL_MODE: 'CHANGE_SCROLL_MODE',
  
  // Performance Management
  UPDATE_PERFORMANCE: 'UPDATE_PERFORMANCE',
  TOGGLE_REDUCED_MOTION: 'TOGGLE_REDUCED_MOTION',
  OPTIMIZE_PERFORMANCE: 'OPTIMIZE_PERFORMANCE',
  
  // Spiritual Compliance
  VALIDATE_ETHICAL_ALIGNMENT: 'VALIDATE_ETHICAL_ALIGNMENT',
  UPDATE_CULTURAL_CONTEXT: 'UPDATE_CULTURAL_CONTEXT',
  
  // Venture Integration
  SET_CURRENT_VENTURE: 'SET_CURRENT_VENTURE',
  START_VENTURE_TRANSITION: 'START_VENTURE_TRANSITION',
  COMPLETE_VENTURE_TRANSITION: 'COMPLETE_VENTURE_TRANSITION',
  
  // System Operations
  INITIALIZE_SYSTEM: 'INITIALIZE_SYSTEM',
  SYSTEM_ERROR: 'SYSTEM_ERROR',
  RESET_SYSTEM: 'RESET_SYSTEM'
};

// Enterprise Scroll Reducer with Ethical Validation
const scrollReducer = (state, action) => {
  // Ethical validation for all actions
  const ethicalCheck = ethicalValidation.validateScrollAction(action);
  if (!ethicalCheck.valid) {
    console.warn('Ethical violation in scroll action:', ethicalCheck.violations);
    return { ...state, system: { ...state.system, error: ethicalCheck.violations[0] } };
  }

  switch (action.type) {
    // Dimensional Control Actions
    case SCROLL_ACTIONS.SET_DIMENSION:
      return {
        ...state,
        currentDimension: action.payload.dimension,
        spiritual: {
          ...state.spiritual,
          ethicalAlignment: ethicalValidation.calculateDimensionalAlignment(action.payload.dimension)
        }
      };

    case SCROLL_ACTIONS.UPDATE_SCROLL_POSITION:
      const newPosition = {
        ...state.scrollPosition,
        ...action.payload.position,
        time: spiritualTiming.getSacredTimestamp()
      };
      
      return {
        ...state,
        scrollPosition: newPosition,
        system: {
          ...state.system,
          lastUpdate: performance.now()
        }
      };

    case SCROLL_ACTIONS.CHANGE_SCROLL_MODE:
      return {
        ...state,
        scrollMode: action.payload.mode,
        dimensional: {
          ...state.dimensional,
          ...action.payload.config
        }
      };

    // Performance Management Actions
    case SCROLL_ACTIONS.UPDATE_PERFORMANCE:
      return {
        ...state,
        performance: {
          ...state.performance,
          ...action.payload.metrics
        }
      };

    case SCROLL_ACTIONS.TOGGLE_REDUCED_MOTION:
      return {
        ...state,
        performance: {
          ...state.performance,
          reducedMotion: action.payload.enabled,
          smoothScrolling: !action.payload.enabled
        },
        dimensional: {
          ...state.dimensional,
          parallaxDepth: action.payload.enabled ? 0 : 0.5,
          magneticStrength: action.payload.enabled ? 0 : 0.7
        }
      };

    case SCROLL_ACTIONS.OPTIMIZE_PERFORMANCE:
      return {
        ...state,
        performance: {
          ...state.performance,
          smoothScrolling: action.payload.priority === 'performance' ? false : true,
          fps: action.payload.targetFPS || 60
        }
      };

    // Spiritual Compliance Actions
    case SCROLL_ACTIONS.VALIDATE_ETHICAL_ALIGNMENT:
      const alignment = ethicalValidation.calculateScrollAlignment(state);
      return {
        ...state,
        spiritual: {
          ...state.spiritual,
          ethicalAlignment: alignment.score,
          motionComfort: alignment.comfortLevel
        }
      };

    case SCROLL_ACTIONS.UPDATE_CULTURAL_CONTEXT:
      return {
        ...state,
        spiritual: {
          ...state.spiritual,
          culturalContext: action.payload.context,
          accessibilityLevel: ethicalValidation.getAccessibilityLevel(action.payload.context)
        }
      };

    // Venture Integration Actions
    case SCROLL_ACTIONS.SET_CURRENT_VENTURE:
      return {
        ...state,
        venture: {
          ...state.venture,
          currentVenture: action.payload.venture,
          orbNavigation: action.payload.orbNavigation || false
        }
      };

    case SCROLL_ACTIONS.START_VENTURE_TRANSITION:
      return {
        ...state,
        venture: {
          ...state.venture,
          ventureTransition: true
        },
        system: {
          ...state.system,
          isAnimating: true
        }
      };

    case SCROLL_ACTIONS.COMPLETE_VENTURE_TRANSITION:
      return {
        ...state,
        venture: {
          ...state.venture,
          ventureTransition: false
        },
        system: {
          ...state.system,
          isAnimating: false
        }
      };

    // System Operations
    case SCROLL_ACTIONS.INITIALIZE_SYSTEM:
      return {
        ...state,
        system: {
          ...state.system,
          isInitialized: true,
          error: null
        }
      };

    case SCROLL_ACTIONS.SYSTEM_ERROR:
      return {
        ...state,
        system: {
          ...state.system,
          error: action.payload.error,
          isAnimating: false
        }
      };

    case SCROLL_ACTIONS.RESET_SYSTEM:
      return {
        ...initialState,
        system: {
          ...initialState.system,
          isInitialized: true
        }
      };

    default:
      return state;
  }
};

// Create Context with Enterprise Features
const ScrollContext = createContext();

/**
 * Enterprise Scroll Provider Component
 * Manages 4D dimensional scrolling with spiritual compliance
 */
export const ScrollProvider = ({ 
  children, 
  initialConfig = {},
  onPerformanceUpdate,
  onEthicalViolation 
}) => {
  const [state, dispatch] = useReducer(scrollReducer, {
    ...initialState,
    ...initialConfig
  });

  const rafId = useRef(null);
  const scrollElements = useRef(new Map());
  const performanceMonitor = useRef(null);

  // Performance Monitoring System
  const monitorPerformance = useCallback(() => {
    if (typeof window !== 'undefined') {
      const now = performance.now();
      const fps = Math.round(1000 / (now - state.system.lastUpdate));
      
      dispatch({
        type: SCROLL_ACTIONS.UPDATE_PERFORMANCE,
        payload: {
          metrics: {
            fps: Math.min(fps, 60),
            memoryUsage: performance.memory ? performance.memory.usedJSHeapSize : 0
          }
        }
      });

      onPerformanceUpdate?.({
        fps,
        memoryUsage: performance.memory?.usedJSHeapSize || 0,
        smoothScrolling: state.performance.smoothScrolling
      });
    }
  }, [state.system.lastUpdate, state.performance.smoothScrolling, onPerformanceUpdate]);

  // Initialize Dimensional Scroll System
  const initializeScrollSystem = useCallback(() => {
    try {
      // Check reduced motion preference
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      
      dispatch({
        type: SCROLL_ACTIONS.TOGGLE_REDUCED_MOTION,
        payload: { enabled: reducedMotion }
      });

      // Initialize performance monitoring
      performanceMonitor.current = setInterval(monitorPerformance, 1000);

      // Validate ethical alignment
      dispatch({ type: SCROLL_ACTIONS.VALIDATE_ETHICAL_ALIGNMENT });

      dispatch({ type: SCROLL_ACTIONS.INITIALIZE_SYSTEM });

      console.log('🎯 Dimensional Scroll System Initialized');
    } catch (error) {
      dispatch({
        type: SCROLL_ACTIONS.SYSTEM_ERROR,
        payload: { error: error.message }
      });
    }
  }, [monitorPerformance]);

  // Dimensional Scroll Control
  const setDimension = useCallback((dimension, config = {}) => {
    const ethicalDimension = ethicalValidation.validateDimensionChange(
      state.currentDimension, 
      dimension, 
      config
    );

    if (!ethicalDimension.allowed) {
      onEthicalViolation?.(ethicalDimension.violations);
      return;
    }

    dispatch({
      type: SCROLL_ACTIONS.SET_DIMENSION,
      payload: { dimension, config }
    });
  }, [state.currentDimension, onEthicalViolation]);

  // Advanced Scroll Position Update
  const updateScrollPosition = useCallback((position, options = {}) => {
    const validatedPosition = ethicalValidation.validateScrollPosition(
      position, 
      state.scrollPosition,
      options
    );

    if (!validatedPosition.valid) {
      onEthicalViolation?.(validatedPosition.violations);
      return;
    }

    dispatch({
      type: SCROLL_ACTIONS.UPDATE_SCROLL_POSITION,
      payload: { position: validatedPosition.position }
    });

    // Trigger dimensional effects based on position
    if (options.triggerEffects) {
      triggerDimensionalEffects(validatedPosition.position);
    }
  }, [state.scrollPosition, onEthicalViolation]);

  // Venture Navigation System
  const navigateToVenture = useCallback((ventureId, navigationType = 'standard') => {
    dispatch({ type: SCROLL_ACTIONS.START_VENTURE_TRANSITION });

    // Spiritual timing for transitions
    spiritualTiming.scheduleSacredTransition(() => {
      dispatch({
        type: SCROLL_ACTIONS.SET_CURRENT_VENTURE,
        payload: { 
          venture: ventureId, 
          orbNavigation: navigationType === 'orb' 
        }
      });

      // Reset scroll position for new venture
      dispatch({
        type: SCROLL_ACTIONS.UPDATE_SCROLL_POSITION,
        payload: { position: { x: 0, y: 0, z: 0, time: spiritualTiming.getSacredTimestamp() } }
      });

      dispatch({ type: SCROLL_ACTIONS.COMPLETE_VENTURE_TRANSITION });
    });
  }, []);

  // Dimensional Effects System
  const triggerDimensionalEffects = useCallback((position) => {
    if (state.performance.reducedMotion) return;

    const effects = {
      [SCROLL_DIMENSIONS.D4_TEMPORAL]: () => {
        // Temporal storytelling effects
        const timeFlow = Math.sin(position.time * 0.001) * 0.5 + 0.5;
        dispatch({
          type: SCROLL_ACTIONS.CHANGE_SCROLL_MODE,
          payload: {
            mode: SCROLL_MODES.DIMENSIONAL,
            config: { temporalFlow: timeFlow }
          }
        });
      },
      [SCROLL_DIMENSIONS.D3_SPATIAL]: () => {
        // Spatial navigation effects
        const depth = Math.max(0.1, Math.min(1.0, Math.abs(position.z) * 0.1));
        dispatch({
          type: SCROLL_ACTIONS.CHANGE_SCROLL_MODE,
          payload: {
            mode: SCROLL_MODES.PARALLAX,
            config: { parallaxDepth: depth }
          }
        });
      }
    };

    const effect = effects[state.currentDimension];
    if (effect) effect();
  }, [state.currentDimension, state.performance.reducedMotion]);

  // Register Scroll Elements for Management
  const registerScrollElement = useCallback((elementId, config = {}) => {
    const ethicalConfig = ethicalValidation.validateScrollElement(config);
    
    if (!ethicalConfig.valid) {
      onEthicalViolation?.(ethicalConfig.violations);
      return () => {}; // No-op cleanup
    }

    scrollElements.current.set(elementId, {
      ...ethicalConfig.config,
      lastUpdate: 0
    });

    return () => {
      scrollElements.current.delete(elementId);
    };
  }, [onEthicalViolation]);

  // Performance Optimization
  const optimizeForPerformance = useCallback((targetFPS = 60) => {
    dispatch({
      type: SCROLL_ACTIONS.OPTIMIZE_PERFORMANCE,
      payload: { targetFPS, priority: 'performance' }
    });

    // Cancel any ongoing animations
    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }
  }, []);

  // Cultural Context Adaptation
  const updateCulturalContext = useCallback((context) => {
    const validatedContext = ethicalValidation.validateCulturalContext(context);
    
    dispatch({
      type: SCROLL_ACTIONS.UPDATE_CULTURAL_CONTEXT,
      payload: { context: validatedContext }
    });
  }, []);

  // System Health Check
  const performSystemHealthCheck = useCallback(() => {
    const health = {
      performance: state.performance.fps >= 50,
      ethical: state.spiritual.ethicalAlignment >= 80,
      accessibility: state.spiritual.accessibilityLevel === 'aaa',
      initialized: state.system.isInitialized
    };

    return {
      ...health,
      overall: Object.values(health).every(Boolean),
      recommendations: !health.performance ? 'Consider reducing dimensional effects' :
                      !health.ethical ? 'Review scroll configuration for alignment' :
                      null
    };
  }, [state]);

  // Effect: Initialize on mount
  useEffect(() => {
    initializeScrollSystem();

    return () => {
      if (performanceMonitor.current) {
        clearInterval(performanceMonitor.current);
      }
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [initializeScrollSystem]);

  // Effect: Continuous ethical validation
  useEffect(() => {
    const ethicalCheckInterval = setInterval(() => {
      dispatch({ type: SCROLL_ACTIONS.VALIDATE_ETHICAL_ALIGNMENT });
    }, 5000); // Check every 5 seconds

    return () => clearInterval(ethicalCheckInterval);
  }, []);

  // Context Value with Enterprise Methods
  const contextValue = {
    // State
    ...state,
    
    // Dimensional Controls
    setDimension,
    updateScrollPosition,
    changeScrollMode: (mode, config) => dispatch({
      type: SCROLL_ACTIONS.CHANGE_SCROLL_MODE,
      payload: { mode, config }
    }),
    
    // Performance Management
    toggleReducedMotion: (enabled) => dispatch({
      type: SCROLL_ACTIONS.TOGGLE_REDUCED_MOTION,
      payload: { enabled }
    }),
    optimizeForPerformance,
    
    // Venture Integration
    navigateToVenture,
    registerScrollElement,
    
    // Cultural & Spiritual
    updateCulturalContext,
    
    // System Operations
    performSystemHealthCheck,
    resetSystem: () => dispatch({ type: SCROLL_ACTIONS.RESET_SYSTEM }),
    
    // Utilities
    getCurrentDimension: () => state.currentDimension,
    getScrollMetrics: () => ({
      position: state.scrollPosition,
      performance: state.performance,
      spiritual: state.spiritual
    })
  };

  return (
    <ScrollContext.Provider value={contextValue}>
      {children}
    </ScrollContext.Provider>
  );
};

/**
 * Enterprise Hook for Dimensional Scroll Management
 */
export const useDimensionalScroll = () => {
  const context = useContext(ScrollContext);
  
  if (!context) {
    throw new Error('useDimensionalScroll must be used within a ScrollProvider');
  }

  return context;
};

/**
 * Specialized Hook for Venture Navigation
 */
export const useVentureNavigation = () => {
  const { navigateToVenture, venture, registerScrollElement } = useDimensionalScroll();
  
  return {
    navigateToVenture,
    currentVenture: venture.currentVenture,
    isTransitioning: venture.ventureTransition,
    registerVentureElement: registerScrollElement
  };
};

/**
 * Performance-Optimized Scroll Hook
 */
export const usePerformanceScroll = () => {
  const { 
    updateScrollPosition, 
    optimizeForPerformance, 
    performance,
    toggleReducedMotion 
  } = useDimensionalScroll();
  
  return {
    updateScrollPosition: (position) => updateScrollPosition(position, { triggerEffects: false }),
    optimizeForPerformance,
    performanceMetrics: performance,
    enableReducedMotion: () => toggleReducedMotion(true),
    disableReducedMotion: () => toggleReducedMotion(false)
  };
};

export default ScrollContext;