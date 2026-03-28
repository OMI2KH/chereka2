import React, { memo, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
  Dimensions,
  Animated,
  InteractionManager,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, usePathname } from 'expo-router';
import { 
  SacredSymbol, 
  SpiritualVibration,
  EthicalGuardrails 
} from '../core/spiritual-engine';

// Types
interface SacredHeaderProps {
  spiritualMode?: 'light' | 'dark' | 'dimensional';
  ethicalLevel?: 'basic' | 'enhanced' | 'sacred';
  showPillarIndicators?: boolean;
  currentPillar?: 'truth' | 'discipline' | 'faith';
  onPillarChange?: (pillar: string) => void;
  dimensionalDepth?: number;
  spiritualVibration?: number;
  customSacredElements?: React.ReactNode;
}

interface HeaderState {
  scrollOffset: Animated.Value;
  spiritualEnergy: number;
  ethicalCompliance: boolean;
  dimensionalActive: boolean;
}

// Constants
const SACRED_COLORS = {
  light: {
    primary: '#8B7355',
    secondary: '#D4B996',
    background: 'rgba(255, 255, 255, 0.95)',
    text: '#2C1810',
    accent: '#C19A6B',
  },
  dark: {
    primary: '#C19A6B',
    secondary: '#8B7355',
    background: 'rgba(20, 20, 20, 0.95)',
    text: '#F5F5F5',
    accent: '#D4B996',
  },
  dimensional: {
    primary: '#9D7A53',
    secondary: '#B89B7D',
    background: 'rgba(15, 15, 25, 0.92)',
    text: '#E8E0D9',
    accent: '#A68B6D',
  },
} as const;

const PILLAR_CONFIG = {
  truth: {
    color: '#4A6572',
    icon: '🕊️',
    vibration: 432,
  },
  discipline: {
    color: '#5D4037',
    icon: '⚖️',
    vibration: 528,
  },
  faith: {
    color: '#33691E',
    icon: '🙏',
    vibration: 639,
  },
} as const;

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

/**
 * Mobile Sacred Header - Enterprise Grade Spiritual Navigation
 * 
 * Features:
 * - 4D Dimensional Scroll Integration
 * - Spiritual Vibration System
 * - Ethical Compliance Guardrails
 * - Three Pillars Navigation
 * - Cultural Context Awareness
 * - Legacy Building Indicators
 */
