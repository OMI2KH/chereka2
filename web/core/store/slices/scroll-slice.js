// web/core/store/slices/scroll-slice.js

import { createSlice, createSelector } from '@reduxjs/toolkit';

/**
 * @file Dimensional Scroll State Management
 * @description Enterprise-grade scroll management system supporting 4D navigation,
 * parallax effects, magnetic scrolling, and spiritual animation integration
 * @version 1.0.0
 * @module ScrollSlice
 */

// Initial state with dimensional scroll configuration
const initialState = {
  // Core scroll dimensions
  dimensions: {
    current: '4D', // 4D, 3D, 2D, 1D
    available: ['4D', '3D', '2D', '1D'],
    userPreference: '4D'
  },
  
  // 4D Scroll System
  fourD: {
    isActive: true,
    timeBasedParallax: {
      enabled: true,
      intensity: 0.8,
      temporalLayers: 3
    },
    depthPerception: {
      enabled: true,
      zIndexRange: [-100, 100],
      perspective: 1000
    },
    temporalStorytelling: {
      enabled: true,
      narrativePoints: [],
      currentChapter: 0
    },
    multiLayeredNavigation: {
      enabled: true,
      layers: ['background', 'content', 'foreground', 'interface'],
      activeLayer: 'content'
    },
    contextAwareTransitions: {
      enabled: true,
      transitionType: 'sacred', // sacred, smooth, instant, dimensional
      duration: 800
    }
  },
  
  // 3D Spatial Interface
  threeD: {
    ventureOrbNavigation: {
      enabled: true,
      orbSize: 120,
      orbitalRadius: 300,
      rotationSpeed: 0.002
    },
    portfolioGallery3D: {
      enabled: true,
      galleryMode: 'spherical', // spherical, grid, organic
      itemScale: 1.2,
      autoRotate: true
    },
    spatialContentMapping: {
      enabled: true,
      contentClusters: [],
      proximityDetection: true,
      interactionRadius: 200
    },
    ecosystemVisualizer: {
      enabled: true,
      visualizationMode: 'network', // network, orbital, hierarchical
      nodeSize: 20,
      connectionStrength: 0.7
    },
    holographicProjections: {
      enabled: false, // Optional feature
      projectionQuality: 'high',
      transparency: 0.8
    }
  },
  
  // 2D Enhanced Experience
  twoD: {
    magneticScrolling: {
      enabled: true,
      magneticStrength: 0.8,
      snapPoints: [],
      smoothSnap: true
    },
    gestureBasedControls: {
      enabled: true,
      swipeSensitivity: 1.0,
      pinchToZoom: true,
      doubleTapReset: true
    },
    advancedParallaxEffects: {
      enabled: true,
      parallaxLayers: 4,
      movementRatio: 0.5,
      smoothing: 0.1
    },
    smoothScrollPhysics: {
      enabled: true,
      damping: 0.1,
      stiffness: 100,
      mass: 1
    },
    predictiveNavigation: {
      enabled: true,
      predictionAccuracy: 0.85,
      preloadThreshold: 200,
      cacheStrategy: 'intelligent'
    }
  },
  
  // 1D Accessibility Mode
  oneD: {
    performanceOptimization: {
      enabled: false,
      maxFPS: 60,
      memoryLimit: 512
    },
    reducedMotionSupport: {
      enabled: false,
      reduceAnimations: true,
      disableParallax: true
    },
    screenReaderCompatibility: {
      enabled: false,
      ariaLabels: true,
      focusManagement: true
    },
    keyboardNavigation: {
      enabled: false,
      tabIndexManagement: true,
      shortcutSupport: true
    },
    highContrastThemes: {
      enabled: false,
      contrastRatio: 4.5,
      colorScheme: 'high-contrast'
    }
  },
  
  // Scroll State & Analytics
  currentState: {
    scrollPosition: 0,
    scrollVelocity: 0,
    scrollDirection: 'down', // up, down, left, right
    viewportHeight: 0,
    documentHeight: 0,
    progress: 0, // 0 to 1
    currentSection: '',
    timestamp: Date.now()
  },
  
  // Spiritual Scroll Analytics
  analytics: {
    soulfulEngagement: {
      timeEngaged: 0,
      meaningfulInteractions: 0,
      spiritualMoments: [],
      engagementScore: 0
    },
    scrollBehavior: {
      totalScrollDistance: 0,
      averageVelocity: 0,
      preferredDirections: {},
      interactionPatterns: []
    },
    performanceMetrics: {
      fps: 60,
      memoryUsage: 0,
      renderTime: 0,
      smoothnessScore: 100
    }
  },
  
  // Configuration & Preferences
  configuration: {
    autoDimensionSwitch: true,
    performanceMode: false,
    spiritualAnimations: true,
    culturalAdaptations: true,
    userPreferences: {
      prefersReducedMotion: false,
      prefersHighContrast: false,
      prefersKeyboardNavigation: false
    }
  },
  
  // System Status
  status: {
    isInitialized: false,
    isAnimating: false,
    isTransitioning: false,
    errors: [],
    warnings: []
  }
};

