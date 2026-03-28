import React, { useRef, useEffect, useCallback, memo } from 'react';
import { useScrollContext } from '../../core/contexts/scroll-context';
import { useSpiritualTiming } from '../../core/hooks/use-spiritual-timing';
import { useEthicalValidation } from '../../core/hooks/use-ethical-validation';
import { spiritualAnimationPresets } from '../../core/utils/animation-presets';
import { calculateDimensionalDepth } from '../../core/utils/dimension-calculator';
import { validateSpiritualMotion } from '../../core/services/validation/spiritual-guard';

/**
 * Enterprise Parallax Scroll Component
 * Features: 4D Time-Based Parallax, Depth Perception, Spiritual Motion Validation
 * Part of Dimensional UX System (18 Features)
 */

const ParallaxScroll = memo(({
  children,
  depth = 0.5,
  speed = 1.0,
  direction = 'vertical',
  spiritualPreset = 'sacred-reveal',
  ethicalThreshold = 0.8,
  enable4DEffects = true,
  temporalOffset = 0,
  onDimensionEnter,
  onDimensionExit,
  className = '',
  style = {},
  ...props
}) => {
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const animationFrameRef = useRef(null);
  const lastScrollY = useRef(0);
  const timeAccumulator = useRef(0);

  const { scrollY, viewport, spiritualState } = useScrollContext();
  const { getSacredTiming } = useSpiritualTiming();
  const { validateMotionEthics } = useEthicalValidation();

  // Spiritual motion validation
  const isValidMotion = useCallback(() => {
    return validateSpiritualMotion({
      component: 'ParallaxScroll',
      depth,
      speed,
      direction,
      spiritualPreset,
      ethicalThreshold
    });
  }, [depth, speed, direction, spiritualPreset, ethicalThreshold]);

  // Calculate dimensional depth with spiritual consideration
  const calculateSpiritualDepth = useCallback((baseDepth) => {
    const dimensionalDepth = calculateDimensionalDepth({
      baseDepth,
      spiritualState,
      temporalOffset,
      enable4DEffects
    });

    return Math.min(Math.max(dimensionalDepth, -1), 1); // Clamp to valid range
  }, [spiritualState, temporalOffset, enable4DEffects]);

  // 4D Time-based parallax calculation
  const calculate4DParallax = useCallback((scrollPosition, deltaTime) => {
    if (!enable4DEffects) return scrollPosition;

    timeAccumulator.current += deltaTime * 0.001;
    
    // Temporal storytelling integration
    const timeFactor = Math.sin(timeAccumulator.current * speed * 0.5) * 0.1;
    const spiritualTime = getSacredTiming(timeAccumulator.current);
    
    return scrollPosition + (timeFactor * spiritualTime.factor);
  }, [enable4DEffects, speed, getSacredTiming]);

  // Apply parallax transformation
  const applyParallax = useCallback(() => {
    if (!containerRef.current || !contentRef.current || !isValidMotion()) return;

    const currentTime = performance.now();
    const deltaTime = currentTime - (lastScrollY.current || currentTime);
    
    const spiritualDepth = calculateSpiritualDepth(depth);
    const parallaxScrollY = calculate4DParallax(scrollY, deltaTime);

    const rect = containerRef.current.getBoundingClientRect();
    const viewportHeight = viewport.height || window.innerHeight;
    
    // Calculate element visibility and progress
    const elementTop = rect.top + parallaxScrollY;
    const elementProgress = (viewportHeight - rect.top) / (viewportHeight + rect.height);
    
    // Apply spiritual animation preset
    const preset = spiritualAnimationPresets[spiritualPreset] || spiritualAnimationPresets['sacred-reveal'];
    const transformValue = preset.calculateTransform({
      progress: elementProgress,
      depth: spiritualDepth,
      speed,
      direction,
      scrollY: parallaxScrollY
    });

    // Apply smooth transformation
    contentRef.current.style.transform = transformValue;
    contentRef.current.style.willChange = 'transform';

    // Trigger dimension events
    if (elementProgress > ethicalThreshold && onDimensionEnter) {
      onDimensionEnter({
        depth: spiritualDepth,
        progress: elementProgress,
        spiritualState,
        temporalOffset: timeAccumulator.current
      });
    }

    if (elementProgress < ethicalThreshold && onDimensionExit) {
      onDimensionExit({
        depth: spiritualDepth,
        progress: elementProgress,
        spiritualState,
        temporalOffset: timeAccumulator.current
      });
    }

    lastScrollY.current = currentTime;
  }, [
    scrollY, 
    viewport, 
    depth, 
    speed, 
    direction, 
    spiritualPreset,
    ethicalThreshold,
    spiritualState,
    isValidMotion,
    calculateSpiritualDepth,
    calculate4DParallax,
    onDimensionEnter,
    onDimensionExit
  ]);

  // Performance-optimized animation loop
  const animate = useCallback(() => {
    applyParallax();
    animationFrameRef.current = requestAnimationFrame(animate);
  }, [applyParallax]);

  // Initialize parallax system
  useEffect(() => {
    if (!containerRef.current) return;

    // Validate ethical compliance before starting
    if (!validateMotionEthics({
      component: 'ParallaxScroll',
      action: 'initialize',
      parameters: { depth, speed, direction }
    })) {
      console.warn('ParallaxScroll: Ethical validation failed for motion parameters');
      return;
    }

    // Start animation loop
    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [animate, validateMotionEthics, depth, speed, direction]);

  // Handle resize and visibility changes
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      } else {
        animationFrameRef.current = requestAnimationFrame(animate);
      }
    };

    const handleResize = () => {
      applyParallax();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
    };
  }, [animate, applyParallax]);

  // Spiritual performance optimization
  useEffect(() => {
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.entryType === 'longtask' && entry.duration > 50) {
          console.warn('ParallaxScroll: Long task detected, optimizing performance');
          // Implement spiritual performance recovery
        }
      });
    });

    observer.observe({ entryTypes: ['longtask'] });

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`parallax-container ${className}`}
      style={{
        position: 'relative',
        overflow: 'hidden',
        ...style
      }}
      data-spiritual-component="parallax-scroll"
      data-depth={depth}
      data-speed={speed}
      data-direction={direction}
      data-preset={spiritualPreset}
      {...props}
    >
      <div
        ref={contentRef}
        className="parallax-content"
        style={{
          willChange: 'transform',
          backfaceVisibility: 'hidden',
          transformStyle: 'preserve-3d'
        }}
      >
        {children}
      </div>
    </div>
  );
});

