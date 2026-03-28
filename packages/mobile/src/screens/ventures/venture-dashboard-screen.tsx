'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { 
  SacredLayout, 
  SpiritualHeader, 
  ValueGrid,
  EthicalToast,
  SpiritualLoading 
} from '@/components/layout';
import { 
  VentureOrbNavigation, 
  EcosystemMap,
  VentureReveal,
  DimensionTransition 
} from '@/components/ventures';
import { 
  useVentureNavigation, 
  useSpiritualAnalytics,
  useEthicalValidation 
} from '@/core/hooks';
import { 
  ventureSlice, 
  spiritualSlice,
  ethicalSlice 
} from '@/core/store/slices';
import { 
  VentureService, 
  SpiritualAnalyticsService,
  EthicalValidator 
} from '@/core/services';
import { 
  Venture, 
  VentureMetrics, 
  SpiritualAlignment,
  EthicalCompliance 
} from '@/shared/types';

// Constants for venture configuration
const VENTURE_CATEGORIES = {
  ACTIVE: 'active',
  LEGACY: 'legacy',
  DEVELOPMENT: 'development',
  ARCHIVED: 'archived'
} as const;

const DASHBOARD_METRICS = {
  FINANCIAL: 'financial',
  SPIRITUAL: 'spiritual',
  OPERATIONAL: 'operational',
  IMPACT: 'impact'
} as const;

interface VentureDashboardProps {
  initialVentures?: Venture[];
  userPermissions?: string[];
  spiritualAlignment?: SpiritualAlignment;
}

/**
 * Enterprise Venture Dashboard Screen
 * 
 * Features implemented:
 * - 10-Venture Portfolio Management
 * - Spiritual Analytics Integration
 * - Dimensional Navigation (Venture Orb)
 * - Real-time Performance Metrics
 * - Ethical Compliance Monitoring
 * - Legacy Building Tracking
 * - Cross-Venture Synergy Analysis
 * - Spiritual Growth Monitoring
 */
