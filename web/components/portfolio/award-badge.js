// web/components/portfolio/award-badge.js

'use client';

import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { useSpiritualContext } from '../../core/contexts/spiritual-context';
import { useEthicalValidation } from '../../core/hooks/use-ethical-validation';
import { validateAwardIntegrity } from '../../core/services/validation/ethical-validator';
import './award-badge.css';

/**
 * Enterprise AwardBadge Component
 * Displays awards with spiritual validation, cultural context, and legacy impact scoring
 * Part of the 42-feature Portfolio Showcase System
 */

const AwardLevels = {
  PLATINUM: 'platinum',
  GOLD: 'gold',
  SILVER: 'silver',
  BRONZE: 'bronze',
  SPIRITUAL: 'spiritual',
  LEGACY: 'legacy'
};

const CulturalContexts = {
  GLOBAL: 'global',
  REGIONAL: 'regional',
  LOCAL: 'local',
  CULTURAL: 'cultural',
  SPIRITUAL: 'spiritual'
};

const AwardBadge = ({
  award,
  size = 'medium',
  interactive = true,
  showValidation = true,
  onAwardSelect,
  className = '',
  ...props
}) => {
  const { spiritualPrinciples, culturalContext } = useSpiritualContext();
  const { validateContent } = useEthicalValidation();
  
  const [validationState, setValidationState] = React.useState({
    isValid: false,
    integrityScore: 0,
    culturalAppropriateness: true,
    spiritualAlignment: 0
  });

  const [isHovered, setIsHovered] = React.useState(false);
  const [isValidated, setIsValidated] = React.useState(false);

  // Spiritual validation effect
  React.useEffect(() => {
    const validateAward = async () => {
      try {
        const validation = await validateAwardIntegrity(award, spiritualPrinciples);
        
        setValidationState({
          isValid: validation.isValid,
          integrityScore: validation.integrityScore,
          culturalAppropriateness: validation.culturalAppropriateness,
          spiritualAlignment: validation.spiritualAlignment
        });

        setIsValidated(true);

        // Log spiritual analytics
        if (validation.spiritualAlignment < 0.7) {
          console.warn(`Award "${award.title}" has low spiritual alignment: ${validation.spiritualAlignment}`);
        }
      } catch (error) {
        console.error('Award validation failed:', error);
        setValidationState({
          isValid: false,
          integrityScore: 0,
          culturalAppropriateness: false,
          spiritualAlignment: 0
        });
      }
    };

    if (award && showValidation) {
      validateAward();
    }
  }, [award, spiritualPrinciples, showValidation]);

  // Handle award selection with spiritual consideration
  const handleAwardSelect = React.useCallback(() => {
    if (!interactive || !validationState.isValid) return;

    // Emit spiritual analytics event
    const analyticsEvent = {
      type: 'AWARD_SELECTED',
      awardId: award.id,
      integrityScore: validationState.integrityScore,
      spiritualAlignment: validationState.spiritualAlignment,
      timestamp: new Date().toISOString()
    };

    if (onAwardSelect) {
      onAwardSelect(award, analyticsEvent);
    }
  }, [interactive, validationState, award, onAwardSelect]);

  // Get badge styling based on level and validation
  const getBadgeStyles = () => {
    const baseStyles = {
      size: {
        small: 'award-badge--small',
        medium: 'award-badge--medium',
        large: 'award-badge--large',
        xlarge: 'award-badge--xlarge'
      }[size],
      level: `award-badge--${award.level || AwardLevels.SILVER}`,
      validated: isValidated ? 'award-badge--validated' : 'award-badge--unvalidated',
      valid: validationState.isValid ? 'award-badge--valid' : 'award-badge--invalid',
      interactive: interactive ? 'award-badge--interactive' : '',
      cultural: `award-badge--cultural-${award.culturalContext || CulturalContexts.GLOBAL}`
    };

    return Object.values(baseStyles).join(' ');
  };

  // Render integrity indicator
  const renderIntegrityIndicator = () => {
    if (!showValidation || !isValidated) return null;

    const integrityLevel = validationState.integrityScore >= 0.9 ? 'high' :
                          validationState.integrityScore >= 0.7 ? 'medium' : 'low';

    return (
      <motion.div 
        className={`award-badge__integrity award-badge__integrity--${integrityLevel}`}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 15 }}
      >
        <div className="award-badge__integrity-dot" />
        <span className="award-badge__integrity-tooltip">
          Integrity: {Math.round(validationState.integrityScore * 100)}%
        </span>
      </motion.div>
    );
  };

  // Render spiritual alignment indicator
  const renderSpiritualIndicator = () => {
    if (!showValidation || !isValidated || !validationState.spiritualAlignment) return null;

    return (
      <div className="award-badge__spiritual-alignment">
        <div 
          className="award-badge__spiritual-fill"
          style={{ width: `${validationState.spiritualAlignment * 100}%` }}
        />
        <span className="award-badge__spiritual-text">
          Spiritual: {Math.round(validationState.spiritualAlignment * 100)}%
        </span>
      </div>
    );
  };

  // Render cultural context badge
  const renderCulturalContext = () => {
    if (!award.culturalContext || award.culturalContext === CulturalContexts.GLOBAL) return null;

    return (
      <div className={`award-badge__cultural award-badge__cultural--${award.culturalContext}`}>
        {award.culturalContext.charAt(0).toUpperCase() + award.culturalContext.slice(1)}
      </div>
    );
  };

  if (!award) {
    console.error('AwardBadge: No award data provided');
    return null;
  }

  return (
    <motion.div
      className={`award-badge ${getBadgeStyles()} ${className}`}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={handleAwardSelect}
      whileHover={interactive ? { scale: 1.05, y: -2 } : {}}
      whileTap={interactive ? { scale: 0.95 } : {}}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      role={interactive ? "button" : "img"}
      aria-label={`Award: ${award.title}. ${validationState.isValid ? 'Validated' : 'Not validated'}`}
      tabIndex={interactive ? 0 : -1}
      {...props}
    >
      {/* Main Badge Container */}
      <div className="award-badge__container">
        
        {/* Award Icon/Image */}
        <div className="award-badge__icon">
          {award.icon ? (
            <img 
              src={award.icon} 
              alt={award.title}
              loading="lazy"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
          ) : null}
          <div className="award-badge__fallback-icon">
            {award.title.charAt(0).toUpperCase()}
          </div>
        </div>

        {/* Award Content */}
        <div className="award-badge__content">
          <h4 className="award-badge__title">{award.title}</h4>
          
          {award.organization && (
            <p className="award-badge__organization">{award.organization}</p>
          )}
          
          {award.year && (
            <p className="award-badge__year">{award.year}</p>
          )}
          
          {award.category && (
            <p className="award-badge__category">{award.category}</p>
          )}
        </div>

        {/* Validation Indicators */}
        {renderIntegrityIndicator()}
        {renderCulturalContext()}
      </div>

      {/* Spiritual Alignment Bar */}
      {renderSpiritualIndicator()}

      {/* Hover Details */}
      {isHovered && interactive && (
        <motion.div 
          className="award-badge__tooltip"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        >
          <div className="award-badge__tooltip-content">
            <h5>{award.title}</h5>
            {award.description && <p>{award.description}</p>}
            
            {showValidation && isValidated && (
              <div className="award-badge__validation-details">
                <div className="award-badge__validation-metric">
                  <span>Integrity Score</span>
                  <span>{Math.round(validationState.integrityScore * 100)}%</span>
                </div>
                <div className="award-badge__validation-metric">
                  <span>Spiritual Alignment</span>
                  <span>{Math.round(validationState.spiritualAlignment * 100)}%</span>
                </div>
                <div className="award-badge__validation-metric">
                  <span>Cultural Appropriate</span>
                  <span>{validationState.culturalAppropriateness ? '✓' : '✗'}</span>
                </div>
              </div>
            )}

            {award.significance && (
              <div className="award-badge__significance">
                <strong>Significance:</strong> {award.significance}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

// Prop Types with Spiritual Validation
AwardBadge.propTypes = {
  award: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    organization: PropTypes.string,
    year: PropTypes.number,
    category: PropTypes.string,
    level: PropTypes.oneOf(Object.values(AwardLevels)),
    culturalContext: PropTypes.oneOf(Object.values(CulturalContexts)),
    icon: PropTypes.string,
    description: PropTypes.string,
    significance: PropTypes.string,
    validation: PropTypes.shape({
      verified: PropTypes.bool,
      source: PropTypes.string,
      credibility: PropTypes.number
    })
  }).isRequired,
  size: PropTypes.oneOf(['small', 'medium', 'large', 'xlarge']),
  interactive: PropTypes.bool,
  showValidation: PropTypes.bool,
  onAwardSelect: PropTypes.func,
  className: PropTypes.string
};

// Default Props with Spiritual Defaults
AwardBadge.defaultProps = {
  size: 'medium',
  interactive: true,
  showValidation: true,
  className: ''
};

// Export with memo for performance optimization
export default React.memo(AwardBadge);

// Utility function for award data transformation
export const transformAwardData = (rawAward, spiritualPrinciples = {}) => {
  return {
    id: rawAward.id || `award-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    title: rawAward.title || 'Unnamed Award',
    organization: rawAward.organization || 'Unknown Organization',
    year: rawAward.year || new Date().getFullYear(),
    category: rawAward.category || 'General',
    level: Object.values(AwardLevels).includes(rawAward.level) ? rawAward.level : AwardLevels.SILVER,
    culturalContext: Object.values(CulturalContexts).includes(rawAward.culturalContext) 
      ? rawAward.culturalContext 
      : CulturalContexts.GLOBAL,
    icon: rawAward.icon || null,
    description: rawAward.description || '',
    significance: rawAward.significance || '',
    validation: {
      verified: rawAward.validation?.verified || false,
      source: rawAward.validation?.source || 'unknown',
      credibility: Math.min(Math.max(rawAward.validation?.credibility || 0.5, 0), 1)
    },
    // Spiritual metadata
    spiritualMetadata: {
      alignedWithPrinciples: spiritualPrinciples.truth && spiritualPrinciples.discipline && spiritualPrinciples.faith,
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};

// Award validation schema for spiritual compliance
export const AwardValidationSchema = {
  title: {
    required: true,
    maxLength: 100,
    spiritualCheck: true
  },
  organization: {
    required: true,
    maxLength: 150
  },
  year: {
    required: true,
    min: 1900,
    max: new Date().getFullYear()
  },
  culturalContext: {
    required: false,
    allowedValues: Object.values(CulturalContexts)
  },
  level: {
    required: true,
    allowedValues: Object.values(AwardLevels)
  }
};