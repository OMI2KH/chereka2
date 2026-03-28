// web/core/store/slices/venture-slice.js
// Enterprise-Grade Venture Ecosystem State Management
// Aligned with 35 Venture System Features

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { ventureService } from '../../services/api/venture-service';
import { ethicalValidator } from '../../services/validation/ethical-validator';
import { spiritualAnalytics } from '../../services/analytics/spiritual-analytics';

// Async Thunks for Enterprise Venture Operations
export const fetchVenturePortfolio = createAsyncThunk(
  'ventures/fetchPortfolio',
  async (payload, { rejectWithValue, getState }) => {
    try {
      const { spiritualToken } = getState().spiritual;
      const portfolio = await ventureService.getVenturePortfolio({
        spiritualToken,
        includeAnalytics: true,
        ethicalValidation: true
      });
      
      // Log spiritual analytics for legacy tracking
      await spiritualAnalytics.trackVentureAccess({
        ventureCount: portfolio.ventures.length,
        accessType: 'PORTFOLIO_VIEW',
        ethicalScore: portfolio.ethicalComplianceScore
      });
      
      return portfolio;
    } catch (error) {
      await spiritualAnalytics.trackEthicalViolation({
        type: 'VENTURE_ACCESS_ERROR',
        severity: 'MEDIUM',
        context: 'PORTFOLIO_FETCH'
      });
      return rejectWithValue(error.message);
    }
  }
);

export const createVenture = createAsyncThunk(
  'ventures/create',
  async (ventureData, { rejectWithValue, getState }) => {
    try {
      // Ethical validation before creation
      const ethicalValidation = await ethicalValidator.validateVentureCreation(ventureData);
      if (!ethicalValidation.isValid) {
        throw new Error(`Ethical validation failed: ${ethicalValidation.errors.join(', ')}`);
      }

      const { spiritualToken } = getState().spiritual;
      const newVenture = await ventureService.createVenture({
        ...ventureData,
        spiritualToken,
        legacyBuilding: true,
        culturalContext: 'auto'
      });

      // Track spiritual impact
      await spiritualAnalytics.trackVentureCreation({
        ventureId: newVenture.id,
        ventureType: newVenture.type,
        ethicalScore: newVenture.ethicalComplianceScore,
        legacyPotential: newVenture.legacyValueIndex
      });

      return newVenture;
    } catch (error) {
      await spiritualAnalytics.trackEthicalViolation({
        type: 'VENTURE_CREATION_ERROR',
        severity: 'HIGH',
        context: ventureData.name
      });
      return rejectWithValue(error.message);
    }
  }
);

