import React, { useState, useRef, useCallback, useMemo } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  Platform,
  StatusBar,
  TouchableWithoutFeedback,
  findNodeHandle,
  UIManager,
} from 'react-native';
import { Canvas, Group, Image, useImage, Paint } from '@shopify/react-native-skia';
import { GestureHandlerRootView, PanGestureHandler, PinchGestureHandler, State, TapGestureHandler } from 'react-native-gesture-handler';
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
  useDerivedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Types
import { 
  MobileMockupDevice, 
  MockupTemplate, 
  BrandAssets, 
  SpiritualValidationResult 
} from '@chereka/shared/types';

// Hooks
import { useSpiritualValidation } from '../../hooks/useSpiritualValidation';
import { useDimensionalAnimation } from '../../hooks/useDimensionalAnimation';
import { useEthicalAI } from '../../hooks/useEthicalAI';

// Components
import { SacredLoading } from '../ui/sacred-loading';
import { EthicalToast } from '../ui/ethical-toast';
import { SpiritualBadge } from '../ui/spiritual-badge';
import { DimensionControls } from './dimension-controls';
import { MockupToolbar } from './mockup-toolbar';
import { ValidationOverlay } from './validation-overlay';

// Constants
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const SPRING_CONFIG = {
  damping: 20,
  mass: 1,
  stiffness: 100,
  overshootClamping: false,
  restDisplacementThreshold: 0.01,
  restSpeedThreshold: 0.01,
};

interface MobileMockupPreviewProps {
  template: MockupTemplate;
  brandAssets: BrandAssets;
  deviceType: MobileMockupDevice;
  onValidationComplete: (result: SpiritualValidationResult) => void;
  onExportRequest: (format: string) => void;
  onShare: (imageData: string) => void;
  isGenerating?: boolean;
  scale?: number;
  rotation?: number;
  backgroundColor?: string;
}

/**
 * Enterprise-level Mobile Mockup Preview Component
 * Features 4D navigation, spiritual validation, and real-time customization
 */
