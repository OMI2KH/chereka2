// Chereka Platform - Enterprise Venture Card Component
// Spiritual Technology Compliant | Deployment Ready

'use client';

import React, { useRef, useState } from 'react';
import { useSacredAnimation } from '../../../core/hooks/use-sacred-animation';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { useDimensionScroll } from '../../../core/hooks/use-dimension-scroll';
import { SpiritualLoading } from '../../components/ui/feedback/spiritual-loading';
import { EthicalToast } from '../../components/ui/feedback/ethical-toast';
import { ValueBadge } from '../../components/ui/cards/value-badge';
import { VentureReveal } from '../../components/ventures/venture-reveal';
import { VentureOrb } from '../../components/ventures/venture-orb';

/**
 * Enterprise Venture Card Component
 * Features: Dimensional Animation, Spiritual Validation, Ethical Compliance
 * Integration: 10-Venture Portfolio System, Legacy Building, Spiritual Analytics
 */

const VentureCard = ({ 
  venture, 
  index, 
  viewMode = 'grid',
  onVentureSelect,
  spiritualContext 
}) => {
  // Refs for dimensional animations
  const cardRef = useRef(null);
  const orbRef = useRef(null);
  const contentRef = useRef(null);

  // State management with spiritual context
  const [isLoading, setIsLoading] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  const [ethicalStatus, setEthicalStatus] = useState('validating');
  const [spiritualMetrics, setSpiritualMetrics] = useState(null);

  // Enterprise hooks integration
  const { animateSacredEntry, animateDimensionalHover } = useSacredAnimation();
  const { validateVentureEthics, checkCulturalAppropriateness } = useEthicalValidation();
  const { registerScrollElement, triggerDimensionalFocus } = useDimensionScroll();

  // Spiritual configuration
  const VENTURE_CARD_CONFIG = {
    animation: {
      entryDelay: index * 100,
      hoverIntensity: 0.8,
      sacredTiming: 'deliberate'
    },
    ethical: {
      validationRequired: true,
      culturalScan: true,
      legacyCheck: true
    },
    dimensional: {
      scrollDepth: 0.3,
      parallaxLayers: 3,
      magneticStrength: 0.2
    }
  };

  /**
   * Sacred Initialization - Validates venture spiritual compliance
   */
  const initializeVentureCard = async () => {
    try {
      setIsLoading(true);
      
      // Enterprise ethical validation pipeline
      const validationResults = await Promise.allSettled([
        validateVentureEthics(venture),
        checkCulturalAppropriateness(venture.branding),
        calculateSpiritualImpact(venture)
      ]);

      // Process validation results
      const [ethics, cultural, spiritual] = validationResults;
      
      if (ethics.status === 'fulfilled' && ethics.value.compliant) {
        setEthicalStatus('compliant');
        setSpiritualMetrics(spiritual.value);
        
        // Register for dimensional scroll system
        registerScrollElement(cardRef.current, {
          type: 'venture_card',
          ventureId: venture.id,
          priority: venture.priority || 'standard'
        });

        // Animate sacred entry
        await animateSacredEntry(cardRef.current, {
          delay: VENTURE_CARD_CONFIG.animation.entryDelay,
          duration: 1200,
          easing: 'spiritualEase'
        });
      } else {
        setEthicalStatus('non_compliant');
        console.warn('Venture failed ethical validation:', venture.id);
      }
    } catch (error) {
      console.error('Venture card initialization failed:', error);
      setEthicalStatus('validation_error');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Spiritual Impact Calculation
   * Aligns with Legacy Building System
   */
  const calculateSpiritualImpact = async (ventureData) => {
    const impactMetrics = {
      ethicalROI: calculateEthicalROI(ventureData),
      communityImpact: analyzeCommunityContribution(ventureData),
      legacyScore: projectLegacyValue(ventureData),
      culturalAlignment: measureCulturalHarmony(ventureData)
    };

    return {
      ...impactMetrics,
      overallScore: calculateOverallSpiritualScore(impactMetrics)
    };
  };

  /**
   * Dimensional Hover Effects
   * 4D Scroll System Integration
   */
  const handleHoverStart = () => {
    if (ethicalStatus !== 'compliant') return;

    animateDimensionalHover(cardRef.current, {
      intensity: VENTURE_CARD_CONFIG.animation.hoverIntensity,
      magnetic: VENTURE_CARD_CONFIG.dimensional.magneticStrength,
      layers: VENTURE_CARD_CONFIG.dimensional.parallaxLayers
    });

    // Trigger orb animation
    if (orbRef.current) {
      orbRef.current.activateOrb();
    }
  };

  const handleHoverEnd = () => {
    if (ethicalStatus !== 'compliant') return;
    
    // Reset dimensional effects
    animateDimensionalHover(cardRef.current, { intensity: 0 });
    
    if (orbRef.current) {
      orbRef.current.deactivateOrb();
    }
  };

  /**
   * Sacred Click Handler
   * Spiritual Analytics Integration
   */
  const handleVentureSelect = async () => {
    if (ethicalStatus !== 'compliant' || isLoading) return;

    try {
      // Trigger dimensional focus for 4D navigation
      await triggerDimensionalFocus(cardRef.current, {
        ventureId: venture.id,
        transition: 'sacredReveal'
      });

      // Show venture reveal with spiritual context
      setIsRevealing(true);
      
      // Track spiritual engagement
      trackSpiritualEngagement('venture_select', {
        ventureId: venture.id,
        spiritualContext,
        timestamp: new Date().toISOString()
      });

      // Call parent handler if provided
      if (onVentureSelect) {
        onVentureSelect(venture);
      }
    } catch (error) {
      console.error('Venture selection failed:', error);
      EthicalToast.show({
        type: 'error',
        message: 'Sacred connection interrupted',
        duration: 3000
      });
    }
  };

  /**
   * Render Spiritual Compliance Badges
   */
  const renderEthicalBadges = () => {
    if (ethicalStatus !== 'compliant') return null;

    const badges = [];
    
    // Legacy Building Badge
    if (spiritualMetrics?.legacyScore >= 80) {
      badges.push(
        <ValueBadge 
          key="legacy"
          type="legacy"
          value={spiritualMetrics.legacyScore}
          label="Legacy Builder"
          size="small"
        />
      );
    }

    // Cultural Alignment Badge
    if (spiritualMetrics?.culturalAlignment >= 75) {
      badges.push(
        <ValueBadge 
          key="cultural"
          type="cultural"
          value={spiritualMetrics.culturalAlignment}
          label="Cultural Harmony"
          size="small"
        />
      );
    }

    // Community Impact Badge
    if (spiritualMetrics?.communityImpact >= 70) {
      badges.push(
        <ValueBadge 
          key="community"
          type="community"
          value={spiritualMetrics.communityImpact}
          label="Community Impact"
          size="small"
        />
      );
    }

    return (
      <div className="sacred-badges-container">
        <div className="ethical-badges-grid">
          {badges}
        </div>
      </div>
    );
  };

  /**
   * Render Venture Orb with Spiritual Energy
   */
  const renderVentureOrb = () => {
    if (!venture.orbConfig || ethicalStatus !== 'compliant') return null;

    return (
      <VentureOrb
        ref={orbRef}
        config={venture.orbConfig}
        spiritualMetrics={spiritualMetrics}
        size={viewMode === 'grid' ? 'medium' : 'large'}
        className="venture-orb-connector"
      />
    );
  };

  // Initialize on mount with spiritual timing
  React.useEffect(() => {
    const sacredInit = setTimeout(() => {
      initializeVentureCard();
    }, 100);

    return () => clearTimeout(sacredInit);
  }, [venture.id]);

  // Main render with dimensional classes
  if (isLoading) {
    return (
      <div className={`venture-card-loading ${viewMode}`}>
        <SpiritualLoading 
          type="sacredGeometry"
          message="Validating Spiritual Compliance"
          size="medium"
        />
      </div>
    );
  }

  if (ethicalStatus === 'non_compliant') {
    return (
      <div className="venture-card-non-compliant">
        <div className="ethical-warning">
          <ValueBadge 
            type="warning"
            value={0}
            label="Ethical Review Required"
            size="medium"
          />
          <p className="sacred-message">
            This venture requires spiritual alignment review
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        ref={cardRef}
        className={`
          venture-card 
          venture-card-${viewMode}
          ethical-status-${ethicalStatus}
          dimensional-layer-${VENTURE_CARD_CONFIG.dimensional.parallaxLayers}
          ${spiritualContext ? 'spiritual-context-active' : ''}
        `}
        data-venture-id={venture.id}
        data-ethical-status={ethicalStatus}
        data-spiritual-score={spiritualMetrics?.overallScore}
        onMouseEnter={handleHoverStart}
        onMouseLeave={handleHoverEnd}
        onClick={handleVentureSelect}
      >
        {/* Dimensional Background Layers */}
        <div className="dimensional-background">
          <div className="bg-layer sacred-layer-1"></div>
          <div className="bg-layer sacred-layer-2"></div>
          <div className="bg-layer sacred-layer-3"></div>
        </div>

        {/* Venture Orb Connection */}
        {renderVentureOrb()}

        {/* Main Content Container */}
        <div ref={contentRef} className="venture-card-content">
          
          {/* Header with Spiritual Alignment */}
          <div className="venture-card-header">
            <div className="venture-logo-container">
              <img 
                src={venture.logo} 
                alt={`${venture.name} - Spiritually Aligned Venture`}
                className="venture-logo sacred-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <div className="venture-logo-fallback sacred-fallback">
                {venture.name.charAt(0).toUpperCase()}
              </div>
            </div>

            <div className="venture-title-section">
              <h3 className="venture-name sacred-text">
                {venture.name}
              </h3>
              <p className="venture-tagline spiritual-message">
                {venture.tagline}
              </p>
            </div>
          </div>

          {/* Ethical Badges Display */}
          {renderEthicalBadges()}

          {/* Venture Description with Cultural Context */}
          <div className="venture-description">
            <p className="sacred-description">
              {venture.description}
            </p>
          </div>

          {/* Spiritual Metrics Overview */}
          {spiritualMetrics && (
            <div className="spiritual-metrics-preview">
              <div className="metrics-grid">
                <div className="metric-item legacy-metric">
                  <span className="metric-label">Legacy Score</span>
                  <div className="metric-value sacred-number">
                    {spiritualMetrics.legacyScore}%
                  </div>
                </div>
                <div className="metric-item impact-metric">
                  <span className="metric-label">Community Impact</span>
                  <div className="metric-value sacred-number">
                    {spiritualMetrics.communityImpact}%
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Call to Action with Spiritual Intent */}
          <div className="venture-cta-section">
            <button 
              className="sacred-button venture-explore-btn"
              disabled={ethicalStatus !== 'compliant'}
              aria-label={`Explore ${venture.name} with spiritual guidance`}
            >
              <span className="btn-text">Explore Venture</span>
              <span className="btn-icon sacred-arrow">↗</span>
            </button>
          </div>
        </div>

        {/* Dimensional Border Effects */}
        <div className="dimensional-border sacred-border"></div>
      </div>

      {/* Venture Reveal Modal */}
      {isRevealing && (
        <VentureReveal
          venture={venture}
          spiritualMetrics={spiritualMetrics}
          onClose={() => setIsRevealing(false)}
          spiritualContext={spiritualContext}
        />
      )}
    </>
  );
};

// Enterprise utility functions
const calculateEthicalROI = (venture) => {
  // Implementation of ethical return on investment calculation
  const factors = {
    environmental: venture.impact?.environmental || 0,
    social: venture.impact?.social || 0,
    governance: venture.impact?.governance || 0,
    cultural: venture.impact?.cultural || 0
  };
  
  return Math.round(
    (factors.environmental * 0.3) +
    (factors.social * 0.3) +
    (factors.governance * 0.2) +
    (factors.cultural * 0.2)
  );
};

const analyzeCommunityContribution = (venture) => {
  // Community impact analysis aligned with spiritual values
  const contributions = venture.communityContributions || {};
  let score = 50; // Base score
  
  if (contributions.jobsCreated) score += Math.min(contributions.jobsCreated * 2, 20);
  if (contributions.localInvestment) score += Math.min(contributions.localInvestment / 1000, 15);
  if (contributions.culturalPreservation) score += 15;
  
  return Math.min(score, 100);
};

const projectLegacyValue = (venture) => {
  // Legacy projection using generational value calculator
  const legacyFactors = {
    sustainability: venture.sustainabilityScore || 0,
    innovation: venture.innovationImpact || 0,
    culturalSignificance: venture.culturalSignificance || 0,
    educationalValue: venture.educationalImpact || 0
  };
  
  return Math.round(
    (legacyFactors.sustainability * 0.25) +
    (legacyFactors.innovation * 0.25) +
    (legacyFactors.culturalSignificance * 0.3) +
    (legacyFactors.educationalValue * 0.2)
  );
};

const measureCulturalHarmony = (venture) => {
  // Cultural context analysis implementation
  const harmonyIndicators = venture.culturalHarmony || {};
  let alignmentScore = 60; // Neutral base
  
  if (harmonyIndicators.localCollaboration) alignmentScore += 10;
  if (harmonyIndicators.culturalRespect) alignmentScore += 15;
  if (harmonyIndicators.communityApproval) alignmentScore += 15;
  if (harmonyIndicators.ethicalSourcing) alignmentScore += 10;
  
  return Math.min(alignmentScore, 100);
};

const calculateOverallSpiritualScore = (metrics) => {
  // Weighted calculation of overall spiritual alignment
  return Math.round(
    (metrics.ethicalROI * 0.25) +
    (metrics.communityImpact * 0.25) +
    (metrics.legacyScore * 0.3) +
    (metrics.culturalAlignment * 0.2)
  );
};

const trackSpiritualEngagement = (action, data) => {
  // Integration with Spiritual Analytics Dashboard
  if (typeof window !== 'undefined' && window.spiritualAnalytics) {
    window.spiritualAnalytics.track('venture_engagement', {
      action,
      ...data,
      timestamp: new Date().toISOString()
    });
  }
};

// Prop validation with spiritual requirements
VentureCard.propTypes = {
  venture: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    logo: PropTypes.string,
    orbConfig: PropTypes.object,
    impact: PropTypes.object,
    communityContributions: PropTypes.object,
    sustainabilityScore: PropTypes.number,
    culturalHarmony: PropTypes.object,
    priority: PropTypes.oneOf(['low', 'standard', 'high', 'sacred'])
  }).isRequired,
  index: PropTypes.number,
  viewMode: PropTypes.oneOf(['grid', 'list', 'timeline', 'orb']),
  onVentureSelect: PropTypes.func,
  spiritualContext: PropTypes.object
};

export default React.memo(VentureCard);