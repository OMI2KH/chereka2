// web/core/contexts/philosophy-context.js

'use client';

import React, { createContext, useContext, useReducer, useCallback, useMemo, useEffect } from 'react';
import { useSpiritualTiming } from '../hooks/use-spiritual-timing';
import { useEthicalValidation } from '../hooks/use-ethical-validation';
import { sacredConstants } from '../../utils/sacred-formatters';
import { spiritualHelpers } from '../../utils/spiritual-helpers';

/**
 * @typedef {Object} PillarState
 * @property {string} name - Pillar name (Truth, Discipline, Faith)
 * @property {number} activationLevel - Current activation level (0-100)
 * @property {boolean} isActive - Whether pillar is currently active
 * @property {number} lastActivation - Timestamp of last activation
 * @property {Array} activationHistory - History of activations
 */

/**
 * @typedef {Object} PhilosophyState
 * @property {Object} pillars - The three spiritual pillars
 * @property {PillarState} pillars.truth - Truth pillar state
 * @property {PillarState} pillars.discipline - Discipline pillar state
 * @property {PillarState} pillars.faith - Faith pillar state
 * @property {string} activePillar - Currently active pillar name
 * @property {number} spiritualAlignment - Overall spiritual alignment score (0-100)
 * @property {Array} ethicalDecisions - History of ethical decisions made
 * @property {Object} legacyMetrics - Legacy building metrics
 * @property {boolean} isManifestoRevealed - Whether spiritual manifesto is revealed
 * @property {Object} dimensionalConnection - Connection state with dimensional scroll
 * @property {Object} culturalContext - Current cultural context settings
 * @property {Array} wisdomStream - Real-time wisdom messages stream
 */

/**
 * @typedef {Object} PhilosophyActions
 * @property {Function} activatePillar - Activate a spiritual pillar
 * @property {Function} makeEthicalDecision - Make an ethical decision with spiritual guidance
 * @property {Function} updateSpiritualAlignment - Recalculate spiritual alignment
 * @property {Function} revealManifesto - Reveal spiritual manifesto content
 * @property {Function} addWisdomMessage - Add wisdom message to stream
 * @property {Function} updateCulturalContext - Update cultural context for decisions
 * @property {Function} resetPhilosophy - Reset philosophy state (with spiritual safeguards)
 * @property {Function} syncWithDimensionalScroll - Sync with dimensional scroll system
 */

// Initial state aligned with spiritual architecture
const initialState = {
  pillars: {
    truth: {
      name: 'Truth',
      activationLevel: 0,
      isActive: false,
      lastActivation: 0,
      activationHistory: [],
      corePrinciples: [
        'Authentic Expression',
        'Transparent Communication', 
        'Reality Alignment',
        'Knowledge Integrity',
        'Honest Reflection'
      ]
    },
    discipline: {
      name: 'Discipline',
      activationLevel: 0,
      isActive: false,
      lastActivation: 0,
      activationHistory: [],
      corePrinciples: [
        'Consistent Action',
        'Focused Execution',
        'Routine Excellence',
        'Self-Mastery',
        'Purposeful Practice'
      ]
    },
    faith: {
      name: 'Faith',
      activationLevel: 0,
      isActive: false,
      lastActivation: 0,
      activationHistory: [],
      corePrinciples: [
        'Trust in Process',
        'Belief in Purpose',
        'Spiritual Confidence',
        'Divine Timing',
        'Soulful Surrender'
      ]
    }
  },
  activePillar: null,
  spiritualAlignment: 0,
  ethicalDecisions: [],
  legacyMetrics: {
    generationalImpact: 0,
    culturalContribution: 0,
    wisdomTransmission: 0,
    ethicalInfluence: 0
  },
  isManifestoRevealed: false,
  dimensionalConnection: {
    isConnected: false,
    scrollDepth: 0,
    temporalAlignment: 0,
    spiritualResonance: 0
  },
  culturalContext: {
    region: 'global',
    traditions: [],
    values: [],
    sensitivityLevel: 'high'
  },
  wisdomStream: [],
  spiritualAudit: {
    lastAudit: Date.now(),
    complianceScore: 100,
    ethicalBreaches: 0,
    alignmentTrend: 'stable'
  }
};

