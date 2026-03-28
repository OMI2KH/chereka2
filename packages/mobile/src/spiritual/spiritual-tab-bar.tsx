/**
 * Spiritual Tab Bar Component
 * Enterprise-Grade React Native Tab Bar with Spiritual Architecture Integration
 * 
 * @version 2.0.0
 * @component
 * @category Spiritual Navigation
 * 
 * Features Integrated:
 * - Sacred Geometry Animations
 * - Ethical Validation System
 * - Dimensional Experience Technology
 * - Spiritual Analytics Tracking
 * - Cultural Context Awareness
 */

import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  TouchableOpacity,
  Animated,
  Dimensions,
  StyleSheet,
  Platform,
  I18nManager,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SpiritualIcon } from './spiritual-icon';
import { SpiritualVibration } from './spiritual-vibration';
import { useSpiritualContext } from '../../../contexts/spiritual-context';
import { useEthicalValidation } from '../../../hooks/use-ethical-validation';
import { SpiritualAnalytics } from '../../../services/spiritual-analytics';

// Types
interface TabItem {
  key: string;
  title: string;
  icon: string;
  sacredGeometry?: 'circle' | 'triangle' | 'square' | 'spiral';
  spiritualWeight?: number;
  ethicalValidationRequired?: boolean;
  culturalContext?: string[];
}

interface SpiritualTabBarProps {
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (tabKey: string) => void;
  spiritualTheme?: 'light' | 'dark' | 'dimensional';
  enableSacredVibrations?: boolean;
  culturalAdaptation?: 'auto' | 'manual';
}

// Constants
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TAB_BAR_HEIGHT = 72;
const SACRED_GEOMETRY_SIZE = 48;
const SPIRITUAL_ANIMATION_DURATION = 400;

