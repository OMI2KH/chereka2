import React, { useRef, useState, useCallback } from 'react';
import {
  View,
  PanGestureHandler,
  State,
  Dimensions,
  StyleSheet,
  Animated,
  TouchableWithoutFeedback,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSpiritualContext } from '../../../contexts/spiritual-context';
import { useVentureContext } from '../../../contexts/venture-context';
import { VentureCard3D } from './venture-card-3d';
import { SpiritualFeedback } from '../ui/spiritual-feedback';
import { DimensionalAnimation } from '../animations/dimensional-animation';
import { EthicalValidationIndicator } from '../ethical/ethical-validation-indicator';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const SWIPE_THRESHOLD = 120;
const VENTURE_CARD_WIDTH = SCREEN_WIDTH * 0.85;
const VENTURE_CARD_HEIGHT = SCREEN_HEIGHT * 0.7;

interface SwipePortfolioProps {
  ventures: Array<{
    id: string;
    name: string;
    category: string;
    impactScore: number;
    ethicalCompliance: number;
    legacyIndex: number;
    thumbnail: string;
    description: string;
    tags: string[];
    spiritualAlignment: number;
  }>;
  onVentureSelect: (ventureId: string) => void;
  onSwipeComplete?: (direction: 'left' | 'right', ventureId: string) => void;
}

