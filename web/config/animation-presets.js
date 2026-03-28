/**
 * @file Enterprise Animation Presets System
 * @description Spiritual technology animation system with dimensional UX integration
 * @version 1.0.0
 * @module AnimationPresets
 */

// Sacred animation constants aligned with spiritual principles
const SACRED_ANIMATION_CONSTANTS = {
  // Spiritual timing principles (Fibonacci sequence based)
  TIMING: {
    SOULFUL_ENTER: 0.8,    // Golden ratio inspired
    ETHICAL_TRANSITION: 0.5, // Balanced timing
    LEGACY_DURATION: 1.618, // Divine proportion
    QUICK_ACTION: 0.3,      // Responsive but mindful
    CONTEMPLATIVE: 2.0,     // Time for reflection
  },
  
  // Easing curves with spiritual significance
  EASING: {
    SACRED_REVEAL: [0.25, 0.46, 0.45, 0.94],    // Gentle ascension
    SPIRITUAL_FLOW: [0.4, 0.0, 0.2, 1.0],       // Natural progression
    ETHICAL_MOTION: [0.55, 0.085, 0.68, 0.53],  // Considered movement
    LEGACY_TRANSITION: [0.215, 0.61, 0.355, 1.0], // Timeless flow
    DIMENSIONAL_SHIFT: [0.77, 0, 0.175, 1.0],   // Multi-plane movement
  },
  
  // Stagger delays for harmonious sequences
  STAGGER: {
    VENTURE_ECOSYSTEM: 0.1,    // Connected but distinct
    PORTFOLIO_ITEMS: 0.08,     // Organized rhythm
    SPIRITUAL_PILLARS: 0.15,   // Significant separation
    DIMENSIONAL_LAYERS: 0.06,  // Smooth depth progression
  }
};

/**
 * 4D Scroll Animation System
 * Aligned with Dimensional UX features
 */
export const DIMENSIONAL_SCROLL_PRESETS = {
  // Time-Based Parallax System
  TIME_PARALLAX: {
    duration: SACRED_ANIMATION_CONSTANTS.TIMING.LEGACY_DURATION,
    ease: SACRED_ANIMATION_CONSTANTS.EASING.DIMENSIONAL_SHIFT,
    layers: {
      BACKGROUND: { speed: 0.3, depth: 100 },
      MIDGROUND: { speed: 0.6, depth: 50 },
      FOREGROUND: { speed: 1.0, depth: 0 },
      INTERACTIVE: { speed: 1.2, depth: -20 }
    }
  },

  // Depth Perception Engine
  DEPTH_PERCEPTION: {
    enter: {
      duration: 1.2,
      ease: "power3.out",
      y: 100,
      opacity: 0,
      rotationX: 5,
      transformPerspective: 1000
    },
    exit: {
      duration: 0.8,
      ease: "power3.in",
      y: -100,
      opacity: 0,
      rotationX: -5
    }
  },

  // Magnetic Scroll Effects
  MAGNETIC_SCROLL: {
    attraction: 0.2,
    resistance: 0.8,
    threshold: 50,
    power: 1.5,
    maxDistance: 200
  },

  // Context-Aware Transitions
  CONTEXT_TRANSITIONS: {
    VENTURE_TO_PORTFOLIO: {
      duration: SACRED_ANIMATION_CONSTANTS.TIMING.SOULFUL_ENTER,
      ease: SACRED_ANIMATION_CONSTANTS.EASING.SPIRITUAL_FLOW,
      morph: true,
      sharedAxis: true
    },
    STUDIO_TO_SHOWCASE: {
      duration: 1.0,
      ease: "power2.inOut",
      scale: true,
      fade: true
    }
  }
};

/**
 * Spiritual Component Animations
 * Aligned with Spiritual Core features
 */
export const SPIRITUAL_COMPONENT_PRESETS = {
  // Sacred Validation System Animations
  SACRED_VALIDATION: {
    ethicalScan: {
      duration: 1.5,
      ease: "power2.out",
      scale: 1.1,
      glow: true,
      colorShift: "#4ADE80"
    },
    spiritualCompliance: {
      duration: 2.0,
      ease: SACRED_ANIMATION_CONSTANTS.EASING.LEGACY_TRANSITION,
      ripple: true,
      harmonic: true
    }
  },

  // Three Pillars Integration
  THREE_PILLARS: {
    truth: {
      reveal: {
        duration: 1.0,
        ease: "power3.out",
        x: -100,
        opacity: 0,
        stagger: 0.2
      },
      emphasis: {
        duration: 0.6,
        ease: "elastic.out(1, 0.8)",
        scale: 1.05,
        yoyo: true
      }
    },
    discipline: {
      reveal: {
        duration: 1.0,
        ease: "power3.out",
        y: 100,
        opacity: 0,
        stagger: 0.2
      },
      strength: {
        duration: 0.8,
        ease: "power2.inOut",
        borderGlow: true,
        pulse: true
      }
    },
    faith: {
      reveal: {
        duration: 1.0,
        ease: "power3.out",
        x: 100,
        opacity: 0,
        stagger: 0.2
      },
    inspiration: {
        duration: 1.2,
        ease: SACRED_ANIMATION_CONSTANTS.EASING.SACRED_REVEAL,
        glow: true,
        float: true
      }
    }
  },

  // Legacy Building Animations
  LEGACY_SYSTEM: {
    generationalReveal: {
      duration: 2.0,
      ease: SACRED_ANIMATION_CONSTANTS.EASING.LEGACY_TRANSITION,
      timeline: true,
      cascade: true
    },
    impactProjection: {
      duration: 1.5,
      ease: "power4.out",
      scaleFrom: 0,
      opacityFrom: 0,
      stagger: 0.1
    }
  }
};

