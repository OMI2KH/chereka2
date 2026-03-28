/**
 * Chereka Platform - Spiritual Motion Animation System
 * Enterprise-Grade Dimensional Animation Engine
 * 
 * @version 3.1.0
 * @module SpiritualMotion
 * @description Core animation system for dimensional experiences and spiritual interfaces
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { spiritualConfig } from '../../config/sacred.js';
import { dimensionalConstants } from '../../config/dimensions.js';
import { useSpiritualTiming } from '../hooks/use-spiritual-timing.js';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, CustomEase);

/**
 * ENTERPRISE ANIMATION SYSTEM
 * Spiritual Motion integrates sacred geometry, cultural timing, and dimensional physics
 */
class SpiritualMotion {
  constructor() {
    this.isInitialized = false;
    this.sacredEases = new Map();
    this.dimensionalContexts = new Map();
    this.ethicalBoundaries = new Set();
    this.animationRegistry = new Map();
    this.performanceMonitor = new PerformanceMonitor();
    
    this.init();
  }

  /**
   * Enterprise initialization with ethical validation
   */
  async init() {
    try {
      await this.validateEthicalCompliance();
      await this.loadSacredEasing();
      await this.initializeDimensionalSystems();
      this.setupPerformanceMonitoring();
      this.isInitialized = true;
      
      console.log('🎯 Spiritual Motion System Initialized - Enterprise Ready');
    } catch (error) {
      console.error('❌ Spiritual Motion Initialization Failed:', error);
      throw new SpiritualMotionError('Initialization failed ethical compliance');
    }
  }

  /**
   * ETHICAL COMPLIANCE VALIDATION
   * Ensures all animations respect spiritual and cultural boundaries
   */
  async validateEthicalCompliance() {
    const validations = [
      this.validateMotionSensitivity(),
      this.validateCulturalAppropriateness(),
      this.validateAccessibilityStandards(),
      this.validatePerformanceEthics()
    ];

    const results = await Promise.allSettled(validations);
    const failures = results.filter(result => result.status === 'rejected');
    
    if (failures.length > 0) {
      throw new EthicalComplianceError('Animation system failed ethical validation', failures);
    }
  }

  /**
   * SACRED EASING SYSTEM
   * Cultural and spiritually appropriate animation curves
   */
  async loadSacredEasing() {
    // Sacred geometry inspired easing curves
    this.sacredEases.set('sacredEntrance', CustomEase.create(
      'sacredEntrance', 
      'M0,0 C0.14,0 0.262,0.198 0.34,0.33 0.434,0.494 0.52,0.72 0.61,0.84 0.722,0.994 0.84,1 1,1'
    ));

    this.sacredEases.set('prayerReveal', CustomEase.create(
      'prayerReveal',
      'M0,0 C0.11,0 0.222,0.074 0.306,0.17 0.41,0.29 0.502,0.52 0.6,0.66 0.724,0.844 0.84,0.95 1,1'
    ));

    this.sacredEases.set('legacyTransition', CustomEase.create(
      'legacyTransition',
      'M0,0 C0.08,0 0.154,0.112 0.22,0.22 0.302,0.358 0.38,0.58 0.46,0.72 0.554,0.888 0.68,0.96 1,1'
    ));

    this.sacredEases.set('dimensionalOrb', CustomEase.create(
      'dimensionalOrb',
      'M0,0 C0.12,0 0.24,0.12 0.32,0.24 0.41,0.38 0.5,0.62 0.6,0.76 0.72,0.94 0.86,0.98 1,1'
    ));

    // Cultural context easing for different regions
    this.sacredEases.set('africanRhythm', CustomEase.create(
      'africanRhythm',
      'M0,0 C0.1,0 0.22,0.15 0.3,0.3 0.38,0.45 0.5,0.7 0.6,0.8 0.72,0.92 0.85,0.97 1,1'
    ));
  }

  /**
   * DIMENSIONAL ANIMATION SYSTEM
   * 4D scroll integration and spatial animations
   */
  async initializeDimensionalSystems() {
    // 4D Scroll integration
    this.dimensionalContexts.set('4dScroll', {
      parallaxDepth: dimensionalConstants.PARALLAX_DEPTH_LEVELS,
      temporalLayers: dimensionalConstants.TEMPORAL_LAYERS,
      spatialMapping: dimensionalConstants.SPATIAL_COORDINATES
    });

    // Venture Orb animations
    this.dimensionalContexts.set('ventureOrb', {
      rotationSpeed: 0.002,
      hoverAmplitude: 0.1,
      selectionPulse: 0.8
    });

    // Spiritual particle system
    this.dimensionalContexts.set('spiritualParticles', {
      density: spiritualConfig.PARTICLE_DENSITY,
      flowPattern: spiritualConfig.SACRED_GEOMETRY,
      ethicalBoundaries: spiritualConfig.ANIMATION_BOUNDARIES
    });
  }

