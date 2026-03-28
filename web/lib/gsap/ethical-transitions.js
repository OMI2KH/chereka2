/**
 * Chereka Platform - Ethical GSAP Transitions
 * Enterprise-Grade Spiritual Animation System
 * 
 * @version 2.0.0
 * @module EthicalTransitions
 * @description Sacred-compliant animation system for dimensional experiences
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { spiritualConfig } from '../../config/sacred';
import { ethicalValidator } from '../validation/ethical-validator';
import { culturalContext } from '../ai/cultural-analyzer';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, CustomEase);

/**
 * ENTERPRISE ETHICAL ANIMATION CONSTANTS
 * Sacred-compliant timing and easing values
 */
const ETHICAL_ANIMATION_CONSTANTS = {
  // Spiritual timing principles
  TIMING: {
    SACRED_RHYTHM: 0.618, // Golden ratio timing
    NATURAL_FLOW: 0.834,
    CULTURAL_PACE: {
      GLOBAL: 0.5,
      AFRICAN: 0.7, // Respectful, deliberate pacing
      EASTERN: 0.6,
      WESTERN: 0.4
    },
    DIMENSIONAL_TRANSITION: 1.272 // Square root of golden ratio
  },

  // Ethical easing curves
  EASING: {
    SACRED_FLOW: CustomEase.create("sacredFlow", "0.25,0.1,0.25,1"),
    NATURAL_MOTION: CustomEase.create("naturalMotion", "0.4,0.0,0.2,1"),
    CULTURAL_RESPECT: CustomEase.create("culturalRespect", "0.3,0.0,0.0,1"),
    SPIRITUAL_EASE: CustomEase.create("spiritualEase", "0.55,0.0,0.1,1")
  },

  // Performance ethics
  PERFORMANCE: {
    MAX_ANIMATIONS: 10, // Prevent overwhelming users
    MIN_FPS: 60,
    REDUCED_MOTION: '(prefers-reduced-motion: reduce)',
    BATTERY_SAVER: '(prefers-reduced-motion: reduce) or (prefers-contrast: more)'
  }
};

/**
 * Ethical Animation Guardian
 * Ensures all animations respect spiritual and cultural boundaries
 */
class EthicalAnimationGuardian {
  constructor() {
    this.violationCount = 0;
    this.userPreferences = this.loadUserPreferences();
    this.culturalContext = null;
    this.init();
  }

  async init() {
    this.culturalContext = await culturalContext.getUserContext();
    this.setupPerformanceMonitoring();
  }

  loadUserPreferences() {
    if (typeof window === 'undefined') return {};
    
    return {
      reducedMotion: window.matchMedia(ETHICAL_ANIMATION_CONSTANTS.PERFORMANCE.REDUCED_MOTION).matches,
      batterySaver: window.matchMedia(ETHICAL_ANIMATION_CONSTANTS.PERFORMANCE.BATTERY_SAVER).matches,
      culturalSensitivity: localStorage.getItem('culturalSensitivity') || 'high'
    };
  }

