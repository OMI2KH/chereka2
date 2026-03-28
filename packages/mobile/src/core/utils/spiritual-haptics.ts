/**
 * Chereka Platform - Spiritual Haptics Engine
 * Enterprise-Grade Haptic Feedback System with Spiritual Sensitivity
 * 
 * @version 2.0.0
 * @module SpiritualHaptics
 */

import { Platform, NativeModules, Vibration } from 'react-native';
import { SpiritualContext } from '../contexts/spiritual-context';
import { EthicalValidator } from '../services/validation/ethical-validator';

// Types for spiritual haptic patterns
export interface SpiritualHapticPattern {
  id: string;
  name: string;
  pattern: number[];
  intensity: number; // 0.0 - 1.0
  duration: number; // milliseconds
  spiritualContext: SpiritualContextType;
  culturalAppropriateness: CulturalContext;
  accessibilityConsiderations: AccessibilityConfig;
}

export interface SpiritualContextType {
  faithRespect: FaithType[];
  emotionalImpact: EmotionalImpact;
  ceremonialUse: boolean;
  culturalSensitivity: CulturalSensitivityLevel;
}

export type FaithType = 'CHRISTIANITY' | 'ISLAM' | 'JUDAISM' | 'HINDUISM' | 'BUDDHISM' | 'INDIGENOUS' | 'UNIVERSAL';
export type CulturalSensitivityLevel = 'HIGH' | 'MEDIUM' | 'LOW' | 'UNIVERSAL';
export type EmotionalImpact = 'CALMING' | 'INSPIRING' | 'ALERTING' | 'REVERENT' | 'CELEBRATORY';

export interface CulturalContext {
  region: string;
  appropriateness: boolean;
  modifications?: PatternModification[];
}

export interface PatternModification {
  forRegion: string;
  adjustedPattern: number[];
  intensityAdjustment: number;
}

export interface AccessibilityConfig {
  reducedMotion: boolean;
  screenReaderCompatible: boolean;
  seizureSafe: boolean;
  intensityAdjustable: boolean;
}

