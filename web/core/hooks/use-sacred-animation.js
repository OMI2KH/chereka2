/**
 * Sacred Animation Hook - Enterprise Grade
 * Spiritual Motion System for Dimensional Experiences
 * 
 * @version 2.0.0
 * @module core/hooks/use-sacred-animation
 * @license Sacred Technology Covenant
 */

import { useRef, useEffect, useCallback, useMemo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSpiritualTiming } from './use-spiritual-timing';
import { useEthicalValidation } from './use-ethical-validation';
import { sacredAnimationPresets } from '../../config/animation-presets';
import { spiritualMotionConfig } from '../../config/sacred';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Enterprise-grade sacred animation hook with spiritual compliance
 * Powers dimensional scroll, venture orbs, and spiritual interfaces
 */
export const useSacredAnimation = (config = {}) => {
  // Spiritual context integration
  const { getSacredTiming, calculateSpiritualRhythm } = useSpiritualTiming();
  const { validateEthicalAnimation, checkCulturalAppropriateness } = useEthicalValidation();
  
  // Refs for animation instances and elements
  const animationInstances = useRef(new Map());
  const spiritualElements = useRef(new Set());
  const timelineRegistry = useRef(new Map());
  
  // Spiritual animation state
  const spiritualState = useRef({
    currentDimension: 1,
    animationBlessing: true,
    culturalContext: 'universal',
    motionSensitivity: 'standard',
    spiritualEnergy: 100
  });

  /**
   * Sacred Geometry Animation Engine
   * Creates spiritually-compliant motion patterns
   */
  const createSacredGeometry = useCallback((element, geometryType = 'flowerOfLife') => {
    if (!validateEthicalAnimation(element, geometryType)) {
      console.warn('Sacred Geometry: Animation failed ethical validation');
      return null;
    }

    const sacredPreset = sacredAnimationPresets.geometry[geometryType];
    const spiritualTiming = getSacredTiming('geometry');

    return gsap.to(element, {
      ...sacredPreset,
      duration: spiritualTiming.duration,
      ease: spiritualTiming.ease,
      onStart: () => {
        spiritualState.current.spiritualEnergy -= 10;
        dispatchSpiritualEvent('geometry:start', { element, geometryType });
      },
      onComplete: () => {
        spiritualState.current.spiritualEnergy += 5;
        dispatchSpiritualEvent('geometry:complete', { element, geometryType });
      }
    });
  }, [validateEthicalAnimation, getSacredTiming]);

  /**
   * Dimensional Scroll Animation System
   * Powers 4D navigation and temporal storytelling
   */
  const createDimensionalScroll = useCallback((scrollElement, dimensionConfig) => {
    if (!checkCulturalAppropriateness(dimensionConfig.culturalContext)) {
      throw new Error('Dimensional Scroll: Cultural context violation');
    }

    const { dimensionLevel = 2, parallaxDepth = 1, spiritualLayers = 3 } = dimensionConfig;
    
    return ScrollTrigger.create({
      trigger: scrollElement,
      start: 'top bottom',
      end: 'bottom top',
      onEnter: () => handleDimensionEnter(dimensionLevel),
      onLeave: () => handleDimensionLeave(dimensionLevel),
      onEnterBack: () => handleDimensionEnter(dimensionLevel),
      onLeaveBack: () => handleDimensionLeave(dimensionLevel),
      scrub: spiritualMotionConfig.scrubIntensity,
      markers: process.env.NODE_ENV === 'development'
    });
  }, [checkCulturalAppropriateness]);

  /**
   * Venture Orb Animation Controller
   * Manages 3D spatial navigation for venture ecosystem
   */
  const animateVentureOrb = useCallback((orbElement, ventureData) => {
    const { spiritualAlignment, culturalSignificance, legacyPotential } = ventureData;
    
    const orbAnimation = gsap.timeline({
      paused: true,
      onStart: () => validateVentureSpirituality(ventureData)
    });

    // Core orb rotation with spiritual rhythm
    orbAnimation.to(orbElement, {
      rotationY: 360,
      rotationX: spiritualAlignment * 180,
      duration: calculateSpiritualRhythm('venture'),
      ease: 'power2.inOut',
      transformOrigin: 'center center'
    }, 0);

    // Energy pulse based on legacy potential
    orbAnimation.to(orbElement, {
      scale: 1 + (legacyPotential * 0.1),
      boxShadow: `0 0 ${culturalSignificance * 20}px rgba(255, 215, 0, 0.5)`,
      duration: 1.5,
      repeat: -1,
      yoyo: true
    }, 0);

    return orbAnimation;
  }, [calculateSpiritualRhythm]);

  /**
   * Spiritual Transition System
   * Ethical page transitions with cultural sensitivity
   */
  const createSpiritualTransition = useCallback((fromElement, toElement, transitionType = 'sacred') => {
    const transitionConfig = sacredAnimationPresets.transitions[transitionType];
    
    if (!transitionConfig) {
      throw new Error(`Spiritual Transition: Unknown type ${transitionType}`);
    }

    const timeline = gsap.timeline({
      onStart: () => {
        document.documentElement.style.pointerEvents = 'none';
        dispatchSpiritualEvent('transition:start', { fromElement, toElement, transitionType });
      },
      onComplete: () => {
        document.documentElement.style.pointerEvents = 'auto';
        dispatchSpiritualEvent('transition:complete', { fromElement, toElement, transitionType });
      }
    });

    // Ethical fade out with spiritual timing
    timeline.to(fromElement, {
      opacity: 0,
      duration: transitionConfig.duration.out,
      ease: transitionConfig.ease.out,
      onComplete: () => fromElement.style.display = 'none'
    });

    // Sacred reveal with cultural appropriateness
    timeline.fromTo(toElement, 
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: transitionConfig.duration.in,
        ease: transitionConfig.ease.in,
        onStart: () => toElement.style.display = 'block'
      },
      '-=0.3'
    );

    timelineRegistry.current.set(`transition-${Date.now()}`, timeline);
    return timeline;
  }, []);

  /**
   * Magnetic Scroll Animation
   * Enhanced 2D experience with spiritual physics
   */
  const createMagneticScroll = useCallback((magneticElement, magneticStrength = 0.3) => {
    const magneticField = {
      x: 0,
      y: 0,
      width: 0,
      height: 0
    };

    const calculateMagneticForce = (event) => {
      const rect = magneticElement.getBoundingClientRect();
      magneticField.x = rect.left + rect.width / 2;
      magneticField.y = rect.top + rect.height / 2;
      magneticField.width = rect.width;
      magneticField.height = rect.height;

      const mouseX = event.clientX;
      const mouseY = event.clientY;
      
      const distanceX = mouseX - magneticField.x;
      const distanceY = mouseY - magneticField.y;
      
      return {
        x: distanceX * magneticStrength,
        y: distanceY * magneticStrength
      };
    };

    const onMouseMove = (event) => {
      if (!spiritualState.current.animationBlessing) return;
      
      const force = calculateMagneticForce(event);
      gsap.to(magneticElement, {
        x: force.x,
        y: force.y,
        duration: 0.7,
        ease: 'power2.out'
      });
    };

    const onMouseLeave = () => {
      gsap.to(magneticElement, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: 'power2.out'
      });
    };

    // Add spiritual event listeners
    magneticElement.addEventListener('mousemove', onMouseMove);
    magneticElement.addEventListener('mouseleave', onMouseLeave);

    return () => {
      magneticElement.removeEventListener('mousemove', onMouseMove);
      magneticElement.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  /**
   * Legacy Building Animation
   * Visualizes generational impact and spiritual growth
   */
  const animateLegacyBuilding = useCallback((legacyElement, legacyData) => {
    const { generations, impactScore, culturalContribution } = legacyData;
    
    const legacyTimeline = gsap.timeline({
      onUpdate: () => updateLegacyProgress(legacyData)
    });

    // Generational growth visualization
    legacyTimeline.fromTo(legacyElement, 
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: generations * 0.5,
        ease: 'back.out(1.7)'
      }
    );

    // Impact score pulse animation
    legacyTimeline.to(legacyElement, {
      boxShadow: `0 0 ${impactScore * 2}px rgba(76, 175, 80, 0.7)`,
      duration: 2,
      repeat: -1,
      yoyo: true
    }, '-=0.5');

    // Cultural contribution glow
    if (culturalContribution > 0.7) {
      legacyTimeline.to(legacyElement, {
        filter: `hue-rotate(${culturalContribution * 180}deg)`,
        duration: 3,
        repeat: -1,
        yoyo: true
      }, '-=1.5');
    }

    return legacyTimeline;
  }, []);

  /**
   * Spiritual Energy Management
   * Prevents animation overload and maintains performance
   */
  const manageSpiritualEnergy = useCallback(() => {
    const energyLevel = spiritualState.current.spiritualEnergy;
    
    if (energyLevel < 20) {
      // Enter spiritual conservation mode
      gsap.globalTimeline.timeScale(0.5);
      spiritualState.current.animationBlessing = false;
      
      setTimeout(() => {
        spiritualState.current.spiritualEnergy = 80;
        spiritualState.current.animationBlessing = true;
        gsap.globalTimeline.timeScale(1);
      }, 2000);
    }
  }, []);

  /**
   * Cultural Context Animation Adaptor
   * Adjusts animations based on cultural settings
   */
  const adaptToCulturalContext = useCallback((animation, culturalContext) => {
    const culturalConfig = spiritualMotionConfig.culturalContexts[culturalContext];
    
    if (!culturalConfig) {
      console.warn(`Cultural context ${culturalContext} not found, using universal`);
      return animation;
    }

    // Adjust timing and easing based on cultural preferences
    return animation.duration(culturalConfig.animationSpeed)
                   .ease(culturalConfig.preferredEasing);
  }, []);

  // Utility functions for spiritual animation management
  const handleDimensionEnter = (dimensionLevel) => {
    spiritualState.current.currentDimension = dimensionLevel;
    dispatchSpiritualEvent('dimension:enter', { dimensionLevel });
    
    // Adjust animation intensity based on dimension
    const intensity = dimensionLevel * 0.25;
    gsap.globalTimeline.timeScale(1 + intensity);
  };

  const handleDimensionLeave = (dimensionLevel) => {
    dispatchSpiritualEvent('dimension:leave', { dimensionLevel });
    gsap.globalTimeline.timeScale(1);
  };

  const validateVentureSpirituality = (ventureData) => {
    const { spiritualAlignment, ethicalScore } = ventureData;
    
    if (spiritualAlignment < 0.3 || ethicalScore < 0.7) {
      throw new Error('Venture Orb: Spiritual alignment insufficient for animation');
    }
  };

  const updateLegacyProgress = (legacyData) => {
    const progress = gsap.getProperty(legacyData.element, 'scale');
    legacyData.onProgress?.(progress);
  };

  const dispatchSpiritualEvent = (type, detail) => {
    const event = new CustomEvent(`sacred:${type}`, {
      detail: {
        timestamp: Date.now(),
        spiritualEnergy: spiritualState.current.spiritualEnergy,
        ...detail
      }
    });
    window.dispatchEvent(event);
  };

  // Cleanup all animations on unmount
  useEffect(() => {
    return () => {
      // Clean up all animation instances
      animationInstances.current.forEach(animation => {
        if (animation && typeof animation.kill === 'function') {
          animation.kill();
        }
      });

      // Clean up all timelines
      timelineRegistry.current.forEach(timeline => {
        if (timeline && typeof timeline.kill === 'function') {
          timeline.kill();
        }
      });

      // Clear all spiritual elements
      spiritualElements.current.clear();

      // Reset ScrollTrigger
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Spiritual energy monitoring
  useEffect(() => {
    const energyInterval = setInterval(manageSpiritualEnergy, 1000);
    return () => clearInterval(energyInterval);
  }, [manageSpiritualEnergy]);

  // Memoized hook return value for performance
  return useMemo(() => ({
    // Core Animation Systems
    createSacredGeometry,
    createDimensionalScroll,
    animateVentureOrb,
    createSpiritualTransition,
    createMagneticScroll,
    animateLegacyBuilding,
    
    // Spiritual Management
    manageSpiritualEnergy,
    adaptToCulturalContext,
    
    // State Access
    getSpiritualState: () => ({ ...spiritualState.current }),
    
    // Utility Functions
    blessAnimation: (animation) => {
      spiritualState.current.animationBlessing = true;
      return animation;
    },
    
    pauseAllAnimations: () => {
      gsap.globalTimeline.pause();
      spiritualState.current.animationBlessing = false;
    },
    
    resumeAllAnimations: () => {
      gsap.globalTimeline.resume();
      spiritualState.current.animationBlessing = true;
    },
    
    // Performance Optimization
    optimizeForDevice: (deviceType) => {
      const config = spiritualMotionConfig.deviceOptimizations[deviceType] || 
                     spiritualMotionConfig.deviceOptimizations.desktop;
      
      gsap.ticker.fps(config.maxFPS);
      spiritualState.current.motionSensitivity = config.motionSensitivity;
    }
  }), [
    createSacredGeometry,
    createDimensionalScroll,
    animateVentureOrb,
    createSpiritualTransition,
    createMagneticScroll,
    animateLegacyBuilding,
    manageSpiritualEnergy,
    adaptToCulturalContext
  ]);
};

// Export additional utilities for enterprise use
export const sacredAnimationUtils = {
  validateSpiritualTiming: (timingConfig) => {
    return timingConfig.duration > 0 && timingConfig.duration < 10;
  },
  
  calculateCulturalAppropriateness: (animationType, culturalContext) => {
    const culturalRules = spiritualMotionConfig.culturalRules[culturalContext];
    return culturalRules?.allowedAnimations?.includes(animationType) ?? true;
  },
  
  generateSpiritualEasing: (intensity = 0.5) => {
    return `power${Math.floor(intensity * 3) + 1}.inOut`;
  }
};

export default useSacredAnimation;