// Action types for spiritual state management
const PHILOSOPHY_ACTIONS = {
  ACTIVATE_PILLAR: 'ACTIVATE_PILLAR',
  DEACTIVATE_PILLAR: 'DEACTIVATE_PILLAR',
  UPDATE_SPIRITUAL_ALIGNMENT: 'UPDATE_SPIRITUAL_ALIGNMENT',
  MAKE_ETHICAL_DECISION: 'MAKE_ETHICAL_DECISION',
  REVEAL_MANIFESTO: 'REVEAL_MANIFESTO',
  ADD_WISDOM_MESSAGE: 'ADD_WISDOM_MESSAGE',
  UPDATE_CULTURAL_CONTEXT: 'UPDATE_CULTURAL_CONTEXT',
  SYNC_DIMENSIONAL_CONNECTION: 'SYNC_DIMENSIONAL_CONNECTION',
  UPDATE_LEGACY_METRICS: 'UPDATE_LEGACY_METRICS',
  RESET_PHILOSOPHY: 'RESET_PHILOSOPHY',
  SPIRITUAL_AUDIT: 'SPIRITUAL_AUDIT'
};

/**
 * Spiritual philosophy reducer with ethical safeguards
 */
const philosophyReducer = (state, action) => {
  const { getSacredTiming, calculateSpiritualCycle } = useSpiritualTiming();
  
  switch (action.type) {
    case PHILOSOPHY_ACTIONS.ACTIVATE_PILLAR: {
      const { pillarName, activationStrength = 50 } = action.payload;
      
      if (!state.pillars[pillarName]) {
        console.warn(`Attempted to activate unknown pillar: ${pillarName}`);
        return state;
      }

      // Spiritual cooldown check
      const now = Date.now();
      const lastActivation = state.pillars[pillarName].lastActivation;
      const cooldownPeriod = sacredConstants.PILLAR_COOLDOWN;
      
      if (now - lastActivation < cooldownPeriod) {
        console.warn(`Pillar ${pillarName} is in spiritual cooldown`);
        return state;
      }

      // Calculate new activation level with spiritual resonance
      const baseActivation = Math.min(100, Math.max(0, activationStrength));
      const spiritualBonus = state.spiritualAlignment * 0.1;
      const finalActivation = Math.min(100, baseActivation + spiritualBonus);

      const updatedPillar = {
        ...state.pillars[pillarName],
        activationLevel: finalActivation,
        isActive: true,
        lastActivation: now,
        activationHistory: [
          ...state.pillars[pillarName].activationHistory,
          { timestamp: now, level: finalActivation, strength: activationStrength }
        ].slice(-sacredConstants.ACTIVATION_HISTORY_LIMIT) // Keep only recent history
      };

      // Deactivate other pillars when activating a new one
      const updatedPillars = {
        ...state.pillars,
        [pillarName]: updatedPillar
      };

      // Deactivate previously active pillar
      Object.keys(updatedPillars).forEach(pillar => {
        if (pillar !== pillarName && updatedPillars[pillar].isActive) {
          updatedPillars[pillar] = {
            ...updatedPillars[pillar],
            isActive: false
          };
        }
      });

      return {
        ...state,
        pillars: updatedPillars,
        activePillar: pillarName
      };
    }

    case PHILOSOPHY_ACTIONS.DEACTIVATE_PILLAR: {
      const { pillarName } = action.payload;
      
      if (!state.pillars[pillarName]) {
        return state;
      }

      const updatedPillar = {
        ...state.pillars[pillarName],
        isActive: false
      };

      return {
        ...state,
        pillars: {
          ...state.pillars,
          [pillarName]: updatedPillar
        },
        activePillar: state.activePillar === pillarName ? null : state.activePillar
      };
    }

    case PHILOSOPHY_ACTIONS.MAKE_ETHICAL_DECISION: {
      const { decision, context, spiritualGuidance } = action.payload;
      
      const ethicalDecision = {
        id: spiritualHelpers.generateSacredId(),
        timestamp: Date.now(),
        decision,
        context,
        spiritualGuidance,
        pillarUsed: state.activePillar,
        alignmentImpact: calculateAlignmentImpact(decision, spiritualGuidance),
        culturalAppropriateness: checkCulturalAppropriateness(decision, state.culturalContext)
      };

      // Update legacy metrics based on decision impact
      const legacyImpact = calculateLegacyImpact(ethicalDecision);

      return {
        ...state,
        ethicalDecisions: [
          ethicalDecision,
          ...state.ethicalDecisions
        ].slice(0, sacredConstants.DECISION_HISTORY_LIMIT),
        legacyMetrics: {
          ...state.legacyMetrics,
          ...legacyImpact
        }
      };
    }

    case PHILOSOPHY_ACTIONS.UPDATE_SPIRITUAL_ALIGNMENT: {
      const { decisions = state.ethicalDecisions, pillars = state.pillars } = action.payload;
      
      const alignmentScore = calculateSpiritualAlignment(decisions, pillars);
      
      return {
        ...state,
        spiritualAlignment: alignmentScore
      };
    }

    case PHILOSOPHY_ACTIONS.REVEAL_MANIFESTO: {
      return {
        ...state,
        isManifestoRevealed: true
      };
    }

    case PHILOSOPHY_ACTIONS.ADD_WISDOM_MESSAGE: {
      const { message, source, priority = 'medium' } = action.payload;
      
      const wisdomMessage = {
        id: spiritualHelpers.generateSacredId(),
        timestamp: Date.now(),
        message,
        source,
        priority,
        pillarRelevance: calculatePillarRelevance(message)
      };

      return {
        ...state,
        wisdomStream: [
          wisdomMessage,
          ...state.wisdomStream
        ].slice(0, sacredConstants.WISDOM_STREAM_LIMIT)
      };
    }

    case PHILOSOPHY_ACTIONS.UPDATE_CULTURAL_CONTEXT: {
      const { region, traditions, values, sensitivityLevel } = action.payload;
      
      return {
        ...state,
        culturalContext: {
          region: region || state.culturalContext.region,
          traditions: traditions || state.culturalContext.traditions,
          values: values || state.culturalContext.values,
          sensitivityLevel: sensitivityLevel || state.culturalContext.sensitivityLevel
        }
      };
    }

    case PHILOSOPHY_ACTIONS.SYNC_DIMENSIONAL_CONNECTION: {
      const { scrollDepth, temporalAlignment, spiritualResonance } = action.payload;
      
      return {
        ...state,
        dimensionalConnection: {
          isConnected: true,
          scrollDepth: scrollDepth || state.dimensionalConnection.scrollDepth,
          temporalAlignment: temporalAlignment || state.dimensionalConnection.temporalAlignment,
          spiritualResonance: spiritualResonance || state.dimensionalConnection.spiritualResonance
        }
      };
    }

    case PHILOSOPHY_ACTIONS.UPDATE_LEGACY_METRICS: {
      const { metrics } = action.payload;
      
      return {
        ...state,
        legacyMetrics: {
          ...state.legacyMetrics,
          ...metrics
        }
      };
    }

    case PHILOSOPHY_ACTIONS.SPIRITUAL_AUDIT: {
      const { complianceScore, ethicalBreaches, alignmentTrend } = action.payload;
      
      return {
        ...state,
        spiritualAudit: {
          lastAudit: Date.now(),
          complianceScore: complianceScore || state.spiritualAudit.complianceScore,
          ethicalBreaches: ethicalBreaches || state.spiritualAudit.ethicalBreaches,
          alignmentTrend: alignmentTrend || state.spiritualAudit.alignmentTrend
        }
      };
    }

    case PHILOSOPHY_ACTIONS.RESET_PHILOSOPHY: {
      // Spiritual safeguard - only reset if alignment is critically low
      if (state.spiritualAlignment > 20) {
        console.warn('Philosophy reset prevented: spiritual alignment too high');
        return state;
      }

      return {
        ...initialState,
        culturalContext: state.culturalContext, // Preserve cultural context
        spiritualAudit: {
          ...initialState.spiritualAudit,
          lastAudit: Date.now(),
          ethicalBreaches: state.spiritualAudit.ethicalBreaches + 1
        }
      };
    }

    default:
      return state;
  }
};

