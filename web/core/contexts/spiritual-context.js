// web/core/contexts/spiritual-context.js

import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { spiritualAnalyticsService } from '../services/analytics/spiritual-analytics';
import { ethicalValidationService } from '../services/validation/ethical-validator';
import { sacredTimingService } from '../services/timing/sacred-timing';
import { legacyBuildingEngine } from '../services/legacy/legacy-engine';

/**
 * Spiritual Context State Interface
 * @typedef {Object} SpiritualState
 * @property {string} currentPillar - Active spiritual pillar (faith|discipline|truth)
 * @property {number} spiritualAlignment - Alignment score (0-100)
 * @property {Object} ethicalCompliance - Ethical compliance status
 * @property {Array} spiritualJourney - User's spiritual progression
 * @property {Object} legacyMetrics - Legacy building metrics
 * @property {boolean} isSacredSession - Sacred session active state
 * @property {Object} dimensionalAwareness - 4D scroll spiritual integration
 * @property {Object} communityImpact - Community impact tracking
 * @property {Object} soulfulEngagement - Engagement metrics with spiritual depth
 */

/**
 * Spiritual Action Types
 */
export const SPIRITUAL_ACTIONS = {
  // Pillar Management
  SET_ACTIVE_PILLAR: 'SET_ACTIVE_PILLAR',
  UPDATE_PILLAR_STRENGTH: 'UPDATE_PILLAR_STRENGTH',
  
  // Alignment & Growth
  UPDATE_SPIRITUAL_ALIGNMENT: 'UPDATE_SPIRITUAL_ALIGNMENT',
  RECORD_SPIRITUAL_MOMENT: 'RECORD_SPIRITUAL_MOMENT',
  CALCULATE_ETHICAL_COMPLIANCE: 'CALCULATE_ETHICAL_COMPLIANCE',
  
  // Legacy Building
  UPDATE_LEGACY_METRICS: 'UPDATE_LEGACY_METRICS',
  ADD_GENERATIONAL_VALUE: 'ADD_GENERATIONAL_VALUE',
  TRACK_CULTURAL_IMPACT: 'TRACK_CULTURAL_IMPACT',
  
  // Session Management
  START_SACRED_SESSION: 'START_SACRED_SESSION',
  END_SACRED_SESSION: 'END_SACRED_SESSION',
  UPDATE_SESSION_QUALITY: 'UPDATE_SESSION_QUALITY',
  
  // Dimensional Integration
  UPDATE_DIMENSIONAL_AWARENESS: 'UPDATE_DIMENSIONAL_AWARENESS',
  SYNC_SCROLL_SPIRITUALITY: 'SYNC_SCROLL_SPIRITUALITY',
  
  // Community & Impact
  UPDATE_COMMUNITY_IMPACT: 'UPDATE_COMMUNITY_IMPACT',
  TRACK_SOULFUL_ENGAGEMENT: 'TRACK_SOULFUL_ENGAGEMENT',
  
  // Analytics & Insights
  UPDATE_SPIRITUAL_ANALYTICS: 'UPDATE_SPIRITUAL_ANALYTICS',
  GENERATE_ETHICAL_INSIGHTS: 'GENERATE_ETHICAL_INSIGHTS',
  
  // System Operations
  INITIALIZE_SPIRITUAL_SYSTEM: 'INITIALIZE_SPIRITUAL_SYSTEM',
  RESET_SPIRITUAL_STATE: 'RESET_SPIRITUAL_STATE',
  SYNC_WITH_BACKEND: 'SYNC_WITH_BACKEND'
};

/**
 * Initial Spiritual State
 */
