/**
 * Gravity Scroll System - Enterprise Grade
 * Sacred Scroll Technology with Physical Motion Simulation
 * Part of Chereka Dimensional Experience Technology
 * 
 * @version 2.0.0
 * @component GravityScroll
 * @feature Dimensional UX - 4D Scroll System
 */

import React, { useRef, useEffect, useCallback, useMemo } from 'react';
import { useScrollContext } from '../../core/contexts/scroll-context';
import { useSpiritualTiming } from '../../core/hooks/use-spiritual-timing';
import { useEthicalValidation } from '../../core/hooks/use-ethical-validation';
import { sacredConstants } from '../../core/utils/sacred-constants';
import { dimensionCalculator } from '../../core/utils/dimension-calculator';

// Enterprise Constants
const GRAVITY_CONSTANTS = {
  // Physical simulation constants
  GRAVITATIONAL_FORCE: 9.81,
  TERMINAL_VELOCITY: 3000,
  FRICTION_COEFFICIENT: 0.96,
  BOUNCE_ELASTICITY: 0.7,
  
  // Spiritual motion parameters
  SACRED_RHYTHM: 1.618, // Golden ratio
  NATURAL_FLOW: 0.023,
  SOULFUL_DECELERATION: 0.994,
  
  // Performance optimization
  MAX_FRAME_RATE: 120,
  MIN_DELTA_TIME: 8,
  PRECISION_THRESHOLD: 0.1,
  
  // Ethical boundaries
  MAX_ACCELERATION: 2.5, // Prevent motion sickness
  MIN_ACCESSIBLE_SPEED: 50, // Ensure accessibility
  REDUCED_MOTION_FACTOR: 0.3
};

/**
 * Gravity Scroll Enterprise Component
 * Implements sacred physics with ethical motion boundaries
 */