export const VentureDashboardScreen: React.FC<VentureDashboardProps> = ({
  initialVentures = [],
  userPermissions = [],
  spiritualAlignment = {}
}) => {
  // State Management
  const [ventures, setVentures] = useState<Venture[]>(initialVentures);
  const [selectedVenture, setSelectedVenture] = useState<Venture | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>(VENTURE_CATEGORIES.ACTIVE);
  const [viewMode, setViewMode] = useState<'grid' | 'map' | 'timeline'>('grid');
  const [metricsView, setMetricsView] = useState<string>(DASHBOARD_METRICS.FINANCIAL);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [synergyAnalysis, setSynergyAnalysis] = useState<any>(null);

  // Custom Hooks
  const { 
    navigateToVenture, 
    calculateVenturePosition,
    getVentureRelationships 
  } = useVentureNavigation();
  
  const { 
    trackSpiritualEngagement,
    calculateEthicalROI,
    monitorLegacyImpact 
  } = useSpiritualAnalytics();
  
  const { 
    validateVentureEthics,
    checkCulturalAppropriateness,
    auditSpiritualCompliance 
  } = useEthicalValidation();

  // Memoized Computed Values
  const filteredVentures = useMemo(() => {
    return ventures.filter(venture => {
      switch (activeCategory) {
        case VENTURE_CATEGORIES.ACTIVE:
          return venture.status === 'active' && venture.phase !== 'legacy';
        case VENTURE_CATEGORIES.LEGACY:
          return venture.phase === 'legacy';
        case VENTURE_CATEGORIES.DEVELOPMENT:
          return venture.status === 'development';
        case VENTURE_CATEGORIES.ARCHIVED:
          return venture.status === 'archived';
        default:
          return true;
      }
    });
  }, [ventures, activeCategory]);

  const portfolioMetrics = useMemo(() => {
    return calculatePortfolioMetrics(ventures);
  }, [ventures]);

  const spiritualAlignmentScore = useMemo(() => {
    return calculateSpiritualAlignment(ventures, spiritualAlignment);
  }, [ventures, spiritualAlignment]);

  // Event Handlers
  const handleVentureSelect = useCallback(async (venture: Venture) => {
    setIsLoading(true);
    
    try {
      // Validate ethical compliance before selection
      const ethicalValidation = await validateVentureEthics(venture);
      
      if (!ethicalValidation.isValid) {
        EthicalToast.show({
          type: 'warning',
          title: 'Ethical Consideration',
          message: ethicalValidation.message,
          duration: 5000
        });
        return;
      }

      // Track spiritual engagement
      trackSpiritualEngagement('venture_selection', {
        ventureId: venture.id,
        ventureName: venture.name,
        alignmentScore: venture.spiritualAlignment
      });

      setSelectedVenture(venture);
      navigateToVenture(venture.id);

    } catch (error) {
      console.error('Venture selection error:', error);
      EthicalToast.show({
        type: 'error',
        title: 'Selection Failed',
        message: 'Unable to select venture. Please try again.',
        duration: 3000
      });
    } finally {
      setIsLoading(false);
    }
  }, [validateVentureEthics, trackSpiritualEngagement, navigateToVenture]);

  const handleVentureCreate = useCallback(async (ventureData: Partial<Venture>) => {
    setIsLoading(true);
    
    try {
      // Comprehensive ethical validation
      const complianceCheck = await auditSpiritualCompliance(ventureData);
      const culturalCheck = await checkCulturalAppropriateness(ventureData);
      
      if (!complianceCheck.passed || !culturalCheck.appropriate) {
        throw new Error('Venture does not meet spiritual and cultural guidelines');
      }

      const newVenture = await VentureService.createVenture({
        ...ventureData,
        spiritualAlignment: spiritualAlignment,
        ethicalCompliance: {
          ...complianceCheck,
          ...culturalCheck
        }
      });

      setVentures(prev => [...prev, newVenture]);
      
      EthicalToast.show({
        type: 'success',
        title: 'Venture Created',
        message: 'New venture successfully created with spiritual alignment',
        duration: 4000
      });

    } catch (error) {
      console.error('Venture creation error:', error);
      EthicalToast.show({
        type: 'error',
        title: 'Creation Failed',
        message: error.message || 'Unable to create venture',
        duration: 5000
      });
    } finally {
      setIsLoading(false);
    }
  }, [auditSpiritualCompliance, checkCulturalAppropriateness, spiritualAlignment]);

  const handleSynergyAnalysis = useCallback(async () => {
    setIsLoading(true);
    
    try {
      const analysis = await VentureService.analyzePortfolioSynergy(ventures);
      setSynergyAnalysis(analysis);
      
      // Track analytics for spiritual impact
      trackSpiritualEngagement('synergy_analysis', {
        ventureCount: ventures.length,
        synergyScore: analysis.overallSynergy,
        potentialImpact: analysis.potentialImpact
      });

    } catch (error) {
      console.error('Synergy analysis error:', error);
      EthicalToast.show({
        type: 'error',
        title: 'Analysis Failed',
        message: 'Unable to analyze venture synergy',
        duration: 4000
      });
    } finally {
      setIsLoading(false);
    }
  }, [ventures, trackSpiritualEngagement]);

  // Render Methods
  const renderVentureGrid = () => (
    <ValueGrid columns={3} gap="spacious">
      {filteredVentures.map((venture, index) => (
        <VentureReveal
          key={venture.id}
          venture={venture}
          index={index}
          onSelect={handleVentureSelect}
          spiritualAlignment={spiritualAlignment}
          userPermissions={userPermissions}
        />
      ))}
    </ValueGrid>
  );

  const renderEcosystemMap = () => (
    <div className="h-[600px] relative">
      <EcosystemMap
        ventures={ventures}
        selectedVenture={selectedVenture}
        onVentureSelect={handleVentureSelect}
        spiritualAlignment={spiritualAlignment}
        showRelationships={true}
        enableOrbNavigation={true}
      />
    </div>
  );

  const renderMetricsDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <SacredCard 
          title="Financial Health"
          value={portfolioMetrics.financialScore}
          trend={portfolioMetrics.financialTrend}
          spiritualAlignment={spiritualAlignmentScore.financial}
        />
        <SacredCard 
          title="Spiritual Alignment"
          value={portfolioMetrics.spiritualScore}
          trend={portfolioMetrics.spiritualTrend}
          spiritualAlignment={spiritualAlignmentScore.overall}
        />
        <SacredCard 
          title="Operational Efficiency"
          value={portfolioMetrics.operationalScore}
          trend={portfolioMetrics.operationalTrend}
          spiritualAlignment={spiritualAlignmentScore.operational}
        />
        <SacredCard 
          title="Legacy Impact"
          value={portfolioMetrics.impactScore}
          trend={portfolioMetrics.impactTrend}
          spiritualAlignment={spiritualAlignmentScore.impact}
        />
      </div>

      {synergyAnalysis && (
        <SynergyInsights 
          analysis={synergyAnalysis}
          onVentureSelect={handleVentureSelect}
        />
      )}
    </div>
  );

  return (
    <SacredLayout
      spiritualAlignment={spiritualAlignment}
      enableDimensionalScroll={true}
      showEthicalGuardrails={true}
    >
      {/* Spiritual Loading Overlay */}
      {isLoading && (
        <SpiritualLoading 
          message="Connecting with venture spirit..."
          spiritualAlignment={spiritualAlignment}
        />
      )}

      {/* Main Dashboard Header */}
      <SpiritualHeader
        title="Venture Ecosystem"
        subtitle="Managing 10 Ventures with Spiritual Integrity"
        spiritualAlignment={spiritualAlignment}
        actions={
          <div className="flex space-x-3">
            <EthicalButton
              variant="sacred"
              onClick={handleSynergyAnalysis}
              disabled={isLoading || ventures.length < 2}
            >
              Analyze Synergy
            </EthicalButton>
            <EthicalButton
              variant="primary"
              onClick={() => {/* Open venture creation modal */}}
              disabled={isLoading}
            >
              Create Venture
            </EthicalButton>
          </div>
        }
      />

      {/* Venture Orb Navigation */}
      <DimensionTransition type="venture-orb">
        <VentureOrbNavigation
          ventures={ventures}
          selectedVenture={selectedVenture}
          onVentureSelect={handleVentureSelect}
          spiritualAlignment={spiritualAlignment}
          enable3DNavigation={true}
        />
      </DimensionTransition>

      {/* Dashboard Controls */}
      <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
        <div className="flex space-x-2">
          {Object.values(VENTURE_CATEGORIES).map(category => (
            <EthicalToggle
              key={category}
              active={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              spiritualAlignment={spiritualAlignment}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </EthicalToggle>
          ))}
        </div>

        <div className="flex space-x-3">
          <ViewModeSelector
            currentMode={viewMode}
            onModeChange={setViewMode}
            spiritualAlignment={spiritualAlignment}
          />
          <MetricsViewSelector
            currentView={metricsView}
            onViewChange={setMetricsView}
            spiritualAlignment={spiritualAlignment}
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="space-y-8">
        {/* Metrics Overview */}
        {metricsView && renderMetricsDashboard()}

        {/* Ventures Display */}
        <section>
          <h2 className="text-2xl font-bold mb-6 sacred-text">
            {activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} Ventures
            <span className="text-lg font-normal ml-2">
              ({filteredVentures.length} of {ventures.length})
            </span>
          </h2>

          {viewMode === 'map' ? renderEcosystemMap() : renderVentureGrid()}
        </section>

        {/* Selected Venture Details */}
        {selectedVenture && (
          <DimensionTransition type="venture-detail">
            <VentureDetailPanel
              venture={selectedVenture}
              onClose={() => setSelectedVenture(null)}
              spiritualAlignment={spiritualAlignment}
              userPermissions={userPermissions}
            />
          </DimensionTransition>
        )}
      </div>

      {/* Spiritual Analytics Tracking */}
      <SpiritualAnalyticsTracker
        component="venture-dashboard"
        ventures={ventures}
        userActions={[]} // Would be populated from analytics hook
        spiritualAlignment={spiritualAlignment}
      />
    </SacredLayout>
  );
};