const initialSpiritualState = {
  // Core Pillars
  currentPillar: 'faith',
  pillarStrength: {
    faith: 0,
    discipline: 0,
    truth: 0
  },
  
  // Spiritual Metrics
  spiritualAlignment: 0,
  ethicalCompliance: {
    score: 0,
    lastValidation: null,
    violations: [],
    recommendations: []
  },
  
  // Journey Tracking
  spiritualJourney: [],
  growthMilestones: [],
  sacredMoments: [],
  
  // Legacy Building
  legacyMetrics: {
    generationalValue: 0,
    culturalPreservation: 0,
    wisdomTransmission: 0,
    longTermImpact: 0,
    legacyIndex: 0
  },
  
  // Session Management
  isSacredSession: false,
  sessionStartTime: null,
  sessionQuality: 0,
  sessionIntentions: [],
  
  // Dimensional Integration
  dimensionalAwareness: {
    scrollDepthSpiritual: 0,
    temporalEngagement: 0,
    spatialPresence: 0,
    contextualAlignment: 0
  },
  
  // Community Impact
  communityImpact: {
    soulsTouched: 0,
    culturalContributions: 0,
    ethicalInfluence: 0,
    spiritualLeadership: 0
  },
  
  // Soulful Engagement
  soulfulEngagement: {
    deepFocus: 0,
    meaningfulInteractions: 0,
    spiritualResonance: 0,
    transformativeMoments: 0
  },
  
  // Analytics & Insights
  spiritualAnalytics: {
    dailyAlignment: [],
    weeklyGrowth: 0,
    monthlyImpact: 0,
    ethicalROI: 0
  },
  
  // System State
  isInitialized: false,
  lastSync: null,
  syncInProgress: false
};

/**
 * Spiritual Reducer - Core State Management
 */
const spiritualReducer = (state, action) => {
  switch (action.type) {
    
    // Pillar Management
    case SPIRITUAL_ACTIONS.SET_ACTIVE_PILLAR:
      return {
        ...state,
        currentPillar: action.payload,
        dimensionalAwareness: {
          ...state.dimensionalAwareness,
          contextualAlignment: calculateContextualAlignment(action.payload)
        }
      };
    
    case SPIRITUAL_ACTIONS.UPDATE_PILLAR_STRENGTH:
      return {
        ...state,
        pillarStrength: {
          ...state.pillarStrength,
          [action.payload.pillar]: Math.min(100, 
            state.pillarStrength[action.payload.pillar] + action.payload.increment
          )
        },
        spiritualAlignment: calculateOverallAlignment({
          ...state.pillarStrength,
          [action.payload.pillar]: state.pillarStrength[action.payload.pillar] + action.payload.increment
        })
      };
    
    // Alignment & Growth
    case SPIRITUAL_ACTIONS.UPDATE_SPIRITUAL_ALIGNMENT:
      return {
        ...state,
        spiritualAlignment: Math.min(100, 
          state.spiritualAlignment + action.payload.increment
        ),
        spiritualJourney: [
          ...state.spiritualJourney,
          {
            timestamp: new Date().toISOString(),
            alignment: state.spiritualAlignment + action.payload.increment,
            trigger: action.payload.trigger,
            context: action.payload.context
          }
        ]
      };
    
    case SPIRITUAL_ACTIONS.RECORD_SPIRITUAL_MOMENT:
      return {
        ...state,
        sacredMoments: [
          ...state.sacredMoments,
          {
            id: generateSacredId(),
            timestamp: new Date().toISOString(),
            type: action.payload.type,
            intensity: action.payload.intensity,
            description: action.payload.description,
            pillar: action.payload.pillar
          }
        ]
      };
    
    case SPIRITUAL_ACTIONS.CALCULATE_ETHICAL_COMPLIANCE:
      return {
        ...state,
        ethicalCompliance: {
          ...action.payload.compliance,
          lastValidation: new Date().toISOString()
        }
      };
    
    // Legacy Building
    case SPIRITUAL_ACTIONS.UPDATE_LEGACY_METRICS:
      return {
        ...state,
        legacyMetrics: {
          ...state.legacyMetrics,
          ...action.payload.metrics,
          legacyIndex: calculateLegacyIndex({
            ...state.legacyMetrics,
            ...action.payload.metrics
          })
        }
      };
    
    case SPIRITUAL_ACTIONS.ADD_GENERATIONAL_VALUE:
      return {
        ...state,
        legacyMetrics: {
          ...state.legacyMetrics,
          generationalValue: state.legacyMetrics.generationalValue + action.payload.value
        }
      };
    
    // Session Management
    case SPIRITUAL_ACTIONS.START_SACRED_SESSION:
      return {
        ...state,
        isSacredSession: true,
        sessionStartTime: new Date().toISOString(),
        sessionIntentions: action.payload.intentions || []
      };
    
    case SPIRITUAL_ACTIONS.END_SACRED_SESSION:
      const sessionDuration = calculateSessionDuration(state.sessionStartTime);
      return {
        ...state,
        isSacredSession: false,
        sessionStartTime: null,
        spiritualJourney: [
          ...state.spiritualJourney,
          {
            timestamp: new Date().toISOString(),
            type: 'session_completion',
            duration: sessionDuration,
            quality: state.sessionQuality
          }
        ]
      };
    
    // Dimensional Integration
    case SPIRITUAL_ACTIONS.UPDATE_DIMENSIONAL_AWARENESS:
      return {
        ...state,
        dimensionalAwareness: {
          ...state.dimensionalAwareness,
          ...action.payload.awareness
        }
      };
    
    // Community Impact
    case SPIRITUAL_ACTIONS.UPDATE_COMMUNITY_IMPACT:
      return {
        ...state,
        communityImpact: {
          ...state.communityImpact,
          ...action.payload.impact
        }
      };
    
    // Analytics & Insights
    case SPIRITUAL_ACTIONS.UPDATE_SPIRITUAL_ANALYTICS:
      return {
        ...state,
        spiritualAnalytics: {
          ...state.spiritualAnalytics,
          ...action.payload.analytics
        }
      };
    
    // System Operations
    case SPIRITUAL_ACTIONS.INITIALIZE_SPIRITUAL_SYSTEM:
      return {
        ...state,
        isInitialized: true,
        ...action.payload.initialState
      };
    
    case SPIRITUAL_ACTIONS.RESET_SPIRITUAL_STATE:
      return {
        ...initialSpiritualState,
        isInitialized: true
      };
    
    case SPIRITUAL_ACTIONS.SYNC_WITH_BACKEND:
      return {
        ...state,
        lastSync: new Date().toISOString(),
        syncInProgress: false,
        ...action.payload.syncedData
      };
    
    default:
      return state;
  }
};

