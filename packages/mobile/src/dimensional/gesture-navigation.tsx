import React, { useRef, useCallback, useEffect } from 'react';
import {
  View,
  PanGestureHandler,
  TapGestureHandler,
  PinchGestureHandler,
  State,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import { Dimensions, StyleSheet, Platform } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedGestureHandler,
  withSpring,
  runOnJS,
  withTiming,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { useSpiritualContext } from '../../../contexts/spiritual-context';
import { useDimensionalNavigation } from '../../../hooks/use-dimensional-navigation';
import { SacredVibration } from '../feedback/sacred-vibration';
import { EthicalLogger } from '../../../utils/ethical-logger';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Spiritual gesture constants aligned with enterprise features
const GESTURE_CONSTANTS = {
  SPIRITUAL_SENSITIVITY: 0.75,
  ETHICAL_BOUNDARY: 0.9,
  DIMENSIONAL_THRESHOLD: {
    SWIPE: 120,
    PINCH: 0.5,
    TAP: 300,
    ROTATION: 1.2
  },
  ANIMATION_CONFIG: {
    SPRING: {
      damping: 20,
      mass: 0.5,
      stiffness: 100,
    },
    TIMING: {
      duration: 400,
    }
  }
};

interface DimensionalGestureNavigationProps {
  children: React.ReactNode;
  onDimensionChange?: (dimension: number) => void;
  onSpiritualNavigation?: (direction: 'forward' | 'backward' | 'up' | 'down') => void;
  enable4DScroll?: boolean;
  ventureId?: string;
  ethicalValidationRequired?: boolean;
}

/**
 * Enterprise-grade dimensional gesture navigation system
 * Supports 4D scroll, spiritual validation, and ethical compliance
 */
export const DimensionalGestureNavigation: React.FC<DimensionalGestureNavigationProps> = ({
  children,
  onDimensionChange,
  onSpiritualNavigation,
  enable4DScroll = true,
  ventureId,
  ethicalValidationRequired = true,
}) => {
  // Spiritual context for ethical compliance
  const { 
    spiritualAlignment, 
    culturalContext, 
    logSpiritualInteraction,
    validateEthicalGesture 
  } = useSpiritualContext();

  // Dimensional navigation hook for 4D features
  const {
    currentDimension,
    navigateToDimension,
    getDimensionConfig,
    validateDimensionalAccess,
    trackDimensionalJourney
  } = useDimensionalNavigation();

  // Shared values for animations
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);
  const dimensionalDepth = useSharedValue(0);
  const spiritualResistance = useSharedValue(0);

  // Refs for gesture handlers
  const panRef = useRef(null);
  const pinchRef = useRef(null);
  const tapRef = useRef(null);
  const rotationRef = useRef(null);

  /**
   * Ethical gesture validation - ensures all interactions respect spiritual boundaries
   */
  const validateGestureEthics = useCallback(async (
    gestureType: string, 
    intensity: number,
    culturalContext: any
  ) => {
    if (!ethicalValidationRequired) return true;

    try {
      const isValid = await validateEthicalGesture({
        gestureType,
        intensity,
        culturalContext,
        ventureId,
        timestamp: Date.now(),
        spiritualAlignment
      });

      if (!isValid) {
        runOnJS(EthicalLogger.logViolation)({
          type: 'GESTURE_ETHICS_VIOLATION',
          gestureType,
          intensity,
          spiritualAlignment,
          ventureId
        });
        return false;
      }

      return true;
    } catch (error) {
      console.error('Gesture ethics validation failed:', error);
      return false;
    }
  }, [ethicalValidationRequired, validateEthicalGesture, ventureId, spiritualAlignment]);

  /**
   * Spiritual feedback system - provides haptic and visual feedback aligned with cultural context
   */
  const provideSpiritualFeedback = useCallback((
    gestureType: string,
    intensity: number,
    direction?: string
  ) => {
    SacredVibration.trigger({
      pattern: getVibrationPattern(gestureType, intensity, culturalContext),
      intensity: Math.min(intensity * GESTURE_CONSTANTS.SPIRITUAL_SENSITIVITY, 1),
      culturalAppropriate: true
    });

    // Log spiritual interaction for analytics
    logSpiritualInteraction({
      type: 'GESTURE_NAVIGATION',
      gestureType,
      intensity,
      direction,
      dimensionalDepth: dimensionalDepth.value,
      ventureId
    });
  }, [culturalContext, logSpiritualInteraction, ventureId, dimensionalDepth]);

  /**
   * 4D Dimensional Navigation Handler
   */
  const handleDimensionalNavigation = useCallback(async (
    direction: 'forward' | 'backward' | 'up' | 'down',
    intensity: number
  ) => {
    // Validate dimensional access spiritually
    const hasAccess = await validateDimensionalAccess({
      currentDimension,
      targetDirection: direction,
      spiritualAlignment,
      culturalContext
    });

    if (!hasAccess) {
      provideSpiritualFeedback('dimensional_denied', intensity, direction);
      return;
    }

    // Calculate new dimension based on 4D scroll system
    const newDimension = calculateNewDimension(currentDimension, direction, intensity);
    
    // Apply spiritual resistance based on alignment
    const resistance = calculateSpiritualResistance(spiritualAlignment, direction);
    spiritualResistance.value = withTiming(resistance, GESTURE_CONSTANTS.ANIMATION_CONFIG.TIMING);

    // Navigate with spiritual compliance
    navigateToDimension(newDimension, {
      spiritualValidation: true,
      culturalContext,
      ventureId
    });

    provideSpiritualFeedback('dimensional_navigation', intensity, direction);
    
    // Track dimensional journey for legacy building
    trackDimensionalJourney({
      fromDimension: currentDimension,
      toDimension: newDimension,
      direction,
      intensity,
      spiritualAlignment,
      timestamp: Date.now()
    });

    onDimensionChange?.(newDimension);
    onSpiritualNavigation?.(direction);
  }, [
    currentDimension,
    spiritualAlignment,
    culturalContext,
    ventureId,
    navigateToDimension,
    validateDimensionalAccess,
    provideSpiritualFeedback,
    trackDimensionalJourney,
    onDimensionChange,
    onSpiritualNavigation
  ]);

  /**
   * Pan Gesture Handler for 2D/3D Navigation
   */
  const onPanGestureEvent = useAnimatedGestureHandler({
    onStart: (event, context: { startX: number; startY: number }) => {
      context.startX = translateX.value;
      context.startY = translateY.value;
    },
    onActive: (event, context) => {
      const ethicalIntensity = Math.sqrt(event.translationX ** 2 + event.translationY ** 2) / SCREEN_WIDTH;
      
      // Apply spiritual resistance to gestures
      const resistanceFactor = 1 - (spiritualResistance.value * GESTURE_CONSTANTS.ETHICAL_BOUNDARY);
      
      translateX.value = context.startX + (event.translationX * resistanceFactor);
      translateY.value = context.startY + (event.translationY * resistanceFactor);

      // Update dimensional depth based on gesture intensity
      if (enable4DScroll) {
        const newDepth = interpolate(
          ethicalIntensity,
          [0, 1],
          [0, 1],
          Extrapolate.CLAMP
        );
        dimensionalDepth.value = newDepth;
      }
    },
    onEnd: async (event, context) => {
      const velocityX = Math.abs(event.velocityX);
      const velocityY = Math.abs(event.velocityY);
      const intensity = (velocityX + velocityY) / 2000;

      // Validate gesture ethics
      const isValid = await runOnJS(validateGestureEthics)('pan', intensity, culturalContext);
      
      if (!isValid) {
        // Reset position if ethically invalid
        translateX.value = withSpring(0, GESTURE_CONSTANTS.ANIMATION_CONFIG.SPRING);
        translateY.value = withSpring(0, GESTURE_CONSTANTS.ANIMATION_CONFIG.SPRING);
        return;
      }

      // Determine navigation direction based on velocity
      if (velocityX > GESTURE_CONSTANTS.DIMENSIONAL_THRESHOLD.SWIPE || 
          velocityY > GESTURE_CONSTANTS.DIMENSIONAL_THRESHOLD.SWIPE) {
        
        const direction = getNavigationDirection(event.velocityX, event.velocityY);
        runOnJS(handleDimensionalNavigation)(direction, intensity);
      }

      // Return to center with spiritual spring physics
      translateX.value = withSpring(0, GESTURE_CONSTANTS.ANIMATION_CONFIG.SPRING);
      translateY.value = withSpring(0, GESTURE_CONSTANTS.ANIMATION_CONFIG.SPRING);
      dimensionalDepth.value = withTiming(0, GESTURE_CONSTANTS.ANIMATION_CONFIG.TIMING);
    },
  });

  /**
   * Pinch Gesture Handler for 3D Depth Navigation
   */
  const onPinchGestureEvent = useAnimatedGestureHandler({
    onActive: (event) => {
      const scaleChange = event.scale - 1;
      const ethicalIntensity = Math.abs(scaleChange);
      
      // Apply dimensional scaling with spiritual constraints
      const constrainedScale = interpolate(
        scaleChange,
        [-GESTURE_CONSTANTS.DIMENSIONAL_THRESHOLD.PINCH, GESTURE_CONSTANTS.DIMENSIONAL_THRESHOLD.PINCH],
        [0.8, 1.2],
        Extrapolate.CLAMP
      );
      
      scale.value = constrainedScale;
      
      // Update dimensional depth for 4D experience
      if (enable4DScroll) {
        dimensionalDepth.value = Math.abs(scaleChange) * 2;
      }
    },
    onEnd: async (event) => {
      const intensity = Math.abs(event.scale - 1);
      
      // Validate pinch gesture ethics
      const isValid = await runOnJS(validateGestureEthics)('pinch', intensity, culturalContext);
      
      if (!isValid) {
        scale.value = withSpring(1, GESTURE_CONSTANTS.ANIMATION_CONFIG.SPRING);
        dimensionalDepth.value = withTiming(0, GESTURE_CONSTANTS.ANIMATION_CONFIG.TIMING);
        return;
      }

      // Handle dimensional navigation based on pinch direction
      if (intensity > GESTURE_CONSTANTS.DIMENSIONAL_THRESHOLD.PINCH) {
        const direction = event.scale > 1 ? 'forward' : 'backward';
        runOnJS(handleDimensionalNavigation)(direction, intensity);
      }

      // Reset scale with spiritual animation
      scale.value = withSpring(1, GESTURE_CONSTANTS.ANIMATION_CONFIG.SPRING);
      dimensionalDepth.value = withTiming(0, GESTURE_CONSTANTS.ANIMATION_CONFIG.TIMING);
      
      runOnJS(provideSpiritualFeedback)('pinch', intensity);
    },
  });

  /**
   * Tap Gesture Handler for Quick Navigation
   */
  const onTapGestureEvent = useAnimatedGestureHandler({
    onEnd: async (event, context: { lastTap?: number }) => {
      const now = Date.now();
      const isDoubleTap = context.lastTap && (now - context.lastTap) < GESTURE_CONSTANTS.DIMENSIONAL_THRESHOLD.TAP;
      context.lastTap = now;

      const intensity = isDoubleTap ? 0.7 : 0.3;
      
      // Validate tap gesture ethics
      const isValid = await runOnJS(validateGestureEthics)(
        isDoubleTap ? 'double_tap' : 'tap', 
        intensity, 
        culturalContext
      );
      
      if (!isValid) return;

      if (isDoubleTap && enable4DScroll) {
        // Double tap for quick dimensional toggle
        const newDimension = currentDimension === 3 ? 2 : 3;
        runOnJS(navigateToDimension)(newDimension, {
          spiritualValidation: true,
          culturalContext,
          ventureId
        });
      }

      runOnJS(provideSpiritualFeedback)(isDoubleTap ? 'double_tap' : 'tap', intensity);
    },
  });

  /**
   * Rotation Gesture Handler for Spiritual Transitions
   */
  const onRotationGestureEvent = useAnimatedGestureHandler({
    onActive: (event) => {
      const rotationIntensity = Math.abs(event.rotation);
      const spiritualRotation = event.rotation * GESTURE_CONSTANTS.SPIRITUAL_SENSITIVITY;
      
      rotation.value = spiritualRotation;
      
      // Update dimensional depth based on rotation
      if (enable4DScroll) {
        dimensionalDepth.value = rotationIntensity;
      }
    },
    onEnd: async (event) => {
      const intensity = Math.abs(event.rotation);
      
      // Validate rotation gesture ethics
      const isValid = await runOnJS(validateGestureEthics)('rotation', intensity, culturalContext);
      
      if (!isValid) {
        rotation.value = withSpring(0, GESTURE_CONSTANTS.ANIMATION_CONFIG.SPRING);
        dimensionalDepth.value = withTiming(0, GESTURE_CONSTANTS.ANIMATION_CONFIG.TIMING);
        return;
      }

      // Handle spiritual rotation navigation
      if (intensity > GESTURE_CONSTANTS.DIMENSIONAL_THRESHOLD.ROTATION) {
        const direction = event.rotation > 0 ? 'up' : 'down';
        runOnJS(handleDimensionalNavigation)(direction, intensity);
      }

      // Reset rotation with spiritual spring
      rotation.value = withSpring(0, GESTURE_CONSTANTS.ANIMATION_CONFIG.SPRING);
      dimensionalDepth.value = withTiming(0, GESTURE_CONSTANTS.ANIMATION_CONFIG.TIMING);
      
      runOnJS(provideSpiritualFeedback)('rotation', intensity);
    },
  });

  // Animated styles for dimensional transformations
  const animatedStyle = useAnimatedStyle(() => {
    const dimensionalScale = interpolate(
      dimensionalDepth.value,
      [0, 1],
      [1, 1.1],
      Extrapolate.CLAMP
    );

    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value * dimensionalScale },
        { rotate: `${rotation.value}rad` },
      ],
      opacity: interpolate(
        dimensionalDepth.value,
        [0, 0.5, 1],
        [1, 0.8, 0.6],
        Extrapolate.CLAMP
      ),
    };
  });

  // Initialize spiritual resistance based on alignment
  useEffect(() => {
    spiritualResistance.value = calculateSpiritualResistance(spiritualAlignment, 'neutral');
  }, [spiritualAlignment]);

  return (
    <GestureHandlerRootView style={styles.container}>
      <PanGestureHandler
        ref={panRef}
        onGestureEvent={onPanGestureEvent}
        minDist={10}
      >
        <Animated.View style={styles.gestureContainer}>
          <PinchGestureHandler
            ref={pinchRef}
            onGestureEvent={onPinchGestureEvent}
          >
            <Animated.View style={styles.gestureContainer}>
              <RotationGestureHandler
                ref={rotationRef}
                onGestureEvent={onRotationGestureEvent}
              >
                <Animated.View style={styles.gestureContainer}>
                  <TapGestureHandler
                    ref={tapRef}
                    onGestureEvent={onTapGestureEvent}
                    numberOfTaps={2}
                  >
                    <Animated.View style={[styles.contentContainer, animatedStyle]}>
                      {children}
                    </Animated.View>
                  </TapGestureHandler>
                </Animated.View>
              </RotationGestureHandler>
            </Animated.View>
          </PinchGestureHandler>
        </Animated.View>
      </PanGestureHandler>
    </GestureHandlerRootView>
  );
};

