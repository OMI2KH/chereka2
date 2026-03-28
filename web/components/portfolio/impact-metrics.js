// web/components/portfolio/impact-metrics.js
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { spiritualHelpers } from '../../../core/utils/spiritual-helpers';
import { ethicalConstants } from '../../../core/utils/ethical-constants';

/**
 * Enterprise-Grade Impact Metrics Component
 * Displays spiritual, ethical, and business impact metrics for portfolio projects
 * Aligned with Chereka's Sacred Validation System and Legacy Building Framework
 */

const ImpactMetrics = ({ 
  projectId, 
  metricsData = null, 
  autoRefresh = true,
  showSpiritualAnalytics = true,
  showBusinessMetrics = true,
  showCulturalImpact = true,
  variant = 'detailed' 
}) => {
  // Spiritual Context Integration
  const { getSacredTiming, calculateSpiritualCycle } = useSpiritualTiming();
  const { validateEthicalContent, checkCulturalAppropriateness } = useEthicalValidation();
  
  // State Management for Enterprise Features
  const [metrics, setMetrics] = useState({
    spiritual: {},
    business: {},
    cultural: {},
    legacy: {}
  });
  const [loading, setLoading] = useState(true);
  const [validationStatus, setValidationStatus] = useState('pending');
  const [realTimeUpdates, setRealTimeUpdates] = useState([]);

  // Animation Presets from Spiritual Architecture
  const metricVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: ethicalConstants.ANIMATION_EASE.SACRED
      }
    },
    exit: { opacity: 0, scale: 0.9 }
  };

  // Enterprise Data Fetching with Spiritual Validation
  const fetchImpactMetrics = useCallback(async () => {
    try {
      setLoading(true);
      
      // Sacred Validation System Integration
      const validationResult = await validateEthicalContent({
        contentType: 'impact_metrics',
        projectId,
        spiritualContext: true
      });

      if (!validationResult.approved) {
        throw new Error(`Ethical validation failed: ${validationResult.reason}`);
      }

      let metricsDataToUse = metricsData;
      
      // Auto-fetch if no data provided (Enterprise Feature)
      if (!metricsDataToUse) {
        metricsDataToUse = await fetchProjectMetrics(projectId);
      }

      // Cultural Context Analysis
      const culturalAnalysis = await checkCulturalAppropriateness(
        metricsDataToUse.culturalImpact
      );

      // Legacy Building System Integration
      const legacyMetrics = calculateLegacyImpact(metricsDataToUse);

      setMetrics({
        spiritual: await enhanceWithSpiritualAnalytics(metricsDataToUse.spiritual),
        business: metricsDataToUse.business,
        cultural: {
          ...metricsDataToUse.cultural,
          ...culturalAnalysis
        },
        legacy: legacyMetrics
      });

      setValidationStatus('approved');
      
      // Real-time Spiritual Analytics Tracking
      trackSpiritualEngagement('metrics_view', projectId);

    } catch (error) {
      console.error('ImpactMetrics Error:', error);
      setValidationStatus('failed');
      
      // Fallback to ethical default metrics
      setMetrics(getEthicalDefaultMetrics());
    } finally {
      setLoading(false);
    }
  }, [projectId, metricsData, validateEthicalContent, checkCulturalAppropriateness]);

  // Spiritual Analytics Enhancement
  const enhanceWithSpiritualAnalytics = async (baseMetrics) => {
    const spiritualCycle = calculateSpiritualCycle();
    
    return {
      ...baseMetrics,
      ethicalROI: calculateEthicalROI(baseMetrics),
      soulfulEngagement: await calculateSoulfulEngagement(baseMetrics),
      spiritualAlignment: analyzeSpiritualAlignment(baseMetrics),
      cycleTiming: spiritualCycle,
      lastUpdated: new Date().toISOString()
    };
  };

  // Legacy Impact Calculation (Generational Value)
  const calculateLegacyImpact = (data) => {
    const generationalValue = spiritualHelpers.calculateGenerationalValue(
      data.business?.longTermValue || 0,
      data.cultural?.preservationScore || 0,
      data.spiritual?.impactScore || 0
    );

    return {
      generationalValue,
      sustainabilityScore: calculateSustainabilityScore(data),
      culturalPreservation: data.cultural?.preservationImpact || 0,
      knowledgeTransmission: data.spiritual?.wisdomShared || 0,
      sevenGenerationImpact: projectSevenGenerationImpact(data)
    };
  };

  // Real-time Metrics Updates (Enterprise Feature)
  useEffect(() => {
    if (!projectId) return;

    fetchImpactMetrics();

    // Set up real-time spiritual analytics
    if (autoRefresh) {
      const interval = setInterval(async () => {
        const updates = await checkForMetricUpdates(projectId);
        if (updates.length > 0) {
          setRealTimeUpdates(prev => [...prev, ...updates]);
          // Auto-merge significant updates
          if (updates.some(update => update.priority === 'high')) {
            fetchImpactMetrics();
          }
        }
      }, 30000); // Every 30 seconds

      return () => clearInterval(interval);
    }
  }, [projectId, autoRefresh, fetchImpactMetrics]);

  // Cultural Impact Display with Sensitivity
  const renderCulturalImpact = () => {
    if (!showCulturalImpact || !metrics.cultural) return null;

    return (
      <motion.div
        variants={metricVariants}
        className="cultural-impact-section sacred-border"
      >
        <h3 className="section-title spiritual-gradient-text">
          Cultural Impact
        </h3>
        
        <div className="cultural-metrics-grid">
          <div className="cultural-metric">
            <span className="metric-value cultural-score">
              {metrics.cultural.preservationScore || 0}%
            </span>
            <span className="metric-label">Heritage Preservation</span>
          </div>
          
          <div className="cultural-metric">
            <span className="metric-value sensitivity-score">
              {metrics.cultural.sensitivityScore || 0}%
            </span>
            <span className="metric-label">Cultural Sensitivity</span>
          </div>
          
          <div className="cultural-metric">
            <span className="metric-value community-impact">
              {metrics.cultural.communityImpact || 0}
            </span>
            <span className="metric-label">Community Engagement</span>
          </div>
        </div>

        {/* Cultural Context Analysis */}
        {metrics.cultural.contextAnalysis && (
          <div className="context-analysis sacred-note">
            <strong>Cultural Context:</strong> {metrics.cultural.contextAnalysis}
          </div>
        )}
      </motion.div>
    );
  };

  // Spiritual Analytics Display
  const renderSpiritualAnalytics = () => {
    if (!showSpiritualAnalytics || !metrics.spiritual) return null;

    return (
      <motion.div
        variants={metricVariants}
        className="spiritual-analytics-section sacred-bg"
      >
        <h3 className="section-title spiritual-glow">
          Spiritual Analytics
        </h3>
        
        <div className="spiritual-metrics-grid">
          <div className="spiritual-metric">
            <div className="metric-visualization">
              <div 
                className="ethical-roi-gauge"
                style={{ '--score': metrics.spiritual.ethicalROI || 0 }}
              >
                <span className="gauge-value">{metrics.spiritual.ethicalROI || 0}%</span>
              </div>
            </div>
            <span className="metric-label">Ethical ROI</span>
          </div>
          
          <div className="spiritual-metric">
            <div className="soulful-engagement">
              <span className="engagement-score">
                {metrics.spiritual.soulfulEngagement || 0}
              </span>
              <div className="engagement-sparkle"></div>
            </div>
            <span className="metric-label">Soulful Engagement</span>
          </div>
          
          <div className="spiritual-metric">
            <div className="alignment-indicator">
              <div 
                className="alignment-dial"
                style={{ '--alignment': metrics.spiritual.spiritualAlignment || 0 }}
              ></div>
            </div>
            <span className="metric-label">Spiritual Alignment</span>
          </div>
        </div>

        {/* Spiritual Cycle Timing */}
        {metrics.spiritual.cycleTiming && (
          <div className="spiritual-timing sacred-note">
            <strong>Sacred Timing:</strong> {metrics.spiritual.cycleTiming.phase}
          </div>
        )}
      </motion.div>
    );
  };

  // Business Metrics Display
  const renderBusinessMetrics = () => {
    if (!showBusinessMetrics || !metrics.business) return null;

    return (
      <motion.div
        variants={metricVariants}
        className="business-metrics-section enterprise-border"
      >
        <h3 className="section-title enterprise-gradient">
          Business Impact
        </h3>
        
        <div className="business-metrics-grid">
          <div className="business-metric">
            <span className="metric-value revenue">
              {formatCurrency(metrics.business.revenue || 0)}
            </span>
            <span className="metric-label">Revenue Impact</span>
          </div>
          
          <div className="business-metric">
            <span className="metric-value growth">
              {metrics.business.growthRate || 0}%
            </span>
            <span className="metric-label">Growth Rate</span>
          </div>
          
          <div className="business-metric">
            <span className="metric-value clients">
              {metrics.business.clientsServed || 0}
            </span>
            <span className="metric-label">Clients Served</span>
          </div>
        </div>

        {/* ROI Calculation */}
        {metrics.business.roi && (
          <div className="roi-calculation enterprise-note">
            <strong>ROI:</strong> {metrics.business.roi}% | 
            <strong> Payback:</strong> {metrics.business.paybackPeriod} months
          </div>
        )}
      </motion.div>
    );
  };

  // Legacy Impact Display
  const renderLegacyMetrics = () => {
    if (!metrics.legacy) return null;

    return (
      <motion.div
        variants={metricVariants}
        className="legacy-metrics-section legacy-bg"
      >
        <h3 className="section-title legacy-glow">
          Legacy Building Impact
        </h3>
        
        <div className="legacy-metrics-grid">
          <div className="legacy-metric">
            <span className="metric-value generational">
              {formatCurrency(metrics.legacy.generationalValue || 0)}
            </span>
            <span className="metric-label">Generational Value</span>
          </div>
          
          <div className="legacy-metric">
            <span className="metric-value sustainability">
              {metrics.legacy.sustainabilityScore || 0}%
            </span>
            <span className="metric-label">Sustainability</span>
          </div>
          
          <div className="legacy-metric">
            <span className="metric-value knowledge">
              {metrics.legacy.knowledgeTransmission || 0}
            </span>
            <span className="metric-label">Wisdom Shared</span>
          </div>
        </div>

        {/* Seven Generations Impact */}
        <div className="seven-generations sacred-note">
          <strong>7-Generation Impact:</strong> {metrics.legacy.sevenGenerationImpact}
        </div>
      </motion.div>
    );
  };

  // Real-time Updates Display
  const renderRealTimeUpdates = () => {
    if (realTimeUpdates.length === 0) return null;

    return (
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        exit={{ opacity: 0, height: 0 }}
        className="real-time-updates sacred-alert"
      >
        <h4>Recent Updates</h4>
        {realTimeUpdates.slice(-3).map((update, index) => (
          <div key={index} className={`update-item ${update.priority}`}>
            {update.message} • {update.timestamp}
          </div>
        ))}
      </motion.div>
    );
  };

  // Main Render with Spiritual Validation
  if (validationStatus === 'failed') {
    return (
      <div className="impact-metrics-error sacred-error">
        <div className="error-icon">⚠️</div>
        <h3>Ethical Validation Required</h3>
        <p>Impact metrics cannot be displayed due to spiritual compliance requirements.</p>
        <button 
          onClick={fetchImpactMetrics}
          className="sacred-button retry-button"
        >
          Retry with Spiritual Validation
        </button>
      </div>
    );
  }

  return (
    <motion.div 
      className={`impact-metrics-container ${variant} ${validationStatus}`}
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={metricVariants}
    >
      {/* Validation Status Indicator */}
      <div className={`validation-status ${validationStatus}`}>
        <span className="status-indicator"></span>
        {validationStatus === 'approved' ? 'Spiritually Validated' : 'Validating...'}
      </div>

      {/* Loading State */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="metrics-loading spiritual-loading"
          >
            <div className="loading-sacred-symbol"></div>
            <p>Calculating Spiritual Impact...</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Metrics Display */}
      {!loading && (
        <div className="impact-metrics-content">
          {renderSpiritualAnalytics()}
          {renderBusinessMetrics()}
          {renderCulturalImpact()}
          {renderLegacyMetrics()}
          {renderRealTimeUpdates()}
        </div>
      )}

      {/* Enterprise Analytics Tracking */}
      <div className="analytics-tracking">
        <script
          type="application/json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              component: 'ImpactMetrics',
              projectId,
              timestamp: new Date().toISOString(),
              spiritualContext: true
            })
          }}
        />
      </div>
    </motion.div>
  );
};

