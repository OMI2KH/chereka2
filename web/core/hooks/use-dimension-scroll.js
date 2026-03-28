/**
 * @file use-dimension-scroll.js
 * @description Enterprise-grade dimensional scroll hook implementing 4D navigation system
 * @version 1.0.0
 * @module hooks/dimensional-scroll
 */

import { useRef, useCallback, useEffect, useMemo, useState } from 'react';
import { useScrollContext } from '../contexts/scroll-context';
import { useSpiritualTiming } from './use-spiritual-timing';
import { useEthicalValidation } from './use-ethical-validation';
import { dimensionCalculator } from '../../utils/dimension-calculator';
import { spiritualHelpers } from '../../utils/spiritual-helpers';
import { animationPresets } from '../../utils/animation-presets';

/**
 * @typedef {Object} DimensionScrollConfig
 * @property {number} [timeParallaxFactor=0.5] - Time-based parallax intensity
 * @property {number} [depthPerception=0.3] - Depth perception scaling factor
 * @property {boolean} [enableTemporalStorytelling=true] - Enable time-based narrative
 * @property {number} [magneticStrength=0.7] - Magnetic scrolling attraction force
 * @property {boolean} [enablePredictiveNav=true] - Predictive navigation system
 * @property {string} [scrollMode='4d'] - 4D, 3D, 2D, or 1D mode
 * @property {boolean} [enableSpiritualHarmony=true] - Spiritual flow optimization
 */

/**
 * @typedef {Object} DimensionScrollReturn
 * @property {Function} registerElement - Register element for dimensional effects
 * @property {Function} unregisterElement - Remove element from scroll system
 * @property {Function} scrollToDimension - Navigate to specific dimensional coordinate
 * @property {Object} scrollState - Current scroll state and metrics
 * @property {Function} enableReducedMotion - Enable accessibility mode
 * @property {Function} getTemporalContext - Get time-based narrative context
 */

/**
 * Enterprise-grade dimensional scroll hook implementing 4D navigation system
 * @param {DimensionScrollConfig} config - Configuration object for dimensional behavior
 * @returns {DimensionScrollReturn} Scroll management utilities and state
 */