/**
 * Spiritual Context Creation
 */
const SpiritualContext = createContext();

/**
 * Spiritual Provider Component
 * Enterprise-level provider with full feature integration
 */
export const SpiritualProvider = ({ children, initialConfig = {} }) => {
  const [state, dispatch] = useReducer(spiritualReducer, {
    ...initialSpiritualState,
    ...initialConfig
  });

  /**
   * Initialize Spiritual System
   */
  const initializeSpiritualSystem = useCallback(async () => {
    try {
      // Load user's spiritual profile
      const spiritualProfile = await spiritualAnalyticsService.loadUserProfile();
      
      // Initialize ethical compliance
      const compliance = await ethicalValidationService.initializeCompliance();
      
      // Calculate initial legacy metrics
      const legacyMetrics = await legacyBuildingEngine.calculateInitialMetrics();
      
      dispatch({
        type: SPIRITUAL_ACTIONS.INITIALIZE_SPIRITUAL_SYSTEM,
        payload: {
          initialState: {
            ...spiritualProfile,
            ethicalCompliance: compliance,
            legacyMetrics
          }
        }
      });
      
      // Start spiritual analytics tracking
      spiritualAnalyticsService.startTracking();
      
    } catch (error) {
      console.error('Failed to initialize spiritual system:', error);
      // Fallback to basic initialization
      dispatch({
        type: SPIRITUAL_ACTIONS.INITIALIZE_SPIRITUAL_SYSTEM,
        payload: { initialState: {} }
      });
    }
  }, []);

  /**
   * Pillar Management Actions
   */
  const setActivePillar = useCallback((pillar) => {
    if (['faith', 'discipline', 'truth'].includes(pillar)) {
      dispatch({
        type: SPIRITUAL_ACTIONS.SET_ACTIVE_PILLAR,
        payload: pillar
      });
      
      // Analytics tracking
      spiritualAnalyticsService.trackPillarEngagement(pillar);
    }
  }, []);

  const strengthenPillar = useCallback((pillar, increment = 1) => {
    dispatch({
      type: SPIRITUAL_ACTIONS.UPDATE_PILLAR_STRENGTH,
      payload: { pillar, increment }
    });
  }, []);

  /**
   * Spiritual Growth Actions
   */
  const enhanceAlignment = useCallback((increment, trigger, context = {}) => {
    dispatch({
      type: SPIRITUAL_ACTIONS.UPDATE_SPIRITUAL_ALIGNMENT,
      payload: { increment, trigger, context }
    });
  }, []);

  const recordSacredMoment = useCallback((momentData) => {
    dispatch({
      type: SPIRITUAL_ACTIONS.RECORD_SPIRITUAL_MOMENT,
      payload: momentData
    });
    
    // Log to spiritual analytics
    spiritualAnalyticsService.recordMoment(momentData);
  }, []);

  /**
   * Ethical Compliance Actions
   */
  const validateContentEthically = useCallback(async (content, context) => {
    try {
      const compliance = await ethicalValidationService.validateContent(content, context);
      
      dispatch({
        type: SPIRITUAL_ACTIONS.CALCULATE_ETHICAL_COMPLIANCE,
        payload: { compliance }
      });
      
      return compliance;
    } catch (error) {
      console.error('Ethical validation failed:', error);
      return null;
    }
  }, []);

  /**
   * Legacy Building Actions
   */
  const updateLegacyMetrics = useCallback((metrics) => {
    dispatch({
      type: SPIRITUAL_ACTIONS.UPDATE_LEGACY_METRICS,
      payload: { metrics }
    });
  }, []);

  const addGenerationalValue = useCallback((value, source) => {
    dispatch({
      type: SPIRITUAL_ACTIONS.ADD_GENERATIONAL_VALUE,
      payload: { value }
    });
    
    legacyBuildingEngine.recordValueAddition(value, source);
  }, []);

  /**
   * Session Management Actions
   */
  const startSacredSession = useCallback((intentions = []) => {
    dispatch({
      type: SPIRITUAL_ACTIONS.START_SACRED_SESSION,
      payload: { intentions }
    });
    
    sacredTimingService.startSession(intentions);
  }, []);

  const endSacredSession = useCallback(() => {
    const sessionQuality = sacredTimingService.calculateSessionQuality();
    
    dispatch({
      type: SPIRITUAL_ACTIONS.END_SACRED_SESSION,
      payload: { quality: sessionQuality }
    });
  }, []);

  /**
   * Dimensional Integration Actions
   */
  const updateDimensionalAwareness = useCallback((awarenessData) => {
    dispatch({
      type: SPIRITUAL_ACTIONS.UPDATE_DIMENSIONAL_AWARENESS,
      payload: { awareness: awarenessData }
    });
  }, []);

  /**
   * Community Impact Actions
   */
  const trackCommunityImpact = useCallback((impactData) => {
    dispatch({
      type: SPIRITUAL_ACTIONS.UPDATE_COMMUNITY_IMPACT,
      payload: { impact: impactData }
    });
  }, []);

  /**
   * Analytics & Insights Actions
   */
  const updateSpiritualAnalytics = useCallback((analyticsData) => {
    dispatch({
      type: SPIRITUAL_ACTIONS.UPDATE_SPIRITUAL_ANALYTICS,
      payload: { analytics: analyticsData }
    });
  }, []);

  /**
   * System Operations
   */
  const syncWithBackend = useCallback(async () => {
    dispatch({ type: SPIRITUAL_ACTIONS.SYNC_WITH_BACKEND, payload: { syncInProgress: true } });
    
    try {
      const syncedData = await spiritualAnalyticsService.syncAllData(state);
      dispatch({
        type: SPIRITUAL_ACTIONS.SYNC_WITH_BACKEND,
        payload: { syncedData }
      });
    } catch (error) {
      console.error('Spiritual data sync failed:', error);
      dispatch({ type: SPIRITUAL_ACTIONS.SYNC_WITH_BACKEND, payload: { syncInProgress: false } });
    }
  }, [state]);

  const resetSpiritualState = useCallback(() => {
    dispatch({ type: SPIRITUAL_ACTIONS.RESET_SPIRITUAL_STATE });
  }, []);

  /**
   * Effects and Side Effects
   */
  useEffect(() => {
    initializeSpiritualSystem();
    
    // Set up periodic synchronization
    const syncInterval = setInterval(syncWithBackend, 5 * 60 * 1000); // 5 minutes
    
    return () => {
      clearInterval(syncInterval);
      spiritualAnalyticsService.stopTracking();
    };
  }, [initializeSpiritualSystem, syncWithBackend]);

  /**
   * Context Value
   */
  const contextValue = {
    // State
    ...state,
    
    // Pillar Management
    setActivePillar,
    strengthenPillar,
    
    // Spiritual Growth
    enhanceAlignment,
    recordSacredMoment,
    
    // Ethical Compliance
    validateContentEthically,
    
    // Legacy Building
    updateLegacyMetrics,
    addGenerationalValue,
    
    // Session Management
    startSacredSession,
    endSacredSession,
    
    // Dimensional Integration
    updateDimensionalAwareness,
    
    // Community Impact
    trackCommunityImpact,
    
    // Analytics & Insights
    updateSpiritualAnalytics,
    
    // System Operations
    syncWithBackend,
    resetSpiritualState
  };

  return (
    <SpiritualContext.Provider value={contextValue}>
      {children}
    </SpiritualContext.Provider>
  );
};