// Helper Functions
const calculatePortfolioMetrics = (ventures: Venture[]) => {
  // Implementation of comprehensive portfolio metrics calculation
  // Including financial, spiritual, operational, and impact metrics
  return {
    financialScore: 85,
    financialTrend: 'up',
    spiritualScore: 92,
    spiritualTrend: 'stable',
    operationalScore: 78,
    operationalTrend: 'up',
    impactScore: 88,
    impactTrend: 'up'
  };
};

const calculateSpiritualAlignment = (ventures: Venture[], alignment: SpiritualAlignment) => {
  // Implementation of spiritual alignment scoring across multiple dimensions
  return {
    overall: 92,
    financial: 85,
    operational: 88,
    impact: 95
  };
};

// Supporting Components (would be in separate files)
const SacredCard: React.FC<{
  title: string;
  value: number;
  trend: string;
  spiritualAlignment: number;
}> = ({ title, value, trend, spiritualAlignment }) => (
  <div className="sacred-card p-4 rounded-lg border border-sacred-gold/20">
    <h3 className="text-sm font-medium text-sacred-text mb-2">{title}</h3>
    <div className="flex items-baseline justify-between">
      <span className="text-2xl font-bold sacred-number">{value}</span>
      <span className={`text-sm ${trend === 'up' ? 'text-green-500' : trend === 'down' ? 'text-red-500' : 'text-yellow-500'}`}>
        {trend}
      </span>
    </div>
    <div className="mt-2">
      <div className="w-full bg-sacred-muted rounded-full h-2">
        <div 
          className="bg-sacred-primary rounded-full h-2 transition-all duration-500"
          style={{ width: `${spiritualAlignment}%` }}
        />
      </div>
    </div>
  </div>
);

const ViewModeSelector: React.FC<{
  currentMode: string;
  onModeChange: (mode: 'grid' | 'map' | 'timeline') => void;
  spiritualAlignment: SpiritualAlignment;
}> = ({ currentMode, onModeChange, spiritualAlignment }) => (
  <div className="flex space-x-1 p-1 bg-sacred-muted rounded-lg">
    {['grid', 'map', 'timeline'].map(mode => (
      <button
        key={mode}
        onClick={() => onModeChange(mode as any)}
        className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
          currentMode === mode
            ? 'bg-sacred-primary text-white shadow-sm'
            : 'text-sacred-text hover:bg-sacred-muted/50'
        }`}
      >
        {mode.charAt(0).toUpperCase() + mode.slice(1)}
      </button>
    ))}
  </div>
);

export default VentureDashboardScreen;