/**
 * Dimensional Scroll Slice
 * Manages all aspects of the 4D scroll experience with spiritual integration
 */
const scrollSlice = createSlice({
  name: 'scroll',
  initialState,
  reducers: {
    /**
     * Initialize dimensional scroll system
     */
    initializeScrollSystem: (state, action) => {
      const { viewportHeight, documentHeight, userPreferences } = action.payload;
      
      state.currentState.viewportHeight = viewportHeight;
      state.currentState.documentHeight = documentHeight;
      state.configuration.userPreferences = {
        ...state.configuration.userPreferences,
        ...userPreferences
      };
      
      // Apply accessibility settings
      if (userPreferences.prefersReducedMotion) {
        state.oneD.reducedMotionSupport.enabled = true;
        state.fourD.timeBasedParallax.enabled = false;
        state.twoD.advancedParallaxEffects.enabled = false;
      }
      
      if (userPreferences.prefersHighContrast) {
        state.oneD.highContrastThemes.enabled = true;
      }
      
      state.status.isInitialized = true;
      
      // Log spiritual initialization
      state.analytics.soulfulEngagement.spiritualMoments.push({
        type: 'system_initialized',
        timestamp: Date.now(),
        message: 'Dimensional scroll system activated with spiritual integrity'
      });
    },

    /**
     * Update scroll position with dimensional calculations
     */
    updateScrollPosition: (state, action) => {
      const { 
        position, 
        velocity, 
        direction, 
        section, 
        timestamp = Date.now() 
      } = action.payload;

      const previousPosition = state.currentState.scrollPosition;
      const scrollDelta = Math.abs(position - previousPosition);

      // Update core state
      state.currentState.scrollPosition = position;
      state.currentState.scrollVelocity = velocity;
      state.currentState.scrollDirection = direction;
      state.currentState.timestamp = timestamp;
      state.currentState.progress = state.currentState.documentHeight > 0 
        ? position / (state.currentState.documentHeight - state.currentState.viewportHeight)
        : 0;

      if (section && section !== state.currentState.currentSection) {
        state.currentState.currentSection = section;
        
        // Track section transitions for analytics
        state.analytics.scrollBehavior.interactionPatterns.push({
          from: state.currentState.currentSection,
          to: section,
          timestamp,
          velocity
        });
      }

      // Update analytics
      state.analytics.scrollBehavior.totalScrollDistance += scrollDelta;
      state.analytics.soulfulEngagement.timeEngaged += 0.1; // Approximate

      // Calculate engagement score based on scroll behavior
      state.analytics.soulfulEngagement.engagementScore = 
        calculateEngagementScore(state.analytics);
    },

    /**
     * Switch between dimensional modes (4D, 3D, 2D, 1D)
     */
    switchDimension: (state, action) => {
      const { dimension, reason = 'user' } = action.payload;
      
      if (!state.dimensions.available.includes(dimension)) {
        state.status.errors.push({
          code: 'INVALID_DIMENSION',
          message: `Attempted to switch to invalid dimension: ${dimension}`,
          timestamp: Date.now()
        });
        return;
      }

      const previousDimension = state.dimensions.current;
      state.dimensions.current = dimension;
      state.dimensions.userPreference = dimension;

      // Apply dimension-specific settings
      applyDimensionSettings(state, dimension);

      // Log dimension transition
      state.analytics.soulfulEngagement.spiritualMoments.push({
        type: 'dimension_switch',
        timestamp: Date.now(),
        from: previousDimension,
        to: dimension,
        reason,
        message: `Transitioned from ${previousDimension} to ${dimension} dimension`
      });

      state.status.isTransitioning = true;
      
      // Auto-disable transitioning after animation
      setTimeout(() => {
        state.status.isTransitioning = false;
      }, state.fourD.contextAwareTransitions.duration);
    },

    /**
     * Update parallax configuration
     */
    updateParallaxConfig: (state, action) => {
      const { layer, intensity, enabled } = action.payload;
      
      if (layer === 'timeBased') {
        state.fourD.timeBasedParallax = {
          ...state.fourD.timeBasedParallax,
          intensity: intensity ?? state.fourD.timeBasedParallax.intensity,
          enabled: enabled ?? state.fourD.timeBasedParallax.enabled
        };
      } else if (layer === 'advanced') {
        state.twoD.advancedParallaxEffects = {
          ...state.twoD.advancedParallaxEffects,
          intensity: intensity ?? state.twoD.advancedParallaxEffects.intensity,
          enabled: enabled ?? state.twoD.advancedParallaxEffects.enabled
        };
      }
    },

    /**
     * Register magnetic snap points
     */
    registerSnapPoints: (state, action) => {
      const { snapPoints, section } = action.payload;
      
      state.twoD.magneticScrolling.snapPoints = [
        ...state.twoD.magneticScrolling.snapPoints,
        ...snapPoints.map(point => ({ ...point, section }))
      ].sort((a, b) => a.position - b.position);
    },

    /**
     * Update 3D spatial navigation
     */
    updateSpatialNavigation: (state, action) => {
      const { 
        orbSize, 
        orbitalRadius, 
        rotationSpeed,
        galleryMode 
      } = action.payload;
      
      if (orbSize !== undefined) {
        state.threeD.ventureOrbNavigation.orbSize = orbSize;
      }
      if (orbitalRadius !== undefined) {
        state.threeD.ventureOrbNavigation.orbitalRadius = orbitalRadius;
      }
      if (rotationSpeed !== undefined) {
        state.threeD.ventureOrbNavigation.rotationSpeed = rotationSpeed;
      }
      if (galleryMode !== undefined) {
        state.threeD.portfolioGallery3D.galleryMode = galleryMode;
      }
    },

    /**
     * Record spiritual engagement moment
     */
    recordSpiritualMoment: (state, action) => {
      const { type, message, intensity = 1, metadata = {} } = action.payload;
      
      state.analytics.soulfulEngagement.spiritualMoments.push({
        type,
        timestamp: Date.now(),
        message,
        intensity,
        metadata,
        scrollPosition: state.currentState.scrollPosition,
        currentSection: state.currentState.currentSection
      });

      state.analytics.soulfulEngagement.meaningfulInteractions += intensity;
    },

    /**
     * Update performance metrics
     */
    updatePerformanceMetrics: (state, action) => {
      const { fps, memoryUsage, renderTime } = action.payload;
      
      state.analytics.performanceMetrics = {
        fps: fps ?? state.analytics.performanceMetrics.fps,
        memoryUsage: memoryUsage ?? state.analytics.performanceMetrics.memoryUsage,
        renderTime: renderTime ?? state.analytics.performanceMetrics.renderTime,
        smoothnessScore: calculateSmoothnessScore(
          fps ?? state.analytics.performanceMetrics.fps,
          renderTime ?? state.analytics.performanceMetrics.renderTime
        )
      };

      // Auto-switch to performance mode if metrics are poor
      if (state.configuration.autoDimensionSwitch && 
          state.analytics.performanceMetrics.smoothnessScore < 60) {
        state.dimensions.current = '2D';
        applyDimensionSettings(state, '2D');
      }
    },

    /**
     * Reset scroll state
     */
    resetScrollState: (state) => {
      state.currentState = {
        ...initialState.currentState,
        viewportHeight: state.currentState.viewportHeight,
        documentHeight: state.currentState.documentHeight
      };
      
      state.analytics.scrollBehavior.interactionPatterns = [];
    },

    /**
     * Clear errors and warnings
     */
    clearSystemStatus: (state) => {
      state.status.errors = [];
      state.status.warnings = [];
    },

    /**
     * Enable/disable accessibility features
     */
    toggleAccessibility: (state, action) => {
      const { feature, enabled } = action.payload;
      
      switch (feature) {
        case 'reducedMotion':
          state.oneD.reducedMotionSupport.enabled = enabled;
          state.configuration.userPreferences.prefersReducedMotion = enabled;
          break;
        case 'highContrast':
          state.oneD.highContrastThemes.enabled = enabled;
          state.configuration.userPreferences.prefersHighContrast = enabled;
          break;
        case 'keyboardNavigation':
          state.oneD.keyboardNavigation.enabled = enabled;
          state.configuration.userPreferences.prefersKeyboardNavigation = enabled;
          break;
        default:
          state.status.warnings.push({
            code: 'UNKNOWN_ACCESSIBILITY_FEATURE',
            message: `Unknown accessibility feature: ${feature}`,
            timestamp: Date.now()
          });
      }
    }
  }
});

