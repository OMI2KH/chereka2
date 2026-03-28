// Chereka Platform - Enterprise Animation Presets System
// Spiritual Technology Animation Framework
// Version: 3.1.0 | Compliance: Sacred Animation Ethics

/**
 * ENTERPRISE ANIMATION PRESETS SYSTEM
 * Aligned with 498 Feature Inventory
 * Spiritual Architecture Compliant
 * Performance Optimized for Production
 */

// =============================================
// IMPORTS & DEPENDENCIES
// =============================================

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { spiritualTiming } from './spiritual-timing';
import { ethicalConstants } from './ethical-constants';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, CustomEase);

// =============================================
// SACRED ANIMATION CONSTANTS
// =============================================

export const SACRED_ANIMATION_CONSTANTS = {
  // Spiritual Timing Principles
  TIMING: {
    PRAYER_RHYTHM: 1.618, // Golden ratio timing
    MEDITATION_PACE: 2.5,
    CELEBRATION_ENERGY: 0.8,
    CONTEMPLATION_SLOW: 3.2,
    UNIVERSAL_HARMONY: 1.0
  },

  // Ethical Motion Boundaries
  BOUNDARIES: {
    MAX_DURATION: 5.0, // Respect user attention
    MIN_DURATION: 0.1, // Perceived responsiveness
    REDUCED_MOTION_FACTOR: 0.3,
    PERFORMANCE_THRESHOLD: 60 // 60fps target
  },

  // Cultural Animation Patterns
  CULTURAL_PATTERNS: {
    ETHIOPIAN_RHYTHM: 'power2.inOut',
    AFRICAN_HARMONY: 'sine.inOut', 
    GLOBAL_UNITY: 'expo.scale'
  }
};

// =============================================
// DIMENSIONAL SCROLL ANIMATION PRESETS
// =============================================

export const DIMENSIONAL_SCROLL_PRESETS = {
  // 4D Scroll System Animations
  FOUR_D_SCROLL: {
    parallaxDepth: (depth = 3) => ({
      ease: 'power1.out',
      yPercent: -50 * depth,
      scrollTrigger: {
        scrub: 1,
        start: 'top bottom',
        end: 'bottom top'
      }
    }),

    temporalStorytelling: (element, timeline) => ({
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
        markers: process.env.NODE_ENV === 'development'
      },
      timeline: timeline,
      ease: SACRED_ANIMATION_CONSTANTS.CULTURAL_PATTERNS.ETHIOPIAN_RHYTHM
    }),

    multiLayeredNavigation: {
      enter: {
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.1,
        y: 100,
        opacity: 0
      },
      exit: {
        duration: 0.8,
        ease: 'power2.in',
        y: -50,
        opacity: 0
      }
    }
  },

  // 3D Spatial Interface Animations
  THREE_D_SPATIAL: {
    ventureOrbNavigation: (orbElement) => ({
      rotation: {
        x: '+=0.3',
        y: '+=0.5',
        z: '+=0.1',
        duration: 4,
        repeat: -1,
        ease: 'sine.inOut'
      },
      hover: {
        scale: 1.2,
        duration: 0.6,
        ease: 'back.out(1.7)'
      },
      click: {
        scale: 0.9,
        duration: 0.2,
        ease: 'power2.inOut'
      }
    }),

    holographicProjections: {
      entrance: {
        scale: 0,
        rotationY: 180,
        duration: 1.5,
        ease: 'back.out(1.5)',
        opacity: 1
      },
      exit: {
        scale: 0,
        rotationY: -180,
        duration: 1,
        ease: 'power2.in'
      }
    },

    spatialContentMapping: (depth) => ({
      transformPerspective: 1000,
      z: depth * 100,
      rotationY: depth * 5,
      duration: 1.8,
      ease: 'power2.out'
    })
  },

  // 2D Enhanced Experience Animations
  TWO_D_ENHANCED: {
    magneticScrolling: {
      attraction: 0.2,
      resistance: 0.8,
      duration: 0.6,
      ease: 'power2.out'
    },

    gestureBasedControls: {
      swipe: {
        x: 100,
        duration: 0.3,
        ease: 'power2.out'
      },
      pinch: {
        scale: 1.5,
        duration: 0.4,
        ease: 'back.out(1.7)'
      },
      rotate: {
        rotation: 360,
        duration: 0.8,
        ease: 'power2.inOut'
      }
    },

    advancedParallaxEffects: (layers = []) => ({
      layers: layers.map((layer, index) => ({
        y: `-=${20 * (index + 1)}%`,
        ease: 'none',
        scrollTrigger: {
          scrub: 1.5,
          start: 'top bottom',
          end: 'bottom top'
        }
      }))
    })
  }
};

