// packages/mobile/src/app/components/ventures/mobile-ecosystem-map.tsx

import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  Animated,
  TouchableOpacity,
  Text,
  PanResponder,
  StatusBar,
  Platform,
  InteractionManager,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import { 
  Venture, 
  EcosystemMetrics, 
  SpiritualAlignment 
} from '@chereka/shared/types/venture-types';
import { 
  useSpiritualAnalytics,
  useVentureNavigation,
  useDimensionalAnimation 
} from '@chereka/mobile/hooks';
import { 
  SacredVentureOrb,
  SpiritualConnectionLine,
  EthicalImpactBadge,
  LegacyGrowthIndicator 
} from '@chereka/mobile/components/sacred-ui';
import { 
  calculateVentureSynergy,
  getSpiritualAlignmentScore,
  generateEcosystemInsights 
} from '@chereka/shared/utils/venture-ai';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Types for mobile-specific ecosystem data
interface MobileEcosystemMapProps {
  ventures: Venture[];
  initialMetrics?: EcosystemMetrics;
  spiritualAlignment: SpiritualAlignment;
  onVentureSelect: (venture: Venture) => void;
  onSynergyDiscover?: (ventureA: Venture, ventureB: Venture) => void;
  enableDimensionalNavigation?: boolean;
  showSpiritualAnalytics?: boolean;
}

interface VentureNode {
  venture: Venture;
  position: Animated.ValueXY;
  scale: Animated.Value;
  opacity: Animated.Value;
  spiritualGlow: Animated.Value;
}

interface Connection {
  from: string;
  to: string;
  strength: number;
  type: 'resource' | 'knowledge' | 'spiritual' | 'commercial';
}

