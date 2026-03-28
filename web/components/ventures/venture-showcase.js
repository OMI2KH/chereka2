// web/components/ventures/venture-showcase.js

'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useVentureNavigation } from '../../../core/hooks/use-venture-navigation';
import { useDimensionScroll } from '../../../core/hooks/use-dimension-scroll';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { SpiritualAnalyticsService } from '../../../core/services/analytics/spiritual-analytics';
import { VentureOrb } from './venture-orb';
import { DimensionTransition } from './dimension-transition';
import { EcosystemMap } from './ecosystem-map';
import { VentureReveal } from './venture-reveal';

/**
 * Enterprise Venture Showcase Component
 * Features: 3D Spatial Interface, Portfolio Management, Spiritual Analytics
 * Part of Venture Ecosystem (35 Features) + Portfolio System (42 Features)
 */
export const VentureShowcase = ({ 
  ventures = [], 
  initialVentureId = null,
  enableSpiritualAnalytics = true,
  showEcosystemMap = true,
  dimensionLevel = 4 
}) => {
  // Refs for spiritual analytics and DOM elements
  const showcaseRef = useRef(null);
  const containerRef = useRef(null);
  const analyticsService = useRef(new SpiritualAnalyticsService());
  
  // State management for enterprise features
  const [activeVenture, setActiveVenture] = useState(null);
  const [ventureMetrics, setVentureMetrics] = useState({});
  const [ecosystemSynergy, setEcosystemSynergy] = useState({});
  const [dimensionalState, setDimensionalState] = useState({
    scrollDepth: 0,
    parallaxLayers: [],
    temporalProgress: 0
  });
  const [spiritualAlignment, setSpiritualAlignment] = useState({
    ethicalScore: 0,
    legacyIndex: 0,
    communityImpact: 0
  });

  // Enterprise hooks integration
  const { 
    navigateToVenture, 
    getVentureById, 
    calculatePortfolioSynergy,
    optimizeResourceAllocation 
  } = useVentureNavigation();

  const { 
    scrollProgress, 
    parallaxEffects, 
    registerScrollElement,
    triggerDimensionalTransition 
  } = useDimensionScroll();

  const { 
    validateContent, 
    checkSpiritualCompliance,
    calculateEthicalROI 
  } = useEthicalValidation();

  /**
   * Spiritual Analytics Initialization
   * Soulful Engagement Metrics + Ethical Impact Scoring
   */
  useEffect(() => {
    if (enableSpiritualAnalytics) {
      analyticsService.current.initializeSession({
        component: 'venture-showcase',
        spiritualContext: 'portfolio-display',
        ethicalGuidelines: 'legacy-building'
      });

      // Track spiritual engagement
      analyticsService.current.trackMetric('soulful_engagement', {
        venture_count: ventures.length,
        dimensional_level: dimensionLevel,
        timestamp: new Date().toISOString()
      });
    }

    return () => {
      if (enableSpiritualAnalytics) {
        analyticsService.current.finalizeSession();
      }
    };
  }, [ventures.length, dimensionLevel, enableSpiritualAnalytics]);

  /**
   * Venture Portfolio Optimization
   * Cross-Venture Insights + Shared Resource Optimization
   */
  useEffect(() => {
    if (ventures.length > 0) {
      const synergyData = calculatePortfolioSynergy(ventures);
      setEcosystemSynergy(synergyData);

      // Calculate spiritual alignment metrics
      calculateSpiritualAlignment(ventures);
      
      // Pre-load venture metrics
      loadVentureMetrics(ventures);
    }
  }, [ventures, calculatePortfolioSynergy]);

  /**
   * Dimensional Scroll Integration
   * 4D Scroll System + Temporal Storytelling
   */
  useEffect(() => {
    if (showcaseRef.current) {
      registerScrollElement(showcaseRef.current, {
        dimension: dimensionLevel,
        enableParallax: true,
        temporalLayers: 3
      });
    }
  }, [registerScrollElement, dimensionLevel]);

  /**
   * Calculate Spiritual Alignment Metrics
   * Ethical ROI Calculator + Legacy Value Index
   */
  const calculateSpiritualAlignment = async (ventureList) => {
    try {
      const alignmentPromises = ventureList.map(async (venture) => {
        const ethicalScore = await checkSpiritualCompliance(venture.content);
        const legacyIndex = calculateLegacyValue(venture);
        const communityImpact = await calculateEthicalROI(venture.metrics);
        
        return {
          ventureId: venture.id,
          ethicalScore,
          legacyIndex,
          communityImpact
        };
      });

      const alignmentResults = await Promise.all(alignmentPromises);
      const alignmentMap = alignmentResults.reduce((acc, result) => {
        acc[result.ventureId] = result;
        return acc;
      }, {});

      setSpiritualAlignment(alignmentMap);
    } catch (error) {
      console.error('Spiritual alignment calculation failed:', error);
    }
  };

  /**
   * Legacy Value Calculation
   * Generational Value Calculator + Long-term Impact Projection
   */
  const calculateLegacyValue = (venture) => {
    const { yearsInOperation, teamSize, communityProjects, ethicalCertifications } = venture;
    
    const baseScore = (
      (yearsInOperation * 0.3) +
      (teamSize * 0.2) +
      (communityProjects * 0.4) +
      (ethicalCertifications * 0.1)
    );

    // Apply spiritual multiplier based on three pillars
    const spiritualMultiplier = calculateSpiritualMultiplier(venture);
    
    return Math.min(100, baseScore * spiritualMultiplier);
  };

  /**
   * Three Pillars Integration
   * Faith-Based Decision Matrix + Discipline Enforcement
   */
  const calculateSpiritualMultiplier = (venture) => {
    const { faithAlignment, disciplineScore, truthIntegrity } = venture.spiritualMetrics;
    
    return (faithAlignment + disciplineScore + truthIntegrity) / 3;
  };

  /**
   * Venture Selection Handler
   * Spiritual Audit Trail + Ethical Impact Scoring
   */
  const handleVentureSelect = async (ventureId) => {
    const venture = getVentureById(ventureId);
    
    if (!venture) return;

    // Ethical validation before selection
    const validationResult = await validateContent(venture);
    
    if (!validationResult.isValid) {
      console.warn('Venture failed ethical validation:', validationResult.errors);
      return;
    }

    setActiveVenture(venture);
    
    // Trigger dimensional transition
    triggerDimensionalTransition('venture-focus', {
      duration: 1200,
      easing: 'spiritualEase'
    });

    // Spiritual analytics tracking
    if (enableSpiritualAnalytics) {
      analyticsService.current.trackEngagement('venture_selection', {
        venture_id: ventureId,
        ethical_score: spiritualAlignment[ventureId]?.ethicalScore || 0,
        legacy_index: spiritualAlignment[ventureId]?.legacyIndex || 0,
        dimensional_context: dimensionalState
      });
    }

    // Navigate in venture ecosystem
    navigateToVenture(ventureId);
  };

  /**
   * Render Venture Orb System
   * 3D Spatial Interface + Interactive Ecosystem Visualizer
   */
  const renderVentureOrbs = () => {
    return ventures.map((venture, index) => {
      const alignment = spiritualAlignment[venture.id] || {};
      const synergy = ecosystemSynergy[venture.id] || {};
      
      return (
        <VentureOrb
          key={venture.id}
          venture={venture}
          index={index}
          total={ventures.length}
          spiritualAlignment={alignment}
          ecosystemSynergy={synergy}
          dimensionLevel={dimensionLevel}
          onSelect={handleVentureSelect}
          isActive={activeVenture?.id === venture.id}
          scrollProgress={scrollProgress}
        />
      );
    });
  };

  /**
   * Render Dimensional Background
   * 4D Scroll System + Depth Perception Engine
   */
  const renderDimensionalBackground = () => {
    if (dimensionLevel < 3) return null;

    return (
      <div className="dimensional-background">
        {/* Parallax layers for depth perception */}
        {Array.from({ length: dimensionLevel }).map((_, layerIndex) => (
          <div
            key={layerIndex}
            className={`parallax-layer layer-${layerIndex}`}
            style={{
              transform: `translateZ(${-layerIndex * 100}px) scale(${1 + layerIndex * 0.1})`,
              opacity: 1 - (layerIndex * 0.2)
            }}
          />
        ))}
        
        {/* Spiritual particle system */}
        <div className="spiritual-particles">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="spiritual-particle"
              style={{
                animationDelay: `${i * 0.1}s`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`
              }}
            />
          ))}
        </div>
      </div>
    );
  };

  /**
   * Render Spiritual Metrics Display
   * Soulful Engagement Metrics + Legacy Value Index
   */
  const renderSpiritualMetrics = () => {
    if (!activeVenture) return null;

    const alignment = spiritualAlignment[activeVenture.id];
    if (!alignment) return null;

    return (
      <div className="spiritual-metrics-panel">
        <h4>Spiritual Alignment Metrics</h4>
        <div className="metrics-grid">
          <div className="metric-item ethical-score">
            <span className="metric-label">Ethical Score</span>
            <div className="metric-value">{alignment.ethicalScore}/100</div>
            <div className="metric-bar">
              <div 
                className="metric-fill" 
                style={{ width: `${alignment.ethicalScore}%` }}
              />
            </div>
          </div>
          
          <div className="metric-item legacy-index">
            <span className="metric-label">Legacy Index</span>
            <div className="metric-value">{alignment.legacyIndex}/100</div>
            <div className="metric-bar">
              <div 
                className="metric-fill" 
                style={{ width: `${alignment.legacyIndex}%` }}
              />
            </div>
          </div>
          
          <div className="metric-item community-impact">
            <span className="metric-label">Community Impact</span>
            <div className="metric-value">{alignment.communityImpact}/100</div>
            <div className="metric-bar">
              <div 
                className="metric-fill" 
                style={{ width: `${alignment.communityImpact}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div 
      ref={showcaseRef}
      className={`venture-showcase dimension-${dimensionLevel}`}
      data-spiritual-component="venture-showcase"
      data-venture-count={ventures.length}
    >
      {/* Dimensional Background System */}
      {renderDimensionalBackground()}
      
      {/* Main Container */}
      <div 
        ref={containerRef}
        className="venture-showcase-container"
        data-dimensional-level={dimensionLevel}
      >
        {/* Ecosystem Map Integration */}
        {showEcosystemMap && (
          <div className="ecosystem-map-section">
            <EcosystemMap
              ventures={ventures}
              spiritualAlignment={spiritualAlignment}
              onVentureSelect={handleVentureSelect}
              dimensionLevel={dimensionLevel}
            />
          </div>
        )}

        {/* Venture Orb Grid */}
        <div className="venture-orb-grid">
          {renderVentureOrbs()}
        </div>

        {/* Active Venture Display */}
        {activeVenture && (
          <DimensionTransition
            type="venture-reveal"
            duration={1200}
            spiritualContext="venture-focus"
          >
            <div className="active-venture-display">
              <VentureReveal
                venture={activeVenture}
                spiritualAlignment={spiritualAlignment[activeVenture.id]}
                onClose={() => setActiveVenture(null)}
                dimensionLevel={dimensionLevel}
              />
              
              {/* Spiritual Metrics Display */}
              {renderSpiritualMetrics()}
            </div>
          </DimensionTransition>
        )}

        {/* Spiritual Analytics Beacon */}
        {enableSpiritualAnalytics && (
          <div 
            className="spiritual-analytics-beacon"
            data-analytics-active="true"
            data-session-id={analyticsService.current.getSessionId()}
          />
        )}
      </div>

      {/* Dimensional Scroll Indicators */}
      <div className="dimensional-scroll-indicators">
        <div className="scroll-progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>
        
        <div className="temporal-markers">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className={`temporal-marker ${i / 4 <= scrollProgress ? 'active' : ''}`}
              data-temporal-layer={i}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// Prop validation with spiritual compliance
VentureShowcase.propTypes = {
  ventures: (props, propName, componentName) => {
    const ventures = props[propName];
    if (!Array.isArray(ventures)) {
      return new Error(`Invalid prop '${propName}' supplied to '${componentName}'. Expected array.`);
    }
    
    // Validate each venture has required spiritual properties
    ventures.forEach((venture, index) => {
      if (!venture.id) {
        return new Error(`Venture at index ${index} missing required 'id' property`);
      }
      if (!venture.spiritualMetrics) {
        console.warn(`Venture ${venture.id} missing spiritualMetrics - some features may be limited`);
      }
    });
  },
  initialVentureId: (props, propName, componentName) => {
    const ventureId = props[propName];
    const ventures = props.ventures;
    
    if (ventureId && ventures) {
      const ventureExists = ventures.some(v => v.id === ventureId);
      if (!ventureExists) {
        console.warn(`Initial venture ID '${ventureId}' not found in ventures array`);
      }
    }
  },
  dimensionLevel: (props, propName, componentName) => {
    const level = props[propName];
    if (level && (level < 1 || level > 4)) {
      console.warn(`Invalid dimensionLevel '${level}' in '${componentName}'. Should be between 1-4.`);
    }
  }
};

// Default props with spiritual alignment
VentureShowcase.defaultProps = {
  ventures: [],
  enableSpiritualAnalytics: true,
  showEcosystemMap: true,
  dimensionLevel: 4
};

export default VentureShowcase;