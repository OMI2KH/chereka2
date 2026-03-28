/**
 * Dimension Transition Component
 * Enterprise-grade dimensional transition system for venture ecosystem
 * Combines 4D scroll technology with spiritual animation principles
 * @version 1.0.0
 * @component VentureDimensionTransition
 */

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useSpring, animated, config } from '@react-spring/web';
import { useGesture } from '@use-gesture/react';
import { useDimensionScroll } from '../../../core/hooks/use-dimension-scroll';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { useVentureNavigation } from '../../../core/hooks/use-venture-navigation';
import { sacredTransitionValidator } from '../../../core/utils/sacred-formatters';
import { calculateDimensionPhysics } from '../../../core/utils/dimension-calculator';
import { ethicalMotionGuard } from '../../../core/utils/ethical-constants';

// Spiritual animation constants
const SACRED_TRANSITION_PRESETS = {
  ENTER: {
    spiritual: { tension: 280, friction: 60, mass: 1 },
    ethical: { tension: 320, friction: 40, mass: 1 },
    legacy: { tension: 260, friction: 50, mass: 1 }
  },
  EXIT: {
    spiritual: { tension: 300, friction: 70, mass: 1 },
    ethical: { tension: 280, friction: 60, mass: 1 },
    legacy: { tension: 320, friction: 45, mass: 1 }
  }
};

const DIMENSIONAL_LAYERS = {
  SPATIAL: 0,
  TEMPORAL: 1,
  SPIRITUAL: 2,
  LEGACY: 3
};

/**
 * Enterprise Dimension Transition Component
 * Handles 4D navigation between ventures with spiritual integrity
 */