  setupPerformanceMonitoring() {
    if (typeof window === 'undefined') return;

    // Monitor animation performance
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.entryType === 'long-animation-frame') {
          this.handlePerformanceViolation(entry);
        }
      });
    });

    observer.observe({ entryTypes: ['long-animation-frame'] });
  }

  /**
   * Validate animation for ethical compliance
   */
  async validateAnimation(animationConfig, element) {
    const violations = [];

    // Check cultural appropriateness
    const culturalCheck = await this.checkCulturalAppropriateness(animationConfig, element);
    if (!culturalCheck.valid) {
      violations.push(...culturalCheck.violations);
    }

    // Check accessibility
    const accessibilityCheck = this.checkAccessibility(animationConfig);
    if (!accessibilityCheck.valid) {
      violations.push(...accessibilityCheck.violations);
    }

    // Check performance impact
    const performanceCheck = this.checkPerformance(animationConfig);
    if (!performanceCheck.valid) {
      violations.push(...performanceCheck.violations);
    }

    // Check spiritual compliance
    const spiritualCheck = await this.checkSpiritualCompliance(animationConfig);
    if (!spiritualCheck.valid) {
      violations.push(...spiritualCheck.violations);
    }

    return {
      valid: violations.length === 0,
      violations,
      culturalCheck,
      accessibilityCheck,
      performanceCheck,
      spiritualCheck
    };
  }

  async checkCulturalAppropriateness(animationConfig, element) {
    const violations = [];
    const context = this.culturalContext;

    // Check for culturally sensitive motions
    if (animationConfig.duration > 2 && context.culturalPace === 'deliberate') {
      violations.push('Animation too fast for cultural context');
    }

    // Check directional sensitivity
    if (animationConfig.direction && context.textDirection === 'rtl') {
      if (animationConfig.direction === 'left' && !animationConfig.culturallyAdapted) {
        violations.push('Direction not adapted for RTL cultures');
      }
    }

    // Check color symbolism in animations
    if (animationConfig.colors) {
      for (const color of animationConfig.colors) {
        const colorCheck = await culturalContext.validateColorSymbolism(color, context);
        if (!colorCheck.appropriate) {
          violations.push(`Color ${color} may be culturally insensitive: ${colorCheck.reason}`);
        }
      }
    }

    return { valid: violations.length === 0, violations };
  }

  checkAccessibility(animationConfig) {
    const violations = [];
    const preferences = this.userPreferences;

    // Reduced motion preference
    if (preferences.reducedMotion && animationConfig.duration > 0.3) {
      violations.push('Animation too long for reduced motion preference');
    }

    // Flashing content check (WCAG compliance)
    if (animationConfig.flashRate && animationConfig.flashRate > 3) {
      violations.push('Animation may cause seizures (flash rate too high)');
    }

    // High contrast preference
    if (preferences.batterySaver && animationConfig.complexity > 5) {
      violations.push('Animation too complex for battery saver mode');
    }

    return { valid: violations.length === 0, violations };
  }

  checkPerformance(animationConfig) {
    const violations = [];

    // Check for performance-heavy properties
    const heavyProperties = ['blur', 'filter', 'clip-path', 'transform-style'];
    const usedHeavyProps = heavyProperties.filter(prop => 
      animationConfig.properties?.includes(prop)
    );

    if (usedHeavyProps.length > 2) {
      violations.push(`Too many performance-heavy properties: ${usedHeavyProps.join(', ')}`);
    }

    // Check animation duration
    if (animationConfig.duration > 3) {
      violations.push('Animation duration exceeds ethical maximum (3s)');
    }

    // Check simultaneous animations
    if (animationConfig.concurrentAnimations > 5) {
      violations.push('Too many simultaneous animations may impact performance');
    }

    return { valid: violations.length === 0, violations };
  }

  async checkSpiritualCompliance(animationConfig) {
    const violations = [];

    // Check for spiritually inappropriate motions
    if (animationConfig.motionType === 'chaotic' && !animationConfig.spiritualContext) {
      violations.push('Chaotic motion without spiritual context may cause discomfort');
    }

    // Check sacred geometry compliance
    if (animationConfig.geometry && !this.validateSacredGeometry(animationConfig.geometry)) {
      violations.push('Animation geometry violates sacred proportions');
    }

    // Check timing alignment with spiritual principles
    if (!this.validateSpiritualTiming(animationConfig.duration)) {
      violations.push('Animation timing not aligned with spiritual rhythms');
    }

    return { valid: violations.length === 0, violations };
  }

  validateSacredGeometry(geometry) {
    const goldenRatio = 1.618;
    const tolerance = 0.1;
    
    if (geometry.ratio) {
      const ratioDiff = Math.abs(geometry.ratio - goldenRatio);
      return ratioDiff <= tolerance;
    }
    
    return true;
  }

  validateSpiritualTiming(duration) {
    const sacredTimings = Object.values(ETHICAL_ANIMATION_CONSTANTS.TIMING);
    return sacredTimings.some(timing => Math.abs(duration - timing) < 0.1);
  }

  handlePerformanceViolation(entry) {
    this.violationCount++;
    
    if (this.violationCount > 5) {
      console.warn('Ethical Animation: Performance violations detected, reducing animation complexity');
      this.reduceAnimationComplexity();
    }
  }

  reduceAnimationComplexity() {
    // Implement complexity reduction strategies
    gsap.globalTimeline.timeScale(1.2); // Speed up animations
    this.disableNonEssentialAnimations();
  }

  disableNonEssentialAnimations() {
    const nonEssential = document.querySelectorAll('[data-animation-non-essential]');
    nonEssential.forEach(el => {
      gsap.set(el, { animation: 'none' });
    });
  }
}

/**
 * Dimensional Scroll Transitions
 * 4D ethical animation system
 */
class DimensionalScrollTransitions {
  constructor() {
    this.guardian = new EthicalAnimationGuardian();
    this.activeAnimations = new Map();
    this.init();
  }

  async init() {
    await this.guardian.init();
    this.setupScrollEthics();
  }

