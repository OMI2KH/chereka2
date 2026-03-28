'use client';

import React, { useMemo, useState, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Dimensions,
  RefreshControl,
  Alert
} from 'react-native';
import { 
  useVentureNavigation, 
  useSpiritualTiming,
  useEthicalValidation 
} from '../../core/hooks';
import { 
  VentureOrb, 
  EcosystemMap, 
  DimensionTransition,
  SpiritualLoading,
  ValueBadge,
  EthicalToast 
} from '../../components';
import { 
  ventureSlice, 
  spiritualSlice,
  ethicalSlice 
} from '../../core/store/slices';
import { useDispatch, useSelector } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Types for Venture Ecosystem
interface VentureMetrics {
  ethicalROI: number;
  spiritualAlignment: number;
  communityImpact: number;
  legacyScore: number;
  growthVelocity: number;
}

interface Venture {
  id: string;
  name: string;
  description: string;
  category: string;
  status: 'active' | 'planning' | 'legacy';
  metrics: VentureMetrics;
  branding: {
    logo: string;
    color: string;
  };
  team: {
    size: number;
    roles: string[];
  };
  resources: {
    allocated: number;
    utilized: number;
  };
  timeline: {
    launched: Date;
    milestones: string[];
  };
}

interface EcosystemAnalytics {
  totalVentures: number;
  activeVentures: number;
  crossVentureSynergy: number;
  sharedResourceUtilization: number;
  portfolioHealth: number;
  spiritualImpact: number;
}

