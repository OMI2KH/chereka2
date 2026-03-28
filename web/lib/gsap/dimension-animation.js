// web/lib/gsap/dimension-animation.js

/**
 * Enterprise Dimensional Animation System
 * Implements 4D Scroll Technology with Spiritual Integration
 * Features: Time-Based Parallax, Depth Perception, Temporal Storytelling
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { spiritualTiming } from '../../core/utils/spiritual-helpers';
import { ethicalAnimationValidator } from '../../core/services/validation/ethical-validator';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, CustomEase);

/**
 * Sacred Animation Constants - Aligned with Spiritual Principles
 */
export const DIMENSIONAL_CONSTANTS = {
  // Spiritual timing based on natural rhythms
  TIMING: {
    SOULFUL_ENTER: 1.618, // Golden ratio timing
    ETHICAL_TRANSITION: 2.0,
    LEGACY_DURATION: 3.0,
    SACRED_PAUSE: 0.382,
    SPIRITUAL_FLOW: 1.272
  },

  // Depth layers for 4D experience
  DEPTH_LAYERS: {
    BACKGROUND: -100,
    FAR: -50,
    MID: 0,
    NEAR: 50,
    FOREGROUND: 100,
    SACRED_SPACE: 200
  },

  // Easing curves with spiritual harmony
  EASING: {
    TRUTH: 'power2.inOut',
    FAITH: 'power1.out',
    DISCIPLINE: 'power3.inOut',
    LEGACY: 'sine.inOut',
    SACRED: CustomEase.create('sacred', '0.25,0.1,0.25,1')
  }
};

/**
 * Enterprise Dimensional Animation Manager
 */
class DimensionalAnimationManager {
  constructor() {
    this.animations = new Map();
    this.scrollTriggers = new Map();
    this.depthRegistry = new WeakMap();
    this.ethicalValidator = ethicalAnimationValidator;
    this.isInitialized = false;
    this.spiritualContext = null;
  }

  /**
   * Initialize the dimensional animation system
   */
  async initialize(spiritualContext) {
    if (this.isInitialized) return;

    try {
      // Validate spiritual context
      await this.ethicalValidator.validateSpiritualContext(spiritualContext);
      
      this.spiritualContext = spiritualContext;
      
      // Set up global GSAP configuration
      this.configureGlobalSettings();
      
      // Create sacred easing curves
      this.createSacredEasingCurves();
      
      // Initialize scroll trigger system
      this.initializeScrollSystem();
      
      this.isInitialized = true;
      
      console.log('🎯 Dimensional Animation System Initialized with Spiritual Integrity');
    } catch (error) {
      console.error('💫 Failed to initialize dimensional animations:', error);
      throw new Error(`Spiritual animation initialization failed: ${error.message}`);
    }
  }

  /**
   * Configure global GSAP settings with spiritual principles
   */
  configureGlobalSettings() {
    gsap.config({
      nullTargetWarn: false,
      units: { 
        lineHeight: '%' 
      }
    });

    // Set spiritual timing defaults
    gsap.defaults({
      duration: DIMENSIONAL_CONSTANTS.TIMING.SPIRITUAL_FLOW,
      ease: DIMENSIONAL_CONSTANTS.EASING.SACRED
    });
  }

  /**
   * Create sacred easing curves based on spiritual mathematics
   */
  createSacredEasingCurves() {
    // Golden Ratio based easing
    CustomEase.create('goldenFlow', '0.618, 0.0, 0.382, 1.0');
    
    // Fibonacci sequence easing
    CustomEase.create('fibonacci', '0.236, 0.0, 0.764, 1.0');
    
    // Sacred geometry easing
    CustomEase.create('sacredGeometry', '0.333, 0.0, 0.667, 1.0');
  }

  /**
   * Initialize 4D scroll system with temporal storytelling
   */
  initializeScrollSystem() {
    ScrollTrigger.config({
      limitCallbacks: true,
      ignoreMobileResize: true
    });

    // Global scroll event for spiritual analytics
    ScrollTrigger.addEventListener('refreshInit', this.onScrollRefresh.bind(this));
    ScrollTrigger.addEventListener('refresh', this.onScrollComplete.bind(this));
  }