const VentureDimensionTransition = React.memo(({
  children,
  ventureId,
  dimension = 'spiritual',
  transitionType = 'sacred',
  enableTemporalParallax = true,
  enableDepthPerception = true,
  enableSpiritualGuardrails = true,
  onTransitionStart = () => {},
  onTransitionComplete = () => {},
  onEthicalViolation = () => {},
  className = '',
  performanceThreshold = 60,
  ...props
}) => {
  // Refs
  const containerRef = useRef(null);
  const spiritualGuardrailRef = useRef(null);
  const temporalLayerRef = useRef(null);
  const animationFrameRef = useRef(null);
  
  // State
  const [transitionState, setTransitionState] = useState('IDLE');
  const [dimensionalLayers, setDimensionalLayers] = useState({});
  const [spiritualIntegrity, setSpiritualIntegrity] = useState(100);
  const [performanceMetrics, setPerformanceMetrics] = useState({
    fps: 0,
    loadTime: 0,
    spiritualAlignment: 100
  });

  // Hooks
  const { 
    currentDimension, 
    scrollDepth, 
    temporalOffset,
    registerDimensionalLayer 
  } = useDimensionScroll();

  const { 
    sacredTiming, 
    spiritualCycle,
    calculateOptimalTransition 
  } = useSpiritualTiming();

  const { 
    navigateToVenture, 
    getVentureSpiritualData,
    validateVentureTransition 
  } = useVentureNavigation();

  // Spiritual validation system
  const validateTransition = useCallback(async (fromVenture, toVenture) => {
    try {
      const validation = await sacredTransitionValidator({
        fromDimension: fromVenture?.dimension,
        toDimension: toVenture?.dimension,
        transitionType,
        spiritualCycle,
        temporalOffset
      });

      if (!validation.isSacred) {
        onEthicalViolation({
          type: 'SPIRITUAL_MISALIGNMENT',
          message: validation.message,
          severity: validation.severity
        });
        return false;
      }

      setSpiritualIntegrity(validation.integrityScore);
      return true;
    } catch (error) {
      console.error('Sacred transition validation failed:', error);
      return false;
    }
  }, [transitionType, spiritualCycle, temporalOffset, onEthicalViolation]);

  // 4D Spring animations
  const [spatialSpring, spatialApi] = useSpring(() => ({
    from: {
      transform: 'translate3d(0px, 0px, 0px) scale(1) rotateX(0deg)',
      opacity: 1,
      filter: 'blur(0px) brightness(1)'
    },
    config: {
      ...config.gentle,
      ...SACRED_TRANSITION_PRESETS.ENTER[dimension]
    }
  }));

  const [temporalSpring, temporalApi] = useSpring(() => ({
    from: {
      timeOffset: 0,
      parallaxDepth: 0,
      temporalBlur: 0
    },
    config: {
      tension: 280,
      friction: 50,
      mass: 0.8
    }
  }));

  const [spiritualSpring, spiritualApi] = useSpring(() => ({
    from: {
      auraOpacity: 0.1,
      energyFlow: 0,
      harmony: 1
    },
    config: {
      tension: 260,
      friction: 30,
      mass: 1.2
    }
  }));

  // Dimensional gesture handling
  const bindGestures = useGesture({
    onDrag: ({ movement: [mx, my], direction: [dx, dy], velocity, intentional }) => {
      if (!enableSpiritualGuardrails || !intentional) return;

      const spiritualVelocity = Math.sqrt(dx * dx + dy * dy) * velocity;
      
      if (spiritualVelocity > ethicalMotionGuard.MAX_SPIRITUAL_VELOCITY) {
        onEthicalViolation({
          type: 'EXCESSIVE_SPIRITUAL_VELOCITY',
          velocity: spiritualVelocity,
          threshold: ethicalMotionGuard.MAX_SPIRITUAL_VELOCITY
        });
        return;
      }

      // Apply dimensional physics
      const physics = calculateDimensionPhysics({
        movement: [mx, my],
        velocity: spiritualVelocity,
        dimension,
        spiritualIntegrity,
        temporalOffset
      });

      spatialApi.start({
        transform: `translate3d(${physics.spatialOffset[0]}px, ${physics.spatialOffset[1]}px, ${physics.depth}px) rotateX(${physics.rotation}deg)`,
        immediate: true
      });
    },

    onPinch: ({ movement: [ms], origin: [ox, oy], intentional }) => {
      if (!intentional) return;

      const spiritualScale = 1 + (ms * 0.01);
      const boundedScale = Math.max(0.5, Math.min(2, spiritualScale));

      spatialApi.start({
        transform: `scale(${boundedScale})`,
        config: { tension: 300, friction: 40 }
      });
    },

    onWheel: ({ delta: [dx, dy], velocity, intentional }) => {
      if (!enableTemporalParallax || !intentional) return;

      const temporalDelta = dy * 0.1;
      temporalApi.start({
        timeOffset: temporalDelta,
        parallaxDepth: Math.abs(dy) * 0.05,
        temporalBlur: Math.min(Math.abs(dy) * 0.2, 10)
      });
    }
  }, {
    drag: {
      threshold: 10,
      filterTaps: true,
      bounds: spiritualGuardrailRef
    },
    pinch: {
      threshold: 0.1,
      rubberband: true
    },
    wheel: {
      threshold: 0.5
    }
  });

  // Performance monitoring
  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    const fpsThreshold = performanceThreshold;

    const monitorPerformance = (currentTime) => {
      frameCount++;
      
      if (currentTime >= lastTime + 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        
        setPerformanceMetrics(prev => ({
          ...prev,
          fps,
          spiritualAlignment: spiritualIntegrity
        }));

        if (fps < fpsThreshold) {
          console.warn(`Performance alert: FPS dropped below ${fpsThreshold}`);
        }

        frameCount = 0;
        lastTime = currentTime;
      }

      animationFrameRef.current = requestAnimationFrame(monitorPerformance);
    };

    animationFrameRef.current = requestAnimationFrame(monitorPerformance);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [performanceThreshold, spiritualIntegrity]);

  // Dimensional layer management
  useEffect(() => {
    const layers = {
      [DIMENSIONAL_LAYERS.SPATIAL]: containerRef.current,
      [DIMENSIONAL_LAYERS.TEMPORAL]: temporalLayerRef.current,
      [DIMENSIONAL_LAYERS.SPIRITUAL]: spiritualGuardrailRef.current
    };

    setDimensionalLayers(layers);
    registerDimensionalLayer(ventureId, layers);
  }, [ventureId, registerDimensionalLayer]);

  // Transition lifecycle
  const executeTransition = useCallback(async (targetVenture, transitionConfig) => {
    try {
      setTransitionState('VALIDATING');
      
      const isValid = await validateTransition({ dimension }, targetVenture);
      if (!isValid) {
        setTransitionState('BLOCKED');
        return;
      }

      setTransitionState('TRANSITIONING');
      onTransitionStart({ from: ventureId, to: targetVenture.id });

      // Calculate optimal spiritual timing
      const optimalTiming = calculateOptimalTransition(
        spiritualCycle,
        transitionConfig.duration
      );

      // Execute dimensional animation sequence
      await Promise.all([
        // Spatial transition
        new Promise(resolve => {
          spatialApi.start({
            to: async (next) => {
              await next({ opacity: 0.8, filter: 'blur(2px) brightness(1.1)' });
              await next({ transform: 'translate3d(0, 50px, -100px) scale(0.95)' });
            },
            config: { duration: optimalTiming.spatial }
          }).then(resolve);
        }),

        // Temporal effects
        new Promise(resolve => {
          if (enableTemporalParallax) {
            temporalApi.start({
              timeOffset: 0.5,
              parallaxDepth: 0.3,
              temporalBlur: 5
            }).then(resolve);
          } else {
            resolve();
          }
        }),

        // Spiritual energy flow
        new Promise(resolve => {
          spiritualApi.start({
            auraOpacity: 0.8,
            energyFlow: 1,
            harmony: 1.2
          }).then(resolve);
        })
      ]);

      // Complete transition
      setTransitionState('COMPLETED');
      onTransitionComplete({ 
        from: ventureId, 
        to: targetVenture.id,
        spiritualIntegrity,
        performanceMetrics 
      });

      // Reset after completion
      setTimeout(() => {
        setTransitionState('IDLE');
        resetAllAnimations();
      }, 500);

    } catch (error) {
      console.error('Dimensional transition failed:', error);
      setTransitionState('ERROR');
      onEthicalViolation({
        type: 'TRANSITION_FAILURE',
        error: error.message
      });
    }
  }, [
    ventureId, dimension, validateTransition, spiritualCycle,
    spatialApi, temporalApi, spiritualApi, enableTemporalParallax,
    onTransitionStart, onTransitionComplete, onEthicalViolation,
    spiritualIntegrity, performanceMetrics, calculateOptimalTransition
  ]);

  // Reset all animations
  const resetAllAnimations = useCallback(() => {
    spatialApi.start({
      transform: 'translate3d(0px, 0px, 0px) scale(1) rotateX(0deg)',
      opacity: 1,
      filter: 'blur(0px) brightness(1)'
    });

    temporalApi.start({
      timeOffset: 0,
      parallaxDepth: 0,
      temporalBlur: 0
    });

    spiritualApi.start({
      auraOpacity: 0.1,
      energyFlow: 0,
      harmony: 1
    });
  }, [spatialApi, temporalApi, spiritualApi]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      resetAllAnimations();
    };
  }, [resetAllAnimations]);

  return (
    <animated.div
      ref={containerRef}
      className={`
        venture-dimension-transition
        dimension-${dimension}
        transition-${transitionState.toLowerCase()}
        ${className}
      `}
      data-venture-id={ventureId}
      data-transition-state={transitionState}
      data-spiritual-integrity={spiritualIntegrity}
      data-performance-fps={performanceMetrics.fps}
      {...bindGestures()}
      style={{
        ...spatialSpring,
        position: 'relative',
        transformOrigin: 'center center',
        willChange: 'transform, opacity, filter'
      }}
      {...props}
    >
      {/* Spiritual Guardrail Boundary */}
      <div
        ref={spiritualGuardrailRef}
        className="spiritual-guardrail-boundary"
        style={{
          position: 'absolute',
          top: -20,
          left: -20,
          right: -20,
          bottom: -20,
          pointerEvents: 'none',
          border: enableSpiritualGuardrails ? '2px solid rgba(255, 255, 255, 0.1)' : 'none',
          borderRadius: '12px'
        }}
      />

      {/* Temporal Parallax Layer */}
      {enableTemporalParallax && (
        <animated.div
          ref={temporalLayerRef}
          className="temporal-parallax-layer"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: temporalSpring.timeOffset.to(t => `
              linear-gradient(
                ${t * 45}deg,
                rgba(255,255,255,0.02) 0%,
                rgba(255,255,255,0.05) 50%,
                rgba(255,255,255,0.02) 100%
              )
            `),
            transform: temporalSpring.parallaxDepth.to(d => `
              translateZ(${d}px)
            `),
            filter: temporalSpring.temporalBlur.to(b => `
              blur(${b}px)
            `),
            pointerEvents: 'none'
          }}
        />
      )}

      {/* Spiritual Aura Layer */}
      <animated.div
        className="spiritual-aura-layer"
        style={{
          position: 'absolute',
          top: -10,
          left: -10,
          right: -10,
          bottom: -10,
          background: spiritualSpring.auraOpacity.to(o => `
            radial-gradient(
              circle at center,
              rgba(255, 215, 0, ${o * 0.3}) 0%,
              rgba(255, 140, 0, ${o * 0.2}) 30%,
              transparent 70%
            )
          `),
          opacity: spiritualSpring.energyFlow.to(e => e * 0.5),
          transform: spiritualSpring.harmony.to(h => `
            scale(${h})
          `),
          pointerEvents: 'none',
          mixBlendMode: 'soft-light'
        }}
      />

      {/* Depth Perception Grid */}
      {enableDepthPerception && (
        <div className="depth-perception-grid">
          <div className="depth-grid-line horizontal" />
          <div className="depth-grid-line vertical" />
          <div className="depth-grid-focal-point" />
        </div>
      )}

      {/* Main Content */}
      <div className="dimensional-content-wrapper">
        {children}
      </div>

      {/* Performance & Spiritual Metrics (Dev Only) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="dimensional-metrics-debug">
          <div>FPS: {performanceMetrics.fps}</div>
          <div>Integrity: {spiritualIntegrity}%</div>
          <div>State: {transitionState}</div>
          <div>Dimension: {dimension}</div>
        </div>
      )}
    </animated.div>
  );
});

// Prop validation with spiritual requirements
VentureDimensionTransition.propTypes = {
  children: PropTypes.node.isRequired,
  ventureId: PropTypes.string.isRequired,
  dimension: PropTypes.oneOf(['spiritual', 'ethical', 'legacy']),
  transitionType: PropTypes.oneOf(['sacred', 'gentle', 'instant', 'ceremonial']),
  enableTemporalParallax: PropTypes.bool,
  enableDepthPerception: PropTypes.bool,
  enableSpiritualGuardrails: PropTypes.bool,
  onTransitionStart: PropTypes.func,
  onTransitionComplete: PropTypes.func,
  onEthicalViolation: PropTypes.func,
  className: PropTypes.string,
  performanceThreshold: PropTypes.number
};

VentureDimensionTransition.defaultProps = {
  dimension: 'spiritual',
  transitionType: 'sacred',
  enableTemporalParallax: true,
  enableDepthPerception: true,
  enableSpiritualGuardrails: true,
  onTransitionStart: () => {},
  onTransitionComplete: () => {},
  onEthicalViolation: () => {},
  className: '',
  performanceThreshold: 60
};

// Display name for debugging
VentureDimensionTransition.displayName = 'VentureDimensionTransition';

export default VentureDimensionTransition;