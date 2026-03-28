import React, { useRef, useCallback, useEffect, useState } from 'react';
import {
  PanGestureHandler,
  State,
  PanGestureHandlerGestureEvent,
  TapGestureHandler,
} from 'react-native-gesture-handler';
import {
  View,
  StyleSheet,
  Dimensions,
  Animated,
  Easing,
  Vibration,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSpiritualContext } from '../../../contexts/spiritual-context';
import { useEthicalValidation } from '../../../hooks/use-ethical-validation';
import { SacredVibration } from '../../../utils/sacred-vibration';
import { SpiritualAnalytics } from '../../../services/spiritual-analytics';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const SWIPE_THRESHOLD = 120;
const ETHICAL_CONFIRM_THRESHOLD = 80;

// Spiritual gesture types aligned with core philosophy
export type SpiritualGestureType = 
  | 'truth_swipe_right' 
  | 'discipline_swipe_left' 
  | 'faith_swipe_up'
  | 'legacy_swipe_down'
  | 'ethical_tap'
  | 'sacred_double_tap'
  | 'cultural_hold';

export interface EthicalSwipeEvent {
  type: SpiritualGestureType;
  intensity: number;
  velocity: number;
  spiritualAlignment: number;
  culturalContext: string;
  timestamp: number;
  ethicalScore: number;
}

export interface EthicalSwipeGesturesProps {
  children: React.ReactNode;
  onSpiritualGesture: (event: EthicalSwipeEvent) => void;
  enableCulturalValidation?: boolean;
  sacredVibrationEnabled?: boolean;
  minEthicalScore?: number;
  customGestures?: Partial<Record<SpiritualGestureType, () => void>>;
  style?: any;
  disabled?: boolean;
}

/**
 * Enterprise-grade ethical swipe gesture system with spiritual validation
 * Integrates with Chereka's Three Pillars framework and cultural context analysis
 */