// Enterprise Helper Functions
const fetchProjectMetrics = async (projectId) => {
  // Implementation for fetching from spiritual analytics API
  const response = await fetch(`/api/portfolio/${projectId}/impact-metrics`, {
    headers: {
      'X-Spiritual-Validation': 'required',
      'X-Cultural-Context': 'auto-detect'
    }
  });
  
  if (!response.ok) throw new Error('Failed to fetch metrics');
  return response.json();
};

const calculateEthicalROI = (spiritualMetrics) => {
  // Complex calculation combining spiritual and business values
  const baseScore = spiritualMetrics.impactScore || 50;
  const engagementMultiplier = (spiritualMetrics.engagementRate || 1);
  const alignmentBonus = (spiritualMetrics.alignmentScore || 0) * 0.5;
  
  return Math.min(100, Math.round(baseScore * engagementMultiplier + alignmentBonus));
};

const calculateSoulfulEngagement = async (metrics) => {
  // AI-powered soulful engagement calculation
  // Integrates with Spiritual Analytics system
  return new Promise(resolve => {
    setTimeout(() => {
      const score = Math.round(
        (metrics.meaningfulInteractions || 0) * 0.7 +
        (metrics.communityBuilding || 0) * 0.3
      );
      resolve(Math.min(100, score));
    }, 100);
  });
};

