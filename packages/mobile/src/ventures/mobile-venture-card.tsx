import React, { useRef, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Dimensions,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Venture } from '@chereka/shared/types/venture-types';
import { useSpiritualAnimation } from '../../hooks/use-spiritual-animation';
import { useEthicalValidation } from '../../hooks/use-ethical-validation';
import { SacredImage } from '../ui/sacred-image';
import { ValueBadge } from '../ui/value-badge';
import { SpiritualProgress } from '../ui/spiritual-progress';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 40;
const CARD_HEIGHT = 220;

interface MobileVentureCardProps {
  venture: Venture;
  index: number;
  onPress: (venture: Venture) => void;
  onLongPress?: (venture: Venture) => void;
  isFeatured?: boolean;
  showAnalytics?: boolean;
}

export const MobileVentureCard: React.FC<MobileVentureCardProps> = ({
  venture,
  index,
  onPress,
  onLongPress,
  isFeatured = false,
  showAnalytics = false,
}) => {
  // Spiritual animations
  const {
    fadeAnim,
    scaleAnim,
    slideAnim,
    spiritualGlow,
    animateSacredPress,
    animateLegacyReveal,
  } = useSpiritualAnimation();

  // Ethical validation
  const { validateVentureContent, getEthicalScore } = useEthicalValidation();

  // Refs for advanced interactions
  const pressAnim = useRef(new Animated.Value(0)).current;
  const tiltAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  // Dimensional scroll effects
  const parallaxAnim = useRef(new Animated.Value(0)).current;
  const depthAnim = useRef(new Animated.Value(0)).current;

  // Handle press with spiritual animation
  const handlePress = useCallback(() => {
    animateSacredPress(pressAnim, () => {
      onPress(venture);
    });
  }, [venture, onPress, pressAnim, animateSacredPress]);

  // Handle long press for legacy reveal
  const handleLongPress = useCallback(() => {
    animateLegacyReveal(glowAnim);
    onLongPress?.(venture);
  }, [venture, onLongPress, glowAnim, animateLegacyReveal]);

  // Spiritual validation check
  const ethicalScore = getEthicalScore(venture);
  const isEthicallyValid = validateVentureContent(venture);
  const spiritualAlignment = venture.spiritualMetrics?.alignmentScore || 0;

  // Dimensional styling based on venture type
  const getDimensionalStyle = () => {
    const baseStyle = {
      transform: [
        { scale: pressAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 0.98]
        })},
        { rotateX: tiltAnim.interpolate({
          inputRange: [-1, 0, 1],
          outputRange: ['-2deg', '0deg', '2deg']
        })},
        {
          translateY: parallaxAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0, -10]
          })
        }
      ],
      shadowOpacity: glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.1, 0.3]
      })
    };

    return baseStyle;
  };

  // Get gradient colors based on venture status and spiritual alignment
  const getGradientColors = () => {
    if (!isEthicallyValid) {
      return ['#ff6b6b', '#ee5a52']; // Ethical warning
    }

    if (spiritualAlignment >= 90) {
      return ['#667eea', '#764ba2']; // High spiritual alignment
    } else if (spiritualAlignment >= 70) {
      return ['#f093fb', '#f5576c']; // Medium spiritual alignment
    } else {
      return ['#4facfe', '#00f2fe']; // Standard venture
    }
  };

  // Render spiritual metrics if enabled
  const renderSpiritualMetrics = () => {
    if (!showAnalytics) return null;

    return (
      <View style={styles.metricsContainer}>
        <SpiritualProgress
          value={spiritualAlignment}
          label="Alignment"
          size="small"
          color="#667eea"
        />
        <SpiritualProgress
          value={ethicalScore}
          label="Ethics"
          size="small"
          color="#4cd964"
        />
        <SpiritualProgress
          value={venture.performanceMetrics?.growthScore || 0}
          label="Growth"
          size="small"
          color="#ff9500"
        />
      </View>
    );
  };

  // Render legacy impact badges
  const renderLegacyBadges = () => {
    if (!venture.legacyImpact) return null;

    return (
      <View style={styles.legacyContainer}>
        <ValueBadge
          type="generational"
          value={venture.legacyImpact.generationalValue}
          size="small"
        />
        <ValueBadge
          type="cultural"
          value={venture.legacyImpact.culturalImpact}
          size="small"
        />
        <ValueBadge
          type="spiritual"
          value={venture.legacyImpact.spiritualContribution}
          size="small"
        />
      </View>
    );
  };

  return (
    <Animated.View
      style={[
        styles.container,
        getDimensionalStyle(),
        isFeatured && styles.featuredContainer,
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={handlePress}
        onLongPress={handleLongPress}
        delayLongPress={800}
        style={styles.touchable}
      >
        {/* Main Card Content */}
        <LinearGradient
          colors={getGradientColors()}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {/* Spiritual Glow Overlay */}
          <Animated.View
            style={[
              styles.glowOverlay,
              {
                opacity: glowAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 0.6]
                })
              }
            ]}
          />

          {/* Header Section */}
          <View style={styles.header}>
            <View style={styles.titleContainer}>
              <SacredImage
                source={{ uri: venture.logo }}
                style={styles.logo}
                spiritualLevel={spiritualAlignment}
              />
              <View style={styles.titleText}>
                <Text style={styles.name} numberOfLines={1}>
                  {venture.name}
                </Text>
                <Text style={styles.category} numberOfLines={1}>
                  {venture.category}
                </Text>
              </View>
            </View>

            {/* Status Indicator */}
            <View style={styles.statusContainer}>
              <View
                style={[
                  styles.statusDot,
                  {
                    backgroundColor: venture.status === 'active'
                      ? '#4cd964'
                      : venture.status === 'planning'
                      ? '#ff9500'
                      : '#8e8e93'
                  }
                ]}
              />
              <Text style={styles.statusText}>
                {venture.status?.toUpperCase()}
              </Text>
            </View>
          </View>

          {/* Description */}
          <Text style={styles.description} numberOfLines={2}>
            {venture.description}
          </Text>

          {/* Spiritual Metrics */}
          {renderSpiritualMetrics()}

          {/* Legacy Impact Badges */}
          {renderLegacyBadges()}

          {/* Footer with Venture Details */}
          <View style={styles.footer}>
            <View style={styles.metrics}>
              <View style={styles.metric}>
                <Ionicons name="trending-up" size={14} color="#fff" />
                <Text style={styles.metricText}>
                  {venture.performanceMetrics?.revenueGrowth || 0}%
                </Text>
              </View>
              <View style={styles.metric}>
                <Ionicons name="people" size={14} color="#fff" />
                <Text style={styles.metricText}>
                  {venture.teamSize || 'N/A'}
                </Text>
              </View>
              <View style={styles.metric}>
                <Ionicons name="calendar" size={14} color="#fff" />
                <Text style={styles.metricText}>
                  {venture.foundedYear}
                </Text>
              </View>
            </View>

            {/* Spiritual Validation Badge */}
            {isEthicallyValid && (
              <View style={styles.validationBadge}>
                <Ionicons name="shield-checkmark" size={16} color="#4cd964" />
              </View>
            )}
          </View>

          {/* Featured Indicator */}
          {isFeatured && (
            <View style={styles.featuredBadge}>
              <Ionicons name="sparkles" size={12} color="#fff" />
              <Text style={styles.featuredText}>FEATURED</Text>
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    marginHorizontal: 20,
    marginVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    overflow: 'hidden',
  },
  featuredContainer: {
    shadowColor: '#667eea',
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  touchable: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  glowOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#667eea',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 12,
  },
  titleText: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 2,
  },
  category: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  statusText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 18,
    marginBottom: 12,
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  legacyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metrics: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metric: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  metricText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
    marginLeft: 4,
    fontWeight: '500',
  },
  validationBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 6,
    borderRadius: 8,
  },
  featuredBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(102, 126, 234, 0.9)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  featuredText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '700',
    marginLeft: 4,
  },
});

// Performance optimization
export default React.memo(MobileVentureCard, (prevProps, nextProps) => {
  return (
    prevProps.venture.id === nextProps.venture.id &&
    prevProps.isFeatured === nextProps.isFeatured &&
    prevProps.showAnalytics === nextProps.showAnalytics
  );
});