// =============================================
// SPIRITUAL CORE ANIMATION PRESETS
// =============================================

export const SPIRITUAL_CORE_PRESETS = {
  // Sacred Validation System Animations
  SACRED_VALIDATION: {
    ethicalContentScan: {
      scanning: {
        scaleX: 0,
        duration: 2,
        ease: 'power2.inOut',
        repeat: -1,
        yoyo: true
      },
      valid: {
        scale: 1.2,
        backgroundColor: '#10B981',
        duration: 0.5,
        ease: 'back.out(1.7)'
      },
      invalid: {
        shake: {
          x: [0, -10, 10, -10, 10, 0],
          duration: 0.6,
          ease: 'power2.out'
        },
        highlight: {
          backgroundColor: '#EF4444',
          duration: 0.3
        }
      }
    },

    spiritualMessageReveal: {
      wordByWord: {
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out'
      },
      sacredReveal: {
        clipPath: 'inset(0 100% 0 0)',
        duration: 1.5,
        ease: 'power2.inOut',
        stagger: 0.2
      }
    }
  },

  // Three Pillars Integration Animations
  THREE_PILLARS: {
    faithPillar: {
      glow: {
        boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)',
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      }
    },

    disciplinePillar: {
      steadyPulse: {
        scale: 1.05,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
      }
    },

    truthPillar: {
      clarityReveal: {
        opacity: 0,
        scale: 0.8,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.15
      }
    }
  },

  // Legacy Building System Animations
  LEGACY_BUILDING: {
    generationalValueReveal: (timeline) => ({
      duration: 2.5,
      ease: 'power2.inOut',
      stagger: {
        each: 0.3,
        from: 'start'
      },
      onComplete: () => timeline.play()
    }),

    wisdomTransmission: {
      ancientToModern: {
        x: -100,
        opacity: 0,
        duration: 1.8,
        ease: 'power2.out',
        stagger: 0.2
      },
      modernToFuture: {
        x: 100,
        opacity: 0,
        duration: 1.8,
        ease: 'power2.out',
        stagger: 0.2
      }
    }
  }
};

// =============================================
// AI BRANDING STUDIO ANIMATION PRESETS
// =============================================

export const AI_BRANDING_PRESETS = {
  // Logo Generation Suite Animations
  LOGO_GENERATION: {
    spiritualSymbolismCreation: {
      draw: {
        strokeDashoffset: 0,
        duration: 2,
        ease: 'power2.inOut'
      },
      reveal: {
        scale: 0,
        rotation: 180,
        duration: 1.5,
        ease: 'back.out(1.7)'
      }
    },

    realTimeLogoEditing: {
      morph: {
        duration: 0.8,
        ease: 'power2.inOut'
      },
      colorTransition: {
        duration: 0.5,
        ease: 'power2.out'
      },
      layoutAdjustment: {
        duration: 0.6,
        ease: 'expo.out'
      }
    }
  },

  // Color Harmony Engine Animations
  COLOR_HARMONY: {
    paletteGeneration: {
      colorSwatchEntrance: (index) => ({
        scale: 0,
        rotation: 45,
        duration: 0.6,
        delay: index * 0.1,
        ease: 'back.out(1.5)'
      }),
      harmonyReveal: {
        backgroundColor: '#000000',
        duration: 1.2,
        ease: 'power2.inOut'
      }
    },

    culturalContextTransition: {
      smoothShift: {
        x: 50,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
        stagger: 0.15
      }
    }
  },

  // Mockup Generator Animations
  MOCKUP_GENERATION: {
    templateSelection: {
      hover: {
        scale: 1.05,
        y: -5,
        duration: 0.4,
        ease: 'power2.out'
      },
      select: {
        scale: 0.95,
        duration: 0.2,
        ease: 'power2.inOut'
      }
    },

    smartMockupPreview: {
      deviceRotation: {
        rotationY: 180,
        duration: 1.5,
        ease: 'power2.inOut'
      },
      contentPlacement: {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out'
      }
    }
  }
};