export const SwipePortfolio: React.FC<SwipePortfolioProps> = ({
  ventures,
  onVentureSelect,
  onSwipeComplete,
}) => {
  // Spiritual Context Integration
  const { spiritualMode, ethicalGuidelines, currentPillar } = useSpiritualContext();
  const { activeVentures, ventureAnalytics } = useVentureContext();
  
  // Refs for gesture handling
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  
  // State management
  const [currentIndex, setCurrentIndex] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [spiritualFeedback, setSpiritualFeedback] = useState<string>('');

  // Current venture data with spiritual validation
  const currentVenture = ventures[currentIndex];
  const nextVenture = ventures[currentIndex + 1];

  // Spiritual validation check
  const isVentureEthicallyValid = useCallback((venture: any) => {
    return venture.ethicalCompliance >= ethicalGuidelines.minimumComplianceScore &&
           venture.spiritualAlignment >= ethicalGuidelines.minimumSpiritualAlignment;
  }, [ethicalGuidelines]);

  // Dimensional animation interpolations
  const cardStyle = {
    transform: [
      {
        translateX: translateX.interpolate({
          inputRange: [-SCREEN_WIDTH, 0, SCREEN_WIDTH],
          outputRange: [-SCREEN_WIDTH * 0.8, 0, SCREEN_WIDTH * 0.8],
          extrapolate: 'clamp',
        }),
      },
      {
        translateY: translateY.interpolate({
          inputRange: [-200, 0, 200],
          outputRange: [-50, 0, -50],
          extrapolate: 'clamp',
        }),
      },
      {
        rotate: rotate.interpolate({
          inputRange: [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
          outputRange: ['-15deg', '0deg', '15deg'],
          extrapolate: 'clamp',
        }),
      },
      {
        scale: scale.interpolate({
          inputRange: [0, 1],
          outputRange: [0.9, 1],
        }),
      },
    ],
    opacity: opacity.interpolate({
      inputRange: [0, 1],
      outputRange: [0.7, 1],
    }),
  };

  // Background gradient based on spiritual mode
  const getSpiritualGradient = () => {
    switch (spiritualMode) {
      case 'faith':
        return ['#667eea', '#764ba2'];
      case 'discipline':
        return ['#f093fb', '#f5576c'];
      case 'truth':
        return ['#4facfe', '#00f2fe'];
      default:
        return ['#667eea', '#764ba2'];
    }
  };

  // Handle gesture events with spiritual context
  const onGestureEvent = Animated.event(
    [
      {
        nativeEvent: {
          translationX: translateX,
          translationY: translateY,
        },
      },
    ],
    {
      useNativeDriver: true,
      listener: (event: any) => {
        const { translationX } = event.nativeEvent;
        
        // Update rotation based on swipe
        rotate.setValue(translationX * 0.02);
        
        // Provide spiritual feedback during swipe
        if (Math.abs(translationX) > 50 && !spiritualFeedback) {
          const direction = translationX > 0 ? 'exploring' : 'considering';
          setSpiritualFeedback(`You are ${direction} ${currentVenture.name}`);
        }
      },
    }
  );

  // Complete swipe with dimensional animation
  const completeSwipe = useCallback((direction: 'left' | 'right') => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setSwipeDirection(direction);

    // Spiritual validation before action
    if (!isVentureEthicallyValid(currentVenture)) {
      setSpiritualFeedback('This venture requires ethical review');
      resetCardPosition();
      return;
    }

    // Animate card out
    const swipeAnimation = Animated.parallel([
      Animated.timing(translateX, {
        toValue: direction === 'right' ? SCREEN_WIDTH : -SCREEN_WIDTH,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 0.8,
        duration: 300,
        useNativeDriver: true,
      }),
    ]);

    swipeAnimation.start(() => {
      // Callback with spiritual context
      onSwipeComplete?.(direction, currentVenture.id);
      
      // Move to next venture
      if (currentIndex < ventures.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        // Loop back to beginning with spiritual completion
        setCurrentIndex(0);
        setSpiritualFeedback('Portfolio exploration complete');
      }
      
      // Reset animations
      resetCardAnimations();
      setIsAnimating(false);
      setSwipeDirection(null);
    });
  }, [currentIndex, currentVenture, isAnimating, ventures.length, isVentureEthicallyValid]);

  // Reset card to original position
  const resetCardPosition = () => {
    setIsAnimating(true);
    Animated.parallel([
      Animated.spring(translateX, {
        toValue: 0,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.spring(rotate, {
        toValue: 0,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setIsAnimating(false);
      setSpiritualFeedback('');
    });
  };

  // Reset all animations
  const resetCardAnimations = () => {
    translateX.setValue(0);
    translateY.setValue(0);
    rotate.setValue(0);
    scale.setValue(1);
    opacity.setValue(1);
  };

  // Handle gesture state changes
  const onHandlerStateChange = (event: any) => {
    if (event.nativeEvent.state === State.END) {
      const { translationX, translationY } = event.nativeEvent;

      // Check if swipe meets threshold
      if (Math.abs(translationX) > SWIPE_THRESHOLD) {
        const direction = translationX > 0 ? 'right' : 'left';
        completeSwipe(direction);
      } else if (Math.abs(translationY) > SWIPE_THRESHOLD) {
        // Vertical swipe for additional actions
        handleVerticalSwipe(translationY);
      } else {
        // Tap or small movement - reset position
        resetCardPosition();
      }
    }
  };

  // Handle vertical swipes for spiritual actions
  const handleVerticalSwipe = (translationY: number) => {
    if (translationY < -SWIPE_THRESHOLD) {
      // Up swipe - view venture details
      onVentureSelect(currentVenture.id);
    } else if (translationY > SWIPE_THRESHOLD) {
      // Down swipe - spiritual insights
      setSpiritualFeedback(getSpiritualInsight(currentVenture));
    }
  };

  // Generate spiritual insights based on venture data
  const getSpiritualInsight = (venture: any) => {
    const insights = [
      `This venture aligns with ${currentPillar} principles`,
      `Legacy impact: ${venture.legacyIndex}/100`,
      `Ethical compliance: ${venture.ethicalCompliance}%`,
      `Spiritual alignment: ${venture.spiritualAlignment}%`,
    ];
    return insights[Math.floor(Math.random() * insights.length)];
  };

  // Render decision indicators
  const renderDecisionIndicators = () => (
    <View style={styles.decisionIndicators}>
      <Animated.View 
        style={[
          styles.rejectIndicator,
          {
            opacity: translateX.interpolate({
              inputRange: [-SCREEN_WIDTH, -SWIPE_THRESHOLD, 0],
              outputRange: [1, 0.5, 0],
            }),
          },
        ]}
      >
        <SpiritualFeedback 
          type="warning" 
          message="Not aligned" 
          spiritualMode={spiritualMode}
        />
      </Animated.View>
      
      <Animated.View 
        style={[
          styles.acceptIndicator,
          {
            opacity: translateX.interpolate({
              inputRange: [0, SWIPE_THRESHOLD, SCREEN_WIDTH],
              outputRange: [0, 0.5, 1],
            }),
          },
        ]}
      >
        <SpiritualFeedback 
          type="success" 
          message="Explore further" 
          spiritualMode={spiritualMode}
        />
      </Animated.View>
    </View>
  );

  // Render next venture preview
  const renderNextVenturePreview = () => {
    if (!nextVenture) return null;

    return (
      <Animated.View style={styles.nextCardContainer}>
        <VentureCard3D
          venture={nextVenture}
          style={styles.nextCard}
          interactive={false}
          spiritualMode={spiritualMode}
        />
      </Animated.View>
    );
  };

  if (!currentVenture) {
    return (
      <View style={styles.container}>
        <SpiritualFeedback 
          type="info" 
          message="No ventures available for exploration" 
          spiritualMode={spiritualMode}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={getSpiritualGradient()}
        style={styles.background}
        locations={[0, 0.7]}
      >
        {/* Next Venture Preview */}
        {renderNextVenturePreview()}

        {/* Main Swipeable Card */}
        <PanGestureHandler
          onGestureEvent={onGestureEvent}
          onHandlerStateChange={onHandlerStateChange}
        >
          <Animated.View style={[styles.cardContainer, cardStyle]}>
            <TouchableWithoutFeedback onPress={() => onVentureSelect(currentVenture.id)}>
              <View>
                <VentureCard3D
                  venture={currentVenture}
                  style={styles.mainCard}
                  spiritualMode={spiritualMode}
                  interactive={true}
                />
                <EthicalValidationIndicator 
                  complianceScore={currentVenture.ethicalCompliance}
                  spiritualAlignment={currentVenture.spiritualAlignment}
                  style={styles.ethicalIndicator}
                />
              </View>
            </TouchableWithoutFeedback>
          </Animated.View>
        </PanGestureHandler>

        {/* Decision Indicators */}
        {renderDecisionIndicators()}

        {/* Spiritual Feedback */}
        {spiritualFeedback && (
          <DimensionalAnimation type="fadeIn" duration={500}>
            <SpiritualFeedback 
              type="insight" 
              message={spiritualFeedback} 
              spiritualMode={spiritualMode}
              style={styles.feedback}
            />
          </DimensionalAnimation>
        )}

        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            {ventures.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.progressDot,
                  index === currentIndex && styles.progressDotActive,
                  index < currentIndex && styles.progressDotCompleted,
                ]}
              />
            ))}
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContainer: {
    position: 'absolute',
    width: VENTURE_CARD_WIDTH,
    height: VENTURE_CARD_HEIGHT,
    zIndex: 10,
  },
  mainCard: {
    width: '100%',
    height: '100%',
    borderRadius: 24,
    overflow: 'hidden',
  },
  nextCardContainer: {
    position: 'absolute',
    width: VENTURE_CARD_WIDTH * 0.9,
    height: VENTURE_CARD_HEIGHT * 0.9,
    opacity: 0.7,
    transform: [{ scale: 0.9 }],
    zIndex: 5,
  },
  nextCard: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
    overflow: 'hidden',
  },
  decisionIndicators: {
    position: 'absolute',
    top: '15%',
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    zIndex: 8,
  },
  rejectIndicator: {
    transform: [{ rotate: '-15deg' }],
  },
  acceptIndicator: {
    transform: [{ rotate: '15deg' }],
  },
  ethicalIndicator: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 12,
  },
  feedback: {
    position: 'absolute',
    bottom: '25%',
    alignSelf: 'center',
    zIndex: 15,
  },
  progressContainer: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 5,
  },
  progressBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 4,
  },
  progressDotActive: {
    backgroundColor: '#fff',
    transform: [{ scale: 1.4 }],
  },
  progressDotCompleted: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },
});

export default SwipePortfolio;