export const EcosystemOverviewScreen: React.FC = () => {
  const dispatch = useDispatch();
  const { navigateToVenture, navigateToPortfolio } = useVentureNavigation();
  const { getSacredTiming } = useSpiritualTiming();
  const { validateVentureEthics } = useEthicalValidation();

  // State management
  const [refreshing, setRefreshing] = useState(false);
  const [selectedDimension, setSelectedDimension] = useState<'spiritual' | 'business' | 'technical'>('spiritual');
  const [viewMode, setViewMode] = useState<'orb' | 'grid' | 'map'>('orb');
  const [analyticsTimeframe, setAnalyticsTimeframe] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  // Redux state
  const ventures = useSelector((state: any) => state.venture.ventures);
  const ecosystemAnalytics = useSelector((state: any) => state.venture.ecosystemAnalytics);
  const spiritualAlignment = useSelector((state: any) => state.spiritual.alignmentScore);
  const isLoading = useSelector((state: any) => state.venture.loading);

  // Memoized computations
  const ventureMetrics = useMemo(() => {
    return calculateVentureMetrics(ventures);
  }, [ventures]);

  const synergyOpportunities = useMemo(() => {
    return findSynergyOpportunities(ventures);
  }, [ventures]);

  const spiritualHealthScore = useMemo(() => {
    return calculateSpiritualHealth(ventures, ecosystemAnalytics);
  }, [ventures, ecosystemAnalytics]);

  // Handlers
  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    try {
      await dispatch(ventureSlice.actions.refreshEcosystemData());
      await dispatch(spiritualSlice.actions.updateAlignmentMetrics());
      EthicalToast.show('Ecosystem data refreshed with spiritual alignment', 'success');
    } catch (error) {
      EthicalToast.show('Failed to refresh ecosystem data', 'error');
    } finally {
      setRefreshing(false);
    }
  }, [dispatch]);

  const handleVentureSelect = useCallback(async (venture: Venture) => {
    // Validate spiritual compliance before navigation
    const validation = await validateVentureEthics(venture);
    
    if (validation.isValid) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      navigateToVenture(venture.id, {
        spiritualContext: validation.context,
        ethicalScore: validation.score
      });
    } else {
      EthicalToast.show(validation.message, 'warning');
    }
  }, [navigateToVenture, validateVentureEthics]);

  const handleResourceOptimization = useCallback(() => {
    Alert.alert(
      'Optimize Resources',
      'Apply spiritual AI to optimize resource allocation across all ventures?',
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Optimize',
          onPress: async () => {
            try {
              await dispatch(ventureSlice.actions.optimizeResources());
              EthicalToast.show('Resources optimized with spiritual guidance', 'success');
            } catch (error) {
              EthicalToast.show('Optimization failed', 'error');
            }
          }
        }
      ]
    );
  }, [dispatch]);

  const handleSynergyCreation = useCallback((venture1: Venture, venture2: Venture) => {
    dispatch(ventureSlice.actions.createSynergy({
      venture1: venture1.id,
      venture2: venture2.id,
      type: 'spiritual',
      impact: calculateSynergyImpact(venture1, venture2)
    }));
    EthicalToast.show('Spiritual synergy created between ventures', 'success');
  }, [dispatch]);

  // Render components
  const renderHeader = () => (
    <LinearGradient
      colors={['#1a1a2e', '#16213e', '#0f3460']}
      style={styles.header}
    >
      <View style={styles.headerContent}>
        <Text style={styles.headerTitle}>Venture Ecosystem</Text>
        <Text style={styles.headerSubtitle}>
          {ventures.length} Ventures • {ecosystemAnalytics?.activeVentures || 0} Active
        </Text>
        
        <View style={styles.metricsRow}>
          <ValueBadge 
            value={spiritualHealthScore}
            label="Spiritual Health"
            type="spiritual"
            size="medium"
          />
          <ValueBadge 
            value={ecosystemAnalytics?.portfolioHealth || 0}
            label="Portfolio Health"
            type="business"
            size="medium"
          />
          <ValueBadge 
            value={ecosystemAnalytics?.crossVentureSynergy || 0}
            label="Synergy Score"
            type="technical"
            size="medium"
          />
        </View>
      </View>
    </LinearGradient>
  );

  const renderDimensionSelector = () => (
    <View style={styles.dimensionSelector}>
      {(['spiritual', 'business', 'technical'] as const).map((dimension) => (
        <TouchableOpacity
          key={dimension}
          style={[
            styles.dimensionButton,
            selectedDimension === dimension && styles.dimensionButtonActive
          ]}
          onPress={() => {
            setSelectedDimension(dimension);
            Haptics.selectionAsync();
          }}
        >
          <Ionicons 
            name={getDimensionIcon(dimension)} 
            size={20} 
            color={selectedDimension === dimension ? '#fff' : '#888'} 
          />
          <Text style={[
            styles.dimensionButtonText,
            selectedDimension === dimension && styles.dimensionButtonTextActive
          ]}>
            {dimension.charAt(0).toUpperCase() + dimension.slice(1)}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderViewModeSelector = () => (
    <View style={styles.viewModeSelector}>
      {(['orb', 'grid', 'map'] as const).map((mode) => (
        <TouchableOpacity
          key={mode}
          style={[
            styles.viewModeButton,
            viewMode === mode && styles.viewModeButtonActive
          ]}
          onPress={() => {
            setViewMode(mode);
            Haptics.selectionAsync();
          }}
        >
          <Ionicons 
            name={getViewModeIcon(mode)} 
            size={18} 
            color={viewMode === mode ? '#fff' : '#888'} 
          />
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderVentureOrbs = () => (
    <DimensionTransition type="fade" duration={800}>
      <ScrollView 
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.orbContainer}
      >
        {ventures.map((venture: Venture, index: number) => (
          <VentureOrb
            key={venture.id}
            venture={venture}
            dimension={selectedDimension}
            index={index}
            onPress={() => handleVentureSelect(venture)}
            style={styles.ventureOrb}
          />
        ))}
      </ScrollView>
    </DimensionTransition>
  );

  const renderEcosystemMap = () => (
    <EcosystemMap
      ventures={ventures}
      synergies={synergyOpportunities}
      dimension={selectedDimension}
      onVentureSelect={handleVentureSelect}
      onSynergyCreate={handleSynergyCreation}
      style={styles.ecosystemMap}
    />
  );

  const renderAnalyticsPanel = () => (
    <View style={styles.analyticsPanel}>
      <Text style={styles.analyticsTitle}>Spiritual Analytics</Text>
      
      <View style={styles.analyticsGrid}>
        <View style={styles.analyticsCard}>
          <Text style={styles.analyticsValue}>
            {ventureMetrics.totalEthicalROI}%
          </Text>
          <Text style={styles.analyticsLabel}>Ethical ROI</Text>
        </View>
        
        <View style={styles.analyticsCard}>
          <Text style={styles.analyticsValue}>
            {ventureMetrics.averageSpiritualAlignment}%
          </Text>
          <Text style={styles.analyticsLabel}>Spiritual Alignment</Text>
        </View>
        
        <View style={styles.analyticsCard}>
          <Text style={styles.analyticsValue}>
            {ventureMetrics.legacyImpact}
          </Text>
          <Text style={styles.analyticsLabel}>Legacy Impact</Text>
        </View>
        
        <View style={styles.analyticsCard}>
          <Text style={styles.analyticsValue}>
            {synergyOpportunities.length}
          </Text>
          <Text style={styles.analyticsLabel}>Synergy Opportunities</Text>
        </View>
      </View>
    </View>
  );

  const renderActionButtons = () => (
    <View style={styles.actionButtons}>
      <TouchableOpacity 
        style={styles.actionButton}
        onPress={handleResourceOptimization}
      >
        <Ionicons name="leaf" size={20} color="#fff" />
        <Text style={styles.actionButtonText}>Optimize Resources</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.actionButton}
        onPress={() => navigateToPortfolio()}
      >
        <Ionicons name="stats-chart" size={20} color="#fff" />
        <Text style={styles.actionButtonText}>Portfolio Analytics</Text>
      </TouchableOpacity>
    </View>
  );

  if (isLoading && !refreshing) {
    return <SpiritualLoading message="Connecting to Venture Ecosystem..." />;
  }

  return (
    <View style={styles.container}>
      {renderHeader()}
      
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#0f3460', '#16213e', '#1a1a2e']}
            tintColor="#0f3460"
          />
        }
        showsVerticalScrollIndicator={false}
      >
        {renderDimensionSelector()}
        {renderViewModeSelector()}
        
        <View style={styles.contentSection}>
          {viewMode === 'map' ? renderEcosystemMap() : renderVentureOrbs()}
        </View>
        
        {renderAnalyticsPanel()}
        {renderActionButtons()}
        
        {/* Spiritual Timing Indicator */}
        <View style={styles.timingIndicator}>
          <Text style={styles.timingText}>
            Sacred Timing: {getSacredTiming()}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

// Helper functions
const calculateVentureMetrics = (ventures: Venture[]) => {
  const totalEthicalROI = ventures.reduce((sum, venture) => 
    sum + venture.metrics.ethicalROI, 0) / ventures.length;
  
  const averageSpiritualAlignment = ventures.reduce((sum, venture) => 
    sum + venture.metrics.spiritualAlignment, 0) / ventures.length;
  
  const legacyImpact = ventures.reduce((sum, venture) => 
    sum + venture.metrics.legacyScore, 0);
  
  return {
    totalEthicalROI: Math.round(totalEthicalROI),
    averageSpiritualAlignment: Math.round(averageSpiritualAlignment),
    legacyImpact: Math.round(legacyImpact)
  };
};

const findSynergyOpportunities = (ventures: Venture[]) => {
  const opportunities = [];
  
  for (let i = 0; i < ventures.length; i++) {
    for (let j = i + 1; j < ventures.length; j++) {
      const synergyScore = calculateSynergyImpact(ventures[i], ventures[j]);
      if (synergyScore > 70) {
        opportunities.push({
          venture1: ventures[i],
          venture2: ventures[j],
          score: synergyScore,
          type: 'spiritual'
        });
      }
    }
  }
  
  return opportunities.sort((a, b) => b.score - a.score);
};

const calculateSynergyImpact = (venture1: Venture, venture2: Venture) => {
  const spiritualAlignment = (venture1.metrics.spiritualAlignment + venture2.metrics.spiritualAlignment) / 2;
  const resourceComplement = Math.abs(venture1.resources.utilized - venture2.resources.utilized);
  const categorySynergy = venture1.category === venture2.category ? 80 : 40;
  
  return (spiritualAlignment * 0.4) + (resourceComplement * 0.3) + (categorySynergy * 0.3);
};

const calculateSpiritualHealth = (ventures: Venture[], analytics: EcosystemAnalytics) => {
  if (!analytics) return 0;
  
  const spiritualScores = ventures.map(v => v.metrics.spiritualAlignment);
  const averageSpiritual = spiritualScores.reduce((a, b) => a + b, 0) / spiritualScores.length;
  const synergyBonus = analytics.crossVentureSynergy * 0.1;
  
  return Math.min(100, averageSpiritual + synergyBonus);
};

const getDimensionIcon = (dimension: string) => {
  switch (dimension) {
    case 'spiritual': return 'heart';
    case 'business': return 'trending-up';
    case 'technical': return 'code-slash';
    default: return 'cube';
  }
};

const getViewModeIcon = (mode: string) => {
  switch (mode) {
    case 'orb': return 'planet';
    case 'grid': return 'grid';
    case 'map': return 'map';
    default: return 'list';
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    fontFamily: 'Inter-Bold',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#888888',
    marginBottom: 20,
    fontFamily: 'Inter-Regular',
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 10,
  },
  dimensionSelector: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: '#111111',
    marginHorizontal: 20,
    borderRadius: 16,
    marginTop: 20,
  },
  dimensionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    gap: 8,
  },
  dimensionButtonActive: {
    backgroundColor: '#0f3460',
  },
  dimensionButtonText: {
    fontSize: 14,
    color: '#888888',
    fontWeight: '600',
    fontFamily: 'Inter-SemiBold',
  },
  dimensionButtonTextActive: {
    color: '#ffffff',
  },
  viewModeSelector: {
    flexDirection: 'row',
    justifyContent: 'center',
    padding: 10,
    marginTop: 10,
  },
  viewModeButton: {
    padding: 12,
    marginHorizontal: 8,
    borderRadius: 10,
    backgroundColor: '#111111',
  },
  viewModeButtonActive: {
    backgroundColor: '#0f3460',
  },
  contentSection: {
    minHeight: 300,
    marginVertical: 20,
  },
  orbContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  ventureOrb: {
    marginHorizontal: 10,
  },
  ecosystemMap: {
    height: 400,
    marginHorizontal: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  analyticsPanel: {
    backgroundColor: '#111111',
    margin: 20,
    padding: 20,
    borderRadius: 16,
  },
  analyticsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
    fontFamily: 'Inter-Bold',
  },
  analyticsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  analyticsCard: {
    width: '48%',
    backgroundColor: '#1a1a1a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  analyticsValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    fontFamily: 'Inter-Bold',
  },
  analyticsLabel: {
    fontSize: 12,
    color: '#888888',
    marginTop: 4,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0f3460',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    gap: 8,
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Inter-SemiBold',
  },
  timingIndicator: {
    alignItems: 'center',
    padding: 16,
    marginBottom: 40,
  },
  timingText: {
    fontSize: 12,
    color: '#666666',
    fontFamily: 'Inter-Regular',
    fontStyle: 'italic',
  },
});

export default EcosystemOverviewScreen;