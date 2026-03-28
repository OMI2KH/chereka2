// web/components/portfolio/testimonial-carousel.js

'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpiritualTiming } from '../../core/hooks/use-spiritual-timing';
import { useEthicalValidation } from '../../core/hooks/use-ethical-validation';
import { SacredCard } from '../ui/cards/sacred-card';
import { ValueBadge } from '../ui/cards/value-badge';
import { SpiritualLoading } from '../ui/feedback/spiritual-loading';
import { EthicalToast } from '../ui/feedback/ethical-toast';

/**
 * Enterprise Testimonial Carousel Component
 * Features spiritual animations, ethical validation, and dimensional UX
 * Part of the 42-feature Portfolio Showcase System
 */

// Spiritual animation presets
const CAROUSEL_ANIMATIONS = {
  enter: (direction) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
    scale: 0.9,
    rotateY: direction > 0 ? 15 : -15,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    rotateY: 0,
  },
  exit: (direction) => ({
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
    scale: 0.9,
    rotateY: direction < 0 ? 15 : -15,
  }),
};

// Ethical content validation schema
const TESTIMONIAL_SCHEMA = {
  required: ['id', 'name', 'role', 'company', 'message', 'impactMetrics'],
  ethicalRules: {
    maxLength: 500,
    prohibitedContent: ['hate-speech', 'misinformation', 'commercial-endorsements'],
    spiritualAlignment: ['truth', 'discipline', 'faith'],
  },
};