/**
 * AI Branding Studio Animations
 * Aligned with Logo Generation and Color Harmony features
 */
export const AI_BRANDING_PRESETS = {
  // Logo Generation Suite
  LOGO_STUDIO: {
    ethicalGeneration: {
      duration: 2.5,
      ease: SACRED_ANIMATION_CONSTANTS.EASING.SPIRITUAL_FLOW,
      construction: true,
      spiritualReveal: true
    },
    realTimeCustomization: {
      duration: 0.3,
      ease: "power2.out",
      smooth: true,
      immediateFeedback: true
    },
    spiritualComplianceCheck: {
      duration: 1.2,
      ease: "power3.inOut",
      validationPulse: true,
      ethicalGlow: true
    }
  },

  // Color Harmony Engine
  COLOR_HARMONY: {
    paletteGeneration: {
      duration: 1.8,
      ease: SACRED_ANIMATION_CONSTANTS.EASING.SACRED_REVEAL,
      colorFlow: true,
      harmonicTransition: true
    },
    spiritualColorMeanings: {
      duration: 1.0,
      ease: "power2.inOut",
      meaningReveal: true,
      culturalContext: true
    },
    accessibilityContrast: {
      duration: 0.5,
      ease: "power1.out",
      quickToggle: true,
      complianceFlash: true
    }
  },

  // Mockup Generator Animations
  MOCKUP_SYSTEM: {
    templateSelection: {
      duration: 0.6,
      ease: "power2.out",
      lift: true,
      focus: true
    },
    smartPlacement: {
      duration: 0.8,
      ease: "power3.out",
      intelligentPositioning: true,
      contextAware: true
    },
    threeDVisualization: {
      duration: 1.5,
      ease: SACRED_ANIMATION_CONSTANTS.EASING.DIMENSIONAL_SHIFT,
      depthRotation: true,
      spatialMovement: true
    }
  }
};

/**
 * Venture Ecosystem Animations
 * Aligned with 10-Venture Portfolio Management
 */
export const VENTURE_ECOSYSTEM_PRESETS = {
  // Venture Orb Navigation
  VENTURE_ORB: {
    orbitalMovement: {
      duration: 1.2,
      ease: "power3.inOut",
      circular: true,
      gravitational: true
    },
    ventureSelection: {
      duration: 0.8,
      ease: "elastic.out(1, 0.8)",
      scale: 1.2,
      emphasis: true,
      connectionLines: true
    },
    ecosystemMapping: {
      duration: 1.5,
      ease: SACRED_ANIMATION_CONSTANTS.EASING.SPIRITUAL_FLOW,
      networkReveal: true,
      relationshipLines: true
    }
  },

  // Portfolio Showcase System
  PORTFOLIO_SHOWCASE: {
    projectReveal: {
      duration: 0.7,
      ease: "power3.out",
      y: 50,
      opacity: 0,
      stagger: SACRED_ANIMATION_CONSTANTS.STAGGER.PORTFOLIO_ITEMS
    },
    caseStudyTransition: {
      duration: 1.0,
      ease: "power2.inOut",
      modalScale: true,
      backgroundDim: true
    },
    interactiveGallery: {
      duration: 0.5,
      ease: "power2.out",
      hoverLift: true,
      focusZoom: true
    }
  },

  // Cross-Venture Synergy
  SYNERGY_ANIMATIONS: {
    resourceSharing: {
      duration: 1.0,
      ease: "power3.out",
      flowBetween: true,
      connectionHighlight: true
    },
    growthProjection: {
      duration: 2.0,
      ease: SACRED_ANIMATION_CONSTANTS.EASING.LEGACY_TRANSITION,
      expansion: true,
      futurePath: true
    }
  }
};

/**
 * Analytics & Intelligence Animations
 * Aligned with Spiritual Analytics Dashboard
 */
