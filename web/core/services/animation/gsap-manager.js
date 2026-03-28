/**
 * @file GSAP Animation Manager - Enterprise Spiritual Animation System
 * @description Advanced animation management with spiritual principles integration
 * @version 1.0.0
 * @module core/animation/gsap-manager
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { TextPlugin } from 'gsap/TextPlugin';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { CustomEase } from 'gsap/CustomEase';
import { spiritualTiming } from '../utils/spiritual-helpers';
import { ethicalValidation } from '../validation/ethical-validator';

// Spiritual Animation Constants
const SPIRITUAL_EASING = {
  FAITH: 'faith.ease',
  TRUTH: 'truth.ease', 
  DISCIPLINE: 'discipline.ease',
  SACRED: 'sacred.ease',
  LEGACY: 'legacy.ease'
};

const DIMENSIONAL_PRESETS = {
  SCROLL_4D: '4d-scroll',
  VENTURE_ORB: 'venture-orb',
  SACRED_REVEAL: 'sacred-reveal',
  LEGACY_BUILD: 'legacy-build',
  ETHICAL_TRANSITION: 'ethical-transition'
};

/**
 * @class GSAPManager
 * @description Enterprise animation manager with spiritual integration
 */
class GSAPManager {
  constructor() {
    this.isInitialized = false;
    this.animationRegistry = new Map();
    this.scrollTriggers = new Map();
    this.spiritualContexts = new Map();
    this.performanceMonitor = new PerformanceMonitor();
    this.ethicalValidator = new EthicalAnimationValidator();
    
    // Spiritual animation state
    this.spiritualState = {
      currentPillar: 'faith',
      animationDepth: 0,
      ethicalCompliance: true,
      culturalSensitivity: 'high'
    };
  }

  /**
   * @method initialize
   * @description Initialize GSAP with spiritual plugins and configurations
   * @returns {Promise<void>}
   */
  async initialize() {
    if (this.isInitialized) return;

    try {
      // Register GSAP plugins
      this.registerPlugins();
      
      // Create spiritual easing curves
      this.createSpiritualEasing();
      
      // Set global GSAP configurations
      this.configureGlobalSettings();
      
      // Initialize performance monitoring
      await this.performanceMonitor.initialize();
      
      // Validate ethical compliance
      await this.ethicalValidator.validateInitialization();
      
      this.isInitialized = true;
      console.log('🎭 GSAP Manager initialized with spiritual integration');
      
    } catch (error) {
      console.error('💫 Spiritual animation initialization failed:', error);
      throw new Error(`GSAP Spiritual Initialization Error: ${error.message}`);
    }
  }

  /**
   * @method registerPlugins
   * @description Register all GSAP plugins with spiritual enhancements
   */
  registerPlugins() {
    gsap.registerPlugin(
      ScrollTrigger,
      ScrollToPlugin,
      TextPlugin,
      MorphSVGPlugin,
      CustomEase
    );

    // Enhance plugins with spiritual capabilities
    this.enhanceScrollTrigger();
    this.enhanceMorphSVG();
  }

  /**
   * @method createSpiritualEasing
   * @description Create custom easing curves based on spiritual principles
   */
  createSpiritualEasing() {
    // Faith easing - smooth, trusting progression
    CustomEase.create(SPIRITUAL_EASING.FAITH, "0.25, 0.1, 0.25, 1.0");
    
    // Truth easing - direct, honest movement  
    CustomEase.create(SPIRITUAL_EASING.TRUTH, "0.4, 0.0, 0.2, 1.0");
    
    // Discipline easing - controlled, precise motion
    CustomEase.create(SPIRITUAL_EASING.DISCIPLINE, "0.0, 0.0, 0.2, 1.0");
    
    // Sacred easing - reverent, meaningful transitions
    CustomEase.create(SPIRITUAL_EASING.SACRED, "0.4, 0.0, 0.6, 1.0");
    
    // Legacy easing - enduring, generational flow
    CustomEase.create(SPIRITUAL_EASING.LEGACY, "0.2, 0.8, 0.2, 0.8");
  }

