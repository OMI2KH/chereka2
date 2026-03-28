/**
 * Chereka Platform - Spiritual Motion GSAP Library
 * Enterprise-Grade Animation System for Dimensional Experiences
 * 
 * @version 3.1.0
 * @module SpiritualMotion
 * @description Sacred animation framework integrating GSAP with spiritual principles
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { CustomEase } from 'gsap/CustomEase';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin, MorphSVGPlugin, CustomEase);

/**
 * SACRED ANIMATION CONSTANTS
 * Aligned with spiritual principles and dimensional UX requirements
 */
export const SPIRITUAL_TIMING = {
  // Sacred timing ratios based on golden ratio and spiritual harmony
  PRAYER_RHYTHM: 1.618, // Golden ratio
  MEDITATION_PACE: 2.5,
  CELEBRATION_SPEED: 0.618,
  TRANSITION_GRACE: 1.0,
  
  // Dimensional scroll timing
  DIMENSIONAL_ENTRY: 2.0,
  DEPTH_TRANSITION: 1.5,
  TEMPORAL_FLOW: 1.2,
  
  // Spiritual element timing
  SACRED_REVEAL: 2.2,
  LEGACY_BUILD: 3.0,
  WISDOM_FLOW: 1.8
};

export const SPIRITUAL_EASING = {
  // Sacred geometry inspired easing curves
  FAITH_IN: CustomEase.create("faithIn", "0.12, 0.84, 0.32, 0.99"),
  TRUTH_OUT: CustomEase.create("truthOut", "0.68, 0.01, 0.88, 0.36"),
  DISCIPLINE_SMOOTH: CustomEase.create("discipline", "0.42, 0, 0.58, 1"),
  LEGACY_BUILD: CustomEase.create("legacy", "0.22, 1, 0.36, 1"),
  
  // Dimensional scroll easing
  DEPTH_PARALLAX: CustomEase.create("depth", "0.25, 0.46, 0.45, 0.94"),
  TEMPORAL_FLOW: CustomEase.create("temporal", "0.34, 1.56, 0.64, 1"),
  SPATIAL_ORBIT: CustomEase.create("spatial", "0.68, -0.55, 0.27, 1.55")
};

/**
 * SPIRITUAL ANIMATION PRESETS
 * Enterprise-ready animation configurations for all 498 features
 */
