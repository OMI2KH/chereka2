/**
 * @file use-spiritual-timing.js
 * @description Enterprise-grade spiritual timing and synchronization hook
 * @version 1.0.0
 * @module hooks/spiritual-timing
 */

import { useCallback, useRef, useEffect, useMemo } from 'react';
import { useSpiritualContext } from '../contexts/spiritual-context';
import { useEthicalValidation } from './use-ethical-validation';
import { spiritualTimingConstants } from '../../utils/spiritual-helpers';
import { createSacredInterval } from '../../utils/sacred-formatters';

/**
 * @typedef {Object} SpiritualTimingConfig
 * @property {number} [interval] - Timing interval in milliseconds
 * @property {boolean} [enableSacredCycles] - Enable spiritual cycle synchronization
 * @property {string} [timingMode] - Timing mode: 'meditative' | 'energetic' | 'balanced'
 * @property {boolean} [enableEthicalValidation] - Enable ethical timing validation
 * @property {number} [maxDuration] - Maximum duration for timing operations
 */

/**
 * @typedef {Object} SpiritualTimingState
 * @property {boolean} isActive - Whether timing is active
 * @property {number} elapsedTime - Elapsed time in milliseconds
 * @property {number} spiritualCycle - Current spiritual cycle index
 * @property {string} currentPhase - Current spiritual phase
 * @property {boolean} isAligned - Whether timing is spiritually aligned
 */

/**
 * @typedef {Object} SpiritualTimingActions
 * @property {Function} startTiming - Start spiritual timing
 * @property {Function} pauseTiming - Pause timing
 * @property {Function} resetTiming - Reset timing to initial state
 * @property {Function} syncWithUniversal - Sync with universal spiritual timing
 * @property {Function} calculateOptimalTiming - Calculate optimal timing for spiritual activities
 */

/**
 * Enterprise spiritual timing hook for synchronized spiritual experiences
 * @param {SpiritualTimingConfig} config - Configuration object
 * @returns {[SpiritualTimingState, SpiritualTimingActions]} Timing state and actions
 */