/**
 * Custom Hook for Spiritual Context
 */
export const useSpiritual = () => {
  const context = useContext(SpiritualContext);
  
  if (!context) {
    throw new Error('useSpiritual must be used within a SpiritualProvider');
  }
  
  return context;
};

/**
 * Higher-Order Component for Spiritual Integration
 */
export const withSpiritual = (Component) => {
  return function WithSpiritualComponent(props) {
    const spiritual = useSpiritual();
    
    return <Component {...props} spiritual={spiritual} />;
  };
};

/**
 * Utility Functions
 */

// Calculate overall spiritual alignment from pillar strengths
const calculateOverallAlignment = (pillarStrength) => {
  const { faith, discipline, truth } = pillarStrength;
  return Math.round((faith + discipline + truth) / 3);
};

// Calculate contextual alignment based on active pillar
const calculateContextualAlignment = (activePillar) => {
  const alignmentMap = {
    faith: 85,
    discipline: 75,
    truth: 90
  };
  return alignmentMap[activePillar] || 70;
};

// Calculate legacy index from various metrics
const calculateLegacyIndex = (legacyMetrics) => {
  const { generationalValue, culturalPreservation, wisdomTransmission, longTermImpact } = legacyMetrics;
  return Math.round(
    (generationalValue * 0.3) +
    (culturalPreservation * 0.25) +
    (wisdomTransmission * 0.25) +
    (longTermImpact * 0.2)
  );
};