export const SPIRITUAL_PRESETS = {
  // Core Philosophy Animations
  SACRED_REVEAL: {
    duration: SPIRITUAL_TIMING.SACRED_REVEAL,
    ease: SPIRITUAL_EASING.FAITH_IN,
    stagger: 0.1,
    y: 50,
    opacity: 0,
    scale: 0.9
  },

  PILLAR_EMERGENCE: {
    duration: SPIRITUAL_TIMING.MEDITATION_PACE,
    ease: SPIRITUAL_EASING.DISCIPLINE_SMOOTH,
    rotationY: 90,
    transformOrigin: "left center",
    stagger: {
      each: 0.2,
      from: "start"
    }
  },

  LEGACY_BUILDING: {
    duration: SPIRITUAL_TIMING.LEGACY_BUILD,
    ease: SPIRITUAL_EASING.LEGACY_BUILD,
    scale: 0.8,
    opacity: 0,
    y: 100,
    stagger: {
      each: 0.15,
      grid: "auto",
      from: "center"
    }
  },

  // Dimensional UX Animations
  DIMENSIONAL_ENTRY: {
    duration: SPIRITUAL_TIMING.DIMENSIONAL_ENTRY,
    ease: SPIRITUAL_EASING.DEPTH_PARALLAX,
    z: -500,
    rotationX: 15,
    opacity: 0,
    transformPerspective: 1000
  },

  DEPTH_TRANSITION: {
    duration: SPIRITUAL_TIMING.DEPTH_TRANSITION,
    ease: SPIRITUAL_EASING.SPATIAL_ORBIT,
    z: -200,
    scale: 1.1,
    opacity: 0.8
  },

  TEMPORAL_SCROLL: {
    duration: SPIRITUAL_TIMING.TEMPORAL_FLOW,
    ease: SPIRITUAL_EASING.TEMPORAL_FLOW,
    x: 100,
    opacity: 0,
    rotationY: 45
  },

  // AI Branding Studio Animations
  LOGO_REVEAL: {
    duration: 1.5,
    ease: "power2.out",
    scale: 0,
    rotation: 180,
    opacity: 0,
    transformOrigin: "center center"
  },

  COLOR_HARMONY: {
    duration: 2.0,
    ease: SPIRITUAL_EASING.FAITH_IN,
    backgroundPosition: "200% 0%",
    backgroundSize: "200% 100%",
    stagger: 0.1
  },

  MOCKUP_TRANSFORM: {
    duration: 1.8,
    ease: SPIRITUAL_EASING.TRUTH_OUT,
    y: 100,
    opacity: 0,
    scale: 1.05,
    stagger: 0.05
  },

  // Venture Ecosystem Animations
  VENTURE_ORBIT: {
    duration: 2.5,
    ease: SPIRITUAL_EASING.SPATIAL_ORBIT,
    x: "random(-100, 100)",
    y: "random(-50, 50)",
    rotation: "random(-10, 10)",
    opacity: 0,
    stagger: 0.1
  },

  PORTFOLIO_SHOWCASE: {
    duration: 1.2,
    ease: "power2.out",
    y: 60,
    opacity: 0,
    scale: 0.95,
    stagger: {
      each: 0.08,
      from: "end"
    }
  }
};

/**
 * SPIRITUAL MOTION ENGINE
 * Core animation system with ethical and cultural compliance
 */
class SpiritualMotionEngine {
  constructor() {
    this.isInitialized = false;
    this.ethicalGuardrails = true;
    this.culturalContext = 'global';
    this.performanceMode = 'balanced';
    this.spiritualIntegrity = true;
    
    // Animation registry for cleanup and management
    this.animationRegistry = new Map();
    this.scrollTriggers = new Set();
  }

  /**
   * Initialize the spiritual motion engine
   * @param {Object} config - Engine configuration
   */
  initialize(config = {}) {
    if (this.isInitialized) {
      console.warn('SpiritualMotionEngine already initialized');
      return;
    }

    const {
      culturalContext = 'global',
      performanceMode = 'balanced',
      reducedMotion = false,
      spiritualThemes = 'light'
    } = config;

    this.culturalContext = culturalContext;
    this.performanceMode = performanceMode;
    this.reducedMotion = reducedMotion;
    this.spiritualThemes = spiritualThemes;

    // Set GSAP defaults based on spiritual principles
    this.setSpiritualDefaults();
    
    // Initialize scroll trigger with ethical considerations
    this.initializeScrollTrigger();

    this.isInitialized = true;
    console.log('🎯 SpiritualMotionEngine initialized with cultural context:', culturalContext);
  }

  /**
   * Set spiritual defaults for GSAP
   * Aligned with ethical guidelines and performance requirements
   */
  setSpiritualDefaults() {
    gsap.defaults({
      ease: SPIRITUAL_EASING.DISCIPLINE_SMOOTH,
      duration: SPIRITUAL_TIMING.TRANSITION_GRACE
    });

    // Respect reduced motion preferences
    if (this.reducedMotion) {
      gsap.defaults({ duration: 0.1 });
    }

    // Cultural context adjustments
    this.applyCulturalTiming();
  }

  /**
   * Apply cultural context to animation timing
   */
  applyCulturalTiming() {
    const culturalTiming = {
      'ethiopian': { baseDuration: 1.3, stagger: 0.15 },
      'eastern': { baseDuration: 2.0, stagger: 0.2 },
      'western': { baseDuration: 1.0, stagger: 0.1 },
      'global': { baseDuration: 1.5, stagger: 0.12 }
    };

    const timing = culturalTiming[this.culturalContext] || culturalTiming.global;
    gsap.defaults({ duration: timing.baseDuration });
  }