export const EthicalSwipeGestures: React.FC<EthicalSwipeGesturesProps> = ({
  children,
  onSpiritualGesture,
  enableCulturalValidation = true,
  sacredVibrationEnabled = true,
  minEthicalScore = 0.7,
  customGestures = {},
  style,
  disabled = false,
}) => {
  // Refs for gesture handlers
  const panRef = useRef<PanGestureHandler>(null);
  const tapRef = useRef<TapGestureHandler>(null);
  const doubleTapRef = useRef<TapGestureHandler>(null);

  // Spiritual context integration
  const { 
    currentPillar, 
    spiritualAlignment, 
    culturalContext,
    updateSpiritualMetrics 
  } = useSpiritualContext();

  // Ethical validation hook
  const { validateGestureEthics, calculateCulturalAppropriateness } = useEthicalValidation();

  // Animation values
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  
  // Spiritual feedback animations
  const truthGlow = useRef(new Animated.Value(0)).current;
  const disciplinePulse = useRef(new Animated.Value(0)).current;
  const faithRadiance = useRef(new Animated.Value(0)).current;

  // State management
  const [lastGesture, setLastGesture] = useState<SpiritualGestureType | null>(null);
  const [gestureHistory, setGestureHistory] = useState<EthicalSwipeEvent[]>([]);
  const [isValidating, setIsValidating] = useState(false);

  /**
   * Sacred vibration patterns for spiritual feedback
   */
  const triggerSacredVibration = useCallback((gestureType: SpiritualGestureType) => {
    if (!sacredVibrationEnabled) return;

    const patterns = {
      truth_swipe_right: [0, 100, 50, 100],
      discipline_swipe_left: [0, 150],
      faith_swipe_up: [0, 50, 100, 50],
      legacy_swipe_down: [0, 200],
      ethical_tap: [0, 50],
      sacred_double_tap: [0, 30, 30, 30],
      cultural_hold: [0, 100, 50, 100, 50],
    };

    SacredVibration.triggerPattern(patterns[gestureType]);
  }, [sacredVibrationEnabled]);

  /**
   * Spiritual animation sequences for gesture feedback
   */
  const triggerSpiritualAnimation = useCallback((gestureType: SpiritualGestureType) => {
    const animations = {
      truth_swipe_right: Animated.sequence([
        Animated.timing(truthGlow, {
          toValue: 1,
          duration: 300,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(truthGlow, {
          toValue: 0,
          duration: 500,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
      discipline_swipe_left: Animated.loop(
        Animated.sequence([
          Animated.timing(disciplinePulse, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(disciplinePulse, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
          }),
        ]),
        { iterations: 2 }
      ),
      faith_swipe_up: Animated.sequence([
        Animated.timing(faithRadiance, {
          toValue: 1,
          duration: 400,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(faithRadiance, {
          toValue: 0,
          duration: 600,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    };

    animations[gestureType]?.start();
  }, [truthGlow, disciplinePulse, faithRadiance]);

  /**
   * Ethical validation and spiritual scoring for gestures
   */
  const validateGesture = useCallback(async (
    gestureType: SpiritualGestureType,
    velocity: number,
    intensity: number
  ): Promise<{ isValid: boolean; ethicalScore: number; message?: string }> => {
    setIsValidating(true);

    try {
      const validationResult = await validateGestureEthics({
        gestureType,
        velocity,
        intensity,
        culturalContext,
        currentPillar,
        spiritualAlignment,
        timestamp: Date.now(),
      });

      // Cultural context validation if enabled
      let culturalScore = 1;
      if (enableCulturalValidation) {
        culturalScore = await calculateCulturalAppropriateness(
          gestureType,
          culturalContext
        );
      }

      const ethicalScore = (validationResult.score * culturalScore * spiritualAlignment) / 3;

      const isValid = ethicalScore >= minEthicalScore;

      // Log spiritual analytics
      SpiritualAnalytics.trackGesture({
        gestureType,
        ethicalScore,
        culturalContext,
        pillar: currentPillar,
        velocity,
        intensity,
        isValid,
        timestamp: Date.now(),
      });

      setIsValidating(false);
      return { isValid, ethicalScore, message: validationResult.message };

    } catch (error) {
      console.error('Ethical gesture validation failed:', error);
      setIsValidating(false);
      return { isValid: false, ethicalScore: 0, message: 'Validation error' };
    }
  }, [
    validateGestureEthics,
    calculateCulturalAppropriateness,
    culturalContext,
    currentPillar,
    spiritualAlignment,
    enableCulturalValidation,
    minEthicalScore,
  ]);

  /**
   * Main gesture handler with spiritual integration
   */
  const handlePanGesture = useCallback(
    async (event: PanGestureHandlerGestureEvent) => {
      if (disabled) return;

      const { translationX, translationY, velocityX, velocityY, state } = event.nativeEvent;
      const absoluteX = Math.abs(translationX);
      const absoluteY = Math.abs(translationY);

      // Calculate gesture intensity and velocity
      const intensity = Math.sqrt(velocityX ** 2 + velocityY ** 2);
      const dominantVelocity = Math.abs(velocityX) > Math.abs(velocityY) ? velocityX : velocityY;

      // Determine gesture type based on movement
      let gestureType: SpiritualGestureType | null = null;

      if (state === State.END) {
        if (absoluteX > absoluteY && absoluteX > SWIPE_THRESHOLD) {
          gestureType = translationX > 0 ? 'truth_swipe_right' : 'discipline_swipe_left';
        } else if (absoluteY > absoluteX && absoluteY > SWIPE_THRESHOLD) {
          gestureType = translationY > 0 ? 'legacy_swipe_down' : 'faith_swipe_up';
        }

        if (gestureType) {
          // Validate gesture ethically and spiritually
          const validation = await validateGesture(gestureType, dominantVelocity, intensity);

          if (validation.isValid) {
            // Create spiritual gesture event
            const swipeEvent: EthicalSwipeEvent = {
              type: gestureType,
              intensity,
              velocity: dominantVelocity,
              spiritualAlignment,
              culturalContext,
              timestamp: Date.now(),
              ethicalScore: validation.ethicalScore,
            };

            // Trigger spiritual feedback
            triggerSacredVibration(gestureType);
            triggerSpiritualAnimation(gestureType);

            // Update spiritual metrics
            updateSpiritualMetrics({
              gestureAccuracy: validation.ethicalScore,
              lastGesture: gestureType,
              engagementLevel: intensity,
            });

            // Add to history and trigger callback
            setGestureHistory(prev => [...prev.slice(-9), swipeEvent]);
            setLastGesture(gestureType);

            // Execute custom gesture if provided
            customGestures[gestureType]?.();

            // Main callback
            onSpiritualGesture(swipeEvent);

            // Spiritual analytics
            SpiritualAnalytics.recordGestureCompletion(swipeEvent);
          } else {
            // Ethical violation feedback
            SacredVibration.triggerPattern([0, 300]);
            SpiritualAnalytics.recordGestureViolation({
              gestureType,
              reason: validation.message,
              ethicalScore: validation.ethicalScore,
            });
          }
        }

        // Reset animations
        Animated.parallel([
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }),
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
          }),
          Animated.spring(scale, {
            toValue: 1,
            useNativeDriver: true,
          }),
        ]).start();
      } else if (state === State.ACTIVE) {
        // Interactive feedback during gesture
        const scaleValue = 1 + Math.min(intensity * 0.001, 0.1);
        scale.setValue(scaleValue);
        
        // Subtle translation for tactile feedback
        translateX.setValue(translationX * 0.3);
        translateY.setValue(translationY * 0.3);
      }
    },
    [
      disabled,
      validateGesture,
      triggerSacredVibration,
      triggerSpiritualAnimation,
      updateSpiritualMetrics,
      customGestures,
      onSpiritualGesture,
      translateX,
      translateY,
      scale,
      spiritualAlignment,
      culturalContext,
    ]
  );

  /**
   * Tap gesture handler for ethical interactions
   */
  const handleTapGesture = useCallback(
    async (event: any) => {
      if (disabled) return;

      const { state, numberOfTaps } = event.nativeEvent;
      
      if (state === State.END) {
        const gestureType = numberOfTaps === 2 ? 'sacred_double_tap' : 'ethical_tap';
        
        const validation = await validateGesture(gestureType, 0, 1);
        
        if (validation.isValid) {
          const tapEvent: EthicalSwipeEvent = {
            type: gestureType,
            intensity: 1,
            velocity: 0,
            spiritualAlignment,
            culturalContext,
            timestamp: Date.now(),
            ethicalScore: validation.ethicalScore,
          };

          triggerSacredVibration(gestureType);
          onSpiritualGesture(tapEvent);
          customGestures[gestureType]?.();
        }
      }
    },
    [disabled, validateGesture, triggerSacredVibration, onSpiritualGesture, customGestures, spiritualAlignment, culturalContext]
  );

  // Spiritual gesture history management
  useEffect(() => {
    // Cleanup old gestures from history
    const now = Date.now();
    const recentGestures = gestureHistory.filter(
      gesture => now - gesture.timestamp < 30000 // 30 seconds
    );
    
    if (recentGestures.length !== gestureHistory.length) {
      setGestureHistory(recentGestures);
    }
  }, [gestureHistory]);

  // Animation interpolations for spiritual visual feedback
  const truthGlowInterpolation = truthGlow.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const disciplinePulseInterpolation = disciplinePulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.1],
  });

  const faithRadianceInterpolation = faithRadiance.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.3],
  });

  return (
    <View style={[styles.container, style]}>
      {/* Spiritual Feedback Overlays */}
      <Animated.View
        style={[
          styles.truthOverlay,
          {
            transform: [{ rotate: truthGlowInterpolation }],
            opacity: truthGlow,
          },
        ]}
        pointerEvents="none"
      >
        <LinearGradient
          colors={['transparent', 'rgba(255, 215, 0, 0.1)', 'transparent']}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.disciplineOverlay,
          {
            transform: [{ scale: disciplinePulseInterpolation }],
            opacity: disciplinePulse,
          },
        ]}
        pointerEvents="none"
      >
        <LinearGradient
          colors={['transparent', 'rgba(0, 100, 255, 0.1)', 'transparent']}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.faithOverlay,
          {
            opacity: faithRadianceInterpolation,
          },
        ]}
        pointerEvents="none"
      >
        <LinearGradient
          colors={['transparent', 'rgba(50, 205, 50, 0.15)', 'transparent']}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      {/* Gesture Handlers Stack */}
      <PanGestureHandler
        ref={panRef}
        onHandlerStateChange={handlePanGesture}
        onGestureEvent={handlePanGesture}
        minDist={10}
      >
        <Animated.View style={StyleSheet.absoluteFill}>
          <TapGestureHandler
            ref={doubleTapRef}
            onHandlerStateChange={handleTapGesture}
            numberOfTaps={2}
            waitFor={tapRef}
          >
            <Animated.View style={StyleSheet.absoluteFill}>
              <TapGestureHandler
                ref={tapRef}
                onHandlerStateChange={handleTapGesture}
                numberOfTaps={1}
                waitFor={doubleTapRef}
              >
                <Animated.View
                  style={[
                    StyleSheet.absoluteFill,
                    {
                      transform: [
                        { translateX },
                        { translateY },
                        { scale },
                      ],
                      opacity,
                    },
                  ]}
                >
                  {children}

                  {/* Validation Indicator */}
                  {isValidating && (
                    <View style={styles.validationOverlay}>
                      <LinearGradient
                        colors={['rgba(255, 255, 255, 0.8)', 'rgba(255, 255, 255, 0.9)']}
                        style={styles.validationGradient}
                      >
                        <Animated.Text style={styles.validationText}>
                          Validating Spiritually...
                        </Animated.Text>
                      </LinearGradient>
                    </View>
                  )}
                </Animated.View>
              </TapGestureHandler>
            </Animated.View>
          </TapGestureHandler>
        </Animated.View>
      </PanGestureHandler>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  truthOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
  },
  disciplineOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
  },
  faithOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
  },
  validationOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  validationGradient: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  validationText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
});

export default EthicalSwipeGestures;