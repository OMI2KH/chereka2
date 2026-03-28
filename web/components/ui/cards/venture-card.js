/**
 * Enterprise Venture Card Component
 * Sacred Technology Integration with Dimensional Experience
 * Part of Chereka Platform - Venture Ecosystem
 * 
 * @version 2.0.0
 * @component VentureCard
 * @feature Venture Portfolio Management (35 Features)
 * @feature Portfolio Showcase System (42 Features)
 * @feature Dimensional UX (18 Features)
 */

import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useSpiritualContext } from '../../core/contexts/spiritual-context';
import { useDimensionScroll } from '../../core/hooks/use-dimension-scroll';
import { useEthicalValidation } from '../../core/hooks/use-ethical-validation';
import { sacredAnimationPresets } from '../../core/utils/animation-presets';
import { validateVentureEthics } from '../../core/services/validation/ethical-validator';

// Enterprise-level type definitions
/**
 * @typedef {Object} VentureData
 * @property {string} id - Unique venture identifier
 * @property {string} name - Venture name with spiritual validation
 * @property {string} description - Ethically screened description
 * @property {string} category - Venture category from sacred taxonomy
 * @property {Array<string>} tags - Culturally appropriate tags
 * @property {Object} metrics - Spiritual and business metrics
 * @property {Object} branding - Sacred-compliant branding
 * @property {Object} legacy - Legacy building metrics
 * @property {Object} dimensional - 4D experience configuration
 */

/**
 * @typedef {Object} VentureCardProps
 * @property {VentureData} venture - Complete venture data
 * @property {number} index - Position in venture grid
 * @property {boolean} [featured=false] - Featured venture status
 * @property {Function} [onVentureSelect] - Sacred selection handler
 * @property {string} [layout='grid'] - Display layout mode
 * @property {Object} [ethicalConstraints] - Spiritual compliance rules
 */

/**
 * Enterprise Venture Card Component
 * Integrates spiritual architecture with dimensional UX
 * 
 * @param {VentureCardProps} props
 * @returns {JSX.Element}
 */