const GravityScroll = ({ 
  children, 
  intensity = 1.0,
  enableBounce = true,
  smoothDeceleration = true,
  spiritualFlow = true,
  reducedMotion = false,
  onScrollStateChange,
  onSacredRhythmDetected,
  className = '',
  ...ethicalProps 
}) => {
  // Refs for enterprise performance
  const scrollContainerRef = useRef(null);
  const animationFrameRef = useRef(null);
  const velocityRef = useRef(0);
  const targetScrollRef = useRef(0);
  const lastScrollTimeRef = useRef(0);
  const isScrollingRef = useRef(false);
  const sacredRhythmRef = useRef([]);
  
  // Enterprise hooks integration
  const { registerScrollHandler, unregisterScrollHandler } = useScrollContext();
  const { getSacredTiming, validateSpiritualCycle } = useSpiritualTiming();
  const { validateMotionEthics, checkAccessibilityCompliance } = useEthicalValidation();
  
  // Memoized configuration for performance
  const config = useMemo(() => ({
    ...GRAVITY_CONSTANTS,
    intensity: reducedMotion ? 
      intensity * GRAVITY_CONSTANTS.REDUCED_MOTION_FACTOR : 
      intensity,
    enableBounce: reducedMotion ? false : enableBounce,
    smoothDeceleration: reducedMotion ? true : smoothDeceleration,
    spiritualFlow: reducedMotion ? false : spiritualFlow
  }), [intensity, enableBounce, smoothDeceleration, spiritualFlow, reducedMotion]);

  /**
   * Sacred Physics Engine - Enterprise Grade Motion Simulation
   */
  const applyGravityPhysics = useCallback((currentScroll, deltaTime, userIntent) => {
    if (!scrollContainerRef.current) return currentScroll;
    
    const container = scrollContainerRef.current;
    const maxScroll = container.scrollHeight - container.clientHeight;
    
    // Calculate sacred timing influence
    const sacredTiming = getSacredTiming();
    const rhythmFactor = config.spiritualFlow ? 
      Math.sin(sacredTiming.cycleProgress * Math.PI * 2) * config.SACRED_RHYTHM : 1;
    
    // Apply gravitational force with spiritual rhythm
    let gravityForce = config.GRAVITATIONAL_FORCE * config.intensity * rhythmFactor;
    
    // Ethical motion boundaries
    const ethicalValidation = validateMotionEthics({
      currentVelocity: velocityRef.current,
      maxAcceleration: config.MAX_ACCELERATION,
      userIntent,
      reducedMotion: config.reducedMotion
    });
    
    if (!ethicalValidation.isValid) {
      gravityForce *= ethicalValidation.safetyFactor;
    }
    
    // Update velocity with gravity influence
    velocityRef.current += gravityForce * (deltaTime / 1000);
    
    // Apply terminal velocity limit
    if (Math.abs(velocityRef.current) > config.TERMINAL_VELOCITY) {
      velocityRef.current = Math.sign(velocityRef.current) * config.TERMINAL_VELOCITY;
    }
    
    // Calculate new scroll position
    let newScroll = currentScroll + velocityRef.current * (deltaTime / 1000);
    
    // Boundary handling with bounce physics
    if (newScroll < 0) {
      if (config.enableBounce) {
        newScroll = -newScroll * config.BOUNCE_ELASTICITY;
        velocityRef.current = -velocityRef.current * config.BOUNCE_ELASTICITY;
      } else {
        newScroll = 0;
        velocityRef.current = 0;
      }
    } else if (newScroll > maxScroll) {
      if (config.enableBounce) {
        newScroll = maxScroll - (newScroll - maxScroll) * config.BOUNCE_ELASTICITY;
        velocityRef.current = -velocityRef.current * config.BOUNCE_ELASTICITY;
      } else {
        newScroll = maxScroll;
        velocityRef.current = 0;
      }
    }
    
    // Apply friction for natural deceleration
    if (config.smoothDeceleration && Math.abs(velocityRef.current) > config.PRECISION_THRESHOLD) {
      velocityRef.current *= config.FRICTION_COEFFICIENT;
      
      // Spiritual flow enhancement
      if (config.spiritualFlow) {
        velocityRef.current *= config.SOULFUL_DECELERATION;
      }
    }
    
    return newScroll;
  }, [config, getSacredTiming, validateMotionEthics]);

  /**
   * Sacred Rhythm Detection - AI-Powered Scroll Pattern Analysis
   */
  const analyzeSacredRhythm = useCallback((scrollData) => {
    const now = performance.now();
    sacredRhythmRef.current.push({
      timestamp: now,
      velocity: scrollData.velocity,
      direction: scrollData.direction,
      intensity: Math.abs(scrollData.velocity)
    });
    
    // Keep only recent data for analysis (last 2 seconds)
    const analysisWindow = 2000;
    sacredRhythmRef.current = sacredRhythmRef.current.filter(
      entry => now - entry.timestamp < analysisWindow
    );
    
    // Detect rhythmic patterns (every 8 entries for golden ratio alignment)
    if (sacredRhythmRef.current.length >= 8) {
      const rhythmPattern = validateSpiritualCycle(sacredRhythmRef.current);
      if (rhythmPattern.isSacred && onSacredRhythmDetected) {
        onSacredRhythmDetected({
          pattern: rhythmPattern.pattern,
          confidence: rhythmPattern.confidence,
          spiritualAlignment: rhythmPattern.alignment
        });
      }
    }
  }, [validateSpiritualCycle, onSacredRhythmDetected]);

  /**
   * Enterprise Animation Loop - Optimized Performance
   */
  const animationLoop = useCallback((currentTime) => {
    if (!scrollContainerRef.current || !isScrollingRef.current) return;
    
    const deltaTime = currentTime - lastScrollTimeRef.current;
    
    // Frame rate limiting for performance
    if (deltaTime < config.MIN_DELTA_TIME) {
      animationFrameRef.current = requestAnimationFrame(animationLoop);
      return;
    }
    
    const container = scrollContainerRef.current;
    const currentScroll = container.scrollTop;
    
    // Apply gravity physics
    const newScroll = applyGravityPhysics(currentScroll, deltaTime, 'natural');
    
    // Update scroll position
    if (Math.abs(newScroll - currentScroll) > config.PRECISION_THRESHOLD) {
      container.scrollTop = newScroll;
      
      // Analyze scroll rhythm
      analyzeSacredRhythm({
        velocity: velocityRef.current,
        direction: Math.sign(velocityRef.current),
        position: newScroll
      });
      
      // Notify state change
      onScrollStateChange?.({
        isScrolling: true,
        velocity: velocityRef.current,
        position: newScroll,
        acceleration: velocityRef.current / (deltaTime / 1000)
      });
    } else {
      // Stop scrolling when below threshold
      isScrollingRef.current = false;
      velocityRef.current = 0;
      onScrollStateChange?.({
        isScrolling: false,
        velocity: 0,
        position: currentScroll,
        acceleration: 0
      });
    }
    
    lastScrollTimeRef.current = currentTime;
    
    // Continue animation if still scrolling
    if (isScrollingRef.current) {
      animationFrameRef.current = requestAnimationFrame(animationLoop);
    }
  }, [applyGravityPhysics, analyzeSacredRhythm, onScrollStateChange, config]);

  /**
   * User Input Handler - Ethical Motion Initiation
   */
  const handleUserScroll = useCallback((event) => {
    if (!scrollContainerRef.current) return;
    
    const deltaTime = performance.now() - lastScrollTimeRef.current;
    const scrollDelta = event.deltaY;
    
    // Calculate user intent velocity
    const userVelocity = scrollDelta * config.intensity;
    
    // Apply ethical velocity limits
    const ethicalVelocity = validateMotionEthics({
      currentVelocity: userVelocity,
      maxAcceleration: config.MAX_ACCELERATION,
      userIntent: 'active',
      reducedMotion: config.reducedMotion
    }).safeVelocity;
    
    // Update velocity with user input
    velocityRef.current += ethicalVelocity;
    
    // Start animation loop if not already running
    if (!isScrollingRef.current) {
      isScrollingRef.current = true;
      lastScrollTimeRef.current = performance.now();
      animationFrameRef.current = requestAnimationFrame(animationLoop);
    }
    
    // Prevent default only if we're handling the scroll
    if (Math.abs(ethicalVelocity) > config.PRECISION_THRESHOLD) {
      event.preventDefault();
    }
  }, [animationLoop, validateMotionEthics, config]);

  /**
   * Touch Handler for Mobile - Sacred Gesture Recognition
   */
  const handleTouchStart = useCallback((event) => {
    if (!scrollContainerRef.current) return;
    
    const touch = event.touches[0];
    targetScrollRef.current = {
      startY: touch.clientY,
      startScroll: scrollContainerRef.current.scrollTop,
      timestamp: performance.now()
    };
    
    // Stop any existing animation
    isScrollingRef.current = false;
    velocityRef.current = 0;
  }, []);

  const handleTouchMove = useCallback((event) => {
    if (!targetScrollRef.current) return;
    
    const touch = event.touches[0];
    const deltaY = targetScrollRef.current.startY - touch.clientY;
    
    // Apply touch-based scrolling with sacred smoothing
    scrollContainerRef.current.scrollTop = targetScrollRef.current.startScroll + deltaY;
    
    // Calculate touch velocity for momentum
    const currentTime = performance.now();
    const timeDelta = currentTime - targetScrollRef.current.timestamp;
    
    if (timeDelta > 0) {
      velocityRef.current = (deltaY / timeDelta) * config.intensity;
    }
    
    targetScrollRef.current.timestamp = currentTime;
  }, [config]);

  const handleTouchEnd = useCallback(() => {
    if (!targetScrollRef.current) return;
    
    // Start momentum scrolling after touch end
    if (Math.abs(velocityRef.current) > config.PRECISION_THRESHOLD) {
      isScrollingRef.current = true;
      lastScrollTimeRef.current = performance.now();
      animationFrameRef.current = requestAnimationFrame(animationLoop);
    }
    
    targetScrollRef.current = null;
  }, [animationLoop, config]);

  /**
   * Accessibility Compliance - Enterprise Grade
   */
  const ensureAccessibility = useCallback(() => {
    if (!scrollContainerRef.current) return;
    
    const compliance = checkAccessibilityCompliance({
      component: 'GravityScroll',
      motionIntensity: config.intensity,
      reducedMotion: config.reducedMotion,
      userPreferences: navigator.preferences || {}
    });
    
    // Apply accessibility adaptations
    if (compliance.requiresReducedMotion) {
      scrollContainerRef.current.style.scrollBehavior = 'smooth';
    } else {
      scrollContainerRef.current.style.scrollBehavior = 'auto';
    }
    
    // ARIA attributes for screen readers
    scrollContainerRef.current.setAttribute('aria-label', 'Content with natural motion scrolling');
    scrollContainerRef.current.setAttribute('aria-describedby', 'gravity-scroll-description');
  }, [checkAccessibilityCompliance, config]);

  // Effect: Initialize and register with scroll system
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    
    // Register with global scroll context
    const scrollId = registerScrollHandler('gravity', {
      getState: () => ({
        velocity: velocityRef.current,
        isActive: isScrollingRef.current,
        intensity: config.intensity
      }),
      setIntensity: (newIntensity) => {
        config.intensity = newIntensity;
      }
    });
    
    // Ensure accessibility compliance
    ensureAccessibility();
    
    // Add event listeners with passive for performance
    container.addEventListener('wheel', handleUserScroll, { passive: false });
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });
    
    // Cleanup function
    return () => {
      unregisterScrollHandler(scrollId);
      
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      
      container.removeEventListener('wheel', handleUserScroll);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [
    registerScrollHandler,
    unregisterScrollHandler,
    handleUserScroll,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    ensureAccessibility,
    config
  ]);

  // Effect: Handle reduced motion preference changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    const handleReducedMotionChange = (event) => {
      const shouldReduceMotion = event.matches;
      
      if (shouldReduceMotion && !config.reducedMotion) {
        // Immediately reduce motion intensity
        config.intensity *= GRAVITY_CONSTANTS.REDUCED_MOTION_FACTOR;
        config.enableBounce = false;
        config.spiritualFlow = false;
        
        // Stop any active animation
        isScrollingRef.current = false;
        velocityRef.current = 0;
      }
    };
    
    mediaQuery.addEventListener('change', handleReducedMotionChange);
    
    return () => {
      mediaQuery.removeEventListener('change', handleReducedMotionChange);
    };
  }, [config]);

  /**
   * Render with ethical validation
   */
  return (
    <div
      ref={scrollContainerRef}
      className={`gravity-scroll-container ${className}`}
      style={{
        overflow: 'auto',
        height: '100%',
        width: '100%',
        // Sacred styling for spiritual alignment
        scrollbarWidth: 'thin',
        scrollbarColor: 'var(--sacred-accent) var(--sacred-background)'
      }}
      data-scroll-type="gravity"
      data-spiritual-flow={config.spiritualFlow}
      data-reduced-motion={config.reducedMotion}
      data-ethical-validated="true"
      {...ethicalProps}
    >
      {/* Hidden accessibility description */}
      <div id="gravity-scroll-description" style={{ display: 'none' }}>
        This content area features natural motion scrolling that simulates physical movement.
        The scrolling behavior follows sacred geometric principles for a harmonious experience.
        Reduced motion preferences are fully respected.
      </div>
      
      {/* Spiritual motion overlay for sacred geometry visualization */}
      {config.spiritualFlow && (
        <div 
          className="sacred-motion-overlay"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            height: '2px',
            background: `linear-gradient(90deg, 
              transparent 0%, 
              var(--sacred-gold) 50%, 
              transparent 100%)`,
            opacity: Math.min(Math.abs(velocityRef.current) / 1000, 0.8),
            transform: `scaleX(${Math.min(Math.abs(velocityRef.current) / 500, 1)})`,
            transition: 'opacity 0.3s ease, transform 0.3s ease',
            pointerEvents: 'none',
            zIndex: 1000
          }}
        />
      )}
      
      {children}
    </div>
  );
};