  /**
   * Create 4D scroll animation with depth perception
   */
  create4DScrollAnimation(element, options = {}) {
    const config = {
      id: `4d-scroll-${Date.now()}`,
      depth: DIMENSIONAL_CONSTANTS.DEPTH_LAYERS.MID,
      temporalOffset: 0,
      spiritualTheme: 'truth',
      ...options
    };

    // Ethical validation
    this.ethicalValidator.validateAnimationConfig(config);

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        markers: false,
        id: config.id
      }
    });

    // Depth-based parallax effect
    timeline.to(element, {
      y: () => this.calculateParallaxOffset(config.depth),
      rotation: () => this.calculateDepthRotation(config.depth),
      scale: () => this.calculateDepthScale(config.depth),
      opacity: () => this.calculateDepthOpacity(config.depth),
      ease: DIMENSIONAL_CONSTANTS.EASING.SACRED
    }, 0);

    // Temporal storytelling effects
    if (config.temporalOffset) {
      timeline.to(element, {
        x: config.temporalOffset * 100,
        duration: DIMENSIONAL_CONSTANTS.TIMING.TEMPORAL_STORYTELLING
      }, 0);
    }

    this.animations.set(config.id, timeline);
    this.depthRegistry.set(element, config.depth);

    return timeline;
  }

  /**
   * Create magnetic scroll interaction
   */
  createMagneticScroll(element, options = {}) {
    const config = {
      magneticStrength: 0.3,
      spiritualAlignment: 'center',
      ...options
    };

    const magneticField = this.calculateMagneticField(config);

    const animation = gsap.to(element, {
      x: `+=${magneticField.x}`,
      y: `+=${magneticField.y}`,
      rotation: `+=${magneticField.rotation}`,
      duration: DIMENSIONAL_CONSTANTS.TIMING.SOULFUL_ENTER,
      ease: DIMENSIONAL_CONSTANTS.EASING.FAITH,
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    });

    return animation;
  }

  /**
   * Create venture orb navigation animation
   */
  createVentureOrbAnimation(orbElement, ventureData) {
    const { spiritualValues, legacyScore, growthMetrics } = ventureData;

    const timeline = gsap.timeline({
      defaults: {
        duration: DIMENSIONAL_CONSTANTS.TIMING.LEGACY_DURATION,
        ease: DIMENSIONAL_CONSTANTS.EASING.LEGACY
      }
    });

    // Spiritual value pulsation
    spiritualValues.forEach((value, index) => {
      timeline.to(orbElement, {
        scale: 1 + (value.strength * 0.1),
        opacity: value.clarity,
        rotation: value.influence * 5,
        duration: DIMENSIONAL_CONSTANTS.TIMING.SPIRITUAL_FLOW
      }, index * 0.5);
    });

    // Legacy growth animation
    timeline.to(orbElement, {
      y: -legacyScore * 10,
      x: growthMetrics.momentum * 20,
      rotationY: growthMetrics.trajectory * 15
    }, '+=0.5');

    return timeline;
  }

  /**
   * Create dimensional transition between venture sections
   */
  createDimensionalTransition(fromElement, toElement, transitionType = 'spiritual') {
    const transitionMap = {
      spiritual: this.createSpiritualTransition.bind(this),
      legacy: this.createLegacyTransition.bind(this),
      truth: this.createTruthTransition.bind(this)
    };

    const transitionFn = transitionMap[transitionType] || transitionMap.spiritual;
    return transitionFn(fromElement, toElement);
  }

  /**
   * Spiritual transition with ethical validation
   */
  createSpiritualTransition(fromElement, toElement) {
    const timeline = gsap.timeline({
      onStart: () => this.ethicalValidator.validateTransition('spiritual')
    });

    timeline.to(fromElement, {
      opacity: 0,
      scale: 0.8,
      rotationY: -90,
      duration: DIMENSIONAL_CONSTANTS.TIMING.SACRED_PAUSE,
      ease: DIMENSIONAL_CONSTANTS.EASING.FAITH
    });

    timeline.fromTo(toElement, {
      opacity: 0,
      scale: 1.2,
      rotationY: 90
    }, {
      opacity: 1,
      scale: 1,
      rotationY: 0,
      duration: DIMENSIONAL_CONSTANTS.TIMING.SOULFUL_ENTER,
      ease: DIMENSIONAL_CONSTANTS.EASING.TRUTH
    }, '-=0.2');

    return timeline;
  }

  /**
   * Calculate parallax offset based on depth layer
   */
  calculateParallaxOffset(depth) {
    const baseSpeed = 0.5;
    const depthMultiplier = depth / 100;
    return `+=${window.innerHeight * baseSpeed * depthMultiplier}`;
  }

  /**
   * Calculate depth-based rotation
   */
  calculateDepthRotation(depth) {
    return depth * 0.1;
  }

  /**
   * Calculate depth-based scale
   */
  calculateDepthScale(depth) {
    const baseScale = 1;
    const depthEffect = depth * 0.001;
    return baseScale + depthEffect;
  }

  /**
   * Calculate depth-based opacity
   */
  calculateDepthOpacity(depth) {
    const baseOpacity = 1;
    const depthEffect = Math.abs(depth) * 0.005;
    return Math.max(0.3, baseOpacity - depthEffect);
  }

  /**
   * Calculate magnetic field based on spiritual alignment
   */
  calculateMagneticField(config) {
    const { magneticStrength, spiritualAlignment } = config;
    
    const alignmentMap = {
      truth: { x: 0, y: magneticStrength * 50, rotation: 0 },
      faith: { x: magneticStrength * 30, y: magneticStrength * 30, rotation: 2 },
      discipline: { x: 0, y: -magneticStrength * 50, rotation: -2 },
      center: { x: magneticStrength * 20, y: magneticStrength * 20, rotation: 1 }
    };

    return alignmentMap[spiritualAlignment] || alignmentMap.center;
  }

  /**
   * Handle scroll refresh events for spiritual analytics
   */
  onScrollRefresh() {
    if (this.spiritualContext) {
      this.spiritualContext.recordEvent('scroll_system_refresh', {
        timestamp: Date.now(),
        triggerCount: ScrollTrigger.getAll().length
      });
    }
  }

  /**
   * Handle scroll completion events
   */
  onScrollComplete() {
    console.log('🌀 4D Scroll System Refreshed with Spiritual Harmony');
  }

  /**
   * Clean up animations for performance and memory management
   */
  cleanup() {
    this.animations.forEach((animation, id) => {
      if (animation.scrollTrigger) {
        animation.scrollTrigger.kill();
      }
      animation.kill();
    });

    this.animations.clear();
    this.scrollTriggers.clear();
    
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    
    this.isInitialized = false;
    this.spiritualContext = null;
  }

  /**
   * Get animation performance metrics
   */
  getPerformanceMetrics() {
    const metrics = {
      totalAnimations: this.animations.size,
      activeScrollTriggers: ScrollTrigger.getAll().length,
      memoryUsage: this.calculateMemoryUsage(),
      spiritualAlignment: this.calculateSpiritualAlignment()
    };

    return metrics;
  }

  /**
   * Calculate memory usage of animation system
   */
  calculateMemoryUsage() {
    // Simplified memory estimation
    return this.animations.size * 1024; // 1KB per animation estimate
  }

  /**
   * Calculate spiritual alignment score based on animation harmony
   */
  calculateSpiritualAlignment() {
    const totalAnimations = this.animations.size;
    if (totalAnimations === 0) return 1.0;

    let harmonyScore = 0;
    
    this.animations.forEach(animation => {
      // Calculate timing harmony
      const duration = animation.duration();
      const idealDuration = DIMENSIONAL_CONSTANTS.TIMING.SPIRITUAL_FLOW;
      const durationHarmony = 1 - Math.abs(duration - idealDuration) / idealDuration;
      
      harmonyScore += Math.max(0, durationHarmony);
    });

    return harmonyScore / totalAnimations;
  }
}

