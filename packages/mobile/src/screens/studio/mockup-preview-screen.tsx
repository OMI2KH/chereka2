/**
 * Mockup Preview Screen - Enterprise Level
 * Part of Chereka Platform - Spiritual Technology Ecosystem
 * Features: 3D Visualization, AR/VR Preview, Ethical Validation, Real-time Customization
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Dimensions, 
  Platform,
  StatusBar,
  BackHandler,
  InteractionManager
} from 'react-native';
import { 
  useFocusEffect,
  useNavigation,
  useRoute
} from '@react-navigation/native';
import { 
  BlurView 
} from '@react-native-community/blur';
import { 
  GestureHandlerRootView,
  PanGestureHandler,
  PinchGestureHandler,
  RotationGestureHandler,
  State,
  TapGestureHandler
} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedGestureHandler,
  withSpring,
  runOnJS,
  withTiming,
  Easing,
  interpolate,
  Extrapolate,
  SharedValue
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  Ionicons, 
  MaterialCommunityIcons,
  FontAwesome5 
} from '@expo/vector-icons';

// Types
import type { 
  MockupTemplate, 
  MockupCustomization,
  EthicalValidationResult,
  SpiritualAlignmentScore 
} from '../../types/mockup-types';

// Services
import { 
  MockupService,
  EthicalValidationService,
  SpiritualAnalyticsService,
  ARPreviewService 
} from '../../services';

// Components
import { 
  SacredLoading,
  EthicalToast,
  SpiritualModal,
  DimensionTransition,
  ThreeDViewer,
  ARViewer,
  CustomizationPanel,
  ExportOptions,
  CollaborationTools 
} from '../../components';

// Constants
import { 
  SPIRITUAL_COLORS,
  ETHICAL_DIMENSIONS,
  ANIMATION_PRESETS,
  MOCKUP_CONSTANTS 
} from '../../constants';

// Hooks
import { 
  useSpiritualTiming,
  useEthicalValidation,
  useDimensionAnimation,
  usePerformanceOptimization 
} from '../../hooks';

interface MockupPreviewScreenParams {
  template: MockupTemplate;
  customization?: MockupCustomization;
  projectId?: string;
  isCollaborative?: boolean;
}

interface GestureContext {
  startX: number;
  startY: number;
  startScale: number;
  startRotation: number;
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const MockupPreviewScreen: React.FC = () => {
  // Navigation
  const navigation = useNavigation();
  const route = useRoute();
  const params = route.params as MockupPreviewScreenParams;

  // Refs
  const panRef = useRef();
  const pinchRef = useRef();
  const rotationRef = useRef();
  const tapRef = useRef();
  const threeDViewerRef = useRef();
  const arViewerRef = useRef();

  // State Management
  const [isLoading, setIsLoading] = useState(true);
  const [mockupData, setMockupData] = useState(params.template);
  const [customization, setCustomization] = useState(params.customization || {});
  const [viewMode, setViewMode] = useState<'2D' | '3D' | 'AR'>('3D');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [ethicalValidation, setEthicalValidation] = useState<EthicalValidationResult>();
  const [spiritualScore, setSpiritualScore] = useState<SpiritualAlignmentScore>();
  const [showCustomization, setShowCustomization] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [collaborationData, setCollaborationData] = useState(null);
  const [performanceMetrics, setPerformanceMetrics] = useState({
    fps: 60,
    memoryUsage: 0,
    renderTime: 0
  });

  // Animated Values
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);
  const opacity = useSharedValue(0);
  const blurIntensity = useSharedValue(0);
  const spiritualGlow = useSharedValue(0);

  // Custom Hooks
  const { spiritualTiming, createSacredAnimation } = useSpiritualTiming();
  const { validateEthicalContent, checkCulturalAppropriateness } = useEthicalValidation();
  const { dimensionEnter, dimensionExit, createDimensionalTransition } = useDimensionAnimation();
  const { optimizeRendering, monitorPerformance, cleanupResources } = usePerformanceOptimization();

  // Spiritual Constants
  const SACRED_ANIMATION_CONFIG = {
    duration: 800,
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    spiritualHarmony: true
  };

  // Effects
  useFocusEffect(
    useCallback(() => {
      StatusBar.setHidden(true);
      initializeMockupPreview();
      
      return () => {
        StatusBar.setHidden(false);
        cleanupResources();
      };
    }, [])
  );

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackPress);
    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    if (mockupData) {
      validateMockupEthics();
      calculateSpiritualAlignment();
      startPerformanceMonitoring();
    }
  }, [mockupData, customization]);

  // Initialization
  const initializeMockupPreview = async () => {
    try {
      setIsLoading(true);
      
      // Sacred entrance animation
      await createSacredAnimation(opacity, 1, SACRED_ANIMATION_CONFIG);
      
      // Load enhanced mockup data
      const enhancedData = await MockupService.enhanceMockupTemplate(mockupData);
      setMockupData(enhancedData);
      
      // Initialize 3D and AR systems
      await Promise.all([
        initialize3DViewer(),
        initializeARViewer()
      ]);
      
      // Start spiritual glow animation
      startSpiritualGlowAnimation();
      
    } catch (error) {
      handleError('Initialization failed', error);
    } finally {
      setIsLoading(false);
    }
  };

  const initialize3DViewer = async () => {
    if (threeDViewerRef.current) {
      await threeDViewerRef.current.initialize();
    }
  };

  const initializeARViewer = async () => {
    if (arViewerRef.current && Platform.OS !== 'web') {
      await arViewerRef.current.initialize();
    }
  };

  // Ethical Validation
  const validateMockupEthics = async () => {
    try {
      const validation = await validateEthicalContent({
        content: mockupData,
        customization,
        context: 'mockup_preview'
      });
      
      setEthicalValidation(validation);
      
      if (!validation.isApproved) {
        showEthicalWarning(validation.issues);
      }
    } catch (error) {
      console.warn('Ethical validation warning:', error);
    }
  };

  // Spiritual Alignment Calculation
  const calculateSpiritualAlignment = async () => {
    try {
      const score = await SpiritualAnalyticsService.calculateAlignment({
        mockup: mockupData,
        customization,
        context: 'preview'
      });
      
      setSpiritualScore(score);
      updateSpiritualGlow(score.overallScore);
    } catch (error) {
      console.warn('Spiritual calculation warning:', error);
    }
  };

  // Gesture Handlers
  const onPanGestureEvent = useAnimatedGestureHandler({
    onStart: (event, ctx: GestureContext) => {
      ctx.startX = translateX.value;
      ctx.startY = translateY.value;
    },
    onActive: (event, ctx) => {
      translateX.value = ctx.startX + event.translationX;
      translateY.value = ctx.startY + event.translationY;
    },
    onEnd: () => {
      // Add slight spring return to center if beyond bounds
      const distance = Math.sqrt(translateX.value ** 2 + translateY.value ** 2);
      if (distance > SCREEN_WIDTH * 0.3) {
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
      }
    }
  });

  const onPinchGestureEvent = useAnimatedGestureHandler({
    onStart: (event, ctx: GestureContext) => {
      ctx.startScale = scale.value;
    },
    onActive: (event, ctx) => {
      scale.value = ctx.startScale * event.scale;
    },
    onEnd: () => {
      // Clamp scale between min and max
      if (scale.value < 0.5) {
        scale.value = withSpring(0.5);
      } else if (scale.value > 3) {
        scale.value = withSpring(3);
      }
    }
  });

  const onRotateGestureEvent = useAnimatedGestureHandler({
    onStart: (event, ctx: GestureContext) => {
      ctx.startRotation = rotation.value;
    },
    onActive: (event, ctx) => {
      rotation.value = ctx.startRotation + event.rotation;
    }
  });

  const onDoubleTap = useAnimatedGestureHandler({
    onActive: (event, ctx) => {
      if (event.numberOfPointers === 1) {
        runOnJS(toggleFullscreen)();
      }
    }
  });

  // Animation Methods
  const startSpiritualGlowAnimation = () => {
    spiritualGlow.value = withTiming(
      1,
      {
        duration: 2000,
        easing: Easing.inOut(Easing.ease)
      },
      (finished) => {
        if (finished) {
          spiritualGlow.value = withTiming(0.3, {
            duration: 1500,
            easing: Easing.inOut(Easing.ease)
          });
        }
      }
    );
  };

  const updateSpiritualGlow = (score: number) => {
    const targetIntensity = interpolate(
      score,
      [0, 100],
      [0.1, 1],
      Extrapolate.CLAMP
    );
    
    spiritualGlow.value = withTiming(targetIntensity, {
      duration: 1000,
      easing: Easing.out(Easing.cubic)
    });
  };

  // View Mode Handlers
  const switchTo2DView = () => {
    dimensionExit().then(() => {
      setViewMode('2D');
      dimensionEnter();
    });
  };

  const switchTo3DView = () => {
    dimensionExit().then(() => {
      setViewMode('3D');
      dimensionEnter();
    });
  };

  const switchToARView = async () => {
    try {
      dimensionExit();
      const arSupported = await ARPreviewService.checkSupport();
      
      if (arSupported) {
        setViewMode('AR');
        dimensionEnter();
      } else {
        showError('AR not supported on this device');
      }
    } catch (error) {
      showError('Failed to initialize AR');
    }
  };

  // Customization Handlers
  const handleCustomizationUpdate = (newCustomization: MockupCustomization) => {
    setCustomization(newCustomization);
    
    // Debounced validation
    InteractionManager.runAfterInteractions(() => {
      validateMockupEthics();
      calculateSpiritualAlignment();
    });
  };

  // Export Handlers
  const handleExport = async (format: string, options: any) => {
    try {
      setIsLoading(true);
      
      const exportResult = await MockupService.exportMockup({
        mockup: mockupData,
        customization,
        format,
        options
      });
      
      if (exportResult.success) {
        showSuccess(`Mockup exported successfully as ${format}`);
        
        // Log spiritual achievement
        SpiritualAnalyticsService.logExport({
          format,
          spiritualScore: spiritualScore,
          ethicalValidation
        });
      }
    } catch (error) {
      handleError('Export failed', error);
    } finally {
      setIsLoading(false);
      setShowExport(false);
    }
  };

  // Performance Monitoring
  const startPerformanceMonitoring = () => {
    const metricsInterval = setInterval(() => {
      monitorPerformance().then(metrics => {
        setPerformanceMetrics(metrics);
        
        // Auto-optimize if performance drops
        if (metrics.fps < 45) {
          optimizeRendering();
        }
      });
    }, 1000);
    
    return () => clearInterval(metricsInterval);
  };

  // UI Handlers
  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const handleBackPress = () => {
    dimensionExit().then(() => {
      navigation.goBack();
    });
    return true;
  };

  const showEthicalWarning = (issues: string[]) => {
    EthicalToast.show({
      type: 'warning',
      title: 'Ethical Considerations',
      message: issues.join(', '),
      duration: 5000
    });
  };

  const showSuccess = (message: string) => {
    EthicalToast.show({
      type: 'success',
      title: 'Success',
      message,
      duration: 3000
    });
  };

  const showError = (message: string) => {
    EthicalToast.show({
      type: 'error',
      title: 'Error',
      message,
      duration: 5000
    });
  };

  const handleError = (context: string, error: any) => {
    console.error(`${context}:`, error);
    showError(`${context}. Please try again.`);
    
    // Log to spiritual analytics
    SpiritualAnalyticsService.logError({
      context,
      error,
      screen: 'MockupPreview'
    });
  };

  // Animated Styles
  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { scale: interpolate(opacity.value, [0, 1], [0.9, 1]) }
    ]
  }));

  const mockupContainerStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
      { rotate: `${rotation.value}rad` }
    ]
  }));

  const spiritualOverlayStyle = useAnimatedStyle(() => ({
    opacity: spiritualGlow.value * 0.3
  }));

  // Render Methods
  const renderLoading = () => (
    <View style={styles.loadingContainer}>
      <SacredLoading 
        size="large"
        spiritualIntensity={0.8}
        message="Initializing Sacred Preview..."
      />
    </View>
  );

  const renderMockupContent = () => {
    switch (viewMode) {
      case '2D':
        return render2DView();
      case '3D':
        return render3DView();
      case 'AR':
        return renderARView();
      default:
        return render3DView();
    }
  };

  const render2DView = () => (
    <TapGestureHandler 
      ref={tapRef}
      numberOfTaps={2}
      onHandlerStateChange={onDoubleTap}
    >
      <Animated.View style={[styles.mockupContainer, mockupContainerStyle]}>
        <PanGestureHandler
          ref={panRef}
          onGestureEvent={onPanGestureEvent}
          simultaneousHandlers={[pinchRef, rotationRef]}
        >
          <Animated.View style={styles.gestureContainer}>
            <PinchGestureHandler
              ref={pinchRef}
              onGestureEvent={onPinchGestureEvent}
              simultaneousHandlers={[panRef, rotationRef]}
            >
              <Animated.View style={styles.gestureContainer}>
                <RotationGestureHandler
                  ref={rotationRef}
                  onGestureEvent={onRotateGestureEvent}
                  simultaneousHandlers={[panRef, pinchRef]}
                >
                  <Animated.View style={styles.mockupContent}>
                    {/* 2D Mockup Rendering */}
                    <MockupService.Render2D 
                      template={mockupData}
                      customization={customization}
                      style={styles.mockupImage}
                    />
                    
                    {/* Spiritual Overlay */}
                    <Animated.View 
                      style={[
                        styles.spiritualOverlay, 
                        spiritualOverlayStyle
                      ]}
                    />
                  </Animated.View>
                </RotationGestureHandler>
              </Animated.View>
            </PinchGestureHandler>
          </Animated.View>
        </PanGestureHandler>
      </Animated.View>
    </TapGestureHandler>
  );

  const render3DView = () => (
    <ThreeDViewer
      ref={threeDViewerRef}
      template={mockupData}
      customization={customization}
      style={styles.threeDContainer}
      spiritualIntensity={spiritualGlow}
      onLoadComplete={() => console.log('3D Viewer ready')}
      onError={(error) => handleError('3D Viewer error', error)}
    />
  );

  const renderARView = () => (
    <ARViewer
      ref={arViewerRef}
      template={mockupData}
      customization={customization}
      style={styles.arContainer}
      onPlaneDetected={() => console.log('Plane detected')}
      onObjectPlaced={() => console.log('Object placed')}
      onError={(error) => handleError('AR Viewer error', error)}
    />
  );

  const renderControls = () => (
    <Animated.View style={[styles.controlsContainer, {
      opacity: isFullscreen ? 0 : 1
    }]}>
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.7)']}
        style={styles.controlsGradient}
      >
        {/* View Mode Selector */}
        <View style={styles.viewModeSelector}>
          <AnimatedTouchable 
            style={[styles.viewModeButton, viewMode === '2D' && styles.viewModeActive]}
            onPress={switchTo2DView}
            spiritualIntensity={viewMode === '2D' ? 1 : 0.3}
          >
            <MaterialCommunityIcons 
              name="image-outline" 
              size={24} 
              color={SPIRITUAL_COLORS.light} 
            />
          </AnimatedTouchable>
          
          <AnimatedTouchable 
            style={[styles.viewModeButton, viewMode === '3D' && styles.viewModeActive]}
            onPress={switchTo3DView}
            spiritualIntensity={viewMode === '3D' ? 1 : 0.3}
          >
            <MaterialCommunityIcons 
              name="cube-outline" 
              size={24} 
              color={SPIRITUAL_COLORS.light} 
            />
          </AnimatedTouchable>
          
          <AnimatedTouchable 
            style={[styles.viewModeButton, viewMode === 'AR' && styles.viewModeActive]}
            onPress={switchToARView}
            spiritualIntensity={viewMode === 'AR' ? 1 : 0.3}
          >
            <FontAwesome5 
              name="vr-cardboard" 
              size={20} 
              color={SPIRITUAL_COLORS.light} 
            />
          </AnimatedTouchable>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <AnimatedTouchable 
            style={styles.actionButton}
            onPress={() => setShowCustomization(true)}
            spiritualIntensity={0.7}
          >
            <Ionicons name="color-palette" size={20} color={SPIRITUAL_COLORS.light} />
            <Text style={styles.actionButtonText}>Customize</Text>
          </AnimatedTouchable>
          
          <AnimatedTouchable 
            style={styles.actionButton}
            onPress={() => setShowExport(true)}
            spiritualIntensity={0.8}
          >
            <Ionicons name="download" size={20} color={SPIRITUAL_COLORS.light} />
            <Text style={styles.actionButtonText}>Export</Text>
          </AnimatedTouchable>
          
          <AnimatedTouchable 
            style={styles.actionButton}
            onPress={toggleFullscreen}
            spiritualIntensity={0.6}
          >
            <Ionicons 
              name={isFullscreen ? "contract" : "expand"} 
              size={20} 
              color={SPIRITUAL_COLORS.light} 
            />
            <Text style={styles.actionButtonText}>
              {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            </Text>
          </AnimatedTouchable>
        </View>

        {/* Spiritual Metrics */}
        {spiritualScore && (
          <View style={styles.metricsContainer}>
            <Text style={styles.metricsTitle}>Spiritual Alignment</Text>
            <View style={styles.scoreBar}>
              <Animated.View 
                style={[
                  styles.scoreFill,
                  {
                    width: `${spiritualScore.overallScore}%`,
                    backgroundColor: SPIRITUAL_COLORS.primary
                  }
                ]} 
              />
            </View>
            <Text style={styles.scoreText}>
              {spiritualScore.overallScore}% Harmony
            </Text>
          </View>
        )}
      </LinearGradient>
    </Animated.View>
  );

  if (isLoading) {
    return renderLoading();
  }

  return (
    <GestureHandlerRootView style={styles.container}>
      <DimensionTransition>
        <Animated.View style={[styles.container, containerStyle]}>
          
          {/* Main Mockup Content */}
          <View style={styles.contentContainer}>
            {renderMockupContent()}
          </View>

          {/* Controls Overlay */}
          {!isFullscreen && renderControls()}

          {/* Customization Modal */}
          <SpiritualModal
            visible={showCustomization}
            onClose={() => setShowCustomization(false)}
            title="Sacred Customization"
            spiritualIntensity={0.9}
          >
            <CustomizationPanel
              template={mockupData}
              customization={customization}
              onUpdate={handleCustomizationUpdate}
              ethicalValidation={ethicalValidation}
              spiritualScore={spiritualScore}
            />
          </SpiritualModal>

          {/* Export Modal */}
          <SpiritualModal
            visible={showExport}
            onClose={() => setShowExport(false)}
            title="Sacred Export"
            spiritualIntensity={0.8}
          >
            <ExportOptions
              template={mockupData}
              customization={customization}
              onExport={handleExport}
              spiritualScore={spiritualScore}
            />
          </SpiritualModal>

          {/* Performance Monitor (Dev only) */}
          {__DEV__ && (
            <View style={styles.performanceMonitor}>
              <Text style={styles.performanceText}>
                FPS: {performanceMetrics.fps} | 
                Memory: {(performanceMetrics.memoryUsage / 1024 / 1024).toFixed(1)}MB
              </Text>
            </View>
          )}

        </Animated.View>
      </DimensionTransition>
    </GestureHandlerRootView>
  );
};