// Enterprise-level haptic patterns database
const SACRED_HAPTIC_PATTERNS: Record<string, SpiritualHapticPattern> = {
  // Universal Spiritual Patterns
  UNIVERSAL_CALM: {
    id: 'universal_calm',
    name: 'Universal Calm Vibration',
    pattern: [0, 100, 50, 100, 50, 200],
    intensity: 0.3,
    duration: 500,
    spiritualContext: {
      faithRespect: ['UNIVERSAL'],
      emotionalImpact: 'CALMING',
      ceremonialUse: false,
      culturalSensitivity: 'UNIVERSAL'
    },
    culturalAppropriateness: {
      region: 'global',
      appropriateness: true
    },
    accessibilityConsiderations: {
      reducedMotion: true,
      screenReaderCompatible: true,
      seizureSafe: true,
      intensityAdjustable: true
    }
  },

  // Faith-Specific Patterns (Enterprise Compliant)
  PRAYER_REMINDER: {
    id: 'prayer_reminder',
    name: 'Prayer Time Notification',
    pattern: [0, 50, 100, 50, 100, 150],
    intensity: 0.4,
    duration: 400,
    spiritualContext: {
      faithRespect: ['ISLAM', 'CHRISTIANITY', 'JUDAISM'],
      emotionalImpact: 'REVERENT',
      ceremonialUse: true,
      culturalSensitivity: 'HIGH'
    },
    culturalAppropriateness: {
      region: 'global',
      appropriateness: true,
      modifications: [
        {
          forRegion: 'middle_east',
          adjustedPattern: [0, 100, 50, 100],
          intensityAdjustment: 0.3
        }
      ]
    },
    accessibilityConsiderations: {
      reducedMotion: true,
      screenReaderCompatible: true,
      seizureSafe: true,
      intensityAdjustable: true
    }
  },

  MEDITATION_COMPLETE: {
    id: 'meditation_complete',
    name: 'Meditation Session Complete',
    pattern: [0, 200, 100, 200, 100, 300],
    intensity: 0.2,
    duration: 800,
    spiritualContext: {
      faithRespect: ['BUDDHISM', 'HINDUISM', 'UNIVERSAL'],
      emotionalImpact: 'CALMING',
      ceremonialUse: true,
      culturalSensitivity: 'MEDIUM'
    },
    culturalAppropriateness: {
      region: 'global',
      appropriateness: true
    },
    accessibilityConsiderations: {
      reducedMotion: true,
      screenReaderCompatible: true,
      seizureSafe: true,
      intensityAdjustable: true
    }
  },

  // Dimensional Scroll Haptics
  DIMENSIONAL_TRANSITION: {
    id: 'dimensional_transition',
    name: '4D Scroll Transition',
    pattern: [0, 25, 25, 25, 25, 25, 25, 25],
    intensity: 0.15,
    duration: 200,
    spiritualContext: {
      faithRespect: ['UNIVERSAL'],
      emotionalImpact: 'ALERTING',
      ceremonialUse: false,
      culturalSensitivity: 'LOW'
    },
    culturalAppropriateness: {
      region: 'global',
      appropriateness: true
    },
    accessibilityConsiderations: {
      reducedMotion: true,
      screenReaderCompatible: true,
      seizureSafe: true,
      intensityAdjustable: true
    }
  },

  VENTURE_ORB_SELECT: {
    id: 'venture_orb_select',
    name: 'Venture Orb Selection',
    pattern: [0, 50, 25, 50, 25, 75],
    intensity: 0.25,
    duration: 300,
    spiritualContext: {
      faithRespect: ['UNIVERSAL'],
      emotionalImpact: 'INSPIRING',
      ceremonialUse: false,
      culturalSensitivity: 'LOW'
    },
    culturalAppropriateness: {
      region: 'global',
      appropriateness: true
    },
    accessibilityConsiderations: {
      reducedMotion: true,
      screenReaderCompatible: true,
      seizureSafe: true,
      intensityAdjustable: true
    }
  },

  // AI Branding Studio Haptics
  BRAND_ELEMENT_CREATED: {
    id: 'brand_element_created',
    name: 'Brand Element Creation Success',
    pattern: [0, 100, 50, 150],
    intensity: 0.35,
    duration: 350,
    spiritualContext: {
      faithRespect: ['UNIVERSAL'],
      emotionalImpact: 'CELEBRATORY',
      ceremonialUse: false,
      culturalSensitivity: 'LOW'
    },
    culturalAppropriateness: {
      region: 'global',
      appropriateness: true
    },
    accessibilityConsiderations: {
      reducedMotion: true,
      screenReaderCompatible: true,
      seizureSafe: true,
      intensityAdjustable: true
    }
  },

  ETHICAL_VALIDATION_PASS: {
    id: 'ethical_validation_pass',
    name: 'Ethical Validation Successful',
    pattern: [0, 75, 75, 75, 150],
    intensity: 0.4,
    duration: 450,
    spiritualContext: {
      faithRespect: ['UNIVERSAL'],
      emotionalImpact: 'INSPIRING',
      ceremonialUse: false,
      culturalSensitivity: 'LOW'
    },
    culturalAppropriateness: {
      region: 'global',
      appropriateness: true
    },
    accessibilityConsiderations: {
      reducedMotion: true,
      screenReaderCompatible: true,
      seizureSafe: true,
      intensityAdjustable: true
    }
  }
};

/**
 * Enterprise Spiritual Haptics Engine
 * Manages all haptic feedback with spiritual and cultural sensitivity
 */
export class SpiritualHapticsEngine {
  private static instance: SpiritualHapticsEngine;
  private isEnabled: boolean = true;
  private userPreferences: HapticPreferences;
  private ethicalValidator: EthicalValidator;
  private platformCapabilities: PlatformCapabilities;

  private constructor() {
    this.ethicalValidator = EthicalValidator.getInstance();
    this.userPreferences = this.loadUserPreferences();
    this.platformCapabilities = this.detectPlatformCapabilities();
    this.initializeEngine();
  }

  /**
   * Singleton pattern for enterprise resource management
   */
  public static getInstance(): SpiritualHapticsEngine {
    if (!SpiritualHapticsEngine.instance) {
      SpiritualHapticsEngine.instance = new SpiritualHapticsEngine();
    }
    return SpiritualHapticsEngine.instance;
  }