// Add display name for debugging
ParallaxScroll.displayName = 'ParallaxScroll';

// Prop types with spiritual validation
ParallaxScroll.propTypes = {
  children: PropTypes.node.isRequired,
  depth: PropTypes.number,
  speed: PropTypes.number,
  direction: PropTypes.oneOf(['vertical', 'horizontal', 'both']),
  spiritualPreset: PropTypes.oneOf([
    'sacred-reveal',
    'dimensional-emerge', 
    'ethical-fade',
    'legacy-slide',
    'spiritual-float'
  ]),
  ethicalThreshold: PropTypes.number,
  enable4DEffects: PropTypes.bool,
  temporalOffset: PropTypes.number,
  onDimensionEnter: PropTypes.func,
  onDimensionExit: PropTypes.func,
  className: PropTypes.string,
  style: PropTypes.object
};

ParallaxScroll.defaultProps = {
  depth: 0.5,
  speed: 1.0,
  direction: 'vertical',
  spiritualPreset: 'sacred-reveal',
  ethicalThreshold: 0.8,
  enable4DEffects: true,
  temporalOffset: 0
};

export default ParallaxScroll;

/**
 * Enhanced Parallax System with Spiritual Presets
 */

export const spiritualAnimationPresets = {
  'sacred-reveal': {
    calculateTransform: ({ progress, depth, speed, direction, scrollY }) => {
      const yTransform = progress * depth * 100 * speed;
      const xTransform = direction === 'horizontal' ? yTransform * 0.5 : 0;
      
      return `translate3d(${xTransform}px, ${yTransform}px, 0) scale(${1 + progress * depth * 0.1})`;
    }
  },
  'dimensional-emerge': {
    calculateTransform: ({ progress, depth, speed, direction, scrollY }) => {
      const emergence = Math.pow(progress, 2) * depth * 150 * speed;
      const rotation = progress * depth * 5;
      
      return `translate3d(0, ${emergence}px, 0) rotateX(${rotation}deg) perspective(1000px)`;
    }
  },
  'ethical-fade': {
    calculateTransform: ({ progress, depth, speed, direction, scrollY }) => {
      const fadeProgress = Math.min(progress * 2, 1);
      const translateY = (1 - fadeProgress) * depth * 50 * speed;
      const opacity = fadeProgress;
      
      return `translate3d(0, ${translateY}px, 0) opacity(${opacity})`;
    }
  },
  'legacy-slide': {
    calculateTransform: ({ progress, depth, speed, direction, scrollY }) => {
      const slideDistance = (1 - progress) * depth * 200 * speed;
      const perspective = 1000 + progress * 500;
      
      return `translate3d(${slideDistance}px, 0, 0) perspective(${perspective}px)`;
    }
  },
  'spiritual-float': {
    calculateTransform: ({ progress, depth, speed, direction, scrollY }) => {
      const floatOffset = Math.sin(progress * Math.PI) * depth * 80 * speed;
      const scale = 0.9 + progress * 0.2;
      
      return `translate3d(0, ${floatOffset}px, 0) scale(${scale})`;
    }
  }
};

/**
 * Performance monitoring and spiritual analytics
 */

export const ParallaxAnalytics = {
  trackPerformance: (componentId, duration, spiritualState) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'parallax_performance', {
        component_id: componentId,
        duration_ms: duration,
        spiritual_state: spiritualState,
        ethical_compliance: true
      });
    }
  },

  reportSpiritualImpact: (motionData) => {
    // Integrate with Spiritual Analytics Dashboard
    console.log('Spiritual Motion Impact:', motionData);
  }
};

export default ParallaxScroll;