// Calculate session duration in minutes
const calculateSessionDuration = (startTime) => {
  if (!startTime) return 0;
  const start = new Date(startTime);
  const end = new Date();
  return Math.round((end - start) / (1000 * 60));
};

// Generate unique sacred ID
const generateSacredId = () => {
  return `sacred_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Export for enterprise usage
 */
export default SpiritualContext;

// Type definitions for better development experience
/**
 * @typedef {Object} SpiritualContextType
 * @property {SpiritualState} spiritualState - Current spiritual state
 * @property {Function} setActivePillar - Set active spiritual pillar
 * @property {Function} strengthenPillar - Strengthen specific pillar
 * @property {Function} enhanceAlignment - Enhance spiritual alignment
 * @property {Function} recordSacredMoment - Record spiritual moment
 * @property {Function} validateContentEthically - Validate content ethically
 * @property {Function} updateLegacyMetrics - Update legacy metrics
 * @property {Function} addGenerationalValue - Add generational value
 * @property {Function} startSacredSession - Start sacred session
 * @property {Function} endSacredSession - End sacred session
 * @property {Function} updateDimensionalAwareness - Update dimensional awareness
 * @property {Function} trackCommunityImpact - Track community impact
 * @property {Function} updateSpiritualAnalytics - Update spiritual analytics
 * @property {Function} syncWithBackend - Sync with backend
 * @property {Function} resetSpiritualState - Reset spiritual state
 */