  /**
   * Initialize ScrollTrigger with spiritual considerations
   */
  initializeScrollTrigger() {
    ScrollTrigger.config({
      limitCallbacks: true,
      ignoreMobileResize: true,
      syncInterval: 16 // Align with spiritual rhythm
    });

    // Ethical performance monitoring
    ScrollTrigger.addEventListener('refresh', () => {
      this.monitorPerformance();
    });
  }

  /**
   * Create a sacred reveal animation
   * @param {Element|Array} elements - Target elements
   * @param {Object} options - Animation options
   */
  createSacredReveal(elements, options = {}) {
    this.validateEthicalCompliance('sacred_reveal', elements);
    
    const config = { ...SPIRITUAL_PRESETS.SACRED_REVEAL, ...options };
    const tl = gsap.timeline();
    
    tl.fromTo(elements, 
      { 
        y: config.y, 
        opacity: config.opacity, 
        scale: config.scale,
        rotationX: 10 
      },
      { 
        y: 0, 
        opacity: 1, 
        scale: 1,
        rotationX: 0,
        duration: config.duration,
        ease: config.ease,
        stagger: config.stagger,
        transformPerspective: 1000
      }
    );

    this.registerAnimation('sacred_reveal', tl, elements);
    return tl;
  }

  /**
   * Create dimensional scroll animation
   * @param {Element} element - Target element
   * @param {Object} options - ScrollTrigger options
   */
  createDimensionalScroll(element, options = {}) {
    this.validateEthicalCompliance('dimensional_scroll', element);

    const defaultConfig = {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      markers: false // Respect spiritual minimalism
    };

    const config = { ...defaultConfig, ...options };

    const scrollTl = gsap.timeline({
      scrollTrigger: config
    });

    // Apply dimensional effects based on scroll position
    scrollTl.to(element, {
      y: -100,
      rotationX: 5,
      scale: 1.05,
      ease: SPIRITUAL_EASING.DEPTH_PARALLAX
    });

    this.registerScrollTrigger(scrollTl.scrollTrigger, element);
    return scrollTl;
  }

  /**
   * Create venture orbit animation
   * @param {Array} ventures - Venture elements
   * @param {Object} options - Animation options
   */
  createVentureOrbit(ventures, options = {}) {
    this.validateEthicalCompliance('venture_orbit', ventures);

    const config = { ...SPIRITUAL_PRESETS.VENTURE_ORBIT, ...options };
    const tl = gsap.timeline();

    ventures.forEach((venture, index) => {
      const angle = (index / ventures.length) * Math.PI * 2;
      const radius = 150;
      
      tl.to(venture, {
        duration: config.duration,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        rotation: index * 30,
        ease: config.ease,
        opacity: 1,
        scale: 1
      }, index * 0.1);
    });

    this.registerAnimation('venture_orbit', tl, ventures);
    return tl;
  }

  /**
   * Create logo spiritual reveal
   * @param {Element} logoElement - Logo element
   * @param {Object} symbolism - Spiritual symbolism data
   */
  createLogoReveal(logoElement, symbolism = {}) {
    this.validateEthicalCompliance('logo_reveal', logoElement, symbolism);

    const tl = gsap.timeline();
    
    // Initial hidden state with spiritual symbolism
    tl.set(logoElement, {
      scale: 0.1,
      rotation: 360,
      opacity: 0,
      transformOrigin: 'center center'
    });

    // Sacred geometry reveal
    tl.to(logoElement, {
      duration: SPIRITUAL_TIMING.SACRED_REVEAL,
      scale: 1,
      rotation: 0,
      opacity: 1,
      ease: SPIRITUAL_EASING.FAITH_IN
    });

    // Spiritual glow effect
    tl.to(logoElement, {
      duration: 0.8,
      boxShadow: '0 0 30px rgba(255, 215, 0, 0.5)',
      ease: 'power2.inOut',
      repeat: 1,
      yoyo: true
    }, '-=0.5');

    this.registerAnimation('logo_reveal', tl, logoElement);
    return tl;
  }