export const useSpiritualTiming = (config = {}) => {
  const {
    interval = spiritualTimingConstants.DEFAULT_INTERVAL,
    enableSacredCycles = true,
    timingMode = 'balanced',
    enableEthicalValidation = true,
    maxDuration = spiritualTimingConstants.MAX_DURATION
  } = config;

  // Context and external hooks
  const { spiritualState, dispatchSpiritualAction } = useSpiritualContext();
  const { validateEthicalTiming, checkSpiritualAlignment } = useEthicalValidation();
  
  // Refs for performance and cleanup
  const timerRef = useRef(null);
  const startTimeRef = useRef(null);
  const elapsedTimeRef = useRef(0);
  const cycleCounterRef = useRef(0);
  const rafIdRef = useRef(null);

  // Spiritual timing state
  const [timingState, setTimingState] = useState({
    isActive: false,
    elapsedTime: 0,
    spiritualCycle: 0,
    currentPhase: 'stillness',
    isAligned: false,
    energyLevel: 0,
    synchronizationScore: 0
  });

  /**
   * Calculate spiritual phase based on elapsed time and cycles
   * @param {number} time - Current elapsed time
   * @param {number} cycle - Current spiritual cycle
   * @returns {string} Spiritual phase
   */
  const calculateSpiritualPhase = useCallback((time, cycle) => {
    const phaseIndex = Math.floor((time % spiritualTimingConstants.CYCLE_DURATION) / 
      spiritualTimingConstants.PHASE_DURATION);
    
    const phases = ['stillness', 'intention', 'energy', 'manifestation', 'integration'];
    return phases[phaseIndex % phases.length];
  }, []);

  /**
   * Calculate energy level based on timing and spiritual alignment
   * @param {number} time - Elapsed time
   * @param {string} phase - Current spiritual phase
   * @returns {number} Energy level (0-100)
   */
  const calculateEnergyLevel = useCallback((time, phase) => {
    const baseEnergy = Math.sin((time / spiritualTimingConstants.CYCLE_DURATION) * Math.PI * 2) * 50 + 50;
    const phaseMultipliers = {
      stillness: 0.3,
      intention: 0.7,
      energy: 1.0,
      manifestation: 0.9,
      integration: 0.5
    };
    
    return Math.max(0, Math.min(100, baseEnergy * phaseMultipliers[phase]));
  }, []);

  /**
   * Validate timing configuration for ethical compliance
   * @param {SpiritualTimingConfig} timingConfig - Configuration to validate
   * @returns {boolean} Validation result
   */
  const validateTimingConfig = useCallback(async (timingConfig) => {
    if (!enableEthicalValidation) return true;

    try {
      const validationResult = await validateEthicalTiming({
        interval: timingConfig.interval,
        maxDuration: timingConfig.maxDuration,
        timingMode: timingConfig.timingMode
      });

      if (!validationResult.isValid) {
        console.warn('Spiritual timing validation failed:', validationResult.errors);
        return false;
      }

      return true;
    } catch (error) {
      console.error('Timing validation error:', error);
      return false;
    }
  }, [enableEthicalValidation, validateEthicalTiming]);

  /**
   * Start spiritual timing with synchronization
   */
  const startTiming = useCallback(async () => {
    // Validate configuration before starting
    if (!await validateTimingConfig(config)) {
      console.error('Cannot start timing: Ethical validation failed');
      return;
    }

    // Reset state for new timing session
    startTimeRef.current = Date.now() - elapsedTimeRef.current;
    cycleCounterRef.current = 0;

    setTimingState(prev => ({
      ...prev,
      isActive: true,
      isAligned: false
    }));

    // Dispatch spiritual action
    dispatchSpiritualAction({
      type: 'TIMING_STARTED',
      payload: {
        timestamp: Date.now(),
        config,
        spiritualCycle: cycleCounterRef.current
      }
    });

    // Create sacred timing interval
    timerRef.current = createSacredInterval(() => {
      const currentTime = Date.now();
      const elapsed = currentTime - startTimeRef.current;
      
      // Check maximum duration
      if (elapsed > maxDuration) {
        pauseTiming();
        dispatchSpiritualAction({
          type: 'TIMING_COMPLETED',
          payload: { reason: 'max_duration_reached', elapsedTime: elapsed }
        });
        return;
      }

      elapsedTimeRef.current = elapsed;
      
      // Calculate spiritual cycle
      const newCycle = Math.floor(elapsed / spiritualTimingConstants.CYCLE_DURATION);
      if (newCycle !== cycleCounterRef.current) {
        cycleCounterRef.current = newCycle;
        dispatchSpiritualAction({
          type: 'SPIRITUAL_CYCLE_ADVANCED',
          payload: { cycle: newCycle, elapsedTime: elapsed }
        });
      }

      // Calculate current phase and energy
      const currentPhase = calculateSpiritualPhase(elapsed, newCycle);
      const energyLevel = calculateEnergyLevel(elapsed, currentPhase);
      
      // Check spiritual alignment
      const alignmentCheck = checkSpiritualAlignment({
        elapsedTime: elapsed,
        cycle: newCycle,
        phase: currentPhase,
        timingMode
      });

      setTimingState(prev => ({
        ...prev,
        elapsedTime: elapsed,
        spiritualCycle: newCycle,
        currentPhase,
        energyLevel,
        isAligned: alignmentCheck.isAligned,
        synchronizationScore: alignmentCheck.synchronizationScore
      }));

    }, interval, {
      timingMode,
      enableSacredCycles,
      spiritualContext: spiritualState
    });

  }, [
    config,
    interval,
    maxDuration,
    timingMode,
    enableSacredCycles,
    validateTimingConfig,
    calculateSpiritualPhase,
    calculateEnergyLevel,
    checkSpiritualAlignment,
    dispatchSpiritualAction,
    spiritualState
  ]);

  /**
   * Pause spiritual timing
   */
  const pauseTiming = useCallback(() => {
    if (timerRef.current) {
      timerRef.current.clear();
      timerRef.current = null;
    }

    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }

    setTimingState(prev => ({
      ...prev,
      isActive: false
    }));

    dispatchSpiritualAction({
      type: 'TIMING_PAUSED',
      payload: {
        elapsedTime: elapsedTimeRef.current,
        spiritualCycle: cycleCounterRef.current
      }
    });
  }, [dispatchSpiritualAction]);

  /**
   * Reset spiritual timing to initial state
   */
  const resetTiming = useCallback(() => {
    pauseTiming();
    
    elapsedTimeRef.current = 0;
    cycleCounterRef.current = 0;
    startTimeRef.current = null;

    setTimingState({
      isActive: false,
      elapsedTime: 0,
      spiritualCycle: 0,
      currentPhase: 'stillness',
      isAligned: false,
      energyLevel: 0,
      synchronizationScore: 0
    });

    dispatchSpiritualAction({
      type: 'TIMING_RESET',
      payload: { timestamp: Date.now() }
    });
  }, [pauseTiming, dispatchSpiritualAction]);

  /**
   * Synchronize with universal spiritual timing
   */
  const syncWithUniversal = useCallback(async () => {
    try {
      dispatchSpiritualAction({
        type: 'UNIVERSAL_SYNC_STARTED',
        payload: { timestamp: Date.now() }
      });

      // Calculate universal spiritual time
      const universalTime = calculateUniversalSpiritualTime();
      const alignment = await checkUniversalAlignment(universalTime);
      
      // Adjust timing based on universal alignment
      if (alignment.isAligned) {
        const adjustment = calculateTimingAdjustment(alignment);
        
        dispatchSpiritualAction({
          type: 'UNIVERSAL_SYNC_COMPLETED',
          payload: {
            universalTime,
            alignment,
            adjustment,
            timestamp: Date.now()
          }
        });

        return {
          success: true,
          alignment,
          adjustment
        };
      }

      return {
        success: false,
        error: 'Unable to achieve universal alignment'
      };

    } catch (error) {
      console.error('Universal synchronization failed:', error);
      dispatchSpiritualAction({
        type: 'UNIVERSAL_SYNC_FAILED',
        payload: { error: error.message, timestamp: Date.now() }
      });
      
      return {
        success: false,
        error: error.message
      };
    }
  }, [dispatchSpiritualAction]);

  /**
   * Calculate optimal timing for spiritual activities
   * @param {string} activityType - Type of spiritual activity
   * @param {Object} preferences - User preferences
   * @returns {Object} Optimal timing recommendations
   */
  const calculateOptimalTiming = useCallback((activityType, preferences = {}) => {
    const baseTiming = spiritualTimingConstants.OPTIMAL_TIMING[activityType] || 
                      spiritualTimingConstants.DEFAULT_OPTIMAL_TIMING;
    
    const currentPhase = timingState.currentPhase;
    const energyLevel = timingState.energyLevel;
    const alignment = timingState.isAligned;

    // Calculate timing adjustments based on current state
    const adjustments = calculateTimingAdjustments({
      activityType,
      currentPhase,
      energyLevel,
      alignment,
      preferences,
      spiritualCycle: timingState.spiritualCycle
    });

    const optimalStart = Date.now() + adjustments.delay;
    const optimalDuration = baseTiming.duration * adjustments.durationMultiplier;

    return {
      optimalStart,
      optimalDuration,
      recommendedPhase: adjustments.recommendedPhase,
      energyRequirement: adjustments.energyRequirement,
      alignmentScore: adjustments.alignmentScore,
      confidence: adjustments.confidence
    };
  }, [timingState]);

  // Cleanup effect
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        timerRef.current.clear();
      }
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  // Spiritual alignment monitoring effect
  useEffect(() => {
    if (timingState.isActive && enableSacredCycles) {
      const checkAlignment = async () => {
        const alignment = await checkSpiritualAlignment({
          elapsedTime: timingState.elapsedTime,
          cycle: timingState.spiritualCycle,
          phase: timingState.currentPhase,
          timingMode
        });

        if (alignment.isAligned !== timingState.isAligned) {
          setTimingState(prev => ({
            ...prev,
            isAligned: alignment.isAligned,
            synchronizationScore: alignment.synchronizationScore
          }));

          dispatchSpiritualAction({
            type: alignment.isAligned ? 'SPIRITUAL_ALIGNMENT_ACHIEVED' : 'SPIRITUAL_ALIGNMENT_LOST',
            payload: {
              elapsedTime: timingState.elapsedTime,
              cycle: timingState.spiritualCycle,
              phase: timingState.currentPhase,
              synchronizationScore: alignment.synchronizationScore
            }
          });
        }
      };

      const alignmentInterval = setInterval(checkAlignment, 
        spiritualTimingConstants.ALIGNMENT_CHECK_INTERVAL);
      
      return () => clearInterval(alignmentInterval);
    }
  }, [
    timingState.isActive,
    timingState.elapsedTime,
    timingState.spiritualCycle,
    timingState.currentPhase,
    enableSacredCycles,
    timingMode,
    checkSpiritualAlignment,
    dispatchSpiritualAction
  ]);

  // Memoized return value for performance
  const timingActions = useMemo(() => ({
    startTiming,
    pauseTiming,
    resetTiming,
    syncWithUniversal,
    calculateOptimalTiming
  }), [
    startTiming,
    pauseTiming,
    resetTiming,
    syncWithUniversal,
    calculateOptimalTiming
  ]);

  return [timingState, timingActions];
};

