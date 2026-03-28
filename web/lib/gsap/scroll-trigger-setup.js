// web/lib/gsap/scroll-trigger-setup.js

/**
 * @file Enterprise GSAP ScrollTrigger Configuration
 * @description Advanced scroll animation system with dimensional capabilities
 * @version 1.0.0
 * @module CherekaScrollTrigger
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { CustomEase } from 'gsap/CustomEase';

// Spiritual animation constants
const SPIRITUAL_EASING = {
  SACRED: 'sacredReveal',
  ETHICAL: 'ethicalFlow', 
  LEGACY: 'legacyBuild',
  DIMENSIONAL: 'dimensionalEnter'
};

// Dimensional scroll configurations
const DIMENSIONAL_CONFIG = {
  PARALLAX_DEPTH: 3,
  TIME_BASED_MULTIPLIER: 0.5,
  MAGNETIC_STRENGTH: 0.1,
  SMOOTH_SCROLL_DURATION: 1.5
};

/**
 * Enterprise GSAP ScrollTrigger Initialization
 * @class CherekaScrollEngine
 */
class CherekaScrollEngine {
  constructor() {
    this.isInitialized = false;
    this.scrollTriggers = new Map();
    this.dimensionalElements = new Set();
    this.spiritualCallbacks = [];
    this.performanceMonitor = null;
  }

  /**
   * Initialize the spiritual scroll engine
   * @returns {Promise<void>}
   */
  async initialize() {
    if (this.isInitialized) {
      console.warn('CherekaScrollEngine already initialized');
      return;
    }

    try {
      // Register GSAP plugins
      this.registerPlugins();
      
      // Create custom spiritual easing curves
      this.createSpiritualEasing();
      
      // Set global GSAP configurations
      this.configureGlobalSettings();
      
      // Initialize performance monitoring
      this.initializePerformanceMonitor();
      
      // Set up scroll restoration
      this.setupScrollRestoration();
      
      this.isInitialized = true;
      console.log('🎯 Chereka Scroll Engine Initialized - Spiritual Dimensions Active');
      
    } catch (error) {
      console.error('Failed to initialize CherekaScrollEngine:', error);
      throw new Error(`ScrollEngine initialization failed: ${error.message}`);
    }
  }

  /**
   * Register required GSAP plugins
   * @private
   */
  registerPlugins() {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, CustomEase);
    