// =============================================
// VENTURE ECOSYSTEM ANIMATION PRESETS
// =============================================

export const VENTURE_ECOSYSTEM_PRESETS = {
  // 10-Venture Portfolio Animations
  PORTFOLIO_MANAGEMENT: {
    ventureOrbNavigation: {
      orbit: (radius, speed) => ({
        rotation: 360,
        duration: speed,
        repeat: -1,
        ease: 'none',
        transformOrigin: `50% 50% ${radius}px`
      }),
      selection: {
        scale: 1.3,
        glow: {
          boxShadow: '0 0 30px rgba(139, 92, 246, 0.7)',
          duration: 0.6
        }
      }
    },

    synergyVisualization: {
      connectionLines: {
        scaleX: 0,
        duration: 1.2,
        ease: 'power2.out',
        stagger: 0.1
      },
      energyFlow: {
        opacity: 0.7,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      }
    }
  },

  // Portfolio Showcase System Animations
  PORTFOLIO_SHOWCASE: {
    projectReveal: {
      gridEntrance: (index) => ({
        y: 100,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.05,
        ease: 'power2.out'
      }),
      modalOpening: {
        scale: 0.8,
        opacity: 0,
        duration: 0.5,
        ease: 'back.out(1.7)'
      }
    },

    caseStudyPresentation: {
      challengeReveal: {
        x: -50,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
      },
      solutionShowcase: {
        x: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
      },
      resultsCelebration: {
        scale: 0,
        rotation: 180,
        duration: 1,
        ease: 'back.out(1.7)'
      }
    }
  }
};

// =============================================
// PERFORMANCE & ACCESSIBILITY PRESETS
// =============================================

export const PERFORMANCE_PRESETS = {
  // Reduced Motion Support
  REDUCED_MOTION: {
    fadeOnly: {
      opacity: 0,
      duration: 0.5,
      ease: 'power2.out'
    },
    instant: {
      duration: 0.1,
      ease: 'none'
    },
    disabled: {
      duration: 0,
      immediateRender: true
    }
  },

  // High Performance Optimizations
  OPTIMIZED: {
    willChange: 'transform, opacity',
    force3D: true,
    roundProps: 'transform'
  },

  // Mobile Performance
  MOBILE: {
    simplified: {
      duration: 0.6,
      ease: 'power2.out'
    },
    touchOptimized: {
      duration: 0.3,
      ease: 'power2.out'
    }
  }
};

// =============================================
// ENTERPRISE ANIMATION MANAGER
// =============================================

class SacredAnimationManager {
  constructor() {
    this.preferences = this.detectUserPreferences();
    this.performanceMode = this.detectPerformanceMode();
    this.init();
  }

  init() {
    // Set global GSAP defaults
    gsap.defaults({
      ease: 'power2.out',
      duration: 0.8
    });

    // Register custom eases for spiritual animations
    this.registerSacredEases();
  }

  detectUserPreferences() {
    return {
      reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      performance: window.deviceMemory || 4,
      connection: navigator.connection ? navigator.connection.effectiveType : '4g'
    };
  }

  detectPerformanceMode() {
    const isLowEnd = this.preferences.performance < 4 || 
                    this.preferences.connection === 'slow-2g' ||
                    this.preferences.connection === '2g';

    return isLowEnd ? 'low' : 'high';
  }

  registerSacredEases() {
    // Sacred geometry inspired eases
    CustomEase.create('sacred-harmony', '0.25, 0.1, 0.25, 1.0');
    CustomEase.create('prayer-rhythm', '0.42, 0, 0.58, 1.0');
    CustomEase.create('legacy-flow', '0.55, 0.085, 0.68, 0.53');
  }

  getOptimizedPreset(preset, context) {
    const basePreset = this.getPreset(preset, context);
    
    if (this.preferences.reducedMotion) {
      return this.adaptForReducedMotion(basePreset);
    }

    if (this.performanceMode === 'low') {
      return this.optimizeForPerformance(basePreset);
    }

    return basePreset;
  }