// Export hook with display name for dev tools
useSpiritualTiming.displayName = 'useSpiritualTiming';

/**
 * Calculate universal spiritual time
 * @returns {Object} Universal time object
 */
function calculateUniversalSpiritualTime() {
  const now = Date.now();
  const universalCycle = Math.floor(now / spiritualTimingConstants.UNIVERSAL_CYCLE);
  const universalPhase = (now % spiritualTimingConstants.UNIVERSAL_CYCLE) / spiritualTimingConstants.UNIVERSAL_CYCLE;
  
  return {
    universalCycle,
    universalPhase,
    timestamp: now,
    energeticPeaks: calculateEnergeticPeaks(universalCycle, universalPhase)
  };
}

/**
 * Check alignment with universal spiritual timing
 * @param {Object} universalTime - Universal time object
 * @returns {Promise<Object>} Alignment result
 */
async function checkUniversalAlignment(universalTime) {
  // Simulate async universal alignment check
  return new Promise((resolve) => {
    setTimeout(() => {
      const alignmentScore = Math.random() * 100;
      const isAligned = alignmentScore > 75;
      
      resolve({
        isAligned,
        alignmentScore,
        universalPhase: universalTime.universalPhase,
        recommendedAdjustment: isAligned ? 0 : calculateUniversalAdjustment(universalTime)
      });
    }, 100);
  });
}