  /**
   * Initialize the haptics engine with spiritual compliance
   */
  private async initializeEngine(): Promise<void> {
    try {
      // Validate all patterns for ethical compliance
      await this.validateAllPatterns();
      
      // Apply user accessibility settings
      this.applyAccessibilitySettings();
      
      // Initialize platform-specific haptic engines
      await this.initializePlatformHaptics();
      
      console.log('🔄 Spiritual Haptics Engine initialized with enterprise compliance');
    } catch (error) {
      console.error('❌ Failed to initialize Spiritual Haptics Engine:', error);
      this.isEnabled = false;
    }
  }

  /**
   * Trigger a spiritually-compliant haptic pattern
   */
  public async triggerPattern(
    patternId: string, 
    context?: SpiritualContext
  ): Promise<void> {
    if (!this.isEnabled || !this.userPreferences.hapticsEnabled) {
      return;
    }

    try {
      const pattern = SACRED_HAPTIC_PATTERNS[patternId];
      if (!pattern) {
        console.warn(`⚠️ Haptic pattern not found: ${patternId}`);
        return;
      }

      // Validate spiritual and cultural context
      const validationResult = await this.validatePatternForContext(pattern, context);
      if (!validationResult.approved) {
        console.warn(`⚠️ Haptic pattern not approved for context: ${validationResult.reason}`);
        return;
      }

      // Apply user preferences and accessibility
      const adjustedPattern = this.adjustPatternForUser(pattern);

      // Execute the haptic pattern
      await this.executeHapticPattern(adjustedPattern);

      // Log for spiritual analytics
      this.logHapticUsage(patternId, context);

    } catch (error) {
      console.error('❌ Haptic pattern execution failed:', error);
    }
  }

  /**
   * Validate pattern against spiritual and cultural context
   */
  private async validatePatternForContext(
    pattern: SpiritualHapticPattern,
    context?: SpiritualContext
  ): Promise<ValidationResult> {
    // Check cultural appropriateness
    const culturalValidation = await this.ethicalValidator.validateCulturalAppropriateness(
      pattern.culturalAppropriateness,
      context?.culturalContext
    );

    if (!culturalValidation.valid) {
      return {
        approved: false,
        reason: `Cultural inappropriateness: ${culturalValidation.reason}`
      };
    }

    // Check faith respect compatibility
    if (context?.userFaith && !pattern.spiritualContext.faithRespect.includes('UNIVERSAL')) {
      const faithCompatible = pattern.spiritualContext.faithRespect.includes(context.userFaith);
      if (!faithCompatible) {
        return {
          approved: false,
          reason: `Pattern not compatible with user faith: ${context.userFaith}`
        };
      }
    }

    // Check accessibility compliance
    if (!this.isPatternAccessible(pattern)) {
      return {
        approved: false,
        reason: 'Pattern violates accessibility settings'
      };
    }

    return { approved: true };
  }

  /**
   * Adjust pattern based on user preferences and accessibility
   */
  private adjustPatternForUser(pattern: SpiritualHapticPattern): AdjustedPattern {
    let adjustedPattern = { ...pattern };

    // Apply intensity preference
    adjustedPattern.intensity *= this.userPreferences.intensityMultiplier;

    // Apply reduced motion if enabled
    if (this.userPreferences.reducedMotion) {
      adjustedPattern.pattern = pattern.pattern.map(duration => duration * 2);
      adjustedPattern.intensity *= 0.5;
    }

    // Apply platform-specific adjustments
    if (this.platformCapabilities.maxIntensity < adjustedPattern.intensity) {
      adjustedPattern.intensity = this.platformCapabilities.maxIntensity;
    }

    return adjustedPattern;
  }

  /**
   * Execute the haptic pattern on the device
   */
  private async executeHapticPattern(pattern: AdjustedPattern): Promise<void> {
    if (Platform.OS === 'ios') {
      await this.executeIOSHaptic(pattern);
    } else if (Platform.OS === 'android') {
      await this.executeAndroidHaptic(pattern);
    } else {
      // Web or other platform fallback
      this.executeWebHaptic(pattern);
    }
  }

  /**
   * iOS-specific haptic implementation
   */
  private async executeIOSHaptic(pattern: AdjustedPattern): Promise<void> {
    const { Haptic } = NativeModules;
    
    try {
      // Convert pattern to iOS haptic engine format
      const iosPattern = this.convertToIOSPattern(pattern);
      await Haptic.playPattern(iosPattern);
    } catch (error) {
      // Fallback to basic vibration
      Vibration.vibrate(pattern.pattern);
    }
  }