export const useDimensionScroll = (config = {}) => {
  // Default configuration with spiritual alignment
  const defaultConfig = useMemo(() => ({
    timeParallaxFactor: 0.5,
    depthPerception: 0.3,
    enableTemporalStorytelling: true,
    magneticStrength: 0.7,
    enablePredictiveNav: true,
    scrollMode: '4d',
    enableSpiritualHarmony: true,
    ...config
  }), [config]);

  // Refs for performance optimization
  const elementsRef = useRef(new Map());
  const rafIdRef = useRef(null);
  const scrollStateRef = useRef({
    position: { x: 0, y: 0, z: 0, t: 0 },
    velocity: { x: 0, y: 0, z: 0, t: 0 },
    acceleration: { x: 0, y: 0, z: 0, t: 0 },
    dimensions: { width: 0, height: 0, depth: 0 },
    temporalContext: null,
    spiritualFlow: 1.0
  });

  // State for reactive updates
  const [scrollState, setScrollState] = useState(scrollStateRef.current);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Context and utility hooks
  const { registerScrollSource, unregisterScrollSource, getGlobalScrollState } = useScrollContext();
  const { getSacredTiming, calculateSpiritualFlow } = useSpiritualTiming();
  const { validateScrollIntent, auditDimensionalMovement } = useEthicalValidation();

  /**
   * Spiritual harmony calculator for scroll flow optimization
   */
  const calculateHarmony = useCallback((movementData) => {
    if (!defaultConfig.enableSpiritualHarmony) return 1.0;

    const timing = getSacredTiming();
    const flow = calculateSpiritualFlow(movementData);
    
    return spiritualHelpers.calculateHarmonicResonance({
      movement: movementData,
      timing,
      flow,
      config: defaultConfig
    });
  }, [defaultConfig, getSacredTiming, calculateSpiritualFlow]);

  /**
   * 4D Coordinate system transformation
   */
  const transformCoordinates = useCallback((element, viewportState) => {
    const elementData = elementsRef.current.get(element);
    if (!elementData) return null;

    const { parallaxConfig, depthConfig, temporalConfig } = elementData;
    
    // 4D transformation matrix calculation
    const transformation = dimensionCalculator.calculate4DTransformation({
      element,
      viewport: viewportState,
      parallax: parallaxConfig,
      depth: depthConfig,
      temporal: temporalConfig,
      harmony: scrollStateRef.current.spiritualFlow,
      reducedMotion
    });

    // Ethical validation of transformation
    const validation = validateScrollIntent({
      transformation,
      element: elementData,
      context: 'coordinate_transform'
    });

    if (!validation.valid) {
      console.warn('Ethical scroll violation:', validation.message);
      return validation.fallbackTransformation || transformation;
    }

    return transformation;
  }, [reducedMotion, validateScrollIntent]);

  /**
   * Temporal storytelling narrative generator
   */
  const generateTemporalContext = useCallback((viewportState) => {
    if (!defaultConfig.enableTemporalStorytelling || reducedMotion) {
      return null;
    }

    const temporalContext = dimensionCalculator.generateTemporalNarrative({
      position: viewportState.position,
      velocity: viewportState.velocity,
      timing: getSacredTiming(),
      spiritualFlow: scrollStateRef.current.spiritualFlow
    });

    return auditDimensionalMovement(temporalContext) ? temporalContext : null;
  }, [defaultConfig.enableTemporalStorytelling, reducedMotion, getSacredTiming, auditDimensionalMovement]);

  /**
   * Magnetic scrolling physics engine
   */
  const applyMagneticPhysics = useCallback((targetPosition, currentPosition) => {
    if (reducedMotion || defaultConfig.magneticStrength === 0) {
      return targetPosition;
    }

    const magneticField = dimensionCalculator.calculateMagneticField({
      target: targetPosition,
      current: currentPosition,
      strength: defaultConfig.magneticStrength,
      spiritualFlow: scrollStateRef.current.spiritualFlow
    });

    return spiritualHelpers.applySpiritualDamping(magneticField, {
      timing: getSacredTiming(),
      harmony: scrollStateRef.current.spiritualFlow
    });
  }, [defaultConfig.magneticStrength, reducedMotion, getSacredTiming]);

  /**
   * Predictive navigation system
   */
  const predictNavigation = useCallback((currentState, userIntent) => {
    if (!defaultConfig.enablePredictiveNav || reducedMotion) {
      return null;
    }

    const prediction = dimensionCalculator.predictScrollTrajectory({
      current: currentState,
      intent: userIntent,
      history: scrollStateRef.current,
      spiritualContext: getSacredTiming()
    });

    // Ethical validation of prediction
    return validateScrollIntent({
      prediction,
      context: 'predictive_navigation',
      userIntent
    }).valid ? prediction : null;
  }, [defaultConfig.enablePredictiveNav, reducedMotion, getSacredTiming, validateScrollIntent]);

  /**
   * Main animation loop for dimensional scroll
   */
  const animationLoop = useCallback(() => {
    const now = performance.now();
    const globalState = getGlobalScrollState();
    
    // Calculate dimensional state
    const dimensionalState = dimensionCalculator.calculateDimensionalState({
      global: globalState,
      time: now,
      config: defaultConfig,
      previous: scrollStateRef.current
    });

    // Apply spiritual harmony
    dimensionalState.spiritualFlow = calculateHarmony(dimensionalState);

    // Update temporal context
    if (defaultConfig.enableTemporalStorytelling) {
      dimensionalState.temporalContext = generateTemporalContext(dimensionalState);
    }

    // Apply to all registered elements
    elementsRef.current.forEach((elementData, element) => {
      const transformation = transformCoordinates(element, dimensionalState);
      if (transformation) {
        elementData.onTransform?.(transformation, dimensionalState);
      }
    });

    // Update state with throttling for performance
    scrollStateRef.current = dimensionalState;
    setScrollState(prevState => ({
      ...prevState,
      position: dimensionalState.position,
      velocity: dimensionalState.velocity,
      spiritualFlow: dimensionalState.spiritualFlow,
      temporalContext: dimensionalState.temporalContext
    }));

    // Continue animation loop
    rafIdRef.current = requestAnimationFrame(animationLoop);
  }, [defaultConfig, getGlobalScrollState, calculateHarmony, generateTemporalContext, transformCoordinates]);

  /**
   * Register element for dimensional scroll effects
   */
  const registerElement = useCallback((element, config = {}) => {
    if (!element || elementsRef.current.has(element)) {
      return () => {};
    }

    const elementConfig = {
      id: spiritualHelpers.generateSacredId(),
      parallaxConfig: config.parallax || { x: 0, y: 0, z: 0 },
      depthConfig: config.depth || { scale: 1, perspective: 1000 },
      temporalConfig: config.temporal || { narrativeWeight: 0.5 },
      magneticConfig: config.magnetic || { strength: defaultConfig.magneticStrength },
      onTransform: config.onTransform,
      spiritualAlignment: config.spiritualAlignment || 'balanced',
      ...config
    };

    elementsRef.current.set(element, elementConfig);

    // Return cleanup function
    return () => {
      elementsRef.current.delete(element);
    };
  }, [defaultConfig.magneticStrength]);

  /**
   * Unregister element from scroll system
   */
  const unregisterElement = useCallback((element) => {
    elementsRef.current.delete(element);
  }, []);

  /**
   * Navigate to specific dimensional coordinate
   */
  const scrollToDimension = useCallback(async (target, options = {}) => {
    const { duration = 1000, easing = 'spiritual', spiritualAlignment = true } = options;
    
    // Validate scroll intent ethically
    const validation = await validateScrollIntent({
      target,
      context: 'dimensional_navigation',
      userIntent: options.userIntent
    });

    if (!validation.valid) {
      throw new Error(`Ethical scroll violation: ${validation.message}`);
    }

    const startPosition = { ...scrollStateRef.current.position };
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Apply spiritual easing
      const easedProgress = spiritualHelpers.applySpiritualEasing(progress, easing);
      
      // Calculate intermediate position
      const intermediatePosition = dimensionCalculator.interpolatePosition(
        startPosition,
        target,
        easedProgress
      );

      // Apply magnetic physics if enabled
      const finalPosition = defaultConfig.magneticStrength > 0 && !reducedMotion
        ? applyMagneticPhysics(intermediatePosition, scrollStateRef.current.position)
        : intermediatePosition;

      // Update scroll position
      scrollStateRef.current.position = finalPosition;

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        // Final spiritual alignment
        if (spiritualAlignment) {
          scrollStateRef.current.spiritualFlow = calculateHarmony(scrollStateRef.current);
        }
      }
    };

    requestAnimationFrame(animate);
  }, [defaultConfig.magneticStrength, reducedMotion, applyMagneticPhysics, calculateHarmony, validateScrollIntent]);

  /**
   * Enable reduced motion for accessibility
   */
  const enableReducedMotion = useCallback((enabled = true) => {
    setReducedMotion(enabled);
    
    if (enabled) {
      // Reset all dimensional effects
      elementsRef.current.forEach((elementData, element) => {
        elementData.onTransform?.({
          position: { x: 0, y: 0, z: 0, t: 0 },
          rotation: { x: 0, y: 0, z: 0 },
          scale: 1,
          opacity: 1
        }, scrollStateRef.current);
      });
    }
  }, []);

  /**
   * Get temporal storytelling context
   */
  const getTemporalContext = useCallback(() => {
    return scrollStateRef.current.temporalContext;
  }, []);

  // Initialize scroll system
  useEffect(() => {
    // Register as scroll source
    const sourceId = registerScrollSource('dimensional-scroll', {
      type: '4d',
      capabilities: ['parallax', 'depth', 'temporal', 'magnetic'],
      spiritualAlignment: defaultConfig.enableSpiritualHarmony
    });

    // Start animation loop
    rafIdRef.current = requestAnimationFrame(animationLoop);

    // Cleanup
    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
      unregisterScrollSource(sourceId);
      
      // Clear all elements
      elementsRef.current.clear();
    };
  }, [registerScrollSource, unregisterScrollSource, animationLoop, defaultConfig.enableSpiritualHarmony]);

  // Reduced motion detection
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleChange = (event) => {
      setReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return {
    registerElement,
    unregisterElement,
    scrollToDimension,
    scrollState,
    enableReducedMotion,
    getTemporalContext,
    
    // Advanced utilities for enterprise use
    _internal: {
      elementsRef,
      config: defaultConfig,
      transformCoordinates,
      predictNavigation
    }
  };
};

// Export hook with spiritual validation
export default useDimensionScroll;