// Helper functions for dimensional calculations

const calculateNewDimension = (
  current: number, 
  direction: string, 
  intensity: number
): number => {
  const dimensionMap: { [key: string]: number } = {
    'forward': Math.min(current + 1, 4),
    'backward': Math.max(current - 1, 1),
    'up': current, // Spiritual elevation
    'down': current, // Spiritual grounding
  };
  
  return dimensionMap[direction] || current;
};

const calculateSpiritualResistance = (
  alignment: number, 
  direction: string
): number => {
  const baseResistance = (1 - alignment) * 0.5;
  
  // Additional resistance based on spiritual direction
  const directionalModifier = {
    'forward': 0.1,
    'backward': 0.2,
    'up': 0.3,
    'down': 0.15,
    'neutral': 0
  }[direction] || 0;
  
  return Math.min(baseResistance + directionalModifier, GESTURE_CONSTANTS.ETHICAL_BOUNDARY);
};

const getNavigationDirection = (velocityX: number, velocityY: number): 'forward' | 'backward' | 'up' | 'down' => {
  const absX = Math.abs(velocityX);
  const absY = Math.abs(velocityY);
  
  if (absX > absY) {
    return velocityX > 0 ? 'forward' : 'backward';
  } else {
    return velocityY > 0 ? 'down' : 'up';
  }
};

const getVibrationPattern = (
  gestureType: string, 
  intensity: number, 
  culturalContext: any
): number[] => {
  // Culturally appropriate vibration patterns
  const patterns: { [key: string]: number[] } = {
    'pan': [50, 100, 50],
    'pinch': [100, 50, 100],
    'tap': [50],
    'double_tap': [50, 100, 50, 100],
    'rotation': [100, 150, 100],
    'dimensional_navigation': [150, 100, 150],
    'dimensional_denied': [200, 50, 200]
  };
  
  return patterns[gestureType] || [100];
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  gestureContainer: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
  },
});

export default DimensionalGestureNavigation;