/**
 * Helper function to apply dimension-specific settings
 */
const applyDimensionSettings = (state, dimension) => {
  switch (dimension) {
    case '4D':
      state.fourD.isActive = true;
      state.twoD.magneticScrolling.enabled = true;
      state.twoD.advancedParallaxEffects.enabled = true;
      state.oneD.performanceOptimization.enabled = false;
      break;
    case '3D':
      state.fourD.isActive = false;
      state.twoD.magneticScrolling.enabled = true;
      state.twoD.advancedParallaxEffects.enabled = false;
      state.oneD.performanceOptimization.enabled = false;
      break;
    case '2D':
      state.fourD.isActive = false;
      state.twoD.magneticScrolling.enabled = true;
      state.twoD.advancedParallaxEffects.enabled = false;
      state.oneD.performanceOptimization.enabled = false;
      break;
    case '1D':
      state.fourD.isActive = false;
      state.twoD.magneticScrolling.enabled = false;
      state.twoD.advancedParallaxEffects.enabled = false;
      state.oneD.performanceOptimization.enabled = true;
      break;
  }
};

/**
 * Calculate engagement score based on scroll analytics
 */
const calculateEngagementScore = (analytics) => {
  const { soulfulEngagement, scrollBehavior } = analytics;
  
  const timeScore = Math.min(soulfulEngagement.timeEngaged / 3600, 1) * 30;
  const interactionScore = Math.min(soulfulEngagement.meaningfulInteractions / 50, 1) * 40;
  const patternScore = (scrollBehavior.interactionPatterns.length / 100) * 30;
  
  return Math.min(timeScore + interactionScore + patternScore, 100);
};