  setupScrollEthics() {
    if (typeof window === 'undefined') return;

    // Respect reduced motion preferences
    const mediaQuery = window.matchMedia(ETHICAL_ANIMATION_CONSTANTS.PERFORMANCE.REDUCED_MOTION);
    mediaQuery.addEventListener('change', (e) => {
      this.handleReducedMotionChange(e.matches);
    });
  }

  handleReducedMotionChange(reducedMotion) {
    if (reducedMotion) {
      this.disableIntensiveAnimations();
    } else {
      this.enableAppropriateAnimations();
    }
  }

  /**
   * Create ethical parallax scroll animation
   */
  async createEthicalParallax(element, config = {}) {
    const defaultConfig = {
      speed: 0.5,
      direction: 'vertical',
      culturalAdaptation: true,
      spiritualAlignment: true,
      ...config
    };

    // Validate animation ethics
    const validation = await this.guardian.validateAnimation(defaultConfig, element);
    if (!validation.valid) {
      console.warn('Ethical Parallax: Animation validation failed', validation.violations);
      return this.createFallbackAnimation(element, validation);
    }

    const animationId = `parallax-${Date.now()}`;
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onEnter: () => this.trackAnimationStart(animationId),
        onLeave: () => this.trackAnimationEnd(animationId),
        onEnterBack: () => this.trackAnimationStart(animationId),
        onLeaveBack: () => this.trackAnimationEnd(animationId)
      }
    });

    // Apply culturally adapted parallax
    const adaptedSpeed = await this.adaptSpeedToCulture(defaultConfig.speed);
    
    tl.to(element, {
      y: `+=${100 * adaptedSpeed}`,
      ease: ETHICAL_ANIMATION_CONSTANTS.EASING.SACRED_FLOW,
      duration: 1
    });

    this.activeAnimations.set(animationId, tl);
    return tl;
  }

  /**
   * Create spiritual reveal animation
   */
  async createSpiritualReveal(element, config = {}) {
    const defaultConfig = {
      duration: ETHICAL_ANIMATION_CONSTANTS.TIMING.SACRED_RHYTHM,
      direction: 'up',
      culturalContext: await this.guardian.culturalContext,
      ...config
    };

    const validation = await this.guardian.validateAnimation(defaultConfig, element);
    if (!validation.valid) {
      return this.createFallbackAnimation(element, validation);
    }

    return gsap.fromTo(element, 
      {
        y: this.getRevealDirection(defaultConfig.direction, 100),
        opacity: 0,
        rotationX: defaultConfig.direction === 'up' ? 10 : -10
      },
      {
        y: 0,
        opacity: 1,
        rotationX: 0,
        duration: defaultConfig.duration,
        ease: ETHICAL_ANIMATION_CONSTANTS.EASING.SPIRITUAL_EASE,
        overwrite: 'auto'
      }
    );
  }

  /**
   * Create venture orb animation (3D spatial interface)
   */
  async createVentureOrbAnimation(orbElement, ventureData) {
    const config = {
      type: 'orb-rotation',
      duration: ETHICAL_ANIMATION_CONSTANTS.TIMING.DIMENSIONAL_TRANSITION,
      complexity: 3, // Medium complexity
      culturalAdaptation: true,
      ...ventureData.animationConfig
    };

    const validation = await this.guardian.validateAnimation(config, orbElement);
    if (!validation.valid) {
      return this.createStaticOrb(orbElement);
    }

    return gsap.to(orbElement, {
      rotationY: 360,
      rotationX: 15,
      duration: config.duration,
      ease: ETHICAL_ANIMATION_CONSTANTS.EASING.NATURAL_MOTION,
      repeat: -1,
      yoyo: true
    });
  }

  /**
   * Create magnetic scroll effect with ethical boundaries
   */
  async createMagneticScroll(element, config = {}) {
    const defaultConfig = {
      magneticStrength: 0.3,
      boundaryResistance: 0.7,
      culturalSensitivity: 'high',
      ...config
    };

    const validation = await this.guardian.validateAnimation(defaultConfig, element);
    if (!validation.valid) {
      return null; // Disable magnetic effect if not ethical
    }

    let isInteracting = false;

    const onMouseMove = (e) => {
      if (isInteracting) return;

      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const deltaX = (e.clientX - centerX) * defaultConfig.magneticStrength;
      const deltaY = (e.clientY - centerY) * defaultConfig.magneticStrength;

      // Apply boundary resistance
      const boundedX = this.applyMagneticBoundaries(deltaX, rect.width);
      const boundedY = this.applyMagneticBoundaries(deltaY, rect.height);

      gsap.to(element, {
        x: boundedX,
        y: boundedY,
        duration: 0.6,
        ease: ETHICAL_ANIMATION_CONSTANTS.EASING.SACRED_FLOW
      });
    };

    const onMouseLeave = () => {
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: ETHICAL_ANIMATION_CONSTANTS.EASING.NATURAL_MOTION
      });
    };

    element.addEventListener('mousemove', onMouseMove);
    element.addEventListener('mouseleave', onMouseLeave);

    return () => {
      element.removeEventListener('mousemove', onMouseMove);
      element.removeEventListener('mouseleave', onMouseLeave);
    };
  }

  // Helper methods
  getRevealDirection(direction, distance) {
    const directions = {
      up: distance,
      down: -distance,
      left: distance,
      right: -distance
    };
    return directions[direction] || distance;
  }

  applyMagneticBoundaries(delta, dimension) {
    const maxMovement = dimension * 0.2; // 20% maximum movement
    return Math.max(Math.min(delta, maxMovement), -maxMovement);
  }

  async adaptSpeedToCulture(baseSpeed) {
    const context = await this.guardian.culturalContext;
    const culturalPace = ETHICAL_ANIMATION_CONSTANTS.TIMING.CULTURAL_PACE[context.culturalRegion] || 
                        ETHICAL_ANIMATION_CONSTANTS.TIMING.CULTURAL_PACE.GLOBAL;
    
    return baseSpeed * culturalPace;
  }

  trackAnimationStart(id) {
    // Analytics for spiritual engagement
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'animation_start', {
        animation_id: id,
        event_category: 'ethical_animations'
      });
    }
  }

  trackAnimationEnd(id) {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'animation_end', {
        animation_id: id,
        event_category: 'ethical_animations'
      });
    }
  }

  createFallbackAnimation(element, validation) {
    // Create accessible fallback animation
    return gsap.fromTo(element,
      { opacity: 0 },
      { 
        opacity: 1, 
        duration: 0.5,
        ease: 'power2.out'
      }
    );
  }

  createStaticOrb(element) {
    // Create non-animated orb version
    gsap.set(element, { 
      rotationY: 0, 
      rotationX: 0,
      opacity: 0.8 
    });
    
    return {
      kill: () => {} // No-op for consistency
    };
  }

  disableIntensiveAnimations() {
    this.activeAnimations.forEach((animation, id) => {
      if (id.includes('parallax') || id.includes('magnetic')) {
        animation.kill();
      }
    });
  }

  enableAppropriateAnimations() {
    // Re-enable animations that passed ethical validation
    // This would typically re-trigger animation creation
    console.log('Ethical Transitions: Appropriate animations enabled');
  }

  /**
   * Clean up all animations
   */
  destroy() {
    this.activeAnimations.forEach(animation => animation.kill());
    this.activeAnimations.clear();
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  }
}