// Spiritual calculation utilities
const calculateAlignmentImpact = (decision, guidance) => {
  const baseImpact = decision.complexity * 0.1;
  const guidanceBonus = guidance.clarity * 0.2;
  return Math.min(10, baseImpact + guidanceBonus);
};

const checkCulturalAppropriateness = (decision, culturalContext) => {
  const sensitivityWeights = {
    low: 0.8,
    medium: 1.0,
    high: 1.2
  };
  
  const baseScore = decision.culturalRelevance || 0.5;
  const sensitivityMultiplier = sensitivityWeights[culturalContext.sensitivityLevel] || 1.0;
  
  return Math.min(1, baseScore * sensitivityMultiplier);
};

const calculateLegacyImpact = (decision) => {
  const impact = {
    generationalImpact: decision.alignmentImpact * 0.1,
    culturalContribution: decision.culturalAppropriateness * 0.15,
    wisdomTransmission: decision.spiritualGuidance.wisdomLevel * 0.2,
    ethicalInfluence: decision.alignmentImpact * 0.25
  };
  
  return impact;
};

const calculateSpiritualAlignment = (decisions, pillars) => {
  if (decisions.length === 0) return 50; // Default neutral alignment
  
  const decisionScore = decisions.reduce((acc, decision) => {
    return acc + (decision.alignmentImpact || 0);
  }, 0) / decisions.length;

  const pillarScore = Object.values(pillars).reduce((acc, pillar) => {
    return acc + (pillar.activationLevel || 0);
  }, 0) / Object.keys(pillars).length;

  return Math.min(100, (decisionScore * 0.6 + pillarScore * 0.4) * 100);
};