export const MobileEcosystemMap: React.FC<MobileEcosystemMapProps> = ({
  ventures,
  initialMetrics,
  spiritualAlignment,
  onVentureSelect,
  onSynergyDiscover,
  enableDimensionalNavigation = true,
  showSpiritualAnalytics = true,
}) => {
  const router = useRouter();
  const { trackSpiritualInteraction, logEcosystemEngagement } = useSpiritualAnalytics();
  const { navigateToVentureDimension } = useVentureNavigation();
  const { createSacredAnimation, triggerDimensionalTransition } = useDimensionalAnimation();

  // Refs
  const mapScale = useRef(new Animated.Value(1)).current;
  const mapTranslate = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const spiritualEnergy = useRef(new Animated.Value(0)).current;
  const connectionLines = useRef<Animated.Value[]>([]);

  // State
  const [ventureNodes, setVentureNodes] = useState<VentureNode[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [selectedVenture, setSelectedVenture] = useState<Venture | null>(null);
  const [ecosystemMetrics, setEcosystemMetrics] = useState<EcosystemMetrics>(initialMetrics || {});
  const [isExploringSynergies, setIsExploringSynergies] = useState(false);
  const [dimensionalLayer, setDimensionalLayer] = useState(0);

  // Spiritual constants
  const SPIRITUAL_GLOW_INTENSITY = 0.8;
  const VENTURE_ORB_SIZE = 80;
  const CONNECTION_ANIMATION_DURATION = 2000;

  // Initialize ecosystem on component mount
  useEffect(() => {
    initializeEcosystem();
    logEcosystemEngagement('mobile_map_view', { ventureCount: ventures.length });
  }, [ventures]);

  // Initialize venture nodes with spiritual positioning
  const initializeEcosystem = useCallback(() => {
    const newNodes: VentureNode[] = ventures.map((venture, index) => {
      // Calculate position based on spiritual alignment and venture type
      const position = calculateSpiritualPosition(venture, index, ventures.length);
      
      return {
        venture,
        position: new Animated.ValueXY(position),
        scale: new Animated.Value(1),
        opacity: new Animated.Value(0),
        spiritualGlow: new Animated.Value(venture.spiritualAlignment.score / 100),
      };
    });

    setVentureNodes(newNodes);
    calculateConnections(newNodes);
    animateEcosystemEntrance(newNodes);
    calculateEcosystemMetrics(newNodes);
  }, [ventures]);

  // Calculate spiritual positioning algorithm
  const calculateSpiritualPosition = (venture: Venture, index: number, total: number) => {
    const angle = (index / total) * Math.PI * 2;
    const radius = Math.min(SCREEN_WIDTH, SCREEN_HEIGHT) * 0.3;
    const spiritualMultiplier = 1 + (venture.spiritualAlignment.score / 100) * 0.5;

    return {
      x: Math.cos(angle) * radius * spiritualMultiplier,
      y: Math.sin(angle) * radius * spiritualMultiplier,
    };
  };

  // Calculate connections between ventures
  const calculateConnections = useCallback((nodes: VentureNode[]) => {
    const newConnections: Connection[] = [];
    
    nodes.forEach((nodeA, i) => {
      nodes.forEach((nodeB, j) => {
        if (i !== j) {
          const synergy = calculateVentureSynergy(nodeA.venture, nodeB.venture);
          if (synergy.score > 0.3) { // Threshold for visible connection
            newConnections.push({
              from: nodeA.venture.id,
              to: nodeB.venture.id,
              strength: synergy.score,
              type: synergy.type,
            });
          }
        }
      });
    });

    setConnections(newConnections);
    initializeConnectionAnimations(newConnections.length);
  }, []);

  // Initialize connection line animations
  const initializeConnectionAnimations = (connectionCount: number) => {
    connectionLines.current = Array.from({ length: connectionCount }, () => 
      new Animated.Value(0)
    );
  };

  // Animate ecosystem entrance with spiritual timing
  const animateEcosystemEntrance = useCallback((nodes: VentureNode[]) => {
    const spiritualSequence = nodes.map((node, index) =>
      Animated.sequence([
        Animated.delay(index * 100), // Staggered entrance
        Animated.parallel([
          Animated.timing(node.opacity, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
          createSacredAnimation(node.scale, 1.2, 600, 300),
        ]),
      ])
    );

    // Animate spiritual energy field
    const energyAnimation = Animated.sequence([
      Animated.delay(500),
      Animated.timing(spiritualEnergy, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
    ]);

    Animated.parallel([
      ...spiritualSequence,
      energyAnimation,
    ]).start(() => {
      // Start connection animations after entrance
      animateConnections();
    });
  }, []);

  // Animate connection lines
  const animateConnections = () => {
    connectionLines.current.forEach((line, index) => {
      Animated.sequence([
        Animated.delay(index * 200),
        Animated.timing(line, {
          toValue: 1,
          duration: CONNECTION_ANIMATION_DURATION,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  // Calculate real-time ecosystem metrics
  const calculateEcosystemMetrics = useCallback((nodes: VentureNode[]) => {
    const metrics: EcosystemMetrics = {
      totalVentures: nodes.length,
      activeConnections: connections.length,
      overallSpiritualAlignment: nodes.reduce((sum, node) => 
        sum + node.venture.spiritualAlignment.score, 0) / nodes.length,
      resourceUtilization: calculateResourceUtilization(nodes),
      synergyPotential: calculateSynergyPotential(connections),
      legacyImpact: calculateLegacyImpact(nodes),
    };

    setEcosystemMetrics(metrics);
  }, [connections]);

  // Pan responder for map navigation
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event([null, {
        dx: mapTranslate.x,
        dy: mapTranslate.y,
      }], { useNativeDriver: false }),
      onPanResponderRelease: () => {
        // Add friction to movement
        Animated.spring(mapTranslate, {
          toValue: { x: 0, y: 0 },
          friction: 5,
          useNativeDriver: true,
        }).start();
      },
    })
  ).current;

  // Handle venture selection with spiritual feedback
  const handleVentureSelect = useCallback(async (venture: Venture, node: VentureNode) => {
    // Track spiritual interaction
    await trackSpiritualInteraction('venture_select', {
      ventureId: venture.id,
      spiritualAlignment: venture.spiritualAlignment.score,
    });

    // Animate selection
    Animated.sequence([
      Animated.parallel([
        createSacredAnimation(node.scale, 1.5, 200),
        createSacredAnimation(node.spiritualGlow, SPIRITUAL_GLOW_INTENSITY, 300),
      ]),
      Animated.delay(500),
      Animated.parallel([
        createSacredAnimation(node.scale, 1, 200),
        createSacredAnimation(node.spiritualGlow, venture.spiritualAlignment.score / 100, 300),
      ]),
    ]).start();

    setSelectedVenture(venture);
    onVentureSelect(venture);

    // Trigger dimensional navigation if enabled
    if (enableDimensionalNavigation) {
      InteractionManager.runAfterInteractions(() => {
        navigateToVentureDimension(venture);
      });
    }
  }, [onVentureSelect, enableDimensionalNavigation]);

  // Explore synergies between ventures
  const exploreSynergies = useCallback(() => {
    setIsExploringSynergies(true);
    
    // Highlight strong connections
    connections.forEach((connection, index) => {
      if (connection.strength > 0.7) {
        Animated.sequence([
          Animated.delay(index * 100),
          Animated.loop(
            Animated.sequence([
              createSacredAnimation(connectionLines.current[index], 1.5, 500),
              createSacredAnimation(connectionLines.current[index], 1, 500),
            ]),
            { iterations: 3 }
          ),
        ]).start();
      }
    });

    // Generate AI insights
    const insights = generateEcosystemInsights(ventures, connections);
    logEcosystemEngagement('synergy_exploration', { insights });

    setTimeout(() => setIsExploringSynergies(false), 3000);
  }, [connections, ventures]);

  // Render venture orbs with spiritual properties
  const renderVentureOrbs = () => {
    return ventureNodes.map((node, index) => (
      <Animated.View
        key={node.venture.id}
        style={[
          styles.ventureOrbContainer,
          {
            transform: [
              { translateX: node.position.x },
              { translateY: node.position.y },
              { scale: node.scale },
            ],
            opacity: node.opacity,
          },
        ]}
      >
        <TouchableOpacity
          onPress={() => handleVentureSelect(node.venture, node)}
          activeOpacity={0.7}
        >
          <SacredVentureOrb
            venture={node.venture}
            size={VENTURE_ORB_SIZE}
            spiritualGlow={node.spiritualGlow}
            showMetrics={showSpiritualAnalytics}
            isSelected={selectedVenture?.id === node.venture.id}
          />
        </TouchableOpacity>
        
        {/* Venture Label with Spiritual Badge */}
        <View style={styles.ventureLabel}>
          <Text style={styles.ventureName} numberOfLines={1}>
            {node.venture.name}
          </Text>
          <EthicalImpactBadge
            impact={node.venture.ethicalImpact}
            size="small"
          />
        </View>
      </Animated.View>
    ));
  };

  // Render connection lines with spiritual energy
  const renderConnections = () => {
    return connections.map((connection, index) => {
      const fromNode = ventureNodes.find(n => n.venture.id === connection.from);
      const toNode = ventureNodes.find(n => n.venture.id === connection.to);

      if (!fromNode || !toNode) return null;

      return (
        <SpiritualConnectionLine
          key={`${connection.from}-${connection.to}`}
          from={fromNode.position}
          to={toNode.position}
          strength={connection.strength}
          type={connection.type}
          animationProgress={connectionLines.current[index]}
          isExploring={isExploringSynergies}
        />
      );
    });
  };

  // Render spiritual energy field
  const renderSpiritualEnergyField = () => (
    <Animated.View style={[
      styles.energyField,
      {
        opacity: spiritualEnergy.interpolate({
          inputRange: [0, 1],
          outputRange: [0.3, 0.7],
        }),
        transform: [{
          scale: spiritualEnergy.interpolate({
            inputRange: [0, 1],
            outputRange: [0.8, 1.2],
          }),
        }],
      },
    ]}>
      <LinearGradient
        colors={['rgba(106, 90, 205, 0.1)', 'rgba(255, 215, 0, 0.05)']}
        style={StyleSheet.absoluteFill}
      />
    </Animated.View>
  );

  // Render ecosystem metrics overlay
  const renderMetricsOverlay = () => (
    <BlurView intensity={80} style={styles.metricsOverlay}>
      <View style={styles.metricsContainer}>
        <Text style={styles.metricsTitle}>Ecosystem Metrics</Text>
        
        <View style={styles.metricsGrid}>
          <View style={styles.metricItem}>
            <Text style={styles.metricValue}>{ecosystemMetrics.totalVentures}</Text>
            <Text style={styles.metricLabel}>Ventures</Text>
          </View>
          
          <View style={styles.metricItem}>
            <Text style={styles.metricValue}>{ecosystemMetrics.activeConnections}</Text>
            <Text style={styles.metricLabel}>Connections</Text>
          </View>
          
          <View style={styles.metricItem}>
            <Text style={styles.metricValue}>
              {Math.round(ecosystemMetrics.overallSpiritualAlignment || 0)}%
            </Text>
            <Text style={styles.metricLabel}>Alignment</Text>
          </View>
        </View>

        <LegacyGrowthIndicator
          growth={ecosystemMetrics.legacyImpact || 0}
          size="small"
        />
      </View>
    </BlurView>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent />
      
      {/* Spiritual Background */}
      <LinearGradient
        colors={['#0f0c29', '#302b63', '#24243e']}
        style={StyleSheet.absoluteFill}
      />

      {/* Map Container with Gesture Support */}
      <Animated.View
        style={[
          styles.mapContainer,
          {
            transform: [
              { translateX: mapTranslate.x },
              { translateY: mapTranslate.y },
              { scale: mapScale },
            ],
          },
        ]}
        {...panResponder.panHandlers}
      >
        {/* Spiritual Energy Field */}
        {renderSpiritualEnergyField()}

        {/* Connection Lines */}
        {renderConnections()}

        {/* Venture Orbs */}
        {renderVentureOrbs()}
      </Animated.View>

      {/* Ecosystem Metrics */}
      {showSpiritualAnalytics && renderMetricsOverlay()}

      {/* Synergy Exploration Button */}
      <TouchableOpacity
        style={styles.synergyButton}
        onPress={exploreSynergies}
        disabled={isExploringSynergies}
      >
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.synergyGradient}
        >
          <Text style={styles.synergyButtonText}>
            {isExploringSynergies ? 'Exploring...' : 'Discover Synergies'}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

// Utility functions for ecosystem calculations
const calculateResourceUtilization = (nodes: VentureNode[]): number => {
  const totalResources = nodes.reduce((sum, node) => 
    sum + (node.venture.resources?.available || 0), 0);
  const utilizedResources = nodes.reduce((sum, node) => 
    sum + (node.venture.resources?.utilized || 0), 0);
  
  return totalResources > 0 ? utilizedResources / totalResources : 0;
};

const calculateSynergyPotential = (connections: Connection[]): number => {
  if (connections.length === 0) return 0;
  
  const totalStrength = connections.reduce((sum, conn) => sum + conn.strength, 0);
  return totalStrength / connections.length;
};

const calculateLegacyImpact = (nodes: VentureNode[]): number => {
  const totalImpact = nodes.reduce((sum, node) => 
    sum + (node.venture.legacyImpact?.projected || 0), 0);
  return totalImpact / nodes.length;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0c29',
  },
  mapContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  energyField: {
    position: 'absolute',
    width: SCREEN_WIDTH * 2,
    height: SCREEN_HEIGHT * 2,
    borderRadius: SCREEN_WIDTH,
  },
  ventureOrbContainer: {
    position: 'absolute',
    alignItems: 'center',
  },
  ventureLabel: {
    marginTop: 8,
    alignItems: 'center',
  },
  ventureName: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  metricsOverlay: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40,
    right: 20,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  metricsContainer: {
    padding: 16,
    minWidth: 150,
  },
  metricsTitle: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  metricsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  metricItem: {
    alignItems: 'center',
    flex: 1,
  },
  metricValue: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
  metricLabel: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 10,
    marginTop: 2,
  },
  synergyButton: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    borderRadius: 25,
    overflow: 'hidden',
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  synergyGradient: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  synergyButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default MobileEcosystemMap;