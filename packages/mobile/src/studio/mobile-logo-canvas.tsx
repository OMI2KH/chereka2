import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  GestureResponderEvent,
  PanResponder,
  Platform,
} from 'react-native';
import { Canvas, Path, Skia, PaintStyle, useValue, useComputedValue, PathCommand, runTiming, useTouchHandler, vec, Group, useImage } from '@shopify/react-native-skia';
import { LinearGradient, RadialGradient } from 'react-native-skia-gradient';
import * as Haptics from 'expo-haptics';
import { useSpiritualContext } from '../../../core/contexts/spiritual-context';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { SacredSymbolismEngine } from '../../../core/engines/sacred-symbolism-engine';
import { CulturalAppropriatenessChecker } from '../../../core/validators/cultural-appropriateness-checker';
import { SpiritualComplianceScanner } from '../../../core/validators/spiritual-compliance-scanner';
import type { 
  LogoDesign, 
  SacredSymbol, 
  CulturalContext,
  SpiritualAlignment 
} from '../../../../shared/types/studio-types';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const CANVAS_SIZE = Math.min(SCREEN_WIDTH - 40, 400);

interface MobileLogoCanvasProps {
  initialDesign?: LogoDesign;
  onDesignChange: (design: LogoDesign) => void;
  onValidationChange: (isValid: boolean, issues: string[]) => void;
  culturalContext: CulturalContext;
  spiritualAlignment: SpiritualAlignment;
}

interface TouchPoint {
  x: number;
  y: number;
  pressure: number;
  timestamp: number;
}