const calculatePillarRelevance = (message) => {
  const pillarKeywords = {
    truth: ['truth', 'authentic', 'honest', 'transparent', 'real'],
    discipline: ['discipline', 'consistent', 'focused', 'practice', 'routine'],
    faith: ['faith', 'trust', 'believe', 'surrender', 'divine']
  };

  const relevance = {};
  Object.keys(pillarKeywords).forEach(pillar => {
    const matches = pillarKeywords[pillar].filter(keyword => 
      message.toLowerCase().includes(keyword.toLowerCase())
    );
    relevance[pillar] = matches.length / pillarKeywords[pillar].length;
  });

  return relevance;
};

// Create Philosophy Context
const PhilosophyContext = createContext();

/**
 * Enterprise Philosophy Provider with Spiritual Integration
 */
export const PhilosophyProvider = ({ children }) => {
  const [state, dispatch] = useReducer(philosophyReducer, initialState);
  const { validateEthicalContent } = useEthicalValidation();
  const { getSpiritualCycle, isSacredTiming } = useSpiritualTiming();

  // Auto-update spiritual alignment when decisions or pillars change
  useEffect(() => {
    dispatch({
      type: PHILOSOPHY_ACTIONS.UPDATE_SPIRITUAL_ALIGNMENT,
      payload: { decisions: state.ethicalDecisions, pillars: state.pillars }
    });
  }, [state.ethicalDecisions, state.pillars]);

  // Spiritual audit on regular intervals
  useEffect(() => {
    const auditInterval = setInterval(() => {
      const complianceScore = calculateComplianceScore(state);
      dispatch({
        type: PHILOSOPHY_ACTIONS.SPIRITUAL_AUDIT,
        payload: {
          complianceScore,
          ethicalBreaches: state.spiritualAudit.ethicalBreaches,
          alignmentTrend: calculateAlignmentTrend(state)
        }
      });
    }, sacredConstants.AUDIT_INTERVAL);

    return () => clearInterval(auditInterval);
  }, [state]);

  /**
   * Activate a spiritual pillar with ethical validation
   */
  const activatePillar = useCallback(async (pillarName, activationStrength = 50) => {
    // Ethical validation
    const validation = await validateEthicalContent({
      action: 'activate_pillar',
      pillar: pillarName,
      strength: activationStrength,
      context: state.culturalContext
    });

    if (!validation.isValid) {
      throw new Error(`Ethical validation failed: ${validation.message}`);
    }

    // Spiritual timing check
    if (!isSacredTiming()) {
      console.warn('Pillar activation outside optimal spiritual timing');
    }

    dispatch({
      type: PHILOSOPHY_ACTIONS.ACTIVATE_PILLAR,
      payload: { pillarName, activationStrength }
    });

    // Add wisdom message for significant activations
    if (activationStrength > 70) {
      dispatch({
        type: PHILOSOPHY_ACTIONS.ADD_WISDOM_MESSAGE,
        payload: {
          message: `Pillar of ${pillarName} activated with great strength`,
          source: 'pillar_system',
          priority: 'high'
        }
      });
    }
  }, [state.culturalContext, validateEthicalContent, isSacredTiming]);

  /**
   * Make an ethical decision with spiritual guidance
   */
  const makeEthicalDecision = useCallback(async (decision, context) => {
    // Validate decision with spiritual framework
    const spiritualGuidance = await generateSpiritualGuidance(decision, context);
    
    const validation = await validateEthicalContent({
      action: 'ethical_decision',
      decision,
      context: { ...context, ...state.culturalContext },
      guidance: spiritualGuidance
    });

    if (!validation.isValid) {
      throw new Error(`Ethical decision rejected: ${validation.message}`);
    }

    dispatch({
      type: PHILOSOPHY_ACTIONS.MAKE_ETHICAL_DECISION,
      payload: { decision, context, spiritualGuidance }
    });

    return spiritualGuidance;
  }, [state.culturalContext, validateEthicalContent]);

  /**
   * Sync philosophy state with dimensional scroll system
   */
  const syncWithDimensionalScroll = useCallback((scrollData) => {
    dispatch({
      type: PHILOSOPHY_ACTIONS.SYNC_DIMENSIONAL_CONNECTION,
      payload: scrollData
    });
  }, []);

  /**
   * Update cultural context for spiritual decisions
   */
  const updateCulturalContext = useCallback((contextUpdate) => {
    dispatch({
      type: PHILOSOPHY_ACTIONS.UPDATE_CULTURAL_CONTEXT,
      payload: contextUpdate
    });
  }, []);

  /**
   * Reveal spiritual manifesto with dimensional alignment
   */
  const revealManifesto = useCallback(() => {
    dispatch({ type: PHILOSOPHY_ACTIONS.REVEAL_MANIFESTO });
    
    // Add significant wisdom message
    dispatch({
      type: PHILOSOPHY_ACTIONS.ADD_WISDOM_MESSAGE,
      payload: {
        message: 'Spiritual Manifesto Revealed - Truth, Discipline, Faith aligned',
        source: 'manifesto_system',
        priority: 'highest'
      }
    });
  }, []);

  /**
   * Reset philosophy state with spiritual safeguards
   */
  const resetPhilosophy = useCallback(() => {
    dispatch({ type: PHILOSOPHY_ACTIONS.RESET_PHILOSOPHY });
  }, []);

  // Memoized context value for performance
  const contextValue = useMemo(() => ({
    // State
    ...state,
    
    // Actions
    activatePillar,
    makeEthicalDecision,
    syncWithDimensionalScroll,
    updateCulturalContext,
    revealManifesto,
    resetPhilosophy,
    
    // Derived state
    isPhilosophyActive: state.activePillar !== null,
    canActivatePillar: (pillarName) => {
      const pillar = state.pillars[pillarName];
      if (!pillar) return false;
      
      const now = Date.now();
      return now - pillar.lastActivation >= sacredConstants.PILLAR_COOLDOWN;
    },
    
    // Spiritual analytics
    getPillarEfficiency: (pillarName) => {
      const pillar = state.pillars[pillarName];
      if (!pillar || pillar.activationHistory.length === 0) return 0;
      
      const recentActivations = pillar.activationHistory.slice(-5);
      const averageActivation = recentActivations.reduce((acc, act) => acc + act.level, 0) / recentActivations.length;
      return averageActivation;
    },
    
    getWisdomStreamByPriority: (priority) => {
      return state.wisdomStream.filter(message => message.priority === priority);
    }
  }), [state, activatePillar, makeEthicalDecision, syncWithDimensionalScroll, updateCulturalContext, revealManifesto, resetPhilosophy]);

  return (
    <PhilosophyContext.Provider value={contextValue}>
      {children}
    </PhilosophyContext.Provider>
  );
};