export const MobileMockupPreview: React.FC<MobileMockupPreviewProps> = ({
  template,
  brandAssets,
  deviceType,
  onValidationComplete,
  onExportRequest,
  onShare,
  isGenerating = false,
  scale: initialScale = 1,
  rotation: initialRotation = 0,
  backgroundColor = '#FFFFFF',
}) => {
  // Refs
  const panRef = useRef();
  const pinchRef = useRef();
  const tapRef = useRef();
  const canvasRef = useRef();

  // Safe area insets
  const insets = useSafeAreaInsets();

  // Spiritual validation
  const { validateContent, spiritualScore, validationStatus } = useSpiritualValidation();
  
  // Dimensional animation
  const { 
    parallaxValue, 
    depthValue, 
    startDimensionalAnimation,
    stopDimensionalAnimation 
  } = useDimensionalAnimation();

  // Ethical AI integration
  const { optimizeForDevice, culturalAdaptation } = useEthicalAI();

  // Animation values
  const scale = useSharedValue(initialScale);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const rotation = useSharedValue(initialRotation);
  const opacity = useSharedValue(1);
  const spiritualGlow = useSharedValue(0);

  // State
  const [isValidating, setIsValidating] = useState(false);
  const [showValidationOverlay, setShowValidationOverlay] = useState(false);
  const [activeTool, setActiveTool] = useState<string>('move');
  const [deviceOptimization, setDeviceOptimization] = useState<any>(null);

  // Memoized device configuration
  const deviceConfig = useMemo(() => {
    const configs = {
      iphone15: { width: 390, height: 844, frame: 20, notch: true },
      iphone15pro: { width: 393, height: 852, frame: 18, notch: true },
      samsungS23: { width: 412, height: 915, frame: 22, notch: false },
      ipadPro: { width: 1024, height: 1366, frame: 30, notch: false },
      googlePixel: { width: 412, height: 915, frame: 20, notch: true },
    };
    return configs[deviceType] || configs.iphone15;
  }, [deviceType]);

  // Load brand assets
  const logoImage = useImage(brandAssets.logoUrl);
  const backgroundImage = useImage(brandAssets.backgroundUrl);

  // Spiritual validation effect
  React.useEffect(() => {
    const performValidation = async () => {
      setIsValidating(true);
      const result = await validateContent({
        content: brandAssets,
        template,
        deviceType,
        culturalContext: culturalAdaptation,
      });
      onValidationComplete(result);
      spiritualGlow.value = withSpring(result.score / 100, SPRING_CONFIG);
      setIsValidating(false);
    };

    performValidation();
  }, [brandAssets, template, deviceType]);

  // Device optimization effect
  React.useEffect(() => {
    const optimize = async () => {
      const optimization = await optimizeForDevice({
        assets: brandAssets,
        device: deviceType,
        template,
      });
      setDeviceOptimization(optimization);
    };
    optimize();
  }, [brandAssets, deviceType, template]);

  // Gesture handlers
  const onPanGestureEvent = useAnimatedGestureHandler({
    onStart: (_, ctx: any) => {
      ctx.startX = translateX.value;
      ctx.startY = translateY.value;
      runOnJS(stopDimensionalAnimation)();
    },
    onActive: (event, ctx) => {
      translateX.value = ctx.startX + event.translationX;
      translateY.value = ctx.startY + event.translationY;
    },
    onEnd: () => {
      runOnJS(startDimensionalAnimation)();
    },
  });

  const onPinchGestureEvent = useAnimatedGestureHandler({
    onStart: (_, ctx: any) => {
      ctx.startScale = scale.value;
      runOnJS(stopDimensionalAnimation)();
    },
    onActive: (event, ctx) => {
      scale.value = Math.max(0.5, Math.min(3, ctx.startScale * event.scale));
    },
    onEnd: () => {
      runOnJS(startDimensionalAnimation)();
    },
  });

  const onDoubleTapGestureEvent = useAnimatedGestureHandler({
    onEnd: (event, ctx: any) => {
      if (event.numberOfTaps === 2) {
        // Reset to initial state
        scale.value = withSpring(initialScale, SPRING_CONFIG);
        translateX.value = withSpring(0, SPRING_CONFIG);
        translateY.value = withSpring(0, SPRING_CONFIG);
        rotation.value = withSpring(initialRotation, SPRING_CONFIG);
      }
    },
  });

  // Animated styles
  const animatedStyle = useAnimatedStyle(() => {
    const spiritualEffect = interpolate(
      spiritualGlow.value,
      [0, 1],
      [0, 0.3],
      Extrapolate.CLAMP
    );

    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
        { rotate: `${rotation.value}deg` },
        { perspective: 1000 },
      ],
      shadowOpacity: spiritualEffect,
      shadowRadius: spiritualEffect * 20,
      elevation: spiritualEffect * 10,
    };
  });

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    backgroundColor: backgroundColor,
  }));

  // Render device frame
  const renderDeviceFrame = useCallback(() => {
    const { width, height, frame, notch } = deviceConfig;
    const scaledWidth = width * scale.value;
    const scaledHeight = height * scale.value;

    return (
      <View style={[styles.deviceFrame, { width: scaledWidth, height: scaledHeight }]}>
        {/* Device bezel */}
        <View style={styles.deviceBezel} />
        
        {/* Screen content */}
        <View style={styles.screenContent}>
          {logoImage && (
            <Image
              image={logoImage}
              fit="contain"
              x={scaledWidth * 0.1}
              y={scaledHeight * 0.1}
              width={scaledWidth * 0.8}
              height={scaledHeight * 0.2}
            />
          )}
          
          {/* Dynamic content based on template */}
          {renderTemplateContent()}
        </View>

        {/* Notch for supported devices */}
        {notch && <View style={styles.notch} />}
      </View>
    );
  }, [deviceConfig, logoImage, scale.value]);

  // Render template-specific content
  const renderTemplateContent = useCallback(() => {
    if (!template || !deviceOptimization) {
      return null;
    }

    switch (template.type) {
      case 'appShowcase':
        return renderAppShowcase();
      case 'brandPresentation':
        return renderBrandPresentation();
      case 'productDemo':
        return renderProductDemo();
      default:
        return renderDefaultContent();
    }
  }, [template, deviceOptimization]);

  const renderAppShowcase = () => {
    const { width, height } = deviceConfig;
    const scaledWidth = width * scale.value;
    const scaledHeight = height * scale.value;

    return (
      <>
        {/* App screenshots */}
        <Image
          image={backgroundImage}
          fit="cover"
          x={scaledWidth * 0.05}
          y={scaledHeight * 0.35}
          width={scaledWidth * 0.9}
          height={scaledHeight * 0.5}
        />
      </>
    );
  };

  const renderBrandPresentation = () => {
    const { width, height } = deviceConfig;
    const scaledWidth = width * scale.value;
    const scaledHeight = height * scale.value;

    return (
      <>
        {/* Brand elements */}
        <View style={[styles.brandContainer, { 
          width: scaledWidth * 0.8, 
          height: scaledHeight * 0.6,
          left: scaledWidth * 0.1,
          top: scaledHeight * 0.2,
        }]}>
          {/* Brand content */}
        </View>
      </>
    );
  };

  const renderProductDemo = () => {
    // Product demonstration content
    return null;
  };

  const renderDefaultContent = () => {
    return null;
  };

  // Export functionality
  const handleExport = useCallback(async (format: string) => {
    opacity.value = withTiming(0.7, { duration: 200 });
    
    // Capture canvas and export
    setTimeout(() => {
      onExportRequest(format);
      opacity.value = withTiming(1, { duration: 200 });
    }, 300);
  }, [onExportRequest, opacity]);

  // Share functionality
  const handleShare = useCallback(async () => {
    // Implement sharing logic
    const imageData = ''; // Capture image data
    onShare(imageData);
  }, [onShare]);

  // Toolbar actions
  const handleToolSelect = useCallback((tool: string) => {
    setActiveTool(tool);
    
    // Tool-specific animations
    switch (tool) {
      case 'rotate':
        rotation.value = withSpring(rotation.value + 15, SPRING_CONFIG);
        break;
      case 'scale':
        scale.value = withSpring(scale.value * 1.2, SPRING_CONFIG);
        break;
      default:
        break;
    }
  }, [rotation, scale]);

  if (isGenerating) {
    return (
      <View style={styles.loadingContainer}>
        <SacredLoading 
          message="Generating sacred mockup..." 
          spiritualScore={spiritualScore}
        />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" />
      
      <Animated.View style={[styles.previewContainer, containerStyle]}>
        {/* Validation Overlay */}
        {showValidationOverlay && (
          <ValidationOverlay
            validationStatus={validationStatus}
            spiritualScore={spiritualScore}
            onClose={() => setShowValidationOverlay(false)}
          />
        )}

        {/* Spiritual Badge */}
        <SpiritualBadge
          score={spiritualScore}
          style={styles.spiritualBadge}
          onPress={() => setShowValidationOverlay(true)}
        />

        {/* Gesture-Controlled Canvas */}
        <PanGestureHandler
          ref={panRef}
          onGestureEvent={onPanGestureEvent}
          simultaneousHandlers={[pinchRef, tapRef]}
        >
          <Animated.View style={styles.gestureContainer}>
            <PinchGestureHandler
              ref={pinchRef}
              onGestureEvent={onPinchGestureEvent}
              simultaneousHandlers={[panRef, tapRef]}
            >
              <Animated.View style={styles.gestureContainer}>
                <TapGestureHandler
                  ref={tapRef}
                  onGestureEvent={onDoubleTapGestureEvent}
                  numberOfTaps={2}
                  simultaneousHandlers={[panRef, pinchRef]}
                >
                  <Animated.View style={[styles.mockupCanvas, animatedStyle]}>
                    <Canvas style={styles.canvas} ref={canvasRef}>
                      {renderDeviceFrame()}
                    </Canvas>
                  </Animated.View>
                </TapGestureHandler>
              </Animated.View>
            </PinchGestureHandler>
          </Animated.View>
        </PanGestureHandler>

        {/* Dimension Controls */}
        <DimensionControls
          onScaleChange={(value) => {
            scale.value = withSpring(value, SPRING_CONFIG);
          }}
          onRotateChange={(value) => {
            rotation.value = withSpring(value, SPRING_CONFIG);
          }}
          onDepthChange={startDimensionalAnimation}
          currentScale={scale.value}
          currentRotation={rotation.value}
        />

        {/* Mockup Toolbar */}
        <MockupToolbar
          activeTool={activeTool}
          onToolSelect={handleToolSelect}
          onExport={handleExport}
          onShare={handleShare}
          onValidate={() => setShowValidationOverlay(true)}
          spiritualScore={spiritualScore}
          style={styles.toolbar}
        />
      </Animated.View>

      {/* Ethical Toast Notifications */}
      <EthicalToast
        visible={isValidating}
        message="Performing spiritual validation..."
        type="info"
      />
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  previewContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  gestureContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mockupCanvas: {
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#6366f1',
    shadowOffset: {
      width: 0,
      height: 0,
    },
  },
  canvas: {
    width: SCREEN_WIDTH * 0.9,
    height: SCREEN_HEIGHT * 0.7,
  },
  deviceFrame: {
    backgroundColor: '#000',
    borderRadius: 40,
    borderWidth: 12,
    borderColor: '#333',
    overflow: 'hidden',
    position: 'relative',
  },
  deviceBezel: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 6,
    borderColor: '#222',
    borderRadius: 34,
  },
  screenContent: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 28,
    overflow: 'hidden',
  },
  notch: {
    position: 'absolute',
    top: 0,
    alignSelf: 'center',
    width: 120,
    height: 30,
    backgroundColor: '#000',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  brandContainer: {
    position: 'absolute',
    backgroundColor: 'transparent',
  },
  spiritualBadge: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 1000,
  },
  toolbar: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0a0a0a',
  },
});

export default MobileMockupPreview;