export const MobileLogoCanvas: React.FC<MobileLogoCanvasProps> = ({
  initialDesign,
  onDesignChange,
  onValidationChange,
  culturalContext,
  spiritualAlignment,
}) => {
  // Spiritual Context
  const { spiritualPrinciples, currentDimension } = useSpiritualContext();
  
  // Ethical Validation
  const { validateContent, ethicalGuardrails } = useEthicalValidation();
  
  // State Management
  const [currentPath, setCurrentPath] = useState<number[][]>([]);
  const [paths, setPaths] = useState<number[][][]>([]);
  const [sacredSymbols, setSacredSymbols] = useState<SacredSymbol[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [canvasScale, setCanvasScale] = useState(1);
  const [canvasOffset, setCanvasOffset] = useState({ x: 0, y: 0 });

  // Skia Values for Animation
  const pathProgress = useValue(0);
  const spiritualEnergy = useValue(0);
  const culturalHarmony = useValue(0);

  // Engines and Validators
  const symbolismEngine = useRef(new SacredSymbolismEngine());
  const culturalChecker = useRef(new CulturalAppropriatenessChecker());
  const complianceScanner = useRef(new SpiritualComplianceScanner());

  // Real-time Validation
  const validateDesign = useCallback(async (design: LogoDesign) => {
    const [culturalValid, culturalIssues] = await culturalChecker.current.validateDesign(
      design, 
      culturalContext
    );
    
    const [spiritualValid, spiritualIssues] = await complianceScanner.current.scanDesign(
      design, 
      spiritualAlignment
    );

    const ethicalValid = await validateContent({
      content: JSON.stringify(design),
      context: 'logo-design',
      culturalContext,
      spiritualPrinciples
    });

    const allIssues = [...culturalIssues, ...spiritualIssues, ...ethicalIssues];
    const isValid = culturalValid && spiritualValid && ethicalValid;

    onValidationChange(isValid, allIssues);

    // Animate validation results
    runTiming(culturalHarmony, culturalValid ? 1 : 0.3, { duration: 500 });
    runTiming(spiritualEnergy, spiritualValid ? 1 : 0.3, { duration: 500 });

    // Haptic feedback
    if (isValid) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }

    return isValid;
  }, [culturalContext, spiritualAlignment, spiritualPrinciples]);

  // Touch Handlers with Spiritual Sensitivity
  const touchHandler = useTouchHandler({
    onStart: (touchInfo) => {
      const point = convertTouchToCanvas(touchInfo.x, touchInfo.y);
      
      if (spiritualPrinciples.respectfulCreation) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }

      setIsDrawing(true);
      setCurrentPath([point]);
      
      // Initialize spiritual energy
      runTiming(spiritualEnergy, 0.7, { duration: 200 });
    },
    onActive: (touchInfo) => {
      if (!isDrawing) return;

      const point = convertTouchToCanvas(touchInfo.x, touchInfo.y);
      setCurrentPath(prev => [...prev, point]);

      // Increase spiritual energy with movement
      spiritualEnergy.current = Math.min(1, spiritualEnergy.current + 0.02);
    },
    onEnd: () => {
      if (!isDrawing || currentPath.length === 0) return;

      const newPaths = [...paths, currentPath];
      setPaths(newPaths);
      setCurrentPath([]);
      setIsDrawing(false);

      // Generate design and validate
      const design = generateLogoDesign(newPaths);
      onDesignChange(design);
      validateDesign(design);

      // Complete spiritual energy cycle
      runTiming(spiritualEnergy, 0.3, { duration: 1000 });
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    },
  });

  const convertTouchToCanvas = (x: number, y: number): number[] => {
    const canvasX = ((x - canvasOffset.x) / canvasScale - 20) / (CANVAS_SIZE - 40) * 100;
    const canvasY = ((y - canvasOffset.y) / canvasScale - 20) / (CANVAS_SIZE - 40) * 100;
    return [canvasX, canvasY];
  };

  const generateLogoDesign = (pathData: number[][][]): LogoDesign => {
    const sacredSymbols = symbolismEngine.current.generateSymbolsFromPaths(
      pathData, 
      spiritualAlignment,
      culturalContext
    );

    return {
      paths: pathData,
      sacredSymbols,
      colors: symbolismEngine.current.generateHarmoniousColors(spiritualAlignment),
      composition: symbolismEngine.current.analyzeComposition(pathData),
      culturalScore: culturalChecker.current.calculateCulturalScore(pathData, culturalContext),
      spiritualScore: complianceScanner.current.calculateSpiritualScore(pathData, spiritualAlignment),
      timestamp: Date.now(),
      version: '1.0'
    };
  };

  // Sacred Symbol Suggestions
  const suggestSacredSymbols = useCallback(async () => {
    const symbols = await symbolismEngine.current.getSuggestedSymbols(
      spiritualAlignment,
      culturalContext
    );
    setSacredSymbols(symbols);
  }, [spiritualAlignment, culturalContext]);

  // Initialize Component
  useEffect(() => {
    suggestSacredSymbols();
    
    if (initialDesign) {
      setPaths(initialDesign.paths);
      setSacredSymbols(initialDesign.sacredSymbols);
    }
  }, [initialDesign]);

  // Render Current Path with Spiritual Energy
  const renderCurrentPath = useComputedValue(() => {
    if (currentPath.length < 2) return null;

    const path = Skia.Path.Make();
    path.moveTo(currentPath[0][0], currentPath[0][1]);
    
    for (let i = 1; i < currentPath.length; i++) {
      path.lineTo(currentPath[i][0], currentPath[i][1]);
    }

    return path;
  }, [currentPath]);

  // Render Saved Paths with Cultural Harmony
  const renderSavedPaths = useComputedValue(() => {
    return paths.map((pathData, index) => {
      const path = Skia.Path.Make();
      if (pathData.length < 2) return null;

      path.moveTo(pathData[0][0], pathData[0][1]);
      for (let i = 1; i < pathData.length; i++) {
        path.lineTo(pathData[i][0], pathData[i][1]);
      }

      return (
        <Path
          key={index}
          path={path}
          color={`rgba(74, 144, 226, ${0.7 + culturalHarmony.current * 0.3})`}
          style="stroke"
          strokeWidth={3}
          opacity={0.8 + spiritualEnergy.current * 0.2}
        />
      );
    });
  }, [paths, culturalHarmony, spiritualEnergy]);

  return (
    <View style={styles.container}>
      {/* Spiritual Energy Indicator */}
      <View style={styles.energyIndicator}>
        <View 
          style={[
            styles.energyBar,
            { 
              width: `${spiritualEnergy.current * 100}%`,
              backgroundColor: spiritualEnergy.current > 0.7 ? '#4CAF50' : 
                             spiritualEnergy.current > 0.4 ? '#FFC107' : '#F44336'
            }
          ]} 
        />
      </View>

      {/* Main Canvas */}
      <View style={styles.canvasContainer}>
        <Canvas 
          style={[
            styles.canvas,
            {
              transform: [
                { scale: canvasScale },
                { translateX: canvasOffset.x },
                { translateY: canvasOffset.y }
              ]
            }
          ]}
          onTouch={touchHandler}
        >
          {/* Cultural Harmony Background */}
          <RadialGradient
            cx={CANVAS_SIZE / 2}
            cy={CANVAS_SIZE / 2}
            r={CANVAS_SIZE / 2}
            colors={[
              `rgba(255, 253, 231, ${0.3 + culturalHarmony.current * 0.7})`,
              `rgba(255, 248, 225, ${0.2 + culturalHarmony.current * 0.5})`,
              `rgba(255, 243, 224, ${0.1 + culturalHarmony.current * 0.3})`
            ]}
          />

          {/* Sacred Geometry Grid */}
          <Group>
            {Array.from({ length: 5 }).map((_, i) => (
              <Path
                key={`grid-${i}`}
                path={createSacredGridLine(i, CANVAS_SIZE)}
                color={`rgba(200, 200, 200, ${0.1 + spiritualEnergy.current * 0.1})`}
                style="stroke"
                strokeWidth={1}
              />
            ))}
          </Group>

          {/* Saved Paths */}
          {renderSavedPaths}

          {/* Current Path with Spiritual Energy Glow */}
          {renderCurrentPath && (
            <Group>
              <Path
                path={renderCurrentPath}
                color={`rgba(74, 144, 226, ${0.9 + spiritualEnergy.current * 0.1})`}
                style="stroke"
                strokeWidth={4}
              />
              <Path
                path={renderCurrentPath}
                color={`rgba(100, 200, 255, ${0.3 + spiritualEnergy.current * 0.2})`}
                style="stroke"
                strokeWidth={8}
                opacity={0.5}
              />
            </Group>
          )}

          {/* Sacred Symbols Overlay */}
          {sacredSymbols.map((symbol, index) => (
            <Path
              key={symbol.id}
              path={renderSacredSymbol(symbol, CANVAS_SIZE)}
              color={`rgba(156, 39, 176, ${0.6 + culturalHarmony.current * 0.4})`}
              style="stroke"
              strokeWidth={2}
              opacity={0.7}
            />
          ))}
        </Canvas>
      </View>

      {/* Cultural Context Display */}
      <View style={styles.contextDisplay}>
        <View style={styles.culturalBadge}>
          <View 
            style={[
              styles.harmonyIndicator,
              { backgroundColor: culturalHarmony.current > 0.7 ? '#4CAF50' : 
                              culturalHarmony.current > 0.4 ? '#FFC107' : '#F44336' }
            ]} 
          />
          <View style={styles.culturalText}>
            <Text style={styles.culturalName}>{culturalContext.region}</Text>
            <Text style={styles.harmonyScore}>
              Harmony: {Math.round(culturalHarmony.current * 100)}%
            </Text>
          </View>
        </View>
      </View>

      {/* Spiritual Principles Indicator */}
      <View style={styles.principlesContainer}>
        {spiritualPrinciples.threePillars.map((pillar, index) => (
          <View key={pillar} style={styles.pillarIndicator}>
            <View 
              style={[
                styles.pillarDot,
                { 
                  backgroundColor: spiritualEnergy.current > (index * 0.3) ? 
                  '#8BC34A' : '#BDBDBD'
                }
              ]} 
            />
            <Text style={styles.pillarText}>{pillar}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

// Sacred Geometry Helper Functions
const createSacredGridLine = (index: number, size: number) => {
  const path = Skia.Path.Make();
  const spacing = size / 4;
  const position = spacing * (index + 1);
  
  // Horizontal line
  path.moveTo(0, position);
  path.lineTo(size, position);
  
  // Vertical line
  path.moveTo(position, 0);
  path.lineTo(position, size);
  
  return path;
};

const renderSacredSymbol = (symbol: SacredSymbol, size: number) => {
  const path = Skia.Path.Make();
  const center = size / 2;
  const scale = size * 0.4;

  switch (symbol.type) {
    case 'flower-of-life':
      // Simplified Flower of Life pattern
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3;
        const x = center + Math.cos(angle) * scale * 0.3;
        const y = center + Math.sin(angle) * scale * 0.3;
        path.addCircle(x, y, scale * 0.2);
      }
      path.addCircle(center, center, scale * 0.2);
      break;

    case 'sacred-geometry':
      // Basic sacred geometry pattern
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4;
        const x1 = center + Math.cos(angle) * scale * 0.5;
        const y1 = center + Math.sin(angle) * scale * 0.5;
        const x2 = center + Math.cos(angle + Math.PI/8) * scale * 0.7;
        const y2 = center + Math.sin(angle + Math.PI/8) * scale * 0.7;
        path.moveTo(x1, y1);
        path.lineTo(x2, y2);
      }
      break;

    case 'cultural-symbol':
      // Cultural-appropriate symbol base
      path.addCircle(center, center, scale * 0.4);
      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        const x = center + Math.cos(angle) * scale * 0.6;
        const y = center + Math.sin(angle) * scale * 0.6;
        path.moveTo(center, center);
        path.lineTo(x, y);
      }
      break;

    default:
      path.addCircle(center, center, scale * 0.3);
  }

  return path;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
    borderRadius: 20,
    overflow: 'hidden',
    margin: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  energyIndicator: {
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    margin: 10,
    overflow: 'hidden',
  },
  energyBar: {
    height: '100%',
    borderRadius: 2,
    transition: 'width 0.3s ease',
  },
  canvasContainer: {
    width: CANVAS_SIZE,
    height: CANVAS_SIZE,
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  canvas: {
    width: CANVAS_SIZE,
    height: CANVAS_SIZE,
  },
  contextDisplay: {
    position: 'absolute',
    top: 20,
    left: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 12,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  culturalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  harmonyIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  culturalText: {
    flexDirection: 'column',
  },
  culturalName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  harmonyScore: {
    fontSize: 10,
    color: '#666',
  },
  principlesContainer: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 12,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  pillarIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  pillarDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  pillarText: {
    fontSize: 10,
    color: '#333',
    fontWeight: '500',
  },
});

// TypeScript type definitions would be in separate files
export type { MobileLogoCanvasProps };