// Helper function to generate spiritual guidance
const generateSpiritualGuidance = async (decision, context) => {
  // In a real implementation, this would call AI services
  return {
    clarity: Math.random() * 10,
    wisdomLevel: Math.random() * 10,
    pillarAlignment: {
      truth: Math.random(),
      discipline: Math.random(),
      faith: Math.random()
    },
    recommendedAction: 'Proceed with spiritual consideration',
    riskAssessment: 'low'
  };
};

// Compliance scoring
const calculateComplianceScore = (state) => {
  const decisionScore = state.ethicalDecisions.length > 0 
    ? state.ethicalDecisions.reduce((acc, decision) => acc + decision.alignmentImpact, 0) / state.ethicalDecisions.length 
    : 0.5;
  
  const pillarScore = Object.values(state.pillars).reduce((acc, pillar) => 
    acc + (pillar.activationLevel / 100), 0) / Object.keys(state.pillars).length;
  
  return Math.min(100, (decisionScore * 0.7 + pillarScore * 0.3) * 100);
};

// Alignment trend calculation
const calculateAlignmentTrend = (state) => {
  if (state.ethicalDecisions.length < 2) return 'stable';
  
  const recentDecisions = state.ethicalDecisions.slice(0, 5);
  const averageRecent = recentDecisions.reduce((acc, decision) => acc + decision.alignmentImpact, 0) / recentDecisions.length;
  const averageHistorical = state.ethicalDecisions.reduce((acc, decision) => acc + decision.alignmentImpact, 0) / state.ethicalDecisions.length;
  
  if (averageRecent > averageHistorical + 0.1) return 'improving';
  if (averageRecent < averageHistorical - 0.1) return 'declining';
  return 'stable';
};

/**
 * Hook to use philosophy context with error handling
 */
export const usePhilosophy = () => {
  const context = useContext(PhilosophyContext);
  
  if (!context) {
    throw new Error('usePhilosophy must be used within a PhilosophyProvider');
  }
  
  return context;
};

/**
 * Higher-order component for philosophy integration
 */
export const withPhilosophy = (Component) => {
  return function PhilosophyComponent(props) {
    const philosophy = usePhilosophy();
    return <Component {...props} philosophy={philosophy} />;
  };
};

export default PhilosophyContext;