const VentureCard = ({ 
  venture, 
  index, 
  featured = false, 
  onVentureSelect,
  layout = 'grid',
  ethicalConstraints = {}
}) => {
  // Spiritual Context Integration
  const { spiritualPrinciples, culturalContext, legacyMode } = useSpiritualContext();
  
  // Dimensional Scroll Integration
  const { 
    registerDimensionalElement,
    triggerScrollAnimation,
    dimensionalProgress 
  } = useDimensionScroll();
  
  // Ethical Validation System
  const { 
    validateContent, 
    validateVisuals, 
    ethicalCompliance 
  } = useEthicalValidation();
  
  // Refs for dimensional interactions
  const cardRef = useRef(null);
  const orbRef = useRef(null);
  const contentRef = useRef(null);
  
  // State management
  const [isHovered, setIsHovered] = useState(false);
  const [isSelected, setIsSelected] = useState(false);
  const [ethicalStatus, setEthicalStatus] = useState('validating');
  const [dimensionalState, setDimensionalState] = useState('idle');
  
  // Spiritual validation on mount
  useEffect(() => {
    validateVentureEthics(venture, ethicalConstraints)
      .then(validationResult => {
        setEthicalStatus(validationResult.status);
        
        if (validationResult.status === 'compliant') {
          registerDimensionalElement(cardRef.current, {
            type: 'venture-card',
            index,
            spiritualWeight: venture.legacy?.impactScore || 50
          });
        }
      })
      .catch(error => {
        console.error('Spiritual validation failed:', error);
        setEthicalStatus('non-compliant');
      });
  }, [venture, index, ethicalConstraints, registerDimensionalElement]);

  // Dimensional animation handlers
  const handleHoverStart = () => {
    if (ethicalStatus !== 'compliant') return;
    
    setIsHovered(true);
    setDimensionalState('hover');
    triggerScrollAnimation('venture-hover', {
      element: cardRef.current,
      intensity: featured ? 0.8 : 0.5
    });
  };

  const handleHoverEnd = () => {
    setIsHovered(false);
    setDimensionalState('idle');
  };

  const handleVentureSelect = () => {
    if (ethicalStatus !== 'compliant') return;
    
    setIsSelected(true);
    setDimensionalState('selected');
    
    // Spiritual selection ceremony
    triggerScrollAnimation('venture-select', {
      element: cardRef.current,
      spiritualSignificance: venture.legacy?.significance || 'moderate'
    });
    
    if (onVentureSelect) {
      onVentureSelect(venture, {
        dimensionalContext: dimensionalState,
        spiritualContext: spiritualPrinciples,
        ethicalStatus
      });
    }
  };

  // Sacred geometry calculations for orb animation
  const calculateOrbPosition = () => {
    if (!orbRef.current) return { x: 0, y: 0 };
    
    const progress = dimensionalProgress || 0;
    const angle = progress * Math.PI * 2;
    const radius = featured ? 20 : 15;
    
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius
    };
  };

  // Ethical content rendering with spiritual guardrails
  const renderEthicalContent = () => {
    const validation = validateContent(venture.description, {
      culturalContext,
      spiritualPrinciples,
      contentType: 'venture-description'
    });

    if (!validation.approved) {
      return (
        <div className="ethical-fallback">
          <sacred-text variant="protective">
            This venture description is undergoing spiritual review.
          </sacred-text>
        </div>
      );
    }

    return (
      <div ref={contentRef} className="venture-content">
        <h3 className="venture-name sacred-text">
          {validateContent(venture.name, {
            culturalContext,
            spiritualPrinciples,
            contentType: 'venture-name'
          }).approved ? venture.name : 'Sacred Venture'}
        </h3>
        
        <p className="venture-description spiritual-text">
          {validation.sanitizedContent}
        </p>
      </div>
    );
  };

  // Legacy impact visualization
  const renderLegacyMetrics = () => {
    if (!venture.legacy || ethicalStatus !== 'compliant') return null;

    return (
      <div className="legacy-metrics">
        <div className="impact-score">
          <span className="metric-label">Legacy Impact</span>
          <div className="score-bar">
            <div 
              className="score-fill" 
              style={{ width: `${venture.legacy.impactScore}%` }}
              data-ethical-score={venture.legacy.impactScore}
            />
          </div>
        </div>
        
        {venture.legacy.generations && (
          <div className="generational-impact">
            <span className="generations">
              {venture.legacy.generations} Generation Impact
            </span>
          </div>
        )}
      </div>
    );
  };

  // Dimensional orb animation component
  const DimensionalOrb = () => {
    const orbPosition = calculateOrbPosition();
    
    return (
      <motion.div
        ref={orbRef}
        className="dimensional-orb"
        animate={{
          x: orbPosition.x,
          y: orbPosition.y,
          scale: isHovered ? 1.2 : 1,
          opacity: dimensionalState === 'selected' ? 0.8 : 0.6
        }}
        transition={sacredAnimationPresets.orb}
        style={{
          '--orb-color': venture.branding?.primaryColor || '#4A90E2',
          '--spiritual-intensity': venture.legacy?.spiritualIntensity || 0.5
        }}
      />
    );
  };

  // Ethical status indicator
  const EthicalStatusIndicator = () => {
    const statusConfig = {
      'compliant': { color: 'var(--ethical-green)', label: 'Spiritually Compliant' },
      'validating': { color: 'var(--ethical-yellow)', label: 'Under Review' },
      'non-compliant': { color: 'var(--ethical-red)', label: 'Needs Adjustment' }
    };

    const config = statusConfig[ethicalStatus] || statusConfig.validating;

    return (
      <div 
        className="ethical-status-indicator"
        data-status={ethicalStatus}
        title={config.label}
      >
        <div 
          className="status-dot" 
          style={{ backgroundColor: config.color }}
        />
        <span className="status-label sacred-text-mini">
          {config.label}
        </span>
      </div>
    );
  };

  // Main component render with spiritual wrapper
  return (
    <motion.div
      ref={cardRef}
      className={`
        venture-card 
        venture-card--${layout}
        venture-card--${ethicalStatus}
        ${featured ? 'venture-card--featured' : ''}
        ${isSelected ? 'venture-card--selected' : ''}
        dimensional-element--venture
      `}
      data-venture-id={venture.id}
      data-ethical-status={ethicalStatus}
      data-dimensional-state={dimensionalState}
      data-legacy-tier={venture.legacy?.tier || 'standard'}
      onHoverStart={handleHoverStart}
      onHoverEnd={handleHoverEnd}
      onClick={handleVentureSelect}
      whileTap={{ scale: ethicalStatus === 'compliant' ? 0.95 : 1 }}
      variants={sacredAnimationPresets.ventureCard}
      initial="initial"
      animate={dimensionalState}
      layoutId={`venture-${venture.id}`}
      style={{
        '--venture-index': index,
        '--spiritual-weight': venture.legacy?.impactScore || 50,
        '--cultural-context': culturalContext.region || 'global'
      }}
    >
      {/* Dimensional Background Layer */}
      <div className="venture-card__dimensional">
        <DimensionalOrb />
        <div className="dimensional-glow" />
        <div className="sacred-geometry-pattern" />
      </div>

      {/* Ethical Compliance Layer */}
      <div className="venture-card__ethical">
        <EthicalStatusIndicator />
        
        {ethicalStatus === 'compliant' && (
          <div className="spiritual-blessing">
            <span className="blessing-icon">🕊️</span>
          </div>
        )}
      </div>

      {/* Main Content Layer */}
      <div className="venture-card__content">
        {/* Venture Branding with Sacred Validation */}
        <div className="venture-branding">
          {venture.branding?.logo && validateVisuals(venture.branding.logo, {
            culturalContext,
            spiritualPrinciples
          }).approved ? (
            <img 
              src={venture.branding.logo} 
              alt={`${venture.name} sacred logo`}
              className="venture-logo sacred-image"
              loading="lazy"
            />
          ) : (
            <div className="sacred-logo-placeholder">
              <span className="sacred-symbol">⚡</span>
            </div>
          )}
        </div>

        {/* Ethically Rendered Content */}
        {renderEthicalContent()}

        {/* Spiritual Metrics */}
        {renderLegacyMetrics()}

        {/* Venture Tags with Cultural Sensitivity */}
        {venture.tags && venture.tags.length > 0 && (
          <div className="venture-tags">
            {venture.tags.map((tag, tagIndex) => {
              const tagValidation = validateContent(tag, {
                culturalContext,
                spiritualPrinciples,
                contentType: 'venture-tag'
              });

              return tagValidation.approved ? (
                <span 
                  key={tagIndex}
                  className="venture-tag sacred-tag"
                >
                  {tag}
                </span>
              ) : null;
            }).filter(Boolean)}
          </div>
        )}

        {/* Interactive Elements */}
        <div className="venture-actions">
          <motion.button
            className="sacred-button venture-explore"
            whileHover={{ scale: ethicalStatus === 'compliant' ? 1.05 : 1 }}
            whileTap={{ scale: ethicalStatus === 'compliant' ? 0.95 : 1 }}
            disabled={ethicalStatus !== 'compliant'}
            data-ethical-action="explore-venture"
          >
            Explore Legacy
          </motion.button>
        </div>
      </div>

      {/* Performance Optimization Layer */}
      <div className="venture-card__performance">
        <div className="loading-optimization" />
        <div className="intersection-observer" />
      </div>
    </motion.div>
  );
};