  /**
   * CORE ANIMATION METHODS
   * Enterprise-ready animation primitives
   */

  /**
   * Sacred Entrance Animation
   * Used for spiritual component reveals
   */
  sacredEntrance(element, options = {}) {
    const config = {
      duration: options.duration || 1.2,
      delay: options.delay || 0,
      ease: this.sacredEases.get('sacredEntrance'),
      spiritualContext: options.context || 'general',
      ...this.getEthicalAnimationOptions(options)
    };

    this.validateElementAccessibility(element);
    this.registerAnimation('sacredEntrance', element, config);

    return gsap.fromTo(element, 
      {
        opacity: 0,
        scale: 0.8,
        rotationY: -10,
        transformOrigin: 'center center'
      },
      {
        opacity: 1,
        scale: 1,
        rotationY: 0,
        duration: config.duration,
        delay: config.delay,
        ease: config.ease,
        onStart: () => this.onAnimationStart('sacredEntrance', element),
        onComplete: () => this.onAnimationComplete('sacredEntrance', element),
        ...this.getCulturalTiming(config.spiritualContext)
      }
    );
  }

  /**
   * Dimensional Scroll Animation
   * 4D parallax and depth effects
   */
  dimensionalScroll(element, scrollContext, options = {}) {
    const dimensionalConfig = this.dimensionalContexts.get('4dScroll');
    const config = {
      depth: options.depth || dimensionalConfig.parallaxDepth.medium,
      temporalLayer: options.temporalLayer || dimensionalConfig.temporalLayers.present,
      ...this.getEthicalAnimationOptions(options)
    };

    this.validateMotionSafety(element);
    this.registerAnimation('dimensionalScroll', element, config);

    return gsap.to(element, {
      y: () => this.calculateParallaxOffset(scrollContext, config.depth),
      rotationX: () => this.calculatePerspectiveRotation(scrollContext),
      scale: () => this.calculateDepthScale(scrollContext, config.depth),
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => this.onScrollUpdate(self, element, config)
      },
      ...this.getCulturalTiming(config.spiritualContext)
    });
  }

  /**
   * Venture Orb Animation System
   * 3D spatial navigation animations
   */
  ventureOrbAnimation(orbElement, ventureData, options = {}) {
    const orbConfig = this.dimensionalContexts.get('ventureOrb');
    const config = {
      hoverEffect: options.hoverEffect !== false,
      selectionPulse: options.selectionPulse !== false,
      spiritualAlignment: ventureData.spiritualAlignment,
      ...this.getEthicalAnimationOptions(options)
    };

    this.validateElementAccessibility(orbElement);
    this.registerAnimation('ventureOrb', orbElement, config);

    const timeline = gsap.timeline({
      onStart: () => this.onVentureOrbActivate(orbElement, ventureData),
      onComplete: () => this.onVentureOrbComplete(orbElement, ventureData)
    });

    // Base rotation
    timeline.to(orbElement, {
      rotationY: '+=360',
      duration: 120, // Slow, meditative rotation
      ease: 'none',
      repeat: -1
    }, 0);

    // Hover interactions
    if (config.hoverEffect) {
      this.setupOrbHoverEffects(orbElement, orbConfig, timeline);
    }

    // Selection states
    if (config.selectionPulse) {
      this.setupOrbSelectionEffects(orbElement, orbConfig, timeline);
    }

    return timeline;
  }

  /**
   * Spiritual Particle System
   * Animated particles following sacred geometry patterns
   */
  createSpiritualParticles(container, particleCount, options = {}) {
    const particleConfig = this.dimensionalContexts.get('spiritualParticles');
    const config = {
      count: particleCount || particleConfig.density.medium,
      pattern: options.pattern || particleConfig.flowPattern.fibonacci,
      speed: options.speed || 1,
      ...this.getEthicalAnimationOptions(options)
    };

    this.validatePerformanceImpact(config.count);
    const particles = this.generateParticles(container, config.count);
    this.registerAnimation('spiritualParticles', container, config);

    particles.forEach((particle, index) => {
      this.animateSpiritualParticle(particle, index, config);
    });

    return particles;
  }

  /**
   * Legacy Building Animation
   * Generational impact visualization
   */
  legacyBuildingAnimation(element, legacyData, options = {}) {
    const config = {
      duration: options.duration || 2.5,
      generationalLayers: legacyData.generations || 7,
      impactScale: legacyData.impactScale || 1,
      ...this.getEthicalAnimationOptions(options)
    };

    this.validateCulturalAppropriateness(legacyData.culturalContext);
    this.registerAnimation('legacyBuilding', element, config);

    return gsap.timeline({
      onStart: () => this.onLegacyAnimationStart(element, legacyData),
      onComplete: () => this.onLegacyAnimationComplete(element, legacyData)
    })
    .fromTo(element, 
      { scale: 0, opacity: 0 },
      { 
        scale: config.impactScale, 
        opacity: 1, 
        duration: config.duration * 0.6,
        ease: this.sacredEases.get('legacyTransition')
      }
    )
    .to(element, {
      rotationY: 360,
      duration: config.duration * 0.4,
      ease: 'power2.inOut'
    }, `-=${config.duration * 0.3}`);
  }

  /**
   * ETHICAL AND CULTURAL COMPLIANCE METHODS
   */

  getEthicalAnimationOptions(userOptions) {
    const ethicalDefaults = {
      respectReducedMotion: spiritualConfig.RESPECT_REDUCED_MOTION,
      culturalSensitivity: spiritualConfig.CULTURAL_SENSITIVITY_LEVEL,
      performancePriority: spiritualConfig.PERFORMANCE_ETHICS,
      accessibilityCompliance: spiritualConfig.ACCESSIBILITY_STANDARD
    };

    return { ...ethicalDefaults, ...userOptions };
  }

  validateMotionSafety(element) {
    if (!element || typeof element === 'string') {
      throw new SpiritualMotionError('Invalid element for animation');
    }

    // Check for reduced motion preference
    if (this.shouldReduceMotion()) {
      this.applyReducedMotionAlternative(element);
      return false;
    }

    return true;
  }

  validateElementAccessibility(element) {
    // Ensure animations don't break screen readers
    if (element.hasAttribute('aria-live')) {
      this.ensureAriaLiveIntegrity(element);
    }

    // Check for important semantic elements
    if (this.isCriticalSemanticElement(element)) {
      this.applyAccessibilitySafeAnimation(element);
    }
  }

  validatePerformanceImpact(complexity) {
    const performanceBudget = this.performanceMonitor.getAnimationBudget();
    if (complexity > performanceBudget.remaining) {
      throw new PerformanceEthicsError('Animation exceeds performance budget');
    }
  }

  validateCulturalAppropriateness(context) {
    const culturalRules = spiritualConfig.CULTURAL_ANIMATION_RULES;
    
    if (context && culturalRules[context]) {
      const rules = culturalRules[context];
      if (!this.checkCulturalCompliance(rules)) {
        throw new CulturalAppropriatenessError(`Animation violates cultural rules for ${context}`);
      }
    }
  }

  /**
   * PERFORMANCE MONITORING AND OPTIMIZATION
   */

  setupPerformanceMonitoring() {
    this.performanceMonitor = {
      activeAnimations: new Set(),
      frameRateHistory: [],
      memoryUsage: [],
      budget: {
        maxSimultaneous: 15,
        maxFrameRateImpact: 10, // ms
        maxMemoryIncrease: 50 // MB
      },

      getAnimationBudget() {
        return {
          remaining: this.budget.maxSimultaneous - this.activeAnimations.size,
          frameRateImpact: this.calculateFrameRateImpact(),
          memoryImpact: this.calculateMemoryImpact()
        };
      },

      trackAnimation(animation) {
        this.activeAnimations.add(animation);
        this.updatePerformanceMetrics();
      },

      releaseAnimation(animation) {
        this.activeAnimations.delete(animation);
      }
    };
  }

  /**
   * CULTURAL TIMING AND RHYTHM
   */

  getCulturalTiming(context) {
    const spiritualTiming = useSpiritualTiming();
    
    switch (context) {
      case 'prayer':
        return {
          duration: spiritualTiming.getPrayerTiming(),
          ease: this.sacredEases.get('prayerReveal')
        };
      
      case 'meditation':
        return {
          duration: spiritualTiming.getMeditationTiming(),
          ease: 'power2.inOut'
        };
      
      case 'celebration':
        return {
          duration: spiritualTiming.getCelebrationTiming(),
          ease: this.sacredEases.get('africanRhythm')
        };
      
      default:
        return {
          duration: spiritualTiming.getStandardTiming(),
          ease: this.sacredEases.get('sacredEntrance')
        };
    }
  }

  /**
   * ANIMATION LIFECYCLE MANAGEMENT
   */

  registerAnimation(type, element, config) {
    const animationId = `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    this.animationRegistry.set(animationId, {
      type,
      element,
      config,
      startTime: Date.now(),
      performanceImpact: this.estimatePerformanceImpact(config)
    });

    this.performanceMonitor.trackAnimation(animationId);
    return animationId;
  }

  unregisterAnimation(animationId) {
    this.animationRegistry.delete(animationId);
    this.performanceMonitor.releaseAnimation(animationId);
  }

  /**
   * ERROR HANDLING AND RECOVERY
   */

  handleAnimationError(error, context) {
    console.error('Spiritual Motion Error:', error, context);
    
    // Attempt graceful degradation
    if (error instanceof PerformanceEthicsError) {
      this.applyPerformanceFallback(context.element, context.config);
    } else if (error instanceof CulturalAppropriatenessError) {
      this.applyCulturallyNeutralAnimation(context.element);
    } else {
      this.applyBasicAnimation(context.element);
    }

    // Report to ethical monitoring system
    this.reportToEthicalMonitor(error, context);
  }

  /**
   * DESTRUCTION AND CLEANUP
   */

  destroy() {
    // Clean up all animations
    this.animationRegistry.forEach((animation, id) => {
      gsap.killTweensOf(animation.element);
      this.unregisterAnimation(id);
    });

    // Clear contexts and eases
    this.sacredEases.clear();
    this.dimensionalContexts.clear();
    this.ethicalBoundaries.clear();
    this.animationRegistry.clear();

    this.isInitialized = false;
    console.log('♻️ Spiritual Motion System Destroyed - Clean Exit');
  }
}

/**
 * ENTERPRISE ERROR CLASSES
 */

class SpiritualMotionError extends Error {
  constructor(message, context = {}) {
    super(`SpiritualMotion: ${message}`);
    this.name = 'SpiritualMotionError';
    this.context = context;
    this.timestamp = new Date().toISOString();
  }
}

class EthicalComplianceError extends SpiritualMotionError {
  constructor(message, failures = []) {
    super(`Ethical Compliance: ${message}`);
    this.name = 'EthicalComplianceError';
    this.failures = failures;
  }
}

class PerformanceEthicsError extends SpiritualMotionError {
  constructor(message) {
    super(`Performance Ethics: ${message}`);
    this.name = 'PerformanceEthicsError';
  }
}

class CulturalAppropriatenessError extends SpiritualMotionError {
  constructor(message) {
    super(`Cultural Appropriateness: ${message}`);
    this.name = 'CulturalAppropriatenessError';
  }
}

/**
 * ENTERPRISE EXPORTS
 */

// Singleton instance for enterprise use
let spiritualMotionInstance = null;

export function getSpiritualMotion() {
  if (!spiritualMotionInstance) {
    spiritualMotionInstance = new SpiritualMotion();
  }
  return spiritualMotionInstance;
}

// Direct method exports for tree-shaking
export const sacredEntrance = (element, options) => 
  getSpiritualMotion().sacredEntrance(element, options);

export const dimensionalScroll = (element, context, options) =>
  getSpiritualMotion().dimensionalScroll(element, context, options);

export const ventureOrb = (element, data, options) =>
  getSpiritualMotion().ventureOrbAnimation(element, data, options);

export const spiritualParticles = (container, count, options) =>
  getSpiritualMotion().createSpiritualParticles(container, count, options);

export const legacyBuilding = (element, data, options) =>
  getSpiritualMotion().legacyBuildingAnimation(element, data, options);

export const destroySpiritualMotion = () => {
  if (spiritualMotionInstance) {
    spiritualMotionInstance.destroy();
    spiritualMotionInstance = null;
  }
};

/**
 * DEFAULT EXPORT
 */
export default getSpiritualMotion();

// Performance monitoring hook for React integration
export const useSpiritualMotion = () => {
  const [motionSystem, setMotionSystem] = useState(null);

  useEffect(() => {
    const system = getSpiritualMotion();
    setMotionSystem(system);

    return () => {
      // Cleanup on component unmount
      system.cleanupContext();
    };
  }, []);

  return motionSystem;
};