/**
 * Calculate timing adjustments based on multiple factors
 * @param {Object} factors - Adjustment factors
 * @returns {Object} Timing adjustments
 */
function calculateTimingAdjustments(factors) {
  const {
    activityType,
    currentPhase,
    energyLevel,
    alignment,
    preferences,
    spiritualCycle
  } = factors;

  const phaseMultipliers = {
    meditation: { stillness: 1.2, intention: 1.1, energy: 0.8, manifestation: 0.9, integration: 1.0 },
    creation: { stillness: 0.8, intention: 1.0, energy: 1.3, manifestation: 1.2, integration: 0.9 },
    reflection: { stillness: 1.3, intention: 1.1, energy: 0.7, manifestation: 0.8, integration: 1.2 }
  };

  const baseMultiplier = phaseMultipliers[activityType]?.[currentPhase] || 1.0;
  const energyMultiplier = energyLevel > 80 ? 1.2 : energyLevel < 30 ? 0.7 : 1.0;
  const alignmentMultiplier = alignment ? 1.1 : 0.9;
  const cycleMultiplier = 1 + (spiritualCycle * 0.05); // Slight improvement each cycle

  const durationMultiplier = baseMultiplier * energyMultiplier * alignmentMultiplier * cycleMultiplier;
  
  // Calculate optimal delay to reach better phase if needed
  const recommendedPhase = getOptimalPhaseForActivity(activityType);
  const delay = currentPhase === recommendedPhase ? 0 : 
    calculatePhaseTransitionDelay(currentPhase, recommendedPhase);

  return {
    delay,
    durationMultiplier,
    recommendedPhase,
    energyRequirement: calculateEnergyRequirement(activityType),
    alignmentScore: calculateAlignmentScore(activityType, currentPhase, energyLevel),
    confidence: calculateTimingConfidence(activityType, factors)
  };
}