export const ANALYTICS_PRESETS = {
  // Spiritual Analytics Dashboard
  SPIRITUAL_ANALYTICS: {
    metricReveal: {
      duration: 1.0,
      ease: "power3.out",
      countUp: true,
      progressiveReveal: true
    },
    ethicalROI: {
      duration: 1.5,
      ease: SACRED_ANIMATION_CONSTANTS.EASING.ETHICAL_MOTION,
      valueGrowth: true,
      impactVisualization: true
    },
    legacyGrowth: {
      duration: 2.0,
      ease: SACRED_ANIMATION_CONSTANTS.EASING.LEGACY_TRANSITION,
      timelineExpansion: true,
      generationalProjection: true
    }
  },

  // AI-Powered Insights
  AI_INSIGHTS: {
    predictiveReveal: {
      duration: 1.8,
      ease: "power4.out",
      futurePath: true,
      probabilityWaves: true
    },
    patternRecognition: {
      duration: 1.2,
      ease: "power3.inOut",
      connectionLines: true,
      clusterFormation: true
    },
    recommendationEngine: {
      duration: 0.8,
      ease: "power2.out",
      smartSuggestion: true,
      contextualHighlight: true
    }
  }
};

/**
 * Mobile & Cross-Platform Animations
 * Aligned with Responsive Design features
 */
export const MOBILE_PRESETS = {
  // Touch-Optimized Interface
  TOCH_INTERACTIONS: {
    gestureResponse: {
      duration: 0.3,
      ease: "power2.out",
      immediate: true,
      tactile: true
    },
    swipeTransitions: {
      duration: 0.5,
      ease: "power2.inOut",
      directional: true,
      momentum: true
    },
    hapticFeedback: {
      duration: 0.1,
      ease: "power1.out",
      microInteraction: true,
      physicalResponse: true
    }
  },

  // Progressive Web App
  PWA_ANIMATIONS: {
    offlineIndicator: {
      duration: 0.5,
      ease: "power2.out",
      statusPulse: true,
      connectivityFlow: true
    },
    installPrompt: {
      duration: 0.8,
      ease: "power3.out",
      slideUp: true,
      attentionGrab: true
    }
  }
};

/**
 * Utility Functions for Animation Management
 */
export const AnimationUtils = {
  /**
   * Create staggered animation timeline
   */
  createStaggerTimeline(elements, preset, staggerAmount = 0.1) {
    return gsap.timeline().staggerTo(elements, preset.duration, {
      ...preset,
      stagger: staggerAmount
    }, "start");
  },

  /**
   * Apply spiritual easing to animation
   */
  applySpiritualEasing(animation, easingType = "SPIRITUAL_FLOW") {
    const easeConfig = SACRED_ANIMATION_CONSTANTS.EASING[easingType];
    return animation.ease(easeConfig);
  },

  /**
   * Create dimensional depth animation
   */
  createDepthAnimation(element, depthLevel) {
    const depthConfig = DIMENSIONAL_SCROLL_PRESETS.TIME_PARALLAX.layers[depthLevel];
    return gsap.to(element, {
      duration: 1.0,
      y: depthConfig.depth,
      ease: "power2.out",
      transformPerspective: 1000
    });
  },

  /**
   * Validate animation against ethical guidelines
   */
  validateEthicalAnimation(animationConfig) {
    const ethicalRules = {
      maxDuration: 3.0, // seconds - respect user time
      maxComplexity: 5, // simultaneous properties
      performanceThreshold: 60, // fps
      accessibility: true // no rapid flashing
    };

    return {
      isValid: animationConfig.duration <= ethicalRules.maxDuration,
      warnings: [],
      recommendations: []
    };
  }
};

/**
 * Animation Performance Optimizations
 */
export const PERFORMANCE_OPTIMIZATIONS = {
  WILL_CHANGE_PROPERTIES: {
    TRANSFORM: 'transform, opacity',
    SCROLL: 'transform',
    FILTER: 'filter',
    COMPOSITE: 'transform, opacity'
  },

  HARDWARE_ACCELERATION: {
    translateZ: 'translateZ(0)',
    willChange: 'transform',
    backfaceVisibility: 'hidden'
  },

  REDUCED_MOTION: {
    duration: 0.1,
    ease: 'power1.out',
    disable3D: true,
    simplify: true
  }
};

/**
 * Export master configuration
 */
export default {
  DIMENSIONAL_SCROLL_PRESETS,
  SPIRITUAL_COMPONENT_PRESETS,
  AI_BRANDING_PRESETS,
  VENTURE_ECOSYSTEM_PRESETS,
  ANALYTICS_PRESETS,
  MOBILE_PRESETS,
  SACRED_ANIMATION_CONSTANTS,
  AnimationUtils,
  PERFORMANCE_OPTIMIZATIONS
};