  /**
   * @method enhanceScrollTrigger
   * @description Add spiritual enhancements to ScrollTrigger
   */
  enhanceScrollTrigger() {
    const originalCreate = ScrollTrigger.create;
    
    ScrollTrigger.create = (config) => {
      // Add spiritual context to scroll triggers
      const enhancedConfig = {
        ...config,
        spiritualContext: {
          pillar: this.spiritualState.currentPillar,
          depth: this.spiritualState.animationDepth,
          ethicalScore: this.calculateEthicalScore(config)
        },
        onEnter: this.wrapSpiritualCallback(config.onEnter),
        onLeave: this.wrapSpiritualCallback(config.onLeave),
        onEnterBack: this.wrapSpiritualCallback(config.onEnterBack),
        onLeaveBack: this.wrapSpiritualCallback(config.onLeaveBack)
      };
      
      const trigger = originalCreate(enhancedConfig);
      this.scrollTriggers.set(trigger.id, trigger);
      
      return trigger;
    };
  }

  /**
   * @method enhanceMorphSVG
   * @description Add cultural and spiritual sensitivity to SVG morphing
   */
  enhanceMorphSVG() {
    const originalMorph = MorphSVGPlugin.morph;
    
    MorphSVGPlugin.morph = function(target, value, vars) {
      // Validate cultural appropriateness of SVG morphing
      if (!ethicalValidation.validateSVGMorph(target, value)) {
        console.warn('🚫 SVG morphing ethically restricted:', target);
        return Promise.resolve();
      }
      
      return originalMorph.call(this, target, value, vars);
    };
  }

  /**
   * @method configureGlobalSettings
   * @description Set global GSAP configurations for optimal performance
   */
  configureGlobalSettings() {
    gsap.config({
      nullTargetWarn: false,
      units: { lineHeight: "" }
    });

    // Optimize for spiritual performance
    gsap.ticker.lagSmoothing(1000, 16);
    gsap.ticker.add(() => this.performanceMonitor.update());
  }