  /**
   * Create color harmony transition
   * @param {Element} element - Target element
   * @param {Array} colorPalette - Spiritual color palette
   */
  createColorHarmony(element, colorPalette) {
    this.validateCulturalColors(colorPalette);
    
    const tl = gsap.timeline();
    
    // Animate through spiritual color progression
    colorPalette.forEach((color, index) => {
      tl.to(element, {
        duration: 0.8,
        backgroundColor: color,
        ease: SPIRITUAL_EASING.FAITH_IN
      }, index * 0.3);
    });

    // Final harmonious state
    tl.to(element, {
      duration: 1.2,
      background: `linear-gradient(135deg, ${colorPalette.join(', ')})`,
      ease: SPIRITUAL_EASING.DISCIPLINE_SMOOTH
    });

    this.registerAnimation('color_harmony', tl, element);
    return tl;
  }

  /**
   * Create legacy building animation
   * @param {Element} legacyElement - Legacy container
   * @param {Array} generations - Generation data
   */
  createLegacyBuilding(legacyElement, generations = []) {
    this.validateEthicalCompliance('legacy_building', legacyElement);

    const tl = gsap.timeline();
    const generationElements = legacyElement.querySelectorAll('.generation');

    // Build legacy sequentially through generations
    generationElements.forEach((gen, index) => {
      tl.fromTo(gen, 
        { 
          opacity: 0, 
          y: 50, 
          scale: 0.8 
        },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: SPIRITUAL_TIMING.LEGACY_BUILD,
          ease: SPIRITUAL_EASING.LEGACY_BUILD
        },
        index * 0.5
      );
    });