    // Enhanced plugin configurations
    ScrollTrigger.config({
      limitCallbacks: true,
      ignoreMobileResize: true,
      autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load'
    });
  }

  /**
   * Create spiritual easing curves for dimensional animations
   * @private
   */
  createSpiritualEasing() {
    // Sacred reveal - slow start, powerful finish
    CustomEase.create(SPIRITUAL_EASING.SACRED, "M0,0 C0.12,0 0.24,0.12 0.36,0.36 0.52,0.68 0.68,0.84 1,1");
    
    // Ethical flow - smooth, consistent motion
    CustomEase.create(SPIRITUAL_EASING.ETHICAL, "M0,0 C0.21,0.21 0.35,0.65 0.5,0.75 0.65,0.85 0.79,1 1,1");
    
    // Legacy build - gradual accumulation
    CustomEase.create(SPIRITUAL_EASING.LEGACY, "M0,0 C0.05,0.05 0.18,0.18 0.36,0.36 0.68,0.68 0.84,0.84 1,1");
    
    // Dimensional enter - spatial depth feeling
    CustomEase.create(SPIRITUAL_EASING.DIMENSIONAL, "M0,0 C0.33,0 0.67,0.33 0.83,0.67 0.9,0.9 0.95,1 1,1");
  }

  /**
   * Configure global GSAP settings for optimal performance
   * @private
   */
  configureGlobalSettings() {
    gsap.config({
      nullTargetWarn: false,
      units: { 
        x: "px", 
        y: "px", 
        rotation: "deg" 
      }
    });

    // Optimize for dimensional animations
    gsap.ticker.lagSmoothing(1000, 16);
  }

  /**
   * Initialize performance monitoring for scroll animations
   * @private
   */
  initializePerformanceMonitor() {
    this.performanceMonitor = {
      frameRate: 0,
      lastTime: performance.now(),
      frameCount: 0,
      
      update: () => {
        this.frameCount++;
        const currentTime = performance.now();
        if (currentTime >= this.lastTime + 1000) {
          this.frameRate = Math.round((this.frameCount * 1000) / (currentTime - this.lastTime));
          this.frameCount = 0;
          this.lastTime = currentTime;
          
          // Adaptive performance adjustments
          this.adaptivePerformanceTuning();
        }
      }
    };

    gsap.ticker.add(this.performanceMonitor.update);
  }

  /**
   * Adaptive performance tuning based on frame rate
   * @private
   */
  adaptivePerformanceTuning() {
    if (this.performanceMonitor.frameRate < 50) {
      // Reduce animation complexity when performance drops
      ScrollTrigger.matchMedia({
        "(min-width: 768px)": () => this.throttleHeavyAnimations(),
      });
    }
  }

  /**
   * Throttle heavy animations for better performance
   * @private
   */
  throttleHeavyAnimations() {
    this.scrollTriggers.forEach(trigger => {
      if (trigger.vars.onUpdate) {
        trigger.vars.throttle = 16; // ~60fps
      }
    });
  }

  /**
   * Set up scroll restoration for spiritual navigation
   * @private
   */
  setupScrollRestoration() {
    if (typeof window !== 'undefined') {
      // Save scroll position before navigation
      window.addEventListener('beforeunload', () => {
        sessionStorage.setItem('cherekaScrollPos', window.scrollY.toString());
      });

      // Restore scroll position with spiritual easing
      window.addEventListener('load', () => {
        const savedPos = sessionStorage.getItem('cherekaScrollPos');
        if (savedPos) {
          this.smoothScrollTo(parseInt(savedPos), 1.5, SPIRITUAL_EASING.SACRED);
          sessionStorage.removeItem('cherekaScrollPos');
        }
      });
    }
  }

  /**
   * Create 4D dimensional scroll animation
   * @param {Object} config - Dimensional configuration
   * @returns {ScrollTrigger} Created ScrollTrigger instance
   */
  createDimensionalScroll(config) {
    const {
      element,
      depth = DIMENSIONAL_CONFIG.PARALLAX_DEPTH,
      temporal = false,
      magnetic = false,
      spiritualEasing = SPIRITUAL_EASING.DIMENSIONAL,
      onEnter = () => {},
      onLeave = () => {},
      onEnterBack = () => {},
      onLeaveBack = () => {}
    } = config;

    if (!element) {
      throw new Error('Dimensional scroll requires a target element');
    }

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        markers: process.env.NODE_ENV === 'development',
        onEnter: () => this.executeSpiritualCallback(onEnter, 'enter'),
        onLeave: () => this.executeSpiritualCallback(onLeave, 'leave'),
        onEnterBack: () => this.executeSpiritualCallback(onEnterBack, 'enterBack'),
        onLeaveBack: () => this.executeSpiritualCallback(onLeaveBack, 'leaveBack')
      }
    });

    // 4D Parallax Effect
    timeline.to(element, {
      y: `-=${100 * depth}`,
      rotationY: depth * 5,
      scale: 1 + (depth * 0.1),
      ease: spiritualEasing,
      duration: 1
    }, 0);

    // Time-based effects if enabled
    if (temporal) {
      timeline.to(element, {
        opacity: 0.7 + (depth * 0.1),
        duration: 1,
        ease: 'power2.out'
      }, 0);
    }

    // Magnetic scroll effects
    if (magnetic) {
      this.applyMagneticEffect(element, DIMENSIONAL_CONFIG.MAGNETIC_STRENGTH);
    }

    const scrollTrigger = timeline.scrollTrigger;
    this.scrollTriggers.set(element, scrollTrigger);
    this.dimensionalElements.add(element);

    return scrollTrigger;
  }

  /**
   * Apply magnetic scroll effect to element
   * @param {HTMLElement} element - Target element
   * @param {number} strength - Magnetic strength
   * @private
   */
  applyMagneticEffect(element, strength) {
    let isActive = false;

    const magneticAnimation = gsap.to(element, {
      x: `+=${30 * strength}`,
      y: `+=${15 * strength}`,
      duration: 0.5,
      ease: SPIRITUAL_EASING.ETHICAL,
      paused: true
    });

    element.addEventListener('mouseenter', () => {
      if (!isActive) {
        magneticAnimation.play();
        isActive = true;
      }
    });

    element.addEventListener('mouseleave', () => {
      if (isActive) {
        magneticAnimation.reverse();
        isActive = false;
      }
    });
  }

  /**
   * Create sacred reveal animation for spiritual content
   * @param {Object} config - Reveal configuration
   * @returns {ScrollTrigger} Created ScrollTrigger instance
   */
  createSacredReveal(config) {
    const {
      element,
      direction = 'up',
      distance = 100,
      spiritualDelay = 0.2,
      onReveal = () => {}
    } = config;

    const directionMap = {
      up: { y: distance, x: 0 },
      down: { y: -distance, x: 0 },
      left: { x: distance, y: 0 },
      right: { x: -distance, y: 0 }
    };

    const movement = directionMap[direction] || directionMap.up;

    // Set initial state
    gsap.set(element, {
      opacity: 0,
      x: movement.x,
      y: movement.y
    });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
        onEnter: () => this.executeSpiritualCallback(onReveal, 'sacredReveal')
      }
    });

    timeline.to(element, {
      opacity: 1,
      x: 0,
      y: 0,
      duration: 1.2,
      ease: SPIRITUAL_EASING.SACRED,
      delay: spiritualDelay
    });

    return timeline.scrollTrigger;
  }

  /**
   * Create venture orb navigation animations
   * @param {Object} config - Orb configuration
   * @returns {ScrollTrigger} Created ScrollTrigger instance
   */
  createVentureOrbAnimation(config) {
    const {
      orbElement,
      contentElement,
      orbitalRadius = 150,
      rotationSpeed = 0.5
    } = config;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: orbElement,
        start: 'top center',
        end: 'bottom center',
        scrub: true
      }
    });

    // Orbital rotation animation
    timeline.to(orbElement, {
      rotation: 360,
      duration: 1,
      ease: 'none',
      transformOrigin: 'center center'
    }, 0);

    // Content reveal synchronized with orbital position
    timeline.to(contentElement, {
      opacity: 1,
      scale: 1,
      duration: 0.8,
      ease: SPIRITUAL_EASING.DIMENSIONAL
    }, 0.2);

    return timeline.scrollTrigger;
  }

  /**
   * Smooth scroll to position with spiritual easing
   * @param {number} position - Target scroll position
   * @param {number} duration - Scroll duration
   * @param {string} easing - Spiritual easing type
   * @returns {Promise<void>} Scroll completion promise
   */
  smoothScrollTo(position, duration = DIMENSIONAL_CONFIG.SMOOTH_SCROLL_DURATION, easing = SPIRITUAL_EASING.ETHICAL) {
    return new Promise((resolve) => {
      gsap.to(window, {
        scrollTo: {
          y: position,
          autoKill: true
        },
        duration: duration,
        ease: easing,
        onComplete: resolve
      });
    });
  }

  /**
   * Execute spiritual callback with error handling
   * @param {Function} callback - Callback function
   * @param {string} context - Callback context
   * @private
   */
  executeSpiritualCallback(callback, context) {
    try {
      if (typeof callback === 'function') {
        callback();
      }
      
      // Track spiritual engagement
      this.trackSpiritualEngagement(context);
    } catch (error) {
      console.error(`Spiritual callback error in ${context}:`, error);
    }
  }

  /**
   * Track spiritual engagement metrics
   * @param {string} interactionType - Type of spiritual interaction
   * @private
   */
  trackSpiritualEngagement(interactionType) {
    // Integration point for spiritual analytics
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'spiritual_engagement', {
        event_category: 'dimensional_scroll',
        event_label: interactionType,
        value: 1
      });
    }
  }

  /**
   * Add spiritual callback for dimensional events
   * @param {Function} callback - Callback function
   */
  addSpiritualCallback(callback) {
    if (typeof callback === 'function') {
      this.spiritualCallbacks.push(callback);
    }
  }

  /**
   * Enable reduced motion for accessibility
   */
  enableReducedMotion() {
    gsap.matchMedia().add('(prefers-reduced-motion: reduce)', () => {
      // Disable all scroll-triggered animations
      this.scrollTriggers.forEach(trigger => {
        trigger.disable();
      });
      
      // Apply accessible alternatives
      gsap.set(Array.from(this.dimensionalElements), {
        clearProps: 'all'
      });
    });
  }

  /**
   * Clean up and destroy scroll triggers
   */
  destroy() {
    // Kill all scroll triggers
    this.scrollTriggers.forEach(trigger => {
      trigger.kill();
    });
    
    // Clear collections
    this.scrollTriggers.clear();
    this.dimensionalElements.clear();
    this.spiritualCallbacks = [];
    
    // Remove performance monitor
    if (this.performanceMonitor) {
      gsap.ticker.remove(this.performanceMonitor.update);
    }
    
    this.isInitialized = false;
    console.log('🧹 Chereka Scroll Engine Destroyed');
  }

  /**
   * Get engine status and metrics
   * @returns {Object} Engine status information
   */
  getStatus() {
    return {
      isInitialized: this.isInitialized,
      activeTriggers: this.scrollTriggers.size,
      dimensionalElements: this.dimensionalElements.size,
      spiritualCallbacks: this.spiritualCallbacks.length,
      performance: {
        frameRate: this.performanceMonitor?.frameRate || 0
      }
    };
  }
}

// Create singleton instance
const cherekaScrollEngine = new CherekaScrollEngine();

// Export for enterprise use
export {
  cherekaScrollEngine as CherekaScrollEngine,
  SPIRITUAL_EASING,
  DIMENSIONAL_CONFIG
};

// Default export for convenience
export default cherekaScrollEngine;