/**
 * Calculate smoothness score based on performance metrics
 */
const calculateSmoothnessScore = (fps, renderTime) => {
  const fpsScore = Math.min(fps / 60, 1) * 60;
  const renderScore = Math.max(0, 1 - (renderTime / 100)) * 40;
  
  return Math.min(fpsScore + renderScore, 100);
};

// Selectors for optimized state access
export const scrollSelectors = {
  // Core state selectors
  selectCurrentDimension: (state) => state.scroll.dimensions.current,
  selectScrollProgress: (state) => state.scroll.currentState.progress,
  selectCurrentSection: (state) => state.scroll.currentState.currentSection,
  selectScrollDirection: (state) => state.scroll.currentState.scrollDirection,
  
  // Feature availability selectors
  selectFourDActive: (state) => state.scroll.fourD.isActive,
  selectParallaxEnabled: (state) => 
    state.scroll.fourD.timeBasedParallax.enabled || 
    state.scroll.twoD.advancedParallaxEffects.enabled,
  selectMagneticScrolling: (state) => state.scroll.twoD.magneticScrolling.enabled,
  
  // Analytics selectors
  selectEngagementScore: (state) => state.scroll.analytics.soulfulEngagement.engagementScore,
  selectPerformanceMetrics: (state) => state.scroll.analytics.performanceMetrics,
  selectSpiritualMoments: (state) => state.scroll.analytics.soulfulEngagement.spiritualMoments,
  
  // Configuration selectors
  selectUserPreferences: (state) => state.scroll.configuration.userPreferences,
  selectAccessibilityFeatures: (state) => ({
    reducedMotion: state.scroll.oneD.reducedMotionSupport.enabled,
    highContrast: state.scroll.oneD.highContrastThemes.enabled,
    keyboardNavigation: state.scroll.oneD.keyboardNavigation.enabled
  }),
  
  // Complex derived selectors
  selectOptimalScrollConfig: createSelector(
    [
      (state) => state.scroll.dimensions.current,
      (state) => state.scroll.analytics.performanceMetrics.smoothnessScore,
      (state) => state.scroll.configuration.userPreferences
    ],
    (dimension, smoothness, preferences) => {
      const config = {
        useParallax: dimension === '4D' && smoothness > 70 && !preferences.prefersReducedMotion,
        useMagneticScroll: dimension !== '1D' && smoothness > 60,
        usePredictiveLoading: smoothness > 80,
        animationQuality: smoothness > 90 ? 'high' : smoothness > 70 ? 'medium' : 'low'
      };
      
      return config;
    }
  ),
  
  selectDimensionCapabilities: createSelector(
    [(state) => state.scroll.dimensions.current],
    (dimension) => {
      const capabilities = {
        '4D': ['time_parallax', 'depth_perception', 'temporal_storytelling', 'multi_layer_nav'],
        '3D': ['spatial_navigation', '3d_gallery', 'ecosystem_viz', 'orbital_nav'],
        '2D': ['magnetic_scroll', 'parallax', 'smooth_physics', 'predictive_nav'],
        '1D': ['performance', 'accessibility', 'keyboard_nav', 'high_contrast']
      };
      
      return capabilities[dimension] || [];
    }
  )
};

// Export actions and reducer
export const { 
  initializeScrollSystem,
  updateScrollPosition,
  switchDimension,
  updateParallaxConfig,
  registerSnapPoints,
  updateSpatialNavigation,
  recordSpiritualMoment,
  updatePerformanceMetrics,
  resetScrollState,
  clearSystemStatus,
  toggleAccessibility
} = scrollSlice.actions;

export default scrollSlice.reducer;