// app/components/core/contexts/mobile-analytics-context.tsx

'use client';

import React, { createContext, useContext, useReducer, useCallback, useEffect, useRef } from 'react';
import { useSpiritualTiming } from '../../hooks/use-spiritual-timing';
import { useEthicalValidation } from '../../hooks/use-ethical-validation';
import { SpiritualEvent, MobileEngagementMetric, DimensionalScrollEvent } from '../../types/analytics-types';

// =============================================================================
// TYPES AND INTERFACES
// =============================================================================

export interface MobileAnalyticsState {
  // Session Management
  sessionId: string;
  sessionStartTime: number;
  lastActivityTime: number;
  
  // Engagement Metrics
  scrollDepth: number;
  touchInteractions: number;
  gestureEvents: number;
  screenTime: number;
  
  // Performance Metrics
  loadTimes: {
    initialLoad: number;
    componentRender: number;
    imageLoad: number;
  };
  
  // Spiritual Engagement
  spiritualInteractions: {
    sacredValidationCalls: number;
    ethicalDecisions: number;
    legacyBuildingActions: number;
  };
  
  // Dimensional UX Metrics
  dimensionalNavigation: {
    orbInteractions: number;
    spatialTransitions: number;
    depthPerceptionEvents: number;
  };
  
  // Error Tracking
  errors: Array<{
    type: string;
    message: string;
    timestamp: number;
    spiritualImpact: 'low' | 'medium' | 'high';
  }>;
  
  // Device Information
  deviceInfo: {
    type: 'mobile' | 'tablet' | 'wearable';
    platform: 'ios' | 'android' | 'web';
    osVersion: string;
    screenSize: { width: number; height: number };
    connectionType: string;
  };
}

export interface MobileAnalyticsEvent {
  type: string;
  category: 'engagement' | 'performance' | 'spiritual' | 'error' | 'dimensional';
  timestamp: number;
  data: Record<string, any>;
  spiritualContext?: {
    pillar: 'truth' | 'discipline' | 'faith';
    ethicalScore: number;
    legacyImpact: number;
  };
}

interface MobileAnalyticsContextType {
  state: MobileAnalyticsState;
  
  // Core Analytics Methods
  trackEvent: (event: MobileAnalyticsEvent) => void;
  trackSpiritualEngagement: (pillar: string, impact: number) => void;
  trackDimensionalInteraction: (interactionType: string, depth: number) => void;
  
  // Performance Monitoring
  trackPerformance: (metric: string, value: number) => void;
  trackError: (error: Error, context: string) => void;
  
  // Session Management
  startNewSession: () => void;
  endSession: () => Promise<SessionReport>;
  
  // Real-time Analytics
  getRealTimeMetrics: () => RealTimeMetrics;
  getSpiritualROI: () => SpiritualROI;
  
  // Export and Reporting
  exportSessionData: () => Promise<AnalyticsExport>;
}

interface SessionReport {
  sessionId: string;
  duration: number;
  totalInteractions: number;
  spiritualEngagement: number;
  dimensionalExperience: number;
  performanceScore: number;
}

interface RealTimeMetrics {
  engagementRate: number;
  spiritualAlignment: number;
  performanceHealth: number;
  dimensionalFlow: number;
}

interface SpiritualROI {
  ethicalImpact: number;
  legacyValue: number;
  communityContribution: number;
  culturalPreservation: number;
}

interface AnalyticsExport {
  sessionData: MobileAnalyticsState;
  events: MobileAnalyticsEvent[];
  summary: SessionReport;
  timestamp: number;
}

// =============================================================================
// INITIAL STATE
// =============================================================================

const initialState: MobileAnalyticsState = {
  sessionId: '',
  sessionStartTime: 0,
  lastActivityTime: 0,
  scrollDepth: 0,
  touchInteractions: 0,
  gestureEvents: 0,
  screenTime: 0,
  loadTimes: {
    initialLoad: 0,
    componentRender: 0,
    imageLoad: 0,
  },
  spiritualInteractions: {
    sacredValidationCalls: 0,
    ethicalDecisions: 0,
    legacyBuildingActions: 0,
  },
  dimensionalNavigation: {
    orbInteractions: 0,
    spatialTransitions: 0,
    depthPerceptionEvents: 0,
  },
  errors: [],
  deviceInfo: {
    type: 'mobile',
    platform: 'web',
    osVersion: '',
    screenSize: { width: 0, height: 0 },
    connectionType: 'unknown',
  },
};