  /**
   * Android-specific haptic implementation
   */
  private async executeAndroidHaptic(pattern: AdjustedPattern): Promise<void> {
    const { Vibration } = NativeModules;
    
    try {
      // Android Vibration API with intensity control
      if (Vibration.vibrateWithIntensity) {
        await Vibration.vibrateWithIntensity(
          pattern.pattern,
          pattern.intensity
        );
      } else {
        Vibration.vibrate(pattern.pattern);
      }
    } catch (error) {
      // Universal fallback
      Vibration.vibrate(pattern.pattern);
    }
  }

  /**
   * Web haptic implementation (Gamepad API)
   */
  private executeWebHaptic(pattern: AdjustedPattern): void {
    if ('vibrate' in navigator) {
      // Standard vibration API
      (navigator as any).vibrate(pattern.pattern);
    } else if ('getGamepads' in navigator) {
      // Gamepad haptic fallback
      this.executeGamepadHaptic(pattern);
    }
    // No haptic support available
  }

  /**
   * Gamepad haptic fallback for web
   */
  private executeGamepadHaptic(pattern: AdjustedPattern): void {
    const gamepads = navigator.getGamepads();
    const gamepad = gamepads[0];
    
    if (gamepad && gamepad.vibrationActuator) {
      pattern.pattern.forEach((duration, index) => {
        setTimeout(() => {
          gamepad.vibrationActuator!.playEffect('dual-rumble', {
            startDelay: 0,
            duration: duration,
            weakMagnitude: pattern.intensity,
            strongMagnitude: pattern.intensity
          });
        }, index * 50);
      });
    }
  }

  /**
   * Check if pattern is accessible for current user settings
   */
  private isPatternAccessible(pattern: SpiritualHapticPattern): boolean {
    if (this.userPreferences.reducedMotion && !pattern.accessibilityConsiderations.reducedMotion) {
      return false;
    }

    if (this.userPreferences.seizurePrevention && !pattern.accessibilityConsiderations.seizureSafe) {
      return false;
    }

    return true;
  }

  /**
   * Load and validate user haptic preferences
   */
  private loadUserPreferences(): HapticPreferences {
    const defaultPreferences: HapticPreferences = {
      hapticsEnabled: true,
      intensityMultiplier: 1.0,
      reducedMotion: false,
      seizurePrevention: false,
      faithSensitivity: true,
      culturalContext: 'global'
    };

    try {
      // Load from secure storage
      const stored = localStorage.getItem('chereka_haptic_preferences');
      if (stored) {
        const parsed = JSON.parse(stored);
        return { ...defaultPreferences, ...parsed };
      }
    } catch (error) {
      console.warn('⚠️ Failed to load haptic preferences, using defaults');
    }

    return defaultPreferences;
  }

  /**
   * Detect platform haptic capabilities
   */
  private detectPlatformCapabilities(): PlatformCapabilities {
    const baseCapabilities: PlatformCapabilities = {
      supportsHaptics: true,
      maxIntensity: 1.0,
      patternComplexity: 'HIGH',
      batteryEfficient: true
    };

    if (Platform.OS === 'ios') {
      return {
        ...baseCapabilities,
        maxIntensity: 0.8, // iOS has more subtle haptics
        patternComplexity: 'VERY_HIGH'
      };
    } else if (Platform.OS === 'android') {
      return {
        ...baseCapabilities,
        maxIntensity: 1.0,
        patternComplexity: 'MEDIUM'
      };
    } else {
      return {
        ...baseCapabilities,
        supportsHaptics: false,
        maxIntensity: 0.3,
        patternComplexity: 'LOW'
      };
    }
  }

  /**
   * Validate all patterns for enterprise compliance
   */
  private async validateAllPatterns(): Promise<void> {
    const validationPromises = Object.values(SACRED_HAPTIC_PATTERNS).map(
      async (pattern) => {
        const result = await this.ethicalValidator.validateHapticPattern(pattern);
        if (!result.valid) {
          throw new Error(`Haptic pattern ${pattern.id} failed validation: ${result.reason}`);
        }
      }
    );

    await Promise.all(validationPromises);
  }