  getPreset(category, specific) {
    const categories = {
      dimensional: DIMENSIONAL_SCROLL_PRESETS,
      spiritual: SPIRITUAL_CORE_PRESETS,
      branding: AI_BRANDING_PRESETS,
      venture: VENTURE_ECOSYSTEM_PRESETS,
      performance: PERFORMANCE_PRESETS
    };

    return specific ? 
      categories[category]?.[specific] : 
      categories[category];
  }

  adaptForReducedMotion(preset) {
    const adapted = { ...preset };
    
    // Reduce durations
    if (adapted.duration && adapted.duration > 0.3) {
      adapted.duration = Math.min(adapted.duration * 0.3, 0.5);
    }

    // Remove complex transforms
    if (adapted.rotation) delete adapted.rotation;
    if (adapted.scale && adapted.scale !== 1) {
      adapted.scale = 1;
    }

    // Simplify eases
    adapted.ease = 'power2.out';

    return adapted;
  }

  optimizeForPerformance(preset) {
    const optimized = { ...preset };
    
    // Reduce complexity
    if (optimized.duration && optimized.duration > 1) {
      optimized.duration = Math.min(optimized.duration * 0.6, 1.5);
    }

    // Limit staggers
    if (optimized.stagger && optimized.stagger.each > 0.1) {
      optimized.stagger.each = 0.1;
    }

    return optimized;
  }

  // Spiritual timing calculator
  calculateSacredDuration(baseDuration, timingType = 'UNIVERSAL_HARMONY') {
    const multiplier = SACRED_ANIMATION_CONSTANTS.TIMING[timingType] || 1.0;
    return baseDuration * multiplier;
  }

  // Cultural context adaptation
  adaptForCulturalContext(preset, culturalContext) {
    const adapted = { ...preset };
    
    switch (culturalContext) {
      case 'ethiopian':
        adapted.ease = SACRED_ANIMATION_CONSTANTS.CULTURAL_PATTERNS.ETHIOPIAN_RHYTHM;
        break;
      case 'african':
        adapted.ease = SACRED_ANIMATION_CONSTANTS.CULTURAL_PATTERNS.AFRICAN_HARMONY;
        break;
      case 'global':
        adapted.ease = SACRED_ANIMATION_CONSTANTS.CULTURAL_PATTERNS.GLOBAL_UNITY;
        break;
    }

    return adapted;
  }
}

// =============================================
// EXPORT ENTERPRISE INSTANCE
// =============================================

// Create singleton instance
export const sacredAnimationManager = new SacredAnimationManager();

// Default export for enterprise use
export default {
  constants: SACRED_ANIMATION_CONSTANTS,
  dimensional: DIMENSIONAL_SCROLL_PRESETS,
  spiritual: SPIRITUAL_CORE_PRESETS,
  branding: AI_BRANDING_PRESETS,
  venture: VENTURE_ECOSYSTEM_PRESETS,
  performance: PERFORMANCE_PRESETS,
  manager: sacredAnimationManager,

  // Utility methods
  createTimeline(config = {}) {
    return gsap.timeline({
      defaults: {
        ease: 'power2.out',
        duration: 0.8
      },
      ...config
    });
  },

  // Performance cleanup
  cleanup() {
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    gsap.globalTimeline.clear();
  }
};

// =============================================
// ENTERPRISE COMPLIANCE EXPORTS
// =============================================

// Export for tree-shaking optimization
export const ENTERPRISE_EXPORTS = {
  DIMENSIONAL_SCROLL_PRESETS,
  SPIRITUAL_CORE_PRESETS,
  AI_BRANDING_PRESETS,
  VENTURE_ECOSYSTEM_PRESETS,
  PERFORMANCE_PRESETS,
  SacredAnimationManager
};

// Performance monitoring
if (process.env.NODE_ENV === 'development') {
  // Development-only performance tracking
  gsap.ticker.add(() => {
    const fps = gsap.ticker.fps();
    if (fps < 55) {
      console.warn('Animation performance drop detected:', fps);
    }
  });
}