export const TestimonialCarousel = ({
  testimonials = [],
  autoPlay = true,
  interval = 8000,
  showImpactMetrics = true,
  enableEthicalValidation = true,
  spiritualTheme = 'light',
  onTestimonialChange,
  className = '',
}) => {
  // Spiritual state management
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [validatedTestimonials, setValidatedTestimonials] = useState([]);
  const [ethicalAlerts, setEthicalAlerts] = useState([]);

  // Enterprise hooks
  const { getSacredTiming } = useSpiritualTiming();
  const { validateContent, checkSpiritualAlignment } = useEthicalValidation();

  // Memoized testimonial processing
  const processedTestimonials = useMemo(() => {
    if (!enableEthicalValidation) return testimonials;

    return testimonials.map((testimonial, index) => {
      const validation = validateContent(testimonial, TESTIMONIAL_SCHEMA);
      
      if (!validation.isValid) {
        setEthicalAlerts(prev => [...prev, {
          id: `testimonial-${testimonial.id}-error`,
          message: `Testimonial ${index + 1} failed ethical validation`,
          type: 'warning',
          timestamp: Date.now(),
        }]);
      }

      return {
        ...testimonial,
        isValid: validation.isValid,
        spiritualScore: checkSpiritualAlignment(testimonial.message),
        validationIssues: validation.issues,
      };
    }).filter(t => t.isValid);
  }, [testimonials, enableEthicalValidation, validateContent, checkSpiritualAlignment]);

  // Spiritual auto-advance with sacred timing
  useEffect(() => {
    if (!autoPlay || processedTestimonials.length <= 1) return;

    const sacredInterval = getSacredTiming(interval);
    const timer = setInterval(() => {
      handleNext();
    }, sacredInterval);

    return () => clearInterval(timer);
  }, [autoPlay, processedTestimonials.length, interval, getSacredTiming]);

  // Enterprise-grade navigation handlers
  const handleNext = useCallback(() => {
    if (isAnimating || processedTestimonials.length <= 1) return;
    
    setIsAnimating(true);
    setDirection(1);
    setCurrentIndex(prev => 
      prev === processedTestimonials.length - 1 ? 0 : prev + 1
    );
    
    onTestimonialChange?.(currentIndex, 'next');
  }, [isAnimating, processedTestimonials.length, currentIndex, onTestimonialChange]);

  const handlePrev = useCallback(() => {
    if (isAnimating || processedTestimonials.length <= 1) return;
    
    setIsAnimating(true);
    setDirection(-1);
    setCurrentIndex(prev => 
      prev === 0 ? processedTestimonials.length - 1 : prev - 1
    );
    
    onTestimonialChange?.(currentIndex, 'prev');
  }, [isAnimating, processedTestimonials.length, currentIndex, onTestimonialChange]);

  const handleDotClick = useCallback((index) => {
    if (isAnimating || index === currentIndex) return;
    
    setIsAnimating(true);
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    
    onTestimonialChange?.(index, 'dot');
  }, [isAnimating, currentIndex, onTestimonialChange]);

  // Animation completion handler
  const handleAnimationComplete = useCallback(() => {
    setIsAnimating(false);
  }, []);

  // Spiritual impact metrics calculator
  const calculateImpactScore = useCallback((metrics) => {
    if (!metrics) return 0;
    
    const weights = {
      projectSuccess: 0.3,
      clientSatisfaction: 0.25,
      timelineAdherence: 0.2,
      budgetEfficiency: 0.15,
      spiritualAlignment: 0.1,
    };

    return Object.entries(metrics).reduce((score, [key, value]) => {
      return score + (value * (weights[key] || 0));
    }, 0);
  }, []);

  // Current testimonial with fallback protection
  const currentTestimonial = processedTestimonials[currentIndex] || null;

  if (processedTestimonials.length === 0) {
    return (
      <div className={`sacred-testimonial-empty ${className}`}>
        <SpiritualLoading 
          message="Validating spiritual testimonials..."
          size="medium"
          theme={spiritualTheme}
        />
        <p className="sacred-empty-message">
          No ethically validated testimonials available
        </p>
      </div>
    );
  }

  return (
    <div className={`sacred-testimonial-carousel ${className}`}>
      {/* Ethical Alerts Display */}
      <div className="ethical-alerts-container">
        {ethicalAlerts.slice(0, 3).map(alert => (
          <EthicalToast
            key={alert.id}
            message={alert.message}
            type={alert.type}
            onClose={() => setEthicalAlerts(prev => 
              prev.filter(a => a.id !== alert.id)
            )}
            autoHide={true}
            duration={5000}
          />
        ))}
      </div>

      {/* Main Carousel Container */}
      <div className="carousel-container">
        {/* Navigation Arrows */}
        {processedTestimonials.length > 1 && (
          <>
            <button
              className="carousel-arrow carousel-arrow-prev"
              onClick={handlePrev}
              disabled={isAnimating}
              aria-label="Previous testimonial"
            >
              <motion.svg
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" />
              </motion.svg>
            </button>

            <button
              className="carousel-arrow carousel-arrow-next"
              onClick={handleNext}
              disabled={isAnimating}
              aria-label="Next testimonial"
            >
              <motion.svg
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path d="M9 18l6-6-6-6" strokeWidth="2" strokeLinecap="round" />
              </motion.svg>
            </button>
          </>
        )}

        {/* Animated Testimonial Content */}
        <div className="carousel-content">
          <AnimatePresence mode="wait" custom={direction}>
            {currentTestimonial && (
              <motion.div
                key={currentTestimonial.id}
                custom={direction}
                variants={CAROUSEL_ANIMATIONS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                  scale: { duration: 0.3 },
                  rotateY: { duration: 0.4 },
                }}
                onAnimationComplete={handleAnimationComplete}
                className="testimonial-slide"
              >
                <SacredCard
                  theme={spiritualTheme}
                  elevation="medium"
                  className="testimonial-card"
                >
                  {/* Testimonial Header */}
                  <div className="testimonial-header">
                    <div className="client-avatar">
                      {currentTestimonial.avatar ? (
                        <img
                          src={currentTestimonial.avatar}
                          alt={`${currentTestimonial.name} avatar`}
                          className="avatar-image"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                          }}
                        />
                      ) : null}
                      <div className="avatar-fallback">
                        {currentTestimonial.name.charAt(0).toUpperCase()}
                      </div>
                    </div>

                    <div className="client-info">
                      <h3 className="client-name">{currentTestimonial.name}</h3>
                      <p className="client-role">{currentTestimonial.role}</p>
                      <p className="client-company">{currentTestimonial.company}</p>
                      
                      {/* Spiritual Alignment Badge */}
                      {currentTestimonial.spiritualScore && (
                        <ValueBadge
                          value={currentTestimonial.spiritualScore}
                          type="spiritual"
                          size="small"
                          className="spiritual-badge"
                        />
                      )}
                    </div>
                  </div>

                  {/* Testimonial Message */}
                  <div className="testimonial-message">
                    <blockquote className="sacred-quote">
                      "{currentTestimonial.message}"
                    </blockquote>
                  </div>

                  {/* Impact Metrics */}
                  {showImpactMetrics && currentTestimonial.impactMetrics && (
                    <div className="impact-metrics">
                      <h4 className="metrics-title">Spiritual Impact</h4>
                      <div className="metrics-grid">
                        {Object.entries(currentTestimonial.impactMetrics).map(([key, value]) => (
                          <div key={key} className="metric-item">
                            <span className="metric-label">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </span>
                            <div className="metric-bar">
                              <div 
                                className="metric-fill"
                                style={{ width: `${value * 100}%` }}
                              />
                            </div>
                            <span className="metric-value">
                              {Math.round(value * 100)}%
                            </span>
                          </div>
                        ))}
                      </div>
                      
                      {/* Overall Impact Score */}
                      <div className="overall-impact">
                        <ValueBadge
                          value={calculateImpactScore(currentTestimonial.impactMetrics)}
                          type="impact"
                          size="medium"
                          label="Overall Impact"
                        />
                      </div>
                    </div>
                  )}

                  {/* Project/Service Reference */}
                  {currentTestimonial.project && (
                    <div className="project-reference">
                      <span className="reference-label">Project:</span>
                      <span className="reference-value">{currentTestimonial.project}</span>
                    </div>
                  )}
                </SacredCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation Dots */}
        {processedTestimonials.length > 1 && (
          <div className="carousel-dots">
            {processedTestimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => handleDotClick(index)}
                disabled={isAnimating}
                aria-label={`Go to testimonial ${index + 1}`}
              >
                <motion.span
                  className="dot-inner"
                  animate={{
                    scale: index === currentIndex ? 1.2 : 1,
                    opacity: index === currentIndex ? 1 : 0.6,
                  }}
                  transition={{ duration: 0.2 }}
                />
              </button>
            ))}
          </div>
        )}

        {/* Carousel Progress */}
        {autoPlay && processedTestimonials.length > 1 && (
          <div className="carousel-progress">
            <motion.div
              className="progress-bar"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ 
                duration: interval / 1000, 
                ease: "linear",
                repeat: Infinity 
              }}
            />
          </div>
        )}
      </div>

      {/* Spiritual Performance Metrics */}
      <div className="spiritual-metrics">
        <div className="metric-item">
          <span className="metric-label">Ethical Compliance</span>
          <span className="metric-value">
            {((processedTestimonials.length / testimonials.length) * 100).toFixed(1)}%
          </span>
        </div>
        <div className="metric-item">
          <span className="metric-label">Spiritual Alignment</span>
          <span className="metric-value">
            {processedTestimonials.reduce((acc, t) => acc + (t.spiritualScore || 0), 0) / processedTestimonials.length}%
          </span>
        </div>
      </div>
    </div>
  );
};

// Prop types for enterprise development
TestimonialCarousel.propTypes = {
  testimonials: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    company: PropTypes.string.isRequired,
    message: PropTypes.string.isRequired,
    avatar: PropTypes.string,
    impactMetrics: PropTypes.shape({
      projectSuccess: PropTypes.number,
      clientSatisfaction: PropTypes.number,
      timelineAdherence: PropTypes.number,
      budgetEfficiency: PropTypes.number,
      spiritualAlignment: PropTypes.number,
    }),
    project: PropTypes.string,
    date: PropTypes.string,
  })).isRequired,
  autoPlay: PropTypes.bool,
  interval: PropTypes.number,
  showImpactMetrics: PropTypes.bool,
  enableEthicalValidation: PropTypes.bool,
  spiritualTheme: PropTypes.oneOf(['light', 'dark', 'dimensional']),
  onTestimonialChange: PropTypes.func,
  className: PropTypes.string,
};

TestimonialCarousel.defaultProps = {
  testimonials: [],
  autoPlay: true,
  interval: 8000,
  showImpactMetrics: true,
  enableEthicalValidation: true,
  spiritualTheme: 'light',
};

export default TestimonialCarousel;