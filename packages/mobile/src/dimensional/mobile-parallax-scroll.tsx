import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
  ScrollView,
  View,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Animated,
  Platform,
  StatusBar,
  findNodeHandle,
} from 'react-native';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Types
interface ParallaxLayer {
  id: string;
  speed: number;
  component: React.ReactNode;
  depth: number;
  blurIntensity?: number;
}

interface DimensionalScrollConfig {
  parallaxIntensity: number;
  enableHapticFeedback: boolean;
  enableBlurEffects: boolean;
  performanceMode: 'quality' | 'balanced' | 'performance';
  spiritualSensitivity: number;
}

interface MobileParallaxScrollProps {
  children: React.ReactNode;
  parallaxLayers?: ParallaxLayer[];
  config?: Partial<DimensionalScrollConfig>;
  onScrollDimensionChange?: (dimension: number) => void;
  onSpiritualAlignment?: (alignment: number) => void;
  scrollThresholds?: {
    spiritualReveal: number;
    dimensionalShift: number;
    legacyReveal: number;
  };
}

// Constants
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const DEFAULT_SCROLL_THRESHOLDS = {
  spiritualReveal: 0.25,
  dimensionalShift: 0.5,
  legacyReveal: 0.75,
};

const DEFAULT_CONFIG: DimensionalScrollConfig = {
  parallaxIntensity: 1.2,
  enableHapticFeedback: true,
  enableBlurEffects: true,
  performanceMode: 'balanced',
  spiritualSensitivity: 0.7,
};

// Spiritual Alignment Calculator
const calculateSpiritualAlignment = (
  scrollPosition: number,
  maxScroll: number,
  sensitivity: number
): number => {
  const progress = scrollPosition / maxScroll;
  // Spiritual alignment follows a sine wave pattern for natural flow
  const alignment = Math.sin(progress * Math.PI * 2) * sensitivity;
  return Math.max(0, Math.min(1, (alignment + 1) / 2));
};

// Haptic Feedback System
class HapticFeedbackEngine {
  private lastTriggered: { [key: string]: number } = {};

  triggerFeedback(type: 'light' | 'medium' | 'heavy' | 'success', key?: string) {
    if (!key || Date.now() - (this.lastTriggered[key] || 0) > 300) {
      try {
        switch (type) {
          case 'light':
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            break;
          case 'medium':
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            break;
          case 'heavy':
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
            break;
          case 'success':
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            break;
        }
        if (key) {
          this.lastTriggered[key] = Date.now();
        }
      } catch (error) {
        console.warn('Haptic feedback not available:', error);
      }
    }
  }
}

const hapticEngine = new HapticFeedbackEngine();