  /**
   * @method createDimensionalScroll
   * @description Create 4D scroll animations with spiritual depth
   * @param {Object} config - Animation configuration
   * @returns {gsap.core.Timeline}
   */
  createDimensionalScroll(config) {
    const {
      element,
      depthLayers = [],
      temporalEffects = true,
      spiritualContext = 'faith'
    } = config;

    if (!this.ethicalValidator.validateDimensionalScroll(element)) {
      throw new Error('Ethical validation failed for dimensional scroll');
    }

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: element,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        spiritualContext: {
          type: 'dimensional-scroll',
          pillar: spiritualContext,
          depth: depthLayers.length
        }
      }
    });

    // Apply 4D depth effects
    depthLayers.forEach((layer, index) => {
      const depthFactor = (index + 1) * 0.3;
      
      timeline.to(layer.element, {
        y: `-=${50 * depthFactor}%`,
        rotation: 0.5 * depthFactor,
        scale: 1 - (0.1 * depthFactor),
        ease: SPIRITUAL_EASING.FAITH,
        spiritualDepth: depthFactor
      }, 0);
    });

    // Add temporal storytelling effects
    if (temporalEffects) {
      this.applyTemporalStorytelling(timeline, element);
    }

    this.registerAnimation('dimensional-scroll', timeline, element);
    return timeline;
  }

  /**
   * @method createVentureOrbAnimation
   * @description Create 3D venture orb navigation animations
   * @param {Object} config - Orb configuration
   * @returns {gsap.core.Timeline}
   */
  createVentureOrbAnimation(config) {
    const {
      orbElement,
      ventureData,
      interactionType = 'hover',
      spiritualTheme = 'legacy'
    } = config;

    const timeline = gsap.timeline({
      paused: true,
      spiritualContext: {
        type: 'venture-orb',
        ventureId: ventureData.id,
        theme: spiritualTheme
      }
    });

    // Orb entrance animation
    timeline.from(orbElement, {
      scale: 0,
      rotationY: 180,
      duration: 1.5,
      ease: SPIRITUAL_EASING.LEGACY,
      spiritualReveal: true
    });

    // Orb content reveal
    timeline.to(orbElement.querySelector('.venture-content'), {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: SPIRITUAL_EASING.TRUTH,
      stagger: 0.1
    }, "-=0.5");

    // Interactive states
    if (interactionType === 'hover') {
      this.addOrbHoverInteractions(orbElement, timeline);
    }

    this.registerAnimation('venture-orb', timeline, orbElement);
    return timeline;
  }

  /**
   * @method createSacredReveal
   * @description Create spiritually meaningful reveal animations
   * @param {Object} config - Reveal configuration
   * @returns {gsap.core.Timeline}
   */
  createSacredReveal(config) {
    const {
      target,
      revealType = 'text',
      spiritualSymbolism = true,
      culturalContext = 'universal'
    } = config;

    if (!this.ethicalValidator.validateSacredReveal(target, culturalContext)) {
      throw new Error('Cultural sensitivity validation failed for sacred reveal');
    }

    const timeline = gsap.timeline({
      spiritualContext: {
        type: 'sacred-reveal',
        revealType,
        culturalContext
      }
    });

    switch (revealType) {
      case 'text':
        timeline.from(target, {
          text: { value: "" },
          duration: 2,
          ease: SPIRITUAL_EASING.SACRED,
          spiritualReveal: true
        });
        break;
        
      case 'symbol':
        timeline.from(target, {
          scale: 0,
          rotation: 360,
          duration: 1.8,
          ease: SPIRITUAL_EASING.FAITH,
          spiritualSymbolism: true
        });
        break;
        
      case 'wisdom':
        this.applyWisdomReveal(timeline, target);
        break;
    }

    if (spiritualSymbolism) {
      this.addSpiritualSymbolism(timeline, target);
    }

    this.registerAnimation('sacred-reveal', timeline, target);
    return timeline;
  }

  /**
   * @method applyTemporalStorytelling
   * @description Apply time-based narrative effects to animations
   * @param {gsap.core.Timeline} timeline - Timeline to enhance
   * @param {HTMLElement} element - Target element
   */
  applyTemporalStorytelling(timeline, element) {
    const timeMarkers = element.querySelectorAll('.time-marker');
    
    timeMarkers.forEach((marker, index) => {
      timeline.to(marker, {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: SPIRITUAL_EASING.TRUTH,
        spiritualTiming: spiritualTiming.calculateTemporalOffset(index)
      }, `marker-${index}`);
    });
  }

  /**
   * @method applyWisdomReveal
   * @description Apply wisdom transmission animation patterns
   * @param {gsap.core.Timeline} timeline - Timeline to enhance
   * @param {HTMLElement} element - Target element
   */
  applyWisdomReveal(timeline, element) {
    const wisdomLines = element.querySelectorAll('.wisdom-line');
    
    wisdomLines.forEach((line, index) => {
      timeline.from(line, {
        x: -100,
        opacity: 0,
        duration: 0.6,
        ease: SPIRITUAL_EASING.LEGACY,
        delay: index * 0.2,
        spiritualWisdom: true
      }, `wisdom-${index}`);
    });
  }

  /**
   * @method addSpiritualSymbolism
   * @description Add spiritual symbolism to animations
   * @param {gsap.core.Timeline} timeline - Timeline to enhance
   * @param {HTMLElement} element - Target element
   */
  addSpiritualSymbolism(timeline, element) {
    const symbols = element.querySelectorAll('.spiritual-symbol');
    
    symbols.forEach(symbol => {
      timeline.to(symbol, {
        rotation: 360,
        scale: 1.2,
        duration: 1,
        ease: SPIRITUAL_EASING.SACRED,
        repeat: 1,
        yoyo: true,
        spiritualSymbolism: true
      }, "symbolism");
    });
  }

  /**
   * @method addOrbHoverInteractions
   * @description Add hover interactions for venture orbs
   * @param {HTMLElement} orbElement - Orb element
   * @param {gsap.core.Timeline} timeline - Base timeline
   */
  addOrbHoverInteractions(orbElement, timeline) {
    const hoverTimeline = gsap.timeline({ paused: true });
    
    hoverTimeline.to(orbElement, {
      scale: 1.1,
      y: -10,
      duration: 0.3,
      ease: SPIRITUAL_EASING.FAITH
    });

    orbElement.addEventListener('mouseenter', () => {
      if (this.spiritualState.ethicalCompliance) {
        hoverTimeline.play();
      }
    });

    orbElement.addEventListener('mouseleave', () => {
      hoverTimeline.reverse();
    });
  }

  /**
   * @method wrapSpiritualCallback
   * @description Wrap callbacks with spiritual context and validation
   * @param {Function} callback - Original callback
   * @returns {Function} - Wrapped callback
   */
  wrapSpiritualCallback(callback) {
    return function(...args) {
      if (!this.spiritualState.ethicalCompliance) return;
      
      // Add spiritual timing
      spiritualTiming.recordAnimationEvent();
      
      if (typeof callback === 'function') {
        callback.apply(this, args);
      }
    }.bind(this);
  }

  /**
   * @method calculateEthicalScore
   * @description Calculate ethical score for animation configuration
   * @param {Object} config - Animation config
   * @returns {number} - Ethical score (0-100)
   */
  calculateEthicalScore(config) {
    let score = 100;
    
    // Deduct for potentially problematic configurations
    if (config.duration > 5) score -= 10; // Too long
    if (config.repeat === -1) score -= 15; // Infinite loops
    if (config.yoyo && config.repeat > 3) score -= 5; // Excessive yoyo
    
    return Math.max(0, score);
  }

  /**
   * @method registerAnimation
   * @description Register animation for management and cleanup
   * @param {string} type - Animation type
   * @param {gsap.core.Timeline} timeline - Animation timeline
   * @param {HTMLElement} element - Target element
   */
  registerAnimation(type, timeline, element) {
    const animationId = `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    this.animationRegistry.set(animationId, {
      timeline,
      element,
      type,
      createdAt: new Date(),
      spiritualContext: this.spiritualState
    });

    // Auto-cleanup after reasonable time for performance
    setTimeout(() => {
      if (this.animationRegistry.has(animationId)) {
        this.cleanupAnimation(animationId);
      }
    }, 300000); // 5 minutes
  }

  /**
   * @method cleanupAnimation
   * @description Clean up animation resources
   * @param {string} animationId - Animation ID
   */
  cleanupAnimation(animationId) {
    const animation = this.animationRegistry.get(animationId);
    
    if (animation) {
      animation.timeline.kill();
      this.animationRegistry.delete(animationId);
    }
  }

  /**
   * @method destroy
   * @description Clean up all animations and resources
   */
  destroy() {
    // Kill all registered animations
    this.animationRegistry.forEach((animation, id) => {
      this.cleanupAnimation(id);
    });

    // Kill all scroll triggers
    ScrollTrigger.getAll().forEach(trigger => {
      trigger.kill();
    });

    this.scrollTriggers.clear();
    this.animationRegistry.clear();
    this.spiritualContexts.clear();

    this.isInitialized = false;
    console.log('🧹 GSAP Manager destroyed');
  }

  /**
   * @method getPerformanceMetrics
   * @description Get animation performance metrics
   * @returns {Object} Performance metrics
   */
  getPerformanceMetrics() {
    return this.performanceMonitor.getMetrics();
  }

  /**
   * @method setSpiritualContext
   * @description Set spiritual context for animations
   * @param {string} pillar - Spiritual pillar
   * @param {number} depth - Animation depth
   */
  setSpiritualContext(pillar, depth = 0) {
    this.spiritualState.currentPillar = pillar;
    this.spiritualState.animationDepth = depth;
    this.spiritualState.ethicalCompliance = this.ethicalValidator.validateContext(pillar, depth);
  }
}

/**
 * @class PerformanceMonitor
 * @description Monitor animation performance with spiritual considerations
 */
class PerformanceMonitor {
  constructor() {
    this.metrics = {
      totalAnimations: 0,
      activeAnimations: 0,
      averageDuration: 0,
      spiritualEvents: 0,
      performanceScore: 100
    };
    
    this.frameCount = 0;
    this.lastFrameTime = performance.now();
  }

  async initialize() {
    // Set up performance monitoring
    this.monitorFrameRate();
  }

  monitorFrameRate() {
    const checkFrameRate = () => {
      const now = performance.now();
      const delta = now - this.lastFrameTime;
      
      this.frameCount++;
      
      if (this.frameCount >= 10) {
        const fps = (this.frameCount * 1000) / delta;
        this.metrics.performanceScore = Math.min(100, (fps / 60) * 100);
        
        this.frameCount = 0;
        this.lastFrameTime = now;
      }
      
      requestAnimationFrame(checkFrameRate);
    };
    
    checkFrameRate();
  }

  update() {
    this.metrics.activeAnimations = gsap.getTweensOf("body").length;
    this.metrics.totalAnimations++;
    this.metrics.spiritualEvents++;
  }

  getMetrics() {
    return { ...this.metrics };
  }
}

/**
 * @class EthicalAnimationValidator
 * @description Validate animations for ethical and cultural compliance
 */
class EthicalAnimationValidator {
  constructor() {
    this.culturalGuidelines = {
      restrictedSymbols: ['swastika', 'evil-eye', 'other-sensitive-symbols'],
      allowedDurations: { max: 10, min: 0.1 },
      culturalSensitivityLevels: ['high', 'medium', 'low']
    };
  }

  async validateInitialization() {
    // Validate that GSAP is properly configured for spiritual use
    if (!gsap) {
      throw new Error('GSAP not available for spiritual animation');
    }
    
    return true;
  }

  validateDimensionalScroll(element) {
    // Validate that dimensional scroll doesn't cause motion sickness
    const hasMotionSicknessWarning = element.hasAttribute('data-motion-warning');
    
    if (!hasMotionSicknessWarning) {
      console.warn('🚫 Dimensional scroll requires motion sickness warning');
      return false;
    }
    
    return true;
  }

  validateSacredReveal(element, culturalContext) {
    // Validate cultural sensitivity for sacred reveals
    if (culturalContext === 'specific' && !element.hasAttribute('data-cultural-context')) {
      console.warn('🚫 Sacred reveal requires cultural context attribution');
      return false;
    }
    
    return true;
  }

  validateSVGMorph(target, value) {
    // Validate that SVG morphing doesn't create culturally insensitive shapes
    const sensitiveShapes = this.culturalGuidelines.restrictedSymbols;
    
    return !sensitiveShapes.some(symbol => 
      target.id.includes(symbol) || value.includes(symbol)
    );
  }

  validateContext(pillar, depth) {
    // Validate spiritual context is appropriate
    const validPillars = ['faith', 'truth', 'discipline'];
    
    if (!validPillars.includes(pillar)) {
      console.warn(`🚫 Invalid spiritual pillar: ${pillar}`);
      return false;
    }
    
    if (depth > 10) {
      console.warn('🚫 Animation depth too deep for spiritual harmony');
      return false;
    }
    
    return true;
  }
}

// Create and export singleton instance
const gsapManager = new GSAPManager();

export { 
  gsapManager, 
  GSAPManager, 
  SPIRITUAL_EASING, 
  DIMENSIONAL_PRESETS 
};

export default gsapManager;