export const SpiritualTabBar: React.FC<SpiritualTabBarProps> = ({
  tabs,
  activeTab,
  onTabChange,
  spiritualTheme = 'dimensional',
  enableSacredVibrations = true,
  culturalAdaptation = 'auto',
}) => {
  // Refs and State
  const animatedValues = useRef(new Map()).current;
  const pulseAnimations = useRef(new Map()).current;
  const spiritualPulse = useRef(new Animated.Value(0)).current;
  const [culturallyAdaptedTabs, setCulturallyAdaptedTabs] = useState<TabItem[]>([]);
  
  // Hooks
  const insets = useSafeAreaInsets();
  const { spiritualState, updateSpiritualMetrics } = useSpiritualContext();
  const { validateEthicalAction, getCulturalContext } = useEthicalValidation();
  
  // Spiritual Analytics
  const analytics = SpiritualAnalytics.getInstance();

  // Initialize animated values
  useEffect(() => {
    tabs.forEach(tab => {
      if (!animatedValues.has(tab.key)) {
        animatedValues.set(tab.key, new Animated.Value(activeTab === tab.key ? 1 : 0));
      }
      if (!pulseAnimations.has(tab.key)) {
        pulseAnimations.set(tab.key, new Animated.Value(0));
      }
    });
  }, [tabs]);

  // Cultural Adaptation System
  useEffect(() => {
    const adaptTabsForCulture = async () => {
      try {
        const culturalContext = await getCulturalContext();
        const adaptedTabs = tabs.map(tab => {
          // Apply cultural adaptations
          if (culturalAdaptation === 'auto' && tab.culturalContext) {
            const culturallyAppropriate = culturalContext.validateSymbols(tab.icon);
            if (!culturallyAppropriate) {
              return {
                ...tab,
                icon: culturalContext.getAlternativeSymbol(tab.icon),
                title: culturalContext.adaptText(tab.title),
              };
            }
          }
          return tab;
        });
        setCulturallyAdaptedTabs(adaptedTabs);
      } catch (error) {
        console.warn('Cultural adaptation failed, using default tabs:', error);
        setCulturallyAdaptedTabs(tabs);
      }
    };

    adaptTabsForCulture();
  }, [tabs, culturalAdaptation, getCulturalContext]);

  // Sacred Geometry Animations
  const animateTabActivation = (tabKey: string) => {
    // Reset all animations first
    animatedValues.forEach((value, key) => {
      Animated.timing(value, {
        toValue: key === tabKey ? 1 : 0,
        duration: SPIRITUAL_ANIMATION_DURATION,
        useNativeDriver: true,
      }).start();
    });

    // Spiritual pulse effect
    if (enableSacredVibrations) {
      Animated.sequence([
        Animated.timing(spiritualPulse, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(spiritualPulse, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }

    // Trigger sacred vibration
    if (spiritualState.sacredVibrationsEnabled) {
      SpiritualVibration.triggerSacredPulse();
    }
  };

  // Ethical Tab Change Handler
  const handleTabChange = async (tab: TabItem) => {
    try {
      // Ethical validation before tab change
      if (tab.ethicalValidationRequired) {
        const validation = await validateEthicalAction({
          action: 'TAB_NAVIGATION',
          target: tab.key,
          context: {
            spiritualWeight: tab.spiritualWeight,
            currentTheme: spiritualTheme,
            userIntent: 'navigation',
          },
        });

        if (!validation.isValid) {
          analytics.trackEthicalViolation({
            component: 'SpiritualTabBar',
            action: 'TAB_NAVIGATION_BLOCKED',
            reason: validation.reason,
            tab: tab.key,
          });
          return;
        }
      }

      // Spiritual analytics tracking
      analytics.trackSpiritualNavigation({
        from: activeTab,
        to: tab.key,
        spiritualWeight: tab.spiritualWeight,
        theme: spiritualTheme,
        timestamp: Date.now(),
      });

      // Update spiritual metrics
      updateSpiritualMetrics({
        navigationEvents: 1,
        spiritualInteractions: tab.spiritualWeight || 1,
        ethicalValidations: tab.ethicalValidationRequired ? 1 : 0,
      });

      // Animate and change tab
      animateTabActivation(tab.key);
      onTabChange(tab.key);

    } catch (error) {
      console.error('Spiritual tab change error:', error);
      analytics.trackSpiritualError({
        component: 'SpiritualTabBar',
        error: error.message,
        severity: 'medium',
      });
    }
  };

  // Render Sacred Geometry Background
  const renderSacredGeometry = (tab: TabItem, isActive: boolean) => {
    const animatedValue = animatedValues.get(tab.key) || new Animated.Value(0);
    
    const scale = animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [0.8, 1.2],
    });

    const opacity = animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 0.1],
    });

    const rotate = animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '360deg'],
    });

    return (
      <Animated.View
        style={[
          styles.sacredGeometry,
          {
            transform: [{ scale }, { rotate }],
            opacity,
            backgroundColor: getSacredGeometryColor(tab.sacredGeometry),
          },
        ]}
      />
    );
  };

  // Get Sacred Geometry Color based on theme and type
  const getSacredGeometryColor = (geometryType?: string) => {
    const colorMap = {
      light: {
        circle: '#E8F4FD',
        triangle: '#FDE8E8',
        square: '#E8F8F4',
        spiral: '#F4E8FD',
      },
      dark: {
        circle: '#1A365D',
        triangle: '#2D1A1A',
        square: '#1A2D28',
        spiral: '#2D1A36',
      },
      dimensional: {
        circle: 'rgba(116, 106, 255, 0.1)',
        triangle: 'rgba(255, 106, 106, 0.1)',
        square: 'rgba(106, 255, 139, 0.1)',
        spiral: 'rgba(255, 206, 106, 0.1)',
      },
    };

    return colorMap[spiritualTheme]?.[geometryType as keyof typeof colorMap.light] 
      || colorMap[spiritualTheme]?.circle;
  };

  // Get Spiritual Theme Styles
  const getThemeStyles = () => {
    const themes = {
      light: {
        background: 'rgba(255, 255, 255, 0.9)',
        border: 'rgba(0, 0, 0, 0.1)',
        activeColor: '#2D3748',
        inactiveColor: '#718096',
      },
      dark: {
        background: 'rgba(26, 32, 44, 0.9)',
        border: 'rgba(255, 255, 255, 0.1)',
        activeColor: '#F7FAFC',
        inactiveColor: '#A0AEC0',
      },
      dimensional: {
        background: 'rgba(16, 18, 28, 0.8)',
        border: 'rgba(116, 106, 255, 0.2)',
        activeColor: '#746AFF',
        inactiveColor: '#4A5568',
      },
    };

    return themes[spiritualTheme];
  };

  const themeStyles = getThemeStyles();

  if (culturallyAdaptedTabs.length === 0) {
    return null; // Or loading state
  }

  return (
    <View style={[styles.container, { bottom: insets.bottom }]}>
      {/* Spiritual Energy Pulse Effect */}
      <Animated.View
        style={[
          styles.spiritualPulse,
          {
            opacity: spiritualPulse,
            transform: [
              {
                scale: spiritualPulse.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 1.2],
                }),
              },
            ],
          },
        ]}
      />

      {/* Main Tab Bar with Blur Effect */}
      <BlurView intensity={90} tint={spiritualTheme} style={styles.blurContainer}>
        <View
          style={[
            styles.tabBar,
            {
              backgroundColor: themeStyles.background,
              borderTopColor: themeStyles.border,
              height: TAB_BAR_HEIGHT + insets.bottom,
            },
          ]}
        >
          {culturallyAdaptedTabs.map((tab) => {
            const isActive = activeTab === tab.key;
            const animatedValue = animatedValues.get(tab.key) || new Animated.Value(0);

            const iconScale = animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: [1, 1.2],
            });

            const textOpacity = animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: [0.7, 1],
            });

            return (
              <TouchableOpacity
                key={tab.key}
                style={styles.tabItem}
                onPress={() => handleTabChange(tab)}
                activeOpacity={0.8}
                accessibilityLabel={tab.title}
                accessibilityRole="button"
                accessibilityState={{ selected: isActive }}
              >
                {/* Sacred Geometry Background */}
                {renderSacredGeometry(tab, isActive)}

                {/* Tab Icon */}
                <Animated.View style={{ transform: [{ scale: iconScale }] }}>
                  <SpiritualIcon
                    name={tab.icon}
                    size={24}
                    color={isActive ? themeStyles.activeColor : themeStyles.inactiveColor}
                    spiritualTheme={spiritualTheme}
                    sacredGeometry={tab.sacredGeometry}
                  />
                </Animated.View>

                {/* Tab Label */}
                <Animated.Text
                  style={[
                    styles.tabText,
                    {
                      color: isActive ? themeStyles.activeColor : themeStyles.inactiveColor,
                      opacity: textOpacity,
                    },
                  ]}
                  numberOfLines={1}
                >
                  {tab.title}
                </Animated.Text>

                {/* Active Indicator */}
                {isActive && (
                  <View
                    style={[
                      styles.activeIndicator,
                      { backgroundColor: themeStyles.activeColor },
                    ]}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </BlurView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
        shadowColor: '#000',
      },
    }),
  },
  blurContainer: {
    overflow: 'hidden',
  },
  spiritualPulse: {
    position: 'absolute',
    top: -20,
    left: -20,
    right: -20,
    bottom: -20,
    backgroundColor: 'rgba(116, 106, 255, 0.05)',
    borderRadius: 50,
  },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingHorizontal: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    position: 'relative',
  },
  sacredGeometry: {
    position: 'absolute',
    width: SACRED_GEOMETRY_SIZE,
    height: SACRED_GEOMETRY_SIZE,
    borderRadius: SACRED_GEOMETRY_SIZE / 2,
  },
  tabText: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 4,
    textAlign: 'center',
    ...Platform.select({
      ios: {
        fontFamily: 'System',
      },
      android: {
        fontFamily: 'sans-serif-medium',
      },
    }),
  },
  activeIndicator: {
    position: 'absolute',
    top: 4,
    width: 4,
    height: 4,
    borderRadius: 2,
  },
});

// Export with spiritual HOC for enhanced functionality
export default SpiritualTabBar;