export const MobileParallaxScroll: React.FC<MobileParallaxScrollProps> = ({
  children,
  parallaxLayers = [],
  config = {},
  onScrollDimensionChange,
  onSpiritualAlignment,
  scrollThresholds = DEFAULT_SCROLL_THRESHOLDS,
}) => {
  // Refs
  const scrollViewRef = useRef<ScrollView>(null);
  const scrollY = useRef(new Animated.Value(0)).current;
  const contentHeight = useRef(0);
  const scrollViewHeight = useRef(0);
  
  // State
  const [currentDimension, setCurrentDimension] = useState<number>(1);
  const [spiritualAlignment, setSpiritualAlignment] = useState<number>(0);
  const [isScrolling, setIsScrolling] = useState<boolean>(false);
  const [scrollVelocity, setScrollVelocity] = useState<number>(0);
  
  // Hooks
  const insets = useSafeAreaInsets();
  const lastScrollY = useRef<number>(0);
  const lastScrollTime = useRef<number>(Date.now());
  const mergedConfig = { ...DEFAULT_CONFIG, ...config };

  // Spiritual Effects
  const spiritualOpacity = scrollY.interpolate({
    inputRange: [0, SCREEN_HEIGHT * scrollThresholds.spiritualReveal],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const dimensionalScale = scrollY.interpolate({
    inputRange: [0, SCREEN_HEIGHT * scrollThresholds.dimensionalShift],
    outputRange: [1, 1.02],
    extrapolate: 'clamp',
  });

  const legacyBlur = scrollY.interpolate({
    inputRange: [0, SCREEN_HEIGHT * scrollThresholds.legacyReveal],
    outputRange: [0, mergedConfig.enableBlurEffects ? 10 : 0],
    extrapolate: 'clamp',
  });

  // Scroll Handlers
  const handleScroll = useCallback(
    Animated.event(
      [{ nativeEvent: { contentOffset: { y: scrollY } } }],
      {
        useNativeDriver: true,
        listener: (event: NativeSyntheticEvent<NativeScrollEvent>) => {
          const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
          const currentTime = Date.now();
          const deltaTime = currentTime - lastScrollTime.current;
          
          // Calculate scroll velocity
          const velocity = Math.abs(contentOffset.y - lastScrollY.current) / (deltaTime || 1);
          setScrollVelocity(velocity);
          
          // Update refs
          lastScrollY.current = contentOffset.y;
          lastScrollTime.current = currentTime;
          contentHeight.current = contentSize.height;
          scrollViewHeight.current = layoutMeasurement.height;

          // Calculate dimensional changes
          const scrollProgress = contentOffset.y / (contentSize.height - layoutMeasurement.height);
          const newDimension = 1 + Math.floor(scrollProgress * 3); // 1D to 4D
          
          if (newDimension !== currentDimension) {
            setCurrentDimension(newDimension);
            onScrollDimensionChange?.(newDimension);
            
            // Haptic feedback for dimensional shift
            if (mergedConfig.enableHapticFeedback) {
              hapticEngine.triggerFeedback('medium', `dimension-${newDimension}`);
            }
          }

          // Calculate spiritual alignment
          const alignment = calculateSpiritualAlignment(
            contentOffset.y,
            contentSize.height - layoutMeasurement.height,
            mergedConfig.spiritualSensitivity
          );
          setSpiritualAlignment(alignment);
          onSpiritualAlignment?.(alignment);

          // Threshold-based haptic feedback
          Object.entries(scrollThresholds).forEach(([key, threshold]) => {
            const thresholdY = (contentSize.height - layoutMeasurement.height) * threshold;
            if (
              Math.abs(contentOffset.y - thresholdY) < 10 &&
              Math.abs(contentOffset.y - lastScrollY.current) > 2
            ) {
              if (mergedConfig.enableHapticFeedback) {
                hapticEngine.triggerFeedback('light', `threshold-${key}`);
              }
            }
          });
        },
      }
    ),
    [currentDimension, mergedConfig, scrollThresholds, onScrollDimensionChange, onSpiritualAlignment]
  );

  const handleScrollBegin = useCallback(() => {
    setIsScrolling(true);
    if (mergedConfig.enableHapticFeedback) {
      hapticEngine.triggerFeedback('light', 'scroll-start');
    }
  }, [mergedConfig.enableHapticFeedback]);

  const handleScrollEnd = useCallback(() => {
    setIsScrolling(false);
    // Success haptic on smooth scroll completion
    if (scrollVelocity < 0.5 && mergedConfig.enableHapticFeedback) {
      hapticEngine.triggerFeedback('success', 'scroll-complete');
    }
  }, [scrollVelocity, mergedConfig.enableHapticFeedback]);

  // Render Parallax Layers
  const renderParallaxLayers = () => {
    return parallaxLayers.map((layer) => {
      const translateY = scrollY.interpolate({
        inputRange: [0, SCREEN_HEIGHT],
        outputRange: [0, -SCREEN_HEIGHT * layer.speed * mergedConfig.parallaxIntensity],
        extrapolate: 'extend',
      });

      const opacity = scrollY.interpolate({
        inputRange: [0, SCREEN_HEIGHT * 0.5, SCREEN_HEIGHT],
        outputRange: [1, 0.8 - layer.depth * 0.2, 0.6 - layer.depth * 0.3],
        extrapolate: 'clamp',
      });

      const scale = scrollY.interpolate({
        inputRange: [0, SCREEN_HEIGHT],
        outputRange: [1, 1 + layer.depth * 0.1],
        extrapolate: 'clamp',
      });

      const layerStyle = {
        transform: [{ translateY }, { scale }],
        opacity,
        zIndex: -layer.depth,
      };

      return (
        <Animated.View
          key={layer.id}
          style={[
            styles.parallaxLayer,
            layerStyle,
            { 
              backgroundColor: 'transparent',
              ...(layer.blurIntensity && mergedConfig.enableBlurEffects 
                ? { overflow: 'hidden' as const }
                : {})
            },
          ]}
        >
          {layer.blurIntensity && mergedConfig.enableBlurEffects ? (
            <BlurView
              intensity={layer.blurIntensity * 100}
              style={StyleSheet.absoluteFill}
              tint="dark"
            >
              {layer.component}
            </BlurView>
          ) : (
            layer.component
          )}
        </Animated.View>
      );
    });
  };

  // Performance optimization based on config
  const scrollEventThrottle = mergedConfig.performanceMode === 'performance' ? 32 : 
                            mergedConfig.performanceMode === 'balanced' ? 16 : 8;

  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      
      {/* Parallax Background Layers */}
      {renderParallaxLayers()}

      {/* Spiritual Overlay */}
      <Animated.View
        style={[
          styles.spiritualOverlay,
          {
            opacity: spiritualOpacity,
            transform: [{ scale: dimensionalScale }],
          },
        ]}
        pointerEvents="none"
      />

      {/* Main Scroll Content */}
      <Animated.ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        contentContainerStyle={[
          styles.contentContainer,
          { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 },
        ]}
        scrollEventThrottle={scrollEventThrottle}
        onScroll={handleScroll}
        onScrollBeginDrag={handleScrollBegin}
        onScrollEndDrag={handleScrollEnd}
        onMomentumScrollBegin={handleScrollBegin}
        onMomentumScrollEnd={handleScrollEnd}
        showsVerticalScrollIndicator={false}
        decelerationRate="normal"
        overScrollMode="always"
        bounces={true}
        // iOS Specific
        {...(Platform.OS === 'ios' && {
          alwaysBounceVertical: true,
        })}
        // Android Specific
        {...(Platform.OS === 'android' && {
          fadingEdgeLength: 100,
        })}
      >
        {/* Legacy Blur Effect */}
        {mergedConfig.enableBlurEffects && (
          <Animated.View
            style={[
              styles.legacyBlurOverlay,
              {
                opacity: legacyBlur,
              },
            ]}
            pointerEvents="none"
          />
        )}

        {/* Main Content */}
        <Animated.View
          style={[
            styles.mainContent,
            {
              transform: [{ scale: dimensionalScale }],
            },
          ]}
        >
          {children}
        </Animated.View>

        {/* Dimensional Indicator */}
        <View style={styles.dimensionalIndicator}>
          <View style={styles.dimensionPills}>
            {[1, 2, 3, 4].map((dimension) => (
              <View
                key={dimension}
                style={[
                  styles.dimensionPill,
                  currentDimension >= dimension && styles.dimensionPillActive,
                ]}
              />
            ))}
          </View>
        </View>
      </Animated.ScrollView>

      {/* Spiritual Alignment Indicator */}
      <View style={[styles.alignmentIndicator, { top: insets.top + 10 }]}>
        <View style={styles.alignmentTrack}>
          <View
            style={[
              styles.alignmentThumb,
              {
                transform: [
                  {
                    translateY: spiritualAlignment * 30,
                  },
                ],
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    minHeight: SCREEN_HEIGHT,
    paddingHorizontal: 20,
  },
  parallaxLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  spiritualOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(106, 90, 205, 0.1)', // Spiritual purple tint
  },
  legacyBlurOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  mainContent: {
    flex: 1,
  },
  dimensionalIndicator: {
    position: 'absolute',
    top: 20,
    right: 20,
    alignItems: 'center',
  },
  dimensionPills: {
    flexDirection: 'column',
    gap: 4,
  },
  dimensionPill: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  dimensionPillActive: {
    backgroundColor: '#6A5ACD', // Spiritual purple
  },
  alignmentIndicator: {
    position: 'absolute',
    right: 20,
    alignItems: 'center',
  },
  alignmentTrack: {
    width: 2,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  alignmentThumb: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#6A5ACD',
  },
});

// Export hooks for external control
export const useMobileParallaxScroll = () => {
  const scrollTo = useCallback((y: number, animated: boolean = true) => {
    // Implementation for programmatic scrolling
  }, []);

  const scrollToDimension = useCallback((dimension: number, animated: boolean = true) => {
    // Implementation for dimensional navigation
  }, []);

  return {
    scrollTo,
    scrollToDimension,
  };
};

export default MobileParallaxScroll;