// Helper functions
function calculateEnergeticPeaks(cycle, phase) {
  return {
    peak1: (cycle * 0.618) % 1, // Golden ratio
    peak2: (cycle * 0.382) % 1, // Inverse golden ratio
    currentIntensity: Math.sin(phase * Math.PI * 2)
  };
}

function calculateUniversalAdjustment(universalTime) {
  const nextPeak = Math.min(universalTime.energeticPeaks.peak1, universalTime.energeticPeaks.peak2);
  return Math.max(0, nextPeak - universalTime.universalPhase) * spiritualTimingConstants.UNIVERSAL_CYCLE;
}

function getOptimalPhaseForActivity(activityType) {
  const optimalPhases = {
    meditation: 'stillness',
    creation: 'energy',
    reflection: 'integration',
    planning: 'intention',
    celebration: 'manifestation'
  };
  return optimalPhases[activityType] || 'balanced';
}

function calculatePhaseTransitionDelay(fromPhase, toPhase) {
  const phaseOrder = ['stillness', 'intention', 'energy', 'manifestation', 'integration'];
  const fromIndex = phaseOrder.indexOf(fromPhase);
  const toIndex = phaseOrder.indexOf(toPhase);
  
  const phaseDifference = (toIndex - fromIndex + phaseOrder.length) % phaseOrder.length;
  return phaseDifference * spiritualTimingConstants.PHASE_DURATION;
}

function calculateEnergyRequirement(activityType) {
  const requirements = {
    meditation: 30,
    creation: 70,
    reflection: 40,
    planning: 50,
    celebration: 60
  };
  return requirements[activityType] || 50;
}

function calculateAlignmentScore(activityType, currentPhase, energyLevel) {
  const phaseScores = {
    meditation: { stillness: 100, intention: 80, energy: 40, manifestation: 60, integration: 90 },
    creation: { stillness: 40, intention: 70, energy: 100, manifestation: 90, integration: 60 },
    reflection: { stillness: 90, intention: 70, energy: 30, manifestation: 50, integration: 100 }
  };

  const phaseScore = phaseScores[activityType]?.[currentPhase] || 50;
  const energyScore = Math.min(100, (energyLevel / calculateEnergyRequirement(activityType)) * 100);
  
  return (phaseScore * 0.7) + (energyScore * 0.3);
}

function calculateTimingConfidence(activityType, factors) {
  const baseConfidence = factors.alignment ? 0.8 : 0.5;
  const energyConfidence = factors.energyLevel > 50 ? 0.9 : 0.6;
  const phaseConfidence = factors.currentPhase === getOptimalPhaseForActivity(activityType) ? 0.95 : 0.7;
  
  return (baseConfidence + energyConfidence + phaseConfidence) / 3;
}

export default useSpiritualTiming;