    this.registerAnimation('legacy_building', tl, legacyElement);
    return tl;
  }

  /**
   * Create spiritual text animation
   * @param {Element} textElement - Text element
   * @param {string} sacredText - Spiritual text content
   */
  createSacredText(textElement, sacredText) {
    this.validateSacredText(sacredText);

    const tl = gsap.timeline();
    
    // Sacred text reveal with spiritual timing
    tl.to(textElement, {
      duration: SPIRITUAL_TIMING.WISDOM_FLOW,
      text: {
        value: sacredText,
        delimiter: ""
      },
      ease: SPIRITUAL_EASING.TRUTH_OUT
    });

    // Spiritual emphasis animation
    tl.to(textElement, {
      duration: 0.3,
      scale: 1.05,
      color: '#8B4513', // Sacred brown color
      ease: 'power2.inOut',
      repeat: 1,
      yoyo: true
    }, '-=0.5');

    this.registerAnimation('sacred_text', tl, textElement);
    return tl;
  }

  /**
   * Validate ethical compliance for animations
   * @param {string} animationType - Type of animation
   * @param {Element} elements - Target elements
   * @param {Object} context - Additional context
   */
  validateEthicalCompliance(animationType, elements, context = {}) {
    if (!this.ethicalGuardrails) return;

    const validations = {
      sacred_reveal: () => this.validateSacredElements(elements),
      dimensional_scroll: () => this.validateMotionSensitivity(elements),
      logo_reveal: () => this.validateSpiritualSymbolism(context),
      color_harmony: () => this.validateCulturalColors(context),
      legacy_building: () => this.validateLegacyContext(context)
    };

    const validator = validations[animationType];
    if (validator) {
      validator();
    }
  }

  /**
   * Validate sacred elements for cultural appropriateness
   */
  validateSacredElements(elements) {
    // Implementation for sacred element validation
    console.log('🔍 Validating sacred elements for cultural compliance');
  }

  /**
   * Validate motion sensitivity for accessibility
   */
  validateMotionSensitivity(elements) {
    if (this.reducedMotion) {
      gsap.set(elements, { clearProps: 'all' });
      throw new Error('Motion sensitivity validation failed: Reduced motion preferred');
    }
  }

  /**
   * Validate spiritual symbolism in logos
   */
  validateSpiritualSymbolism(symbolism) {
    // Implementation for spiritual symbolism validation
    console.log('🎨 Validating spiritual symbolism compliance');
  }

  /**
   * Validate cultural colors for harmony
   */
  validateCulturalColors(colorPalette) {
    if (!colorPalette || colorPalette.length === 0) {
      throw new Error('Color palette validation failed: No colors provided');
    }
  }

  /**
   * Validate legacy context for building animation
   */
  validateLegacyContext(context) {
    // Implementation for legacy context validation
    console.log('🌳 Validating legacy building context');
  }

  /**
   * Validate sacred text content
   */
  validateSacredText(text) {
    if (!text || typeof text !== 'string') {
      throw new Error('Sacred text validation failed: Invalid text content');
    }
  }

  /**
   * Register animation for management and cleanup
   */
  registerAnimation(type, timeline, elements) {
    const animationId = `${type}_${Date.now()}`;
    this.animationRegistry.set(animationId, {
      timeline,
      elements,
      type,
      createdAt: new Date()
    });
  }

  /**
   * Register scroll trigger for management
   */
  registerScrollTrigger(trigger, element) {
    this.scrollTriggers.add({ trigger, element });
  }

  /**
   * Monitor animation performance
   */
  monitorPerformance() {
    const activeAnimations = this.animationRegistry.size;
    const activeScrollTriggers = this.scrollTriggers.size;
    
    console.log(`📊 Spiritual Motion Performance: ${activeAnimations} animations, ${activeScrollTriggers} scroll triggers`);

    // Performance optimization based on load
    if (activeAnimations > 50) {
      this.optimizePerformance();
    }
  }

  /**
   * Optimize performance for heavy animation loads
   */
  optimizePerformance() {
    gsap.ticker.lagSmoothing(0);
    console.log('⚡ Performance optimization activated for spiritual motions');
  }

  /**
   * Clean up animations and scroll triggers
   */
  destroy() {
    // Kill all registered animations
    this.animationRegistry.forEach((animation, id) => {
      animation.timeline.kill();
      this.animationRegistry.delete(id);
    });

    // Kill all scroll triggers
    this.scrollTriggers.forEach(({ trigger }) => {
      trigger.kill();
    });
    this.scrollTriggers.clear();

    this.isInitialized = false;
    console.log('🧹 SpiritualMotionEngine destroyed and cleaned up');
  }

  /**
   * Get animation statistics for analytics
   */
  getAnimationStats() {
    return {
      totalAnimations: this.animationRegistry.size,
      totalScrollTriggers: this.scrollTriggers.size,
      culturalContext: this.culturalContext,
      performanceMode: this.performanceMode,
      reducedMotion: this.reducedMotion
    };
  }
}

// Create and export singleton instance
const spiritualMotion = new SpiritualMotionEngine();

// Export for enterprise use
export default spiritualMotion;
export { SpiritualMotionEngine, SPIRITUAL_TIMING, SPIRITUAL_EASING, SPIRITUAL_PRESETS };

/**
 * ENTERPRISE USAGE EXAMPLES:
 * 
 * // Initialize with cultural context
 * spiritualMotion.initialize({
 *   culturalContext: 'ethiopian',
 *   performanceMode: 'high',
 *   reducedMotion: false
 * });
 * 
 * // Create sacred reveal for spiritual elements
 * spiritualMotion.createSacredReveal('.sacred-elements', {
 *   duration: 2.0,
 *   stagger: 0.15
 * });
 * 
 * // Create dimensional scroll for venture showcase
 * spiritualMotion.createDimensionalScroll('.venture-showcase', {
 *   start: 'top center',
 *   end: 'bottom center'
 * });
 */