  /**
   * Apply accessibility settings system-wide
   */
  private applyAccessibilitySettings(): void {
    // Check system accessibility settings
    const systemReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (systemReducedMotion) {
      this.userPreferences.reducedMotion = true;
      this.userPreferences.intensityMultiplier = 0.3;
    }
  }

  /**
   * Log haptic usage for spiritual analytics
   */
  private logHapticUsage(patternId: string, context?: SpiritualContext): void {
    const analyticsEvent = {
      type: 'HAPTIC_USAGE',
      patternId,
      timestamp: Date.now(),
      context: context ? {
        faith: context.userFaith,
        culturalRegion: context.culturalContext?.region
      } : undefined,
      userPreferences: {
        reducedMotion: this.userPreferences.reducedMotion,
        intensity: this.userPreferences.intensityMultiplier
      }
    };

    // Send to spiritual analytics service
    this.reportToAnalytics(analyticsEvent);
  }

  /**
   * Report to spiritual analytics service
   */
  private async reportToAnalytics(event: AnalyticsEvent): Promise<void> {
    try {
      // Implementation for spiritual analytics service
      await fetch('/api/analytics/spiritual-haptics', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Spiritual-Context': 'haptic-feedback'
        },
        body: JSON.stringify(event)
      });
    } catch (error) {
      console.warn('⚠️ Failed to report haptic analytics:', error);
    }
  }

  // Public API Methods

  /**
   * Update user haptic preferences
   */
  public updatePreferences(preferences: Partial<HapticPreferences>): void {
    this.userPreferences = { ...this.userPreferences, ...preferences };
    
    // Persist to secure storage
    localStorage.setItem('chereka_haptic_preferences', JSON.stringify(this.userPreferences));
  }

  /**
   * Get current haptic capabilities
   */
  public getCapabilities(): PlatformCapabilities {
    return { ...this.platformCapabilities };
  }

  /**
   * Check if specific pattern is available
   */
  public isPatternAvailable(patternId: string): boolean {
    return !!SACRED_HAPTIC_PATTERNS[patternId];
  }

  /**
   * Get all available patterns for current context
   */
  public getAvailablePatterns(context?: SpiritualContext): SpiritualHapticPattern[] {
    return Object.values(SACRED_HAPTIC_PATTERNS).filter(pattern =>
      this.isPatternAccessible(pattern) &&
      this.isPatternContextAppropriate(pattern, context)
    );
  }

  /**
   * Check if pattern is appropriate for current context
   */
  private isPatternContextAppropriate(
    pattern: SpiritualHapticPattern, 
    context?: SpiritualContext
  ): boolean {
    if (!context?.userFaith) return true;
    
    return pattern.spiritualContext.faithRespect.includes('UNIVERSAL') ||
           pattern.spiritualContext.faithRespect.includes(context.userFaith);
  }
}

// Supporting Types
interface HapticPreferences {
  hapticsEnabled: boolean;
  intensityMultiplier: number;
  reducedMotion: boolean;
  seizurePrevention: boolean;
  faithSensitivity: boolean;
  culturalContext: string;
}

interface PlatformCapabilities {
  supportsHaptics: boolean;
  maxIntensity: number;
  patternComplexity: 'LOW' | 'MEDIUM' | 'HIGH' | 'VERY_HIGH';
  batteryEfficient: boolean;
}

interface ValidationResult {
  approved: boolean;
  reason?: string;
}

interface AdjustedPattern extends SpiritualHapticPattern {
  // Additional adjustment properties if needed
}

interface AnalyticsEvent {
  type: string;
  patternId: string;
  timestamp: number;
  context?: any;
  userPreferences: Partial<HapticPreferences>;
}

// Export singleton instance
export const spiritualHaptics = SpiritualHapticsEngine.getInstance();

// Hook for React components
export const useSpiritualHaptics = () => {
  const triggerHaptic = async (patternId: string, context?: SpiritualContext) => {
    await spiritualHaptics.triggerPattern(patternId, context);
  };

  return {
    triggerHaptic,
    updatePreferences: spiritualHaptics.updatePreferences.bind(spiritualHaptics),
    getCapabilities: spiritualHaptics.getCapabilities.bind(spiritualHaptics),
    isPatternAvailable: spiritualHaptics.isPatternAvailable.bind(spiritualHaptics)
  };
};

export default SpiritualHapticsEngine;