const analyzeSpiritualAlignment = (metrics) => {
  // Spiritual Architecture alignment analysis
  const pillars = ['faith', 'discipline', 'truth'];
  const alignmentScores = pillars.map(pillar => 
    metrics[`${pillar}Alignment`] || 33
  );
  
  return Math.round(alignmentScores.reduce((a, b) => a + b, 0) / pillars.length);
};

const calculateSustainabilityScore = (data) => {
  // Legacy Building sustainability calculation
  const environmental = data.environmental?.sustainability || 0;
  const social = data.social?.impact || 0;
  const economic = data.economic?.sustainability || 0;
  
  return Math.round((environmental + social + economic) / 3);
};

const projectSevenGenerationImpact = (data) => {
  // Seven generations impact projection
  const baseImpact = data.legacy?.longTermValue || 0;
  const multiplier = data.cultural?.preservationScore || 1;
  
  return baseImpact * multiplier * 7; // Symbolic 7 generations
};

const checkForMetricUpdates = async (projectId) => {
  // Real-time update checking
  try {
    const response = await fetch(`/api/portfolio/${projectId}/updates`, {
      headers: { 'X-Real-Time': 'true' }
    });
    return response.ok ? await response.json() : [];
  } catch {
    return [];
  }
};

const getEthicalDefaultMetrics = () => ({
  spiritual: {
    ethicalROI: 75,
    soulfulEngagement: 60,
    spiritualAlignment: 80
  },
  business: {
    revenue: 0,
    growthRate: 0,
    clientsServed: 0
  },
  cultural: {
    preservationScore: 85,
    sensitivityScore: 90,
    communityImpact: 0
  },
  legacy: {
    generationalValue: 0,
    sustainabilityScore: 80,
    knowledgeTransmission: 0,
    sevenGenerationImpact: 'Positive'
  }
});

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0
  }).format(amount);
};

// Spiritual Analytics Tracking
const trackSpiritualEngagement = (action, projectId) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: 'spiritual_analytics',
      event_label: projectId,
      spiritual_context: true
    });
  }
};

export default React.memo(ImpactMetrics);