// =============================================================================
// ACTION TYPES AND REDUCER
// =============================================================================

type MobileAnalyticsAction =
  | { type: 'INIT_SESSION'; payload: { sessionId: string; deviceInfo: Partial<MobileAnalyticsState['deviceInfo']> } }
  | { type: 'TRACK_EVENT'; payload: MobileAnalyticsEvent }
  | { type: 'UPDATE_SCROLL_DEPTH'; payload: number }
  | { type: 'INCREMENT_INTERACTION'; payload: 'touch' | 'gesture' }
  | { type: 'TRACK_PERFORMANCE'; payload: { metric: keyof MobileAnalyticsState['loadTimes']; value: number } }
  | { type: 'TRACK_SPIRITUAL_INTERACTION'; payload: { type: keyof MobileAnalyticsState['spiritualInteractions']; impact: number } }
  | { type: 'TRACK_DIMENSIONAL_NAV'; payload: { type: keyof MobileAnalyticsState['dimensionalNavigation']; depth: number } }
  | { type: 'RECORD_ERROR'; payload: MobileAnalyticsState['errors'][0] }
  | { type: 'UPDATE_ACTIVITY_TIME' }
  | { type: 'RESET_SESSION' };

function mobileAnalyticsReducer(state: MobileAnalyticsState, action: MobileAnalyticsAction): MobileAnalyticsState {
  switch (action.type) {
    case 'INIT_SESSION':
      return {
        ...initialState,
        sessionId: action.payload.sessionId,
        sessionStartTime: Date.now(),
        lastActivityTime: Date.now(),
        deviceInfo: { ...initialState.deviceInfo, ...action.payload.deviceInfo },
      };

    case 'TRACK_EVENT':
      return {
        ...state,
        lastActivityTime: Date.now(),
      };

    case 'UPDATE_SCROLL_DEPTH':
      return {
        ...state,
        scrollDepth: Math.max(state.scrollDepth, action.payload),
        lastActivityTime: Date.now(),
      };

    case 'INCREMENT_INTERACTION':
      return {
        ...state,
        [action.payload === 'touch' ? 'touchInteractions' : 'gestureEvents']: 
          state[action.payload === 'touch' ? 'touchInteractions' : 'gestureEvents'] + 1,
        lastActivityTime: Date.now(),
      };

    case 'TRACK_PERFORMANCE':
      return {
        ...state,
        loadTimes: {
          ...state.loadTimes,
          [action.payload.metric]: action.payload.value,
        },
      };

    case 'TRACK_SPIRITUAL_INTERACTION':
      return {
        ...state,
        spiritualInteractions: {
          ...state.spiritualInteractions,
          [action.payload.type]: state.spiritualInteractions[action.payload.type] + 1,
        },
        lastActivityTime: Date.now(),
      };

    case 'TRACK_DIMENSIONAL_NAV':
      return {
        ...state,
        dimensionalNavigation: {
          ...state.dimensionalNavigation,
          [action.payload.type]: state.dimensionalNavigation[action.payload.type] + 1,
        },
        lastActivityTime: Date.now(),
      };

    case 'RECORD_ERROR':
      return {
        ...state,
        errors: [...state.errors, action.payload],
        lastActivityTime: Date.now(),
      };

    case 'UPDATE_ACTIVITY_TIME':
      return {
        ...state,
        lastActivityTime: Date.now(),
      };

    case 'RESET_SESSION':
      return {
        ...initialState,
        sessionId: state.sessionId + '_reset_' + Date.now(),
        sessionStartTime: Date.now(),
        lastActivityTime: Date.now(),
        deviceInfo: state.deviceInfo,
      };

    default:
      return state;
  }
}