// Custom Animated Touchable Component
const AnimatedTouchable: React.FC<{
  onPress: () => void;
  style?: any;
  spiritualIntensity: number;
  children: React.ReactNode;
}> = ({ onPress, style, spiritualIntensity, children }) => {
  const scale = useSharedValue(1);
  
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: interpolate(
      spiritualIntensity,
      [0, 1],
      [0.6, 1],
      Extrapolate.CLAMP
    )
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  return (
    <Animated.View style={[animatedStyle, style]}>
      <TapGestureHandler
        onHandlerStateChange={({ nativeEvent }) => {
          if (nativeEvent.state === State.BEGAN) {
            runOnJS(handlePressIn)();
          } else if (nativeEvent.state === State.END) {
            runOnJS(handlePressOut)();
            runOnJS(onPress)();
          }
        }}
      >
        <Animated.View>
          {children}
        </Animated.View>
      </TapGestureHandler>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SPIRITUAL_COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: SPIRITUAL_COLORS.background,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gestureContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mockupContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  mockupContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  mockupImage: {
    width: SCREEN_WIDTH * 0.8,
    height: SCREEN_WIDTH * 0.8,
    resizeMode: 'contain',
  },
  spiritualOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: SPIRITUAL_COLORS.primary,
  },
  threeDContainer: {
    width: '100%',
    height: '100%',
  },
  arContainer: {
    width: '100%',
    height: '100%',
  },
  controlsContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 20,
  },
  controlsGradient: {
    padding: 20,
  },
  viewModeSelector: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  viewModeButton: {
    padding: 12,
    marginHorizontal: 8,
    borderRadius: ETHICAL_DIMENSIONS.borderRadius,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewModeActive: {
    backgroundColor: SPIRITUAL_COLORS.primary + '40',
    borderWidth: 1,
    borderColor: SPIRITUAL_COLORS.primary,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  actionButton: {
    alignItems: 'center',
    padding: 12,
    borderRadius: ETHICAL_DIMENSIONS.borderRadius,
    backgroundColor: 'rgba(255,255,255,0.1)',
    minWidth: 80,
  },
  actionButtonText: {
    color: SPIRITUAL_COLORS.light,
    fontSize: 12,
    marginTop: 4,
    fontFamily: 'SacredSans',
  },
  metricsContainer: {
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: ETHICAL_DIMENSIONS.borderRadius,
    marginHorizontal: 20,
  },
  metricsTitle: {
    color: SPIRITUAL_COLORS.light,
    fontSize: 14,
    fontFamily: 'SacredSans',
    marginBottom: 8,
  },
  scoreBar: {
    width: '100%',
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  scoreFill: {
    height: '100%',
    borderRadius: 4,
  },
  scoreText: {
    color: SPIRITUAL_COLORS.light,
    fontSize: 12,
    fontFamily: 'SacredSans',
    marginTop: 4,
  },
  performanceMonitor: {
    position: 'absolute',
    top: 50,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 8,
    borderRadius: 4,
  },
  performanceText: {
    color: SPIRITUAL_COLORS.light,
    fontSize: 10,
    fontFamily: 'SacredSans',
  },
});

export default MockupPreviewScreen;