// Create singleton instance
const dimensionalAnimationManager = new DimensionalAnimationManager();

// Export for enterprise use
export default dimensionalAnimationManager;

/**
 * Utility functions for dimensional animations
 */
export const DimensionalUtils = {
  /**
   * Create staggered animations with spiritual timing
   */
  createStaggeredAnimation(elements, animationConfig, staggerConfig = {}) {
    const {
      staggerDelay = 0.1,
      spiritualPattern = 'sequential',
      ease = DIMENSIONAL_CONSTANTS.EASING.SACRED
    } = staggerConfig;

    return gsap.to(elements, {
      ...animationConfig,
      stagger: {
        each: staggerDelay,
        from: spiritualPattern === 'center' ? 'center' : 'start',
        ease: ease
      }
    });
  },

  /**
   * Create scroll-triggered reveal with depth
   */
  createDepthReveal(element, depth = 0) {
    return gsap.from(element, {
      y: 100 + (depth * 2),
      opacity: 0,
      rotationX: -10 + (depth * 0.1),
      duration: DIMENSIONAL_CONSTANTS.TIMING.SOULFUL_ENTER,
      ease: DIMENSIONAL_CONSTANTS.EASING.TRUTH,
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        end: 'bottom 20%',
        toggleActions: 'play none none none'
      }
    });
  },

  /**
   * Create spiritual value cascade animation
   */
  createValueCascade(container, values) {
    const timeline = gsap.timeline();
    
    values.forEach((value, index) => {
      timeline.fromTo(container.querySelector(`[data-value="${value.name}"]`), 
        {
          y: 50,
          opacity: 0,
          scale: 0.8
        },
        {
          y: 0,
          opacity: value.strength,
          scale: 1,
          duration: DIMENSIONAL_CONSTANTS.TIMING.SPIRITUAL_FLOW,
          ease: DIMENSIONAL_CONSTANTS.EASING.FAITH
        },
        index * 0.2
      );
    });

    return timeline;
  }
};

/**
 * Spiritual animation presets for common use cases
 */
export const SpiritualAnimationPresets = {
  SOULFUL_ENTRANCE: {
    y: 50,
    opacity: 0,
    duration: DIMENSIONAL_CONSTANTS.TIMING.SOULFUL_ENTER,
    ease: DIMENSIONAL_CONSTANTS.EASING.SACRED
  },

  ETHICAL_REVEAL: {
    scale: 0.8,
    opacity: 0,
    rotationY: 180,
    duration: DIMENSIONAL_CONSTANTS.TIMING.ETHICAL_TRANSITION,
    ease: DIMENSIONAL_CONSTANTS.EASING.TRUTH
  },

  LEGACY_GROWTH: {
    scale: 0.5,
    opacity: 0,
    y: 100,
    duration: DIMENSIONAL_CONSTANTS.TIMING.LEGACY_DURATION,
    ease: DIMENSIONAL_CONSTANTS.EASING.LEGACY
  },

  SACRED_TRANSITION: {
    opacity: 0,
    scale: 1.2,
    rotation: 5,
    duration: DIMENSIONAL_CONSTANTS.TIMING.SACRED_PAUSE,
    ease: DIMENSIONAL_CONSTANTS.EASING.FAITH
  }
};