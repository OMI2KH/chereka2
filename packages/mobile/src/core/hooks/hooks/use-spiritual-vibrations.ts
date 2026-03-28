// packages/mobile/src/app/components/core/hooks/use-spiritual-vibrations.ts

import { useState, useEffect, useRef, useCallback } from 'react';
import { Vibration, Platform, AppState, AppStateStatus } from 'react-native';
import { 
  SpiritualVibrationPattern, 
  VibrationIntensity, 
  VibrationContext,
  SacredRhythm,
  SpiritualEvent 
} from '../../../../shared/types/spiritual-vibration-types';
import { useSpiritualContext } from '../contexts/SpiritualContext';
import { useEthicalValidation } from './use-ethical-validation';
import { spiritualVibrationService } from '../services/SpiritualVibrationService';
import { sacredLogger } from '../utils/sacred-logger';

/**
 * Enterprise-grade spiritual vibration hook for immersive mobile experiences
 * Aligns with Dimensional UX and Spiritual Core features
 */
export const useSpiritualVibrations = () => {
  // Spiritual Context Integration
  const { 
    spiritualState, 
    updateSpiritualMetrics,
    currentPillar,
    legacyProgress 
  } = useSpiritualContext();

  // Ethical Validation
  const { validateSpiritualContent } = useEthicalValidation();

  // State Management
  const [vibrationPattern, setVibrationPattern] = useState<SpiritualVibrationPattern>('calm');
  const [intensity, setIntensity] = useState<VibrationIntensity>('gentle');
  const [isActive, setIsActive] = useState<boolean>(false);
  const [sacredRhythm, setSacredRhythm] = useState<SacredRhythm>('meditative');
  const [vibrationContext, setVibrationContext] = useState<VibrationContext>('meditation');

  // Refs for vibration control
  const vibrationTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const vibrationCycleRef = useRef<number>(0);
  const appStateRef = useRef<AppStateStatus>(AppState.currentState);

  // Spiritual Vibration Patterns Database
  const VIBRATION_PATTERNS: Record<SpiritualVibrationPattern, number[]> = {
    calm: [0, 500, 100, 300],
    awakening: [100, 200, 100, 200, 100, 500],
    revelation: [50, 100, 50, 100, 50, 100, 200],
    transformation: [200, 100, 200, 100, 300],
    alignment: [100, 300, 100, 300, 100],
    harmony: [150, 150, 150, 150, 150],
    enlightenment: [50, 50, 50, 200, 50, 50, 50, 200],
    legacy: [300, 100, 300, 100, 500]
  };

  // Intensity Multipliers
  const INTENSITY_MULTIPLIERS: Record<VibrationIntensity, number> = {
    subtle: 0.3,
    gentle: 0.6,
    moderate: 1.0,
    strong: 1.5,
    powerful: 2.0
  };

  // Sacred Rhythm Templates
  const SACRED_RHYTHMS: Record<SacredRhythm, {
    pattern: SpiritualVibrationPattern;
    intensity: VibrationIntensity;
    duration: number;
  }> = {
    meditative: { pattern: 'calm', intensity: 'gentle', duration: 10000 },
    ceremonial: { pattern: 'harmony', intensity: 'moderate', duration: 15000 },
    celebratory: { pattern: 'awakening', intensity: 'strong', duration: 8000 },
    transformative: { pattern: 'transformation', intensity: 'powerful', duration: 12000 },
    ancestral: { pattern: 'legacy', intensity: 'moderate', duration: 20000 }
  };

  /**
   * Core Vibration Engine with Spiritual Validation
   */
  const executeVibration = useCallback(async (
    pattern: SpiritualVibrationPattern, 
    intensityLevel: VibrationIntensity = 'moderate'
  ) => {
    try {
      // Ethical Validation Check
      const validationResult = await validateSpiritualContent({
        type: 'vibration_pattern',
        pattern,
        intensity: intensityLevel,
        context: vibrationContext,
        timestamp: Date.now()
      });

      if (!validationResult.isValid) {
        sacredLogger.warn('Vibration pattern failed ethical validation', {
          pattern,
          intensity: intensityLevel,
          reasons: validationResult.rejectionReasons
        });
        return;
      }

      // Platform-specific vibration execution
      if (Platform.OS === 'ios') {
        // iOS optimized vibration patterns
        const iosPattern = VIBRATION_PATTERNS[pattern].map(duration => 
          Math.floor(duration * INTENSITY_MULTIPLIERS[intensityLevel])
        );
        Vibration.vibrate(iosPattern, false);
      } else {
        // Android and other platforms
        const androidPattern = VIBRATION_PATTERNS[pattern].map(duration => 
          Math.floor(duration * INTENSITY_MULTIPLIERS[intensityLevel] * 0.7)
        );
        Vibration.vibrate(androidPattern, false);
      }

      // Spiritual Analytics Tracking
      await updateSpiritualMetrics({
        vibrationEvents: 1,
        spiritualEngagement: calculateSpiritualEngagement(pattern, intensityLevel),
        emotionalImpact: assessEmotionalImpact(pattern),
        legacyContribution: assessLegacyContribution(pattern)
      });

      sacredLogger.info('Spiritual vibration executed successfully', {
        pattern,
        intensity: intensityLevel,
        context: vibrationContext,
        spiritualState: spiritualState.currentPhase
      });

    } catch (error) {
      sacredLogger.error('Vibration execution failed', {
        error: error instanceof Error ? error.message : 'Unknown error',
        pattern,
        intensity: intensityLevel
      });
    }
  }, [validateSpiritualContent, vibrationContext, spiritualState, updateSpiritualMetrics]);

  /**
   * Dimensional Scroll Integration - 4D Vibration Feedback
   */
  const triggerDimensionalVibration = useCallback((
    scrollDepth: number,
    scrollVelocity: number,
    dimensionalLayer: number
  ) => {
    const pattern = calculateDimensionalPattern(scrollDepth, dimensionalLayer);
    const intensity = calculateScrollIntensity(scrollVelocity);
    
    executeVibration(pattern, intensity);
  }, [executeVibration]);

  /**
   * Venture Orb Navigation Vibration
   */
  const triggerOrbNavigationVibration = useCallback((
    ventureId: string,
    navigationType: 'select' | 'hover' | 'enter' | 'exit'
  ) => {
    const patterns: Record<typeof navigationType, SpiritualVibrationPattern> = {
      select: 'awakening',
      hover: 'calm',
      enter: 'transformation',
      exit: 'harmony'
    };

    executeVibration(patterns[navigationType], 'moderate');
  }, [executeVibration]);

  /**
   * Spiritual Event Response System
   */
  const triggerSpiritualEventVibration = useCallback(async (event: SpiritualEvent) => {
    const { type, significance, emotionalWeight } = event;
    
    // Map spiritual events to vibration patterns
    const eventPatternMap: Record<string, SpiritualVibrationPattern> = {
      'pillar_alignment': 'alignment',
      'truth_revelation': 'revelation',
      'discipline_milestone': 'transformation',
      'faith_strengthened': 'enlightenment',
      'legacy_contribution': 'legacy'
    };

    const pattern = eventPatternMap[type] || 'harmony';
    const intensity = calculateEventIntensity(significance, emotionalWeight);
    
    await executeVibration(pattern, intensity);
  }, [executeVibration]);

  /**
   * Sacred Rhythm Continuous Vibration
   */
  const startSacredRhythm = useCallback((rhythm: SacredRhythm) => {
    setIsActive(true);
    setSacredRhythm(rhythm);
    
    const rhythmConfig = SACRED_RHYTHMS[rhythm];
    setVibrationPattern(rhythmConfig.pattern);
    setIntensity(rhythmConfig.intensity);

    sacredLogger.info('Sacred rhythm vibration started', {
      rhythm,
      pattern: rhythmConfig.pattern,
      intensity: rhythmConfig.intensity
    });

    // Continuous vibration cycle
    const cycleVibration = () => {
      if (!isActive) return;

      executeVibration(rhythmConfig.pattern, rhythmConfig.intensity);
      
      vibrationCycleRef.current++;
      
      vibrationTimeoutRef.current = setTimeout(
        cycleVibration, 
        rhythmConfig.duration
      );
    };

    cycleVibration();
  }, [isActive, executeVibration]);

  /**
   * Stop all vibrations with graceful spiritual completion
   */
  const stopAllVibrations = useCallback(() => {
    setIsActive(false);
    
    if (vibrationTimeoutRef.current) {
      clearTimeout(vibrationTimeoutRef.current);
      vibrationTimeoutRef.current = null;
    }

    Vibration.cancel();
    
    // Final completion vibration
    executeVibration('harmony', 'gentle').then(() => {
      sacredLogger.info('All vibrations stopped gracefully');
    });

    vibrationCycleRef.current = 0;
  }, [executeVibration]);

  /**
   * Context-aware vibration based on spiritual state
   */
  const updateVibrationContext = useCallback((newContext: VibrationContext) => {
    setVibrationContext(newContext);
    
    // Auto-adjust pattern based on context
    const contextPatterns: Record<VibrationContext, SpiritualVibrationPattern> = {
      meditation: 'calm',
      navigation: 'harmony',
      celebration: 'awakening',
      revelation: 'revelation',
      transformation: 'transformation',
      legacy: 'legacy'
    };

    setVibrationPattern(contextPatterns[newContext]);
  }, []);

  // App State Management for Resource Optimization
  useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      if (appStateRef.current.match(/inactive|background/) && nextAppState === 'active') {
        // App came to foreground - resume if active
        if (isActive && sacredRhythm) {
          startSacredRhythm(sacredRhythm);
        }
      } else if (nextAppState.match(/inactive|background/)) {
        // App going to background - pause vibrations
        if (vibrationTimeoutRef.current) {
          clearTimeout(vibrationTimeoutRef.current);
        }
        Vibration.cancel();
      }
      appStateRef.current = nextAppState;
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription.remove();
      stopAllVibrations();
    };
  }, [isActive, sacredRhythm, startSacredRhythm, stopAllVibrations]);

  // Spiritual Calculations
  const calculateSpiritualEngagement = (
    pattern: SpiritualVibrationPattern, 
    intensity: VibrationIntensity
  ): number => {
    const baseEngagement: Record<SpiritualVibrationPattern, number> = {
      calm: 0.3,
      harmony: 0.5,
      awakening: 0.7,
      revelation: 0.8,
      transformation: 0.9,
      alignment: 0.6,
      enlightenment: 1.0,
      legacy: 0.85
    };

    const intensityWeight: Record<VibrationIntensity, number> = {
      subtle: 0.5,
      gentle: 0.7,
      moderate: 1.0,
      strong: 1.3,
      powerful: 1.6
    };

    return baseEngagement[pattern] * intensityWeight[intensity];
  };

  const assessEmotionalImpact = (pattern: SpiritualVibrationPattern): number => {
    const emotionalImpactMap: Record<SpiritualVibrationPattern, number> = {
      calm: 0.2,
      harmony: 0.4,
      awakening: 0.7,
      revelation: 0.9,
      transformation: 0.8,
      alignment: 0.6,
      enlightenment: 1.0,
      legacy: 0.75
    };

    return emotionalImpactMap[pattern];
  };

  const assessLegacyContribution = (pattern: SpiritualVibrationPattern): number => {
    return pattern === 'legacy' ? 0.1 : 0.02;
  };

  const calculateDimensionalPattern = (
    scrollDepth: number, 
    dimensionalLayer: number
  ): SpiritualVibrationPattern => {
    const depthThresholds = [0.25, 0.5, 0.75, 0.9];
    const patterns: SpiritualVibrationPattern[] = ['calm', 'harmony', 'awakening', 'revelation'];
    
    const depthIndex = depthThresholds.findIndex(threshold => scrollDepth <= threshold);
    return patterns[Math.min(depthIndex, patterns.length - 1)];
  };

  const calculateScrollIntensity = (scrollVelocity: number): VibrationIntensity => {
    if (scrollVelocity < 0.1) return 'subtle';
    if (scrollVelocity < 0.3) return 'gentle';
    if (scrollVelocity < 0.6) return 'moderate';
    if (scrollVelocity < 0.9) return 'strong';
    return 'powerful';
  };

  const calculateEventIntensity = (
    significance: number, 
    emotionalWeight: number
  ): VibrationIntensity => {
    const combined = (significance + emotionalWeight) / 2;
    
    if (combined < 0.3) return 'subtle';
    if (combined < 0.5) return 'gentle';
    if (combined < 0.7) return 'moderate';
    if (combined < 0.9) return 'strong';
    return 'powerful';
  };

  // Public API
  return {
    // State
    vibrationPattern,
    intensity,
    isActive,
    sacredRhythm,
    vibrationContext,
    
    // Core Actions
    executeVibration,
    triggerDimensionalVibration,
    triggerOrbNavigationVibration,
    triggerSpiritualEventVibration,
    startSacredRhythm,
    stopAllVibrations,
    updateVibrationContext,
    
    // Utility Functions
    getAvailablePatterns: () => Object.keys(VIBRATION_PATTERNS) as SpiritualVibrationPattern[],
    getAvailableIntensities: () => Object.keys(INTENSITY_MULTIPLIERS) as VibrationIntensity[],
    getAvailableRhythms: () => Object.keys(SACRED_RHYTHMS) as SacredRhythm[],
    
    // Analytics
    getVibrationMetrics: () => ({
      totalCycles: vibrationCycleRef.current,
      currentPattern: vibrationPattern,
      currentIntensity: intensity,
      spiritualEngagement: calculateSpiritualEngagement(vibrationPattern, intensity)
    })
  };
};

// Export types for external use
export type { SpiritualVibrationPattern, VibrationIntensity, VibrationContext, SacredRhythm };
export default useSpiritualVibrations;