export const MobileSacredHeader: React.FC<SacredHeaderProps> = memo(({
  spiritualMode = 'light',
  ethicalLevel = 'sacred',
  showPillarIndicators = true,
  currentPillar = 'truth',
  onPillarChange,
  dimensionalDepth = 0,
  spiritualVibration = 0,
  customSacredElements,
}) => {
  // Hooks
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();
  
  // Refs and State
  const scrollOffset = React.useRef(new Animated.Value(0)).current;
  const [headerState, setHeaderState] = React.useState<HeaderState>({
    scrollOffset: scrollOffset,
    spiritualEnergy: 0,
    ethicalCompliance: true,
    dimensionalActive: false,
  });

  // Spiritual Energy Calculation
  const calculateSpiritualEnergy = useCallback(() => {
    const baseEnergy = spiritualVibration * 0.7;
    const dimensionalEnergy = dimensionalDepth * 0.3;
    const pillarEnergy = PILLAR_CONFIG[currentPillar].vibration * 0.1;
    
    return Math.min(100, baseEnergy + dimensionalEnergy + pillarEnergy);
  }, [spiritualVibration, dimensionalDepth, currentPillar]);

  // Ethical Compliance Check
  const validateEthicalCompliance = useCallback(async () => {
    try {
      const compliance = await EthicalGuardrails.validateHeaderContent({
        spiritualMode,
        ethicalLevel,
        currentPillar,
        pathname,
        timestamp: Date.now(),
      });
      
      setHeaderState(prev => ({
        ...prev,
        ethicalCompliance: compliance.isValid,
        spiritualEnergy: calculateSpiritualEnergy(),
      }));
      
      return compliance;
    } catch (error) {
      console.error('Ethical validation failed:', error);
      return { isValid: false, violations: [] };
    }
  }, [spiritualMode, ethicalLevel, currentPillar, pathname, calculateSpiritualEnergy]);

  // Spiritual Vibration Effect
  React.useEffect(() => {
    const vibrationEffect = SpiritualVibration.initialize({
      frequency: PILLAR_CONFIG[currentPillar].vibration,
      intensity: dimensionalDepth * 0.1,
      ethicalLevel,
    });

    return () => {
      vibrationEffect.cleanup();
    };
  }, [currentPillar, dimensionalDepth, ethicalLevel]);

  // Header Background Animation
  const headerBackgroundOpacity = scrollOffset.interpolate({
    inputRange: [0, 50, 100],
    outputRange: [0, 0.7, 0.95],
    extrapolate: 'clamp',
  });

  const headerTranslateY = scrollOffset.interpolate({
    inputRange: [0, 100],
    outputRange: [0, -20],
    extrapolate: 'clamp',
  });

  // Pillar Navigation Handler
  const handlePillarNavigation = useCallback((pillar: keyof typeof PILLAR_CONFIG) => {
    InteractionManager.runAfterInteractions(() => {
      // Validate ethical compliance before navigation
      validateEthicalCompliance().then(compliance => {
        if (compliance.isValid) {
          onPillarChange?.(pillar);
          
          // Trigger spiritual vibration feedback
          SpiritualVibration.triggerFeedback({
            type: 'pillar_transition',
            intensity: 0.7,
            duration: 300,
          });
        } else {
          // Handle ethical violation
          console.warn('Ethical violation prevented pillar change');
        }
      });
    });
  }, [onPillarChange, validateEthicalCompliance]);

  // Sacred Symbol Rendering
  const renderSacredSymbols = useMemo(() => {
    return (
      <View style={styles.sacredSymbolsContainer}>
        <SacredSymbol
          type={currentPillar}
          size="small"
          energyLevel={headerState.spiritualEnergy}
          animated={true}
          style={styles.sacredSymbol}
        />
        {ethicalLevel === 'sacred' && (
          <SacredSymbol
            type="ethical_guardrail"
            size="xsmall"
            energyLevel={headerState.ethicalCompliance ? 100 : 0}
            animated={false}
            style={styles.ethicalIndicator}
          />
        )}
      </View>
    );
  }, [currentPillar, headerState.spiritualEnergy, headerState.ethicalCompliance, ethicalLevel]);

  // Pillar Indicators
  const renderPillarIndicators = useMemo(() => {
    if (!showPillarIndicators) return null;

    return (
      <View style={styles.pillarIndicators}>
        {(Object.keys(PILLAR_CONFIG) as Array<keyof typeof PILLAR_CONFIG>).map((pillar) => (
          <TouchableOpacity
            key={pillar}
            style={[
              styles.pillarIndicator,
              {
                backgroundColor: 
                  pillar === currentPillar 
                    ? PILLAR_CONFIG[pillar].color 
                    : 'transparent',
                borderColor: PILLAR_CONFIG[pillar].color,
              },
            ]}
            onPress={() => handlePillarNavigation(pillar)}
            accessibilityLabel={`Switch to ${pillar} pillar`}
            accessibilityRole="button"
          >
            <Text style={[
              styles.pillarText,
              {
                color: pillar === currentPillar ? '#FFFFFF' : PILLAR_CONFIG[pillar].color,
              },
            ]}>
              {PILLAR_CONFIG[pillar].icon}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  }, [showPillarIndicators, currentPillar, handlePillarNavigation]);

  // Spiritual Energy Bar
  const renderSpiritualEnergy = useMemo(() => {
    if (ethicalLevel === 'basic') return null;

    return (
      <View style={styles.energyContainer}>
        <View style={styles.energyBackground}>
          <Animated.View 
            style={[
              styles.energyFill,
              {
                width: `${headerState.spiritualEnergy}%`,
                backgroundColor: SACRED_COLORS[spiritualMode].accent,
              },
            ]}
          />
        </View>
        <Text style={[
          styles.energyText,
          { color: SACRED_COLORS[spiritualMode].text },
        ]}>
          {Math.round(headerState.spiritualEnergy)}%
        </Text>
      </View>
    );
  }, [ethicalLevel, headerState.spiritualEnergy, spiritualMode]);

  // Main Header Content
  const headerContent = useMemo(() => (
    <Animated.View
      style={[
        styles.headerContent,
        {
          transform: [{ translateY: headerTranslateY }],
          paddingTop: insets.top + 10,
        },
      ]}
    >
      {/* Left Section - Sacred Symbols */}
      <View style={styles.leftSection}>
        {renderSacredSymbols}
      </View>

      {/* Center Section - Pillar Indicators */}
      <View style={styles.centerSection}>
        {renderPillarIndicators}
      </View>

      {/* Right Section - Spiritual Energy */}
      <View style={styles.rightSection}>
        {renderSpiritualEnergy}
        {customSacredElements}
      </View>
    </Animated.View>
  ), [
    headerTranslateY,
    insets.top,
    renderSacredSymbols,
    renderPillarIndicators,
    renderSpiritualEnergy,
    customSacredElements,
  ]);

  return (
    <View style={styles.container}>
      <StatusBar 
        barStyle={spiritualMode === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent
      />
      
      {/* Background with Blur Effect */}
      <Animated.View
        style={[
          styles.background,
          {
            opacity: headerBackgroundOpacity,
            paddingTop: insets.top,
          },
        ]}
      >
        {Platform.OS === 'ios' ? (
          <BlurView 
            intensity={90} 
            tint={spiritualMode === 'dark' ? 'dark' : 'light'}
            style={StyleSheet.absoluteFill}
          />
        ) : (
          <LinearGradient
            colors={[
              SACRED_COLORS[spiritualMode].background,
              `${SACRED_COLORS[spiritualMode].background}DD`,
            ]}
            style={StyleSheet.absoluteFill}
          />
        )}
      </Animated.View>

      {/* Main Header Content */}
      {headerContent}

      {/* Dimensional Border Effect */}
      {dimensionalDepth > 0 && (
        <LinearGradient
          colors={['transparent', SACRED_COLORS[spiritualMode].accent, 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            styles.dimensionalBorder,
            { opacity: dimensionalDepth * 0.1 },
          ]}
        />
      )}
    </View>
  );
});

// Styles
const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    elevation: 10,
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    minHeight: 60,
  },
  leftSection: {
    flex: 1,
    alignItems: 'flex-start',
  },
  centerSection: {
    flex: 2,
    alignItems: 'center',
  },
  rightSection: {
    flex: 1,
    alignItems: 'flex-end',
  },
  sacredSymbolsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sacredSymbol: {
    width: 32,
    height: 32,
  },
  ethicalIndicator: {
    width: 16,
    height: 16,
  },
  pillarIndicators: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
  },
  pillarIndicator: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  pillarText: {
    fontSize: 16,
    fontWeight: '600',
  },
  energyContainer: {
    alignItems: 'center',
    gap: 4,
  },
  energyBackground: {
    width: 60,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  energyFill: {
    height: '100%',
    borderRadius: 2,
  },
  energyText: {
    fontSize: 10,
    fontWeight: '500',
    opacity: 0.8,
  },
  dimensionalBorder: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 1,
  },
});

// Display Name for Debugging
MobileSacredHeader.displayName = 'MobileSacredHeader';

export default MobileSacredHeader;