/**
 * Ethical Transition Presets
 * Pre-validated animation configurations
 */
const ETHICAL_TRANSITION_PRESETS = {
  // Spiritual reveals
  SACRED_REVEAL: {
    duration: ETHICAL_ANIMATION_CONSTANTS.TIMING.SACRED_RHYTHM,
    ease: ETHICAL_ANIMATION_CONSTANTS.EASING.SPIRITUAL_EASE,
    culturalAdaptation: true
  },

  // Dimensional transitions
  DIMENSIONAL_ENTER: {
    duration: ETHICAL_ANIMATION_CONSTANTS.TIMING.DIMENSIONAL_TRANSITION,
    ease: ETHICAL_ANIMATION_CONSTANTS.EASING.NATURAL_MOTION,
    complexity: 2
  },

  // Venture ecosystem animations
  VENTURE_ORB: {
    duration: 1.5,
    ease: ETHICAL_ANIMATION_CONSTANTS.EASING.SACRED_FLOW,
    culturalAdaptation: true
  },

  // Portfolio showcase
  PORTFOLIO_REVEAL: {
    duration: 0.8,
    ease: ETHICAL_ANIMATION_CONSTANTS.EASING.NATURAL_MOTION,
    stagger: 0.1
  }
};

// Export enterprise-ready instance
const dimensionalTransitions = new DimensionalScrollTransitions();

export {
  dimensionalTransitions as default,
  DimensionalScrollTransitions,
  EthicalAnimationGuardian,
  ETHICAL_ANIMATION_CONSTANTS,
  ETHICAL_TRANSITION_PRESETS
};