// =============================================================================
// CONTEXT CREATION
// =============================================================================

const MobileAnalyticsContext = createContext<MobileAnalyticsContextType | null>(null);

// =============================================================================
// PROVIDER COMPONENT
// =============================================================================

interface MobileAnalyticsProviderProps {
  children: React.ReactNode;
  apiEndpoint?: string;
  spiritualConfig?: {
    enableSacredTracking: boolean;
    ethicalValidationRequired: boolean;
    legacyImpactThreshold: number;
  };
}

export function MobileAnalyticsProvider({ 
  children, 
  apiEndpoint = '/api/analytics/mobile',
  spiritualConfig = {
    enableSacredTracking: true,
    ethicalValidationRequired: true,
    legacyImpactThreshold: 0.7,
  }
}: MobileAnalyticsProviderProps) {
  const [state, dispatch] = useReducer(mobileAnalyticsReducer, initialState);
  const { getSacredTimestamp, calculateSpiritualAlignment } = useSpiritualTiming();
  const { validateEthicalContent } = useEthicalValidation();
  const sessionRef = useRef<{ intervalId?: NodeJS.Timeout; startTime?: number }>({});
  const eventQueue = useRef<MobileAnalyticsEvent[]>([]);

  // ===========================================================================
  // SESSION MANAGEMENT
  // ===========================================================================

  const generateSessionId = useCallback((): string => {
    const timestamp = getSacredTimestamp();
    const random = Math.random().toString(36).substr(2, 9);
    return `mobile_${timestamp}_${random}`;
  }, [getSacredTimestamp]);

  const initializeSession = useCallback(() => {
    const deviceInfo = {
      type: (() => {
        const width = window.screen.width;
        if (width < 768) return 'mobile';
        if (width < 1024) return 'tablet';
        return 'mobile'; // Default to mobile for analytics context
      })(),
      platform: (() => {
        const ua = navigator.userAgent;
        if (/iPad|iPhone|iPod/.test(ua)) return 'ios';
        if (/Android/.test(ua)) return 'android';
        return 'web';
      })(),
      osVersion: navigator.userAgent,
      screenSize: { width: window.screen.width, height: window.screen.height },
      connectionType: (navigator as any).connection?.effectiveType || 'unknown',
    };

    const sessionId = generateSessionId();
    dispatch({ 
      type: 'INIT_SESSION', 
      payload: { sessionId, deviceInfo } 
    });

    // Start session monitoring
    sessionRef.current.startTime = Date.now();
    sessionRef.current.intervalId = setInterval(() => {
      dispatch({ type: 'UPDATE_ACTIVITY_TIME' });
    }, 30000); // Update every 30 seconds

    // Track initial load performance
    const initialLoadTime = performance.now();
    dispatch({
      type: 'TRACK_PERFORMANCE',
      payload: { metric: 'initialLoad', value: initialLoadTime },
    });

    // Log session start with spiritual context
    trackEvent({
      type: 'SESSION_START',
      category: 'engagement',
      timestamp: getSacredTimestamp(),
      data: { deviceInfo },
      spiritualContext: {
        pillar: 'faith',
        ethicalScore: 1.0,
        legacyImpact: 0.1,
      },
    });
  }, [generateSessionId, getSacredTimestamp]);

  const endSession = useCallback(async (): Promise<SessionReport> => {
    if (sessionRef.current.intervalId) {
      clearInterval(sessionRef.current.intervalId);
    }

    const sessionDuration = Date.now() - (sessionRef.current.startTime || 0);
    
    // Flush any queued events
    await flushEventQueue();

    const report: SessionReport = {
      sessionId: state.sessionId,
      duration: sessionDuration,
      totalInteractions: state.touchInteractions + state.gestureEvents,
      spiritualEngagement: calculateSpiritualEngagement(),
      dimensionalExperience: calculateDimensionalExperience(),
      performanceScore: calculatePerformanceScore(),
    };

    // Track session end
    trackEvent({
      type: 'SESSION_END',
      category: 'engagement',
      timestamp: getSacredTimestamp(),
      data: report,
      spiritualContext: {
        pillar: 'discipline',
        ethicalScore: 0.9,
        legacyImpact: 0.8,
      },
    });

    return report;
  }, [state, getSacredTimestamp]);

  // ===========================================================================
  // EVENT TRACKING METHODS
  // ===========================================================================

  const trackEvent = useCallback((event: MobileAnalyticsEvent) => {
    // Apply ethical validation if required
    if (spiritualConfig.ethicalValidationRequired && event.spiritualContext) {
      const validation = validateEthicalContent(event.data);
      if (!validation.isValid) {
        console.warn('Ethical validation failed for event:', event.type, validation.errors);
        return;
      }
    }

    dispatch({ type: 'TRACK_EVENT', payload: event });
    eventQueue.current.push(event);

    // Auto-flush queue if it gets too large
    if (eventQueue.current.length >= 10) {
      flushEventQueue();
    }
  }, [validateEthicalContent, spiritualConfig.ethicalValidationRequired]);

  const trackSpiritualEngagement = useCallback((pillar: string, impact: number) => {
    const interactionType = (() => {
      switch (pillar) {
        case 'truth': return 'ethicalDecisions';
        case 'discipline': return 'sacredValidationCalls';
        case 'faith': return 'legacyBuildingActions';
        default: return 'ethicalDecisions';
      }
    })() as keyof MobileAnalyticsState['spiritualInteractions'];

    dispatch({
      type: 'TRACK_SPIRITUAL_INTERACTION',
      payload: { type: interactionType, impact },
    });

    trackEvent({
      type: `SPIRITUAL_${pillar.toUpperCase()}_ENGAGEMENT`,
      category: 'spiritual',
      timestamp: getSacredTimestamp(),
      data: { pillar, impact },
      spiritualContext: {
        pillar: pillar as any,
        ethicalScore: Math.min(1.0, impact * 1.2),
        legacyImpact: impact * 0.8,
      },
    });
  }, [trackEvent, getSacredTimestamp]);

  const trackDimensionalInteraction = useCallback((interactionType: string, depth: number) => {
    const mappedType = (() => {
      switch (interactionType) {
        case 'orb': return 'orbInteractions';
        case 'spatial': return 'spatialTransitions';
        case 'depth': return 'depthPerceptionEvents';
        default: return 'orbInteractions';
      }
    })() as keyof MobileAnalyticsState['dimensionalNavigation'];

    dispatch({
      type: 'TRACK_DIMENSIONAL_NAV',
      payload: { type: mappedType, depth },
    });

    trackEvent({
      type: `DIMENSIONAL_${interactionType.toUpperCase()}`,
      category: 'dimensional',
      timestamp: getSacredTimestamp(),
      data: { interactionType, depth, deviceType: state.deviceInfo.type },
      spiritualContext: {
        pillar: 'faith',
        ethicalScore: 0.8,
        legacyImpact: depth * 0.5,
      },
    });
  }, [trackEvent, getSacredTimestamp, state.deviceInfo.type]);

  // ===========================================================================
  // PERFORMANCE MONITORING
  // ===========================================================================

  const trackPerformance = useCallback((metric: string, value: number) => {
    const mappedMetric = (() => {
      switch (metric) {
        case 'component-render': return 'componentRender';
        case 'image-load': return 'imageLoad';
        default: return 'initialLoad';
      }
    })() as keyof MobileAnalyticsState['loadTimes'];

    dispatch({
      type: 'TRACK_PERFORMANCE',
      payload: { metric: mappedMetric, value },
    });

    trackEvent({
      type: `PERFORMANCE_${metric.toUpperCase()}`,
      category: 'performance',
      timestamp: getSacredTimestamp(),
      data: { metric, value, threshold: getPerformanceThreshold(metric) },
    });
  }, [trackEvent, getSacredTimestamp]);

  const trackError = useCallback((error: Error, context: string) => {
    const spiritualImpact = calculateErrorSpiritualImpact(error, context);

    const errorEvent = {
      type: error.name,
      message: error.message,
      timestamp: Date.now(),
      spiritualImpact,
    };

    dispatch({
      type: 'RECORD_ERROR',
      payload: errorEvent,
    });

    trackEvent({
      type: 'ERROR_OCCURRED',
      category: 'error',
      timestamp: getSacredTimestamp(),
      data: {
        error: error.name,
        message: error.message,
        context,
        stack: error.stack,
        spiritualImpact,
      },
      spiritualContext: {
        pillar: 'truth',
        ethicalScore: 0.3,
        legacyImpact: 0.1,
      },
    });
  }, [trackEvent, getSacredTimestamp]);

  // ===========================================================================
  // ANALYTICS CALCULATIONS
  // ===========================================================================

  const getRealTimeMetrics = useCallback((): RealTimeMetrics => {
    const totalInteractions = state.touchInteractions + state.gestureEvents;
    const sessionDuration = (Date.now() - state.sessionStartTime) / 1000 / 60; // in minutes
    
    return {
      engagementRate: sessionDuration > 0 ? totalInteractions / sessionDuration : 0,
      spiritualAlignment: calculateSpiritualAlignment(state.spiritualInteractions),
      performanceHealth: calculatePerformanceScore(),
      dimensionalFlow: calculateDimensionalFlow(),
    };
  }, [state, calculateSpiritualAlignment]);

  const getSpiritualROI = useCallback((): SpiritualROI => {
    const totalSpiritualActions = Object.values(state.spiritualInteractions).reduce((a, b) => a + b, 0);
    
    return {
      ethicalImpact: Math.min(1.0, totalSpiritualActions * 0.1),
      legacyValue: Math.min(1.0, state.spiritualInteractions.legacyBuildingActions * 0.3),
      communityContribution: Math.min(1.0, totalSpiritualActions * 0.2),
      culturalPreservation: Math.min(1.0, state.spiritualInteractions.sacredValidationCalls * 0.4),
    };
  }, [state]);

  // ===========================================================================
  // UTILITY FUNCTIONS
  // ===========================================================================

  const calculateSpiritualEngagement = (): number => {
    const total = Object.values(state.spiritualInteractions).reduce((a, b) => a + b, 0);
    return Math.min(1.0, total / 100); // Normalize to 0-1 scale
  };

  const calculateDimensionalExperience = (): number => {
    const total = Object.values(state.dimensionalNavigation).reduce((a, b) => a + b, 0);
    return Math.min(1.0, total / 50); // Normalize to 0-1 scale
  };

  const calculatePerformanceScore = (): number => {
    const loadTimes = Object.values(state.loadTimes);
    const avgLoadTime = loadTimes.reduce((a, b) => a + b, 0) / loadTimes.length;
    return Math.max(0, 1 - (avgLoadTime / 1000)); // Inverse relationship with load time
  };

  const calculateDimensionalFlow = (): number => {
    const { orbInteractions, spatialTransitions, depthPerceptionEvents } = state.dimensionalNavigation;
    return (orbInteractions * 0.4 + spatialTransitions * 0.3 + depthPerceptionEvents * 0.3) / 10;
  };

  const calculateErrorSpiritualImpact = (error: Error, context: string): 'low' | 'medium' | 'high' => {
    if (context.includes('sacred') || context.includes('ethical')) return 'high';
    if (context.includes('dimensional') || context.includes('spiritual')) return 'medium';
    return 'low';
  };

  const getPerformanceThreshold = (metric: string): number => {
    switch (metric) {
      case 'initialLoad': return 1000;
      case 'componentRender': return 100;
      case 'imageLoad': return 500;
      default: return 1000;
    }
  };

  const flushEventQueue = async (): Promise<void> => {
    if (eventQueue.current.length === 0) return;

    const eventsToFlush = [...eventQueue.current];
    eventQueue.current = [];

    try {
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Spiritual-Session': state.sessionId,
        },
        body: JSON.stringify({
          events: eventsToFlush,
          sessionId: state.sessionId,
          timestamp: getSacredTimestamp(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to flush events: ${response.statusText}`);
      }
    } catch (error) {
      console.error('Failed to flush analytics events:', error);
      // Requeue events if flush fails
      eventQueue.current.unshift(...eventsToFlush);
    }
  };

  const exportSessionData = useCallback(async (): Promise<AnalyticsExport> => {
    const sessionReport = await endSession();
    
    return {
      sessionData: state,
      events: [...eventQueue.current],
      summary: sessionReport,
      timestamp: getSacredTimestamp(),
    };
  }, [state, endSession, getSacredTimestamp]);

  // ===========================================================================
  // EFFECTS AND INITIALIZATION
  // ===========================================================================

  useEffect(() => {
    initializeSession();

    return () => {
      if (sessionRef.current.intervalId) {
        clearInterval(sessionRef.current.intervalId);
      }
      // Auto-end session on unmount
      endSession().catch(console.error);
    };
  }, [initializeSession, endSession]);

  // Track scroll depth
  useEffect(() => {
    const handleScroll = () => {
      const scrollDepth = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      dispatch({ type: 'UPDATE_SCROLL_DEPTH', payload: scrollDepth });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track touch interactions
  useEffect(() => {
    const handleTouch = () => {
      dispatch({ type: 'INCREMENT_INTERACTION', payload: 'touch' });
    };

    document.addEventListener('touchstart', handleTouch, { passive: true });
    return () => document.removeEventListener('touchstart', handleTouch);
  }, []);

  // Auto-flush events periodically
  useEffect(() => {
    const flushInterval = setInterval(flushEventQueue, 30000); // Every 30 seconds
    return () => clearInterval(flushInterval);
  }, []);

  // ===========================================================================
  // CONTEXT VALUE
  // ===========================================================================

  const contextValue: MobileAnalyticsContextType = {
    state,
    trackEvent,
    trackSpiritualEngagement,
    trackDimensionalInteraction,
    trackPerformance,
    trackError,
    startNewSession: initializeSession,
    endSession,
    getRealTimeMetrics,
    getSpiritualROI,
    exportSessionData,
  };

  return (
    <MobileAnalyticsContext.Provider value={contextValue}>
      {children}
    </MobileAnalyticsContext.Provider>
  );
}

// =============================================================================
// HOOK FOR USING THE CONTEXT
// =============================================================================

export function useMobileAnalytics(): MobileAnalyticsContextType {
  const context = useContext(MobileAnalyticsContext);
  
  if (!context) {
    throw new Error(
      'useMobileAnalytics must be used within a MobileAnalyticsProvider. ' +
      'Please wrap your component with <MobileAnalyticsProvider> to enable ' +
      'spiritual mobile analytics tracking and dimensional experience monitoring.'
    );
  }
  
  return context;
}

// =============================================================================
// HOOK FOR QUICK EVENT TRACKING
// =============================================================================

export function useMobileAnalyticsEvent() {
  const { trackEvent, trackSpiritualEngagement, trackDimensionalInteraction, trackPerformance, trackError } = useMobileAnalytics();

  return {
    trackScreenView: (screenName: string, spiritualContext?: any) => {
      trackEvent({
        type: 'SCREEN_VIEW',
        category: 'engagement',
        timestamp: Date.now(),
        data: { screenName },
        spiritualContext,
      });
    },

    trackTouchInteraction: (element: string, interactionType: string) => {
      trackEvent({
        type: 'TOUCH_INTERACTION',
        category: 'engagement',
        timestamp: Date.now(),
        data: { element, interactionType },
        spiritualContext: {
          pillar: 'discipline',
          ethicalScore: 0.9,
          legacyImpact: 0.2,
        },
      });
    },

    trackGesture: (gestureType: string, complexity: number) => {
      trackEvent({
        type: 'GESTURE_PERFORMED',
        category: 'engagement',
        timestamp: Date.now(),
        data: { gestureType, complexity },
        spiritualContext: {
          pillar: 'faith',
          ethicalScore: 0.8,
          legacyImpact: complexity * 0.3,
        },
      });
    },

    trackSpiritualEngagement,
    trackDimensionalInteraction,
    trackPerformance,
    trackError,
  };
}

export default MobileAnalyticsContext;