// Prop validation with spiritual requirements
VentureCard.propTypes = {
  venture: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    tags: PropTypes.arrayOf(PropTypes.string),
    metrics: PropTypes.shape({
      spiritualAlignment: PropTypes.number,
      communityImpact: PropTypes.number,
      ethicalROI: PropTypes.number
    }),
    branding: PropTypes.shape({
      logo: PropTypes.string,
      primaryColor: PropTypes.string,
      secondaryColor: PropTypes.string
    }),
    legacy: PropTypes.shape({
      impactScore: PropTypes.number,
      generations: PropTypes.number,
      significance: PropTypes.oneOf(['low', 'moderate', 'high', 'sacred']),
      spiritualIntensity: PropTypes.number,
      tier: PropTypes.oneOf(['standard', 'enhanced', 'sacred'])
    }),
    dimensional: PropTypes.shape({
      scrollIntensity: PropTypes.number,
      parallaxDepth: PropTypes.number,
      spiritualReveal: PropTypes.bool
    })
  }).isRequired,
  
  index: PropTypes.number.isRequired,
  featured: PropTypes.bool,
  onVentureSelect: PropTypes.func,
  layout: PropTypes.oneOf(['grid', 'masonry', 'timeline', 'showcase']),
  ethicalConstraints: PropTypes.shape({
    culturalSensitivity: PropTypes.bool,
    spiritualCompliance: PropTypes.bool,
    legacyValidation: PropTypes.bool
  })
};

// Default spiritual props
VentureCard.defaultProps = {
  featured: false,
  layout: 'grid',
  ethicalConstraints: {
    culturalSensitivity: true,
    spiritualCompliance: true,
    legacyValidation: true
  }
};

// Performance optimization
export default React.memo(VentureCard, (prevProps, nextProps) => {
  // Custom comparison for spiritual and dimensional properties
  return (
    prevProps.venture.id === nextProps.venture.id &&
    prevProps.ethicalStatus === nextProps.ethicalStatus &&
    prevProps.index === nextProps.index &&
    prevProps.featured === nextProps.featured &&
    prevProps.layout === nextProps.layout
  );
});

// Export for dimensional integration
export { VentureCard };