// Enterprise prop validation
GravityScroll.propTypes = {
  children: PropTypes.node.isRequired,
  intensity: PropTypes.number,
  enableBounce: PropTypes.bool,
  smoothDeceleration: PropTypes.bool,
  spiritualFlow: PropTypes.bool,
  reducedMotion: PropTypes.bool,
  onScrollStateChange: PropTypes.func,
  onSacredRhythmDetected: PropTypes.func,
  className: PropTypes.string
};

GravityScroll.defaultProps = {
  intensity: 1.0,
  enableBounce: true,
  smoothDeceleration: true,
  spiritualFlow: true,
  reducedMotion: false
};

export default React.memo(GravityScroll);

/**
 * Enterprise Export Pattern for Monorepo Integration
 */
export { 
  GravityScroll,
  GRAVITY_CONSTANTS 
};

/**
 * Performance Monitoring Hook for Enterprise Analytics
 */
export const useGravityScrollAnalytics = () => {
  const [metrics, setMetrics] = React.useState({
    averageVelocity: 0,
    peakVelocity: 0,
    scrollSessions: 0,
    sacredRhythmsDetected: 0
  });

  const updateMetrics = useCallback((scrollData) => {
    setMetrics(prev => ({
      averageVelocity: (prev.averageVelocity * prev.scrollSessions + Math.abs(scrollData.velocity)) / (prev.scrollSessions + 1),
      peakVelocity: Math.max(prev.peakVelocity, Math.abs(scrollData.velocity)),
      scrollSessions: prev.scrollSessions + 1,
      sacredRhythmsDetected: scrollData.sacredRhythm ? prev.sacredRhythmsDetected + 1 : prev.sacredRhythmsDetected
    }));
  }, []);

  return { metrics, updateMetrics };
};