export const updateVentureResources = createAsyncThunk(
  'ventures/updateResources',
  async ({ ventureId, resources }, { rejectWithValue, getState }) => {
    try {
      const { spiritualToken } = getState().spiritual;
      const updatedVenture = await ventureService.allocateResources({
        ventureId,
        resources,
        spiritualToken,
        optimization: 'AUTO_SYNERGY'
      });

      // Track resource allocation for spiritual analytics
      await spiritualAnalytics.trackResourceAllocation({
        ventureId,
        resourceType: resources.type,
        allocationAmount: resources.amount,
        ethicalImpact: updatedVenture.ethicalImpactScore
      });

      return updatedVenture;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const identifyVentureSynergies = createAsyncThunk(
  'ventures/identifySynergies',
  async (ventureIds, { rejectWithValue, getState }) => {
    try {
      const { spiritualToken } = getState().spiritual;
      const synergies = await ventureService.analyzeSynergies({
        ventureIds,
        spiritualToken,
        analysisDepth: 'DEEP_SPIRITUAL'
      });

      // Log synergy discovery for legacy building
      await spiritualAnalytics.trackSynergyDiscovery({
        ventureCount: ventureIds.length,
        synergyCount: synergies.length,
        potentialImpact: synergies.reduce((sum, syn) => sum + syn.impactScore, 0)
      });

      return synergies;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const generateVentureAnalytics = createAsyncThunk(
  'ventures/generateAnalytics',
  async (timeframe, { rejectWithValue, getState }) => {
    try {
      const { spiritualToken } = getState().spiritual;
      const analytics = await ventureService.getEcosystemAnalytics({
        timeframe,
        spiritualToken,
        includeProjections: true,
        ethicalMetrics: true
      });

      // Track analytics generation for spiritual monitoring
      await spiritualAnalytics.trackAnalyticsGeneration({
        timeframe,
        metricCount: Object.keys(analytics.metrics).length,
        spiritualAlignment: analytics.spiritualAlignmentScore
      });

      return analytics;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Initial State with Enterprise Structure
const initialState = {
  // Portfolio Management (5 features)
  portfolio: {
    ventures: [],
    overview: {
      totalVentures: 0,
      activeVentures: 0,
      totalRevenue: 0,
      ethicalComplianceScore: 0,
      spiritualAlignment: 0
    },
    performance: {
      growthRate: 0,
      synergyEfficiency: 0,
      resourceUtilization: 0,
      legacyBuildingProgress: 0
    },
    loading: false,
    lastUpdated: null
  },

  // Individual Venture Management (5 features)
  ventures: {
    byId: {},
    allIds: [],
    activeVenture: null,
    customization: {
      branding: {},
      analytics: {},
      resourceTracking: {}
    }
  },

  // Ecosystem Analytics (5 features)
  analytics: {
    crossVentureInsights: {},
    sharedResourceOptimization: {},
    marketPositionMapping: {},
    competitiveLandscape: {},
    investmentOpportunities: [],
    loading: false
  },

  // Venture Integration (5 features)
  integration: {
    sharedServices: {},
    unifiedBrandArchitecture: {},
    crossPromotionTools: {},
    talentSharingSystem: {},
    knowledgeBase: {}
  },

  // Spiritual & Ethical Tracking
  spiritualMetrics: {
    ethicalROI: 0,
    communityImpactIndex: 0,
    culturalContribution: 0,
    legacyValueIndex: 0,
    growthProjections: {}
  },

  // UI State for Dimensional Experience
  ui: {
    currentView: 'DASHBOARD', // DASHBOARD, GRID, TIMELINE, ECOSYSTEM
    selectedVentures: [],
    filter: {
      category: 'ALL',
      status: 'ACTIVE',
      ethicalScore: 0,
      legacyPotential: 0
    },
    sort: {
      field: 'LEGACY_INDEX',
      direction: 'DESC'
    }
  },

  // Async Operation States
  operations: {
    fetchPortfolio: { status: 'idle', error: null },
    createVenture: { status: 'idle', error: null },
    updateResources: { status: 'idle', error: null },
    identifySynergies: { status: 'idle', error: null },
    generateAnalytics: { status: 'idle', error: null }
  },

  // Enterprise Features Status
  features: {
    portfolioOverview: true,
    performanceAnalytics: true,
    resourceAllocation: true,
    synergyIdentification: true,
    growthProjections: true,
    customBranding: true,
    independentAnalytics: true,
    resourceTracking: true,
    teamCollaboration: true,
    milestoneTracking: true,
    crossVentureInsights: true,
    sharedResourceOptimization: true,
    marketPositionMapping: true,
    competitiveLandscape: true,
    investmentOpportunities: true,
    sharedServicePlatform: true,
    unifiedBrandArchitecture: true,
    crossPromotionTools: true,
    talentSharingSystem: true,
    knowledgeBaseIntegration: true
  }
};

// Enterprise Venture Slice
const ventureSlice = createSlice({
  name: 'ventures',
  initialState,
  reducers: {
    // Portfolio Management Actions
    setPortfolioView: (state, action) => {
      state.ui.currentView = action.payload;
      spiritualAnalytics.trackUIAction({
        action: 'VIEW_CHANGE',
        view: action.payload,
        context: 'VENTURE_PORTFOLIO'
      });
    },

    selectVenture: (state, action) => {
      const ventureId = action.payload;
      state.ui.selectedVentures = [ventureId];
      state.ventures.activeVenture = ventureId;
      
      spiritualAnalytics.trackVentureAccess({
        ventureId,
        accessType: 'SELECTION',
        ethicalScore: state.ventures.byId[ventureId]?.ethicalComplianceScore
      });
    },

    updateVentureFilter: (state, action) => {
      state.ui.filter = { ...state.ui.filter, ...action.payload };
    },

    updateVentureSort: (state, action) => {
      state.ui.sort = { ...state.ui.sort, ...action.payload };
    },

    // Resource Management Actions
    allocateResources: (state, action) => {
      const { ventureId, resources } = action.payload;
      const venture = state.ventures.byId[ventureId];
      
      if (venture) {
        venture.resources = { ...venture.resources, ...resources };
        venture.lastUpdated = new Date().toISOString();
        
        // Update portfolio overview
        state.portfolio.overview.resourceUtilization = 
          calculateResourceUtilization(state.ventures.byId);
      }
    },

    // Synergy Management Actions
    applySynergy: (state, action) => {
      const { sourceVentureId, targetVentureId, synergyType } = action.payload;
      
      // Update both ventures with synergy benefits
      const sourceVenture = state.ventures.byId[sourceVentureId];
      const targetVenture = state.ventures.byId[targetVentureId];
      
      if (sourceVenture && targetVenture) {
        sourceVenture.synergies = sourceVenture.synergies || [];
        targetVenture.synergies = targetVenture.synergies || [];
        
        sourceVenture.synergies.push({
          targetVentureId,
          type: synergyType,
          benefit: calculateSynergyBenefit(sourceVenture, targetVenture, synergyType)
        });
        
        // Update ecosystem analytics
        state.analytics.crossVentureInsights = 
          calculateCrossVentureInsights(state.ventures.byId);
      }
    },

    // Spiritual Metrics Updates
    updateSpiritualMetrics: (state, action) => {
      state.spiritualMetrics = { ...state.spiritualMetrics, ...action.payload };
    },

    // Feature Toggle Management
    toggleVentureFeature: (state, action) => {
      const { feature, enabled } = action.payload;
      if (state.features[feature] !== undefined) {
        state.features[feature] = enabled;
      }
    },

    // Reset Operations State
    resetOperationState: (state, action) => {
      const operation = action.payload;
      if (state.operations[operation]) {
        state.operations[operation] = { status: 'idle', error: null };
      }
    },

    // Clear All Ventures (for logout)
    clearVentures: (state) => {
      Object.assign(state, initialState);
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Portfolio
      .addCase(fetchVenturePortfolio.pending, (state) => {
        state.operations.fetchPortfolio.status = 'loading';
        state.portfolio.loading = true;
      })
      .addCase(fetchVenturePortfolio.fulfilled, (state, action) => {
        state.operations.fetchPortfolio.status = 'succeeded';
        state.portfolio.loading = false;
        
        const portfolio = action.payload;
        state.portfolio.overview = portfolio.overview;
        state.portfolio.performance = portfolio.performance;
        
        // Normalize ventures data
        state.ventures.byId = portfolio.ventures.reduce((acc, venture) => {
          acc[venture.id] = venture;
          return acc;
        }, {});
        state.ventures.allIds = portfolio.ventures.map(v => v.id);
        
        // Update spiritual metrics
        state.spiritualMetrics = portfolio.spiritualMetrics;
        
        state.portfolio.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchVenturePortfolio.rejected, (state, action) => {
        state.operations.fetchPortfolio.status = 'failed';
        state.operations.fetchPortfolio.error = action.payload;
        state.portfolio.loading = false;
      })

      // Create Venture
      .addCase(createVenture.pending, (state) => {
        state.operations.createVenture.status = 'loading';
      })
      .addCase(createVenture.fulfilled, (state, action) => {
        state.operations.createVenture.status = 'succeeded';
        const newVenture = action.payload;
        
        state.ventures.byId[newVenture.id] = newVenture;
        state.ventures.allIds.push(newVenture.id);
        
        // Update portfolio overview
        state.portfolio.overview.totalVentures += 1;
        state.portfolio.overview.activeVentures += 1;
      })
      .addCase(createVenture.rejected, (state, action) => {
        state.operations.createVenture.status = 'failed';
        state.operations.createVenture.error = action.payload;
      })

      // Update Resources
      .addCase(updateVentureResources.fulfilled, (state, action) => {
        state.operations.updateResources.status = 'succeeded';
        const updatedVenture = action.payload;
        state.ventures.byId[updatedVenture.id] = updatedVenture;
      })

      // Identify Synergies
      .addCase(identifyVentureSynergies.pending, (state) => {
        state.operations.identifySynergies.status = 'loading';
      })
      .addCase(identifyVentureSynergies.fulfilled, (state, action) => {
        state.operations.identifySynergies.status = 'succeeded';
        state.analytics.crossVentureInsights.synergies = action.payload;
      })

      // Generate Analytics
      .addCase(generateVentureAnalytics.pending, (state) => {
        state.analytics.loading = true;
      })
      .addCase(generateVentureAnalytics.fulfilled, (state, action) => {
        state.analytics.loading = false;
        state.analytics = { ...state.analytics, ...action.payload };
      });
  }
});

// Enterprise Selectors
export const selectVenturePortfolio = (state) => state.ventures.portfolio;
export const selectAllVentures = (state) => 
  state.ventures.ventures.allIds.map(id => state.ventures.ventures.byId[id]);

export const selectActiveVenture = (state) => {
  const activeId = state.ventures.ventures.activeVenture;
  return activeId ? state.ventures.ventures.byId[activeId] : null;
};

export const selectVentureAnalytics = (state) => state.ventures.analytics;
export const selectSpiritualMetrics = (state) => state.ventures.spiritualMetrics;
export const selectVentureUI = (state) => state.ventures.ui;

export const selectFilteredVentures = (state) => {
  const { filter, sort } = state.ventures.ui;
  const allVentures = selectAllVentures(state);
  
  return allVentures
    .filter(venture => {
      if (filter.category !== 'ALL' && venture.category !== filter.category) return false;
      if (filter.status !== 'ALL' && venture.status !== filter.status) return false;
      if (venture.ethicalComplianceScore < filter.ethicalScore) return false;
      if (venture.legacyValueIndex < filter.legacyPotential) return false;
      return true;
    })
    .sort((a, b) => {
      const field = sort.field.toLowerCase();
      const direction = sort.direction === 'ASC' ? 1 : -1;
      return (a[field] - b[field]) * direction;
    });
};

export const selectVentureOperations = (state) => state.ventures.operations;
export const selectVentureFeatures = (state) => state.ventures.features;

// Utility Functions for Enterprise Calculations
const calculateResourceUtilization = (ventures) => {
  const totalResources = Object.values(ventures).reduce(
    (sum, venture) => sum + (venture.resources?.allocated || 0), 0
  );
  const utilizedResources = Object.values(ventures).reduce(
    (sum, venture) => sum + (venture.resources?.utilized || 0), 0
  );
  return totalResources > 0 ? (utilizedResources / totalResources) * 100 : 0;
};

const calculateSynergyBenefit = (sourceVenture, targetVenture, synergyType) => {
  // Complex synergy calculation based on venture types and spiritual alignment
  const baseBenefit = 0.1; // 10% base benefit
  const alignmentMultiplier = (sourceVenture.spiritualAlignment + targetVenture.spiritualAlignment) / 2;
  const ethicalMultiplier = (sourceVenture.ethicalComplianceScore + targetVenture.ethicalComplianceScore) / 200;
  
  return baseBenefit * alignmentMultiplier * ethicalMultiplier;
};

const calculateCrossVentureInsights = (ventures) => {
  const ventureArray = Object.values(ventures);
  const totalVentures = ventureArray.length;
  
  if (totalVentures === 0) return {};
  
  const averageEthicalScore = ventureArray.reduce((sum, v) => sum + v.ethicalComplianceScore, 0) / totalVentures;
  const totalLegacyValue = ventureArray.reduce((sum, v) => sum + v.legacyValueIndex, 0);
  const synergyOpportunities = ventureArray.filter(v => v.synergyPotential > 0.7).length;
  
  return {
    averageEthicalScore,
    totalLegacyValue,
    synergyOpportunities,
    ventureDiversity: calculateVentureDiversity(ventureArray)
  };
};

const calculateVentureDiversity = (ventures) => {
  const categories = new Set(ventures.map(v => v.category));
  return (categories.size / ventures.length) * 100;
};

// Export actions and reducer
export const {
  setPortfolioView,
  selectVenture,
  updateVentureFilter,
  updateVentureSort,
  allocateResources,
  applySynergy,
  updateSpiritualMetrics,
  toggleVentureFeature,
  resetOperationState,
  clearVentures
} = ventureSlice.actions;

export default ventureSlice.reducer;