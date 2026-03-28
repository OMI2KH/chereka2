'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpiritualContext } from '../../../core/contexts/spiritual-context';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { useSacredAnimation } from '../../../core/hooks/use-sacred-animation';
import EthicalToast from '../ui/feedback/ethical-toast';
import SpiritualLoading from '../ui/feedback/spiritual-loading';
import ImpactMetrics from './impact-metrics';
import TestimonialCarousel from './testimonial-carousel';
import AwardBadge from './award-badge';

/**
 * Enterprise-Grade Case Study Modal Component
 * Features: Spiritual Compliance, Dimensional Animations, Ethical Validation
 */

const CaseStudyModal = ({ 
  project, 
  isOpen, 
  onClose, 
  onNavigate 
}) => {
  // Spiritual Context Integration
  const { spiritualMode, culturalContext, ethicalStandards } = useSpiritualContext();
  
  // Ethical Validation Hook
  const { validateContent, checkCulturalSensitivity } = useEthicalValidation();
  
  // Sacred Animation System
  const { getSacredAnimation, getDimensionalTransition } = useSacredAnimation();
  
  // State Management
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [validationStatus, setValidationStatus] = useState('pending');
  const [ethicalAlerts, setEthicalAlerts] = useState([]);
  const [culturalWarnings, setCulturalWarnings] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [portalElement, setPortalElement] = useState(null);

  // Spiritual Compliance Constants
  const SACRED_ANIMATION_DURATION = 0.8;
  const ETHICAL_VALIDATION_TIMEOUT = 3000;

  // Initialize Portal
  useEffect(() => {
    const element = document.getElementById('modal-portal') || createPortalElement();
    setPortalElement(element);
    return () => {
      if (!document.getElementById('modal-portal')) {
        element.remove();
      }
    };
  }, []);

  const createPortalElement = () => {
    const element = document.createElement('div');
    element.id = 'modal-portal';
    element.setAttribute('data-spiritual-container', 'true');
    document.body.appendChild(element);
    return element;
  };

  // Ethical Content Validation
  const validateCaseStudyContent = useCallback(async () => {
    if (!project) return;

    setIsLoading(true);
    setValidationStatus('validating');

    try {
      const validationPromises = [
        validateContent(project.content),
        checkCulturalSensitivity(project.culturalElements),
        validateContent(project.testimonials),
        checkCulturalSensitivity(project.visuals)
      ];

      const results = await Promise.allSettled(validationPromises);
      
      const alerts = [];
      const warnings = [];

      results.forEach((result, index) => {
        if (result.status === 'fulfilled' && result.value) {
          if (result.value.ethicalAlerts) {
            alerts.push(...result.value.ethicalAlerts);
          }
          if (result.value.culturalWarnings) {
            warnings.push(...result.value.culturalWarnings);
          }
        }
      });

      setEthicalAlerts(alerts);
      setCulturalWarnings(warnings);
      setValidationStatus(alerts.length === 0 ? 'valid' : 'needs_review');

    } catch (error) {
      console.error('Ethical validation failed:', error);
      setValidationStatus('validation_failed');
    } finally {
      setIsLoading(false);
    }
  }, [project, validateContent, checkCulturalSensitivity]);

  // Auto-validate when project changes
  useEffect(() => {
    if (project && isOpen) {
      validateCaseStudyContent();
    }
  }, [project, isOpen, validateCaseStudyContent]);

  // Keyboard Accessibility & Spiritual Navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!isOpen) return;

      // Sacred Navigation Keys
      switch (event.key) {
        case 'Escape':
          event.preventDefault();
          handleSacredClose();
          break;
        case 'ArrowLeft':
          event.preventDefault();
          navigateSlide(-1);
          break;
        case 'ArrowRight':
          event.preventDefault();
          navigateSlide(1);
          break;
        case 'Tab':
          handleSpiritualTabNavigation(event);
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentSlide]);

  const handleSpiritualTabNavigation = (event) => {
    const focusableElements = portalElement?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (!focusableElements || focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  const handleSacredClose = () => {
    // Spiritual animation before close
    const closingAnimation = getSacredAnimation('modalClose');
    setTimeout(() => {
      onClose();
      setCurrentSlide(0);
      setActiveTab('overview');
    }, closingAnimation.duration * 1000);
  };

  const navigateSlide = (direction) => {
    if (!project?.gallery?.length) return;
    
    const newSlide = (currentSlide + direction + project.gallery.length) % project.gallery.length;
    setCurrentSlide(newSlide);
  };

  // Spiritual Animation Configurations
  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      rotateX: 10,
      transition: {
        duration: SACRED_ANIMATION_DURATION,
        ease: "easeInOut"
      }
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotateX: 0,
      transition: {
        duration: SACRED_ANIMATION_DURATION,
        ease: "easeInOut",
        staggerChildren: 0.1
      }
    }
  };

  const contentVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  // Render Ethical Compliance Badges
  const renderComplianceBadges = () => {
    if (!project?.compliance) return null;

    return (
      <div className="compliance-badges" data-spiritual-group="compliance">
        {project.compliance.includes('ethical_ai') && (
          <AwardBadge 
            type="ethical_ai" 
            size="small" 
            spiritualMode={spiritualMode}
          />
        )}
        {project.compliance.includes('cultural_sensitive') && (
          <AwardBadge 
            type="cultural" 
            size="small" 
            spiritualMode={spiritualMode}
          />
        )}
        {project.compliance.includes('accessibility') && (
          <AwardBadge 
            type="accessibility" 
            size="small" 
            spiritualMode={spiritualMode}
          />
        )}
      </div>
    );
  };

  // Render Validation Status
  const renderValidationStatus = () => {
    if (validationStatus === 'validating') {
      return <SpiritualLoading size="small" message="Validating spiritual compliance..." />;
    }

    if (ethicalAlerts.length > 0 || culturalWarnings.length > 0) {
      return (
        <div className="validation-warnings" data-spiritual-alert="true">
          <EthicalToast 
            type="warning"
            message="Content requires ethical review"
            spiritualMode={spiritualMode}
          />
        </div>
      );
    }

    return (
      <div className="validation-success" data-spiritual-confirmation="true">
        <AwardBadge type="validated" size="small" spiritualMode={spiritualMode} />
      </div>
    );
  };

  if (!portalElement || !project) return null;

  return createPortal(
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          {/* Sacred Backdrop */}
          <motion.div
            className="sacred-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleSacredClose}
            data-spiritual-backdrop="true"
          />
          
          {/* Main Modal Container */}
          <motion.div
            className={`case-study-modal spiritual-modal ${spiritualMode}`}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            role="dialog"
            aria-labelledby="case-study-title"
            aria-modal="true"
            data-cultural-context={culturalContext}
            data-ethical-standards={ethicalStandards}
          >
            {/* Spiritual Header */}
            <motion.header 
              className="modal-header sacred-header"
              variants={contentVariants}
            >
              <div className="header-content">
                {renderComplianceBadges()}
                <h1 id="case-study-title" className="sacred-title">
                  {project.title}
                </h1>
                {renderValidationStatus()}
              </div>
              
              <button
                className="close-button sacred-close"
                onClick={handleSacredClose}
                aria-label="Close case study modal"
                data-spiritual-action="close"
              >
                <span className="sacred-icon" aria-hidden="true">✕</span>
              </button>
            </motion.header>

            {/* Main Content Area */}
            <motion.div 
              className="modal-content"
              variants={contentVariants}
            >
              {isLoading ? (
                <div className="loading-container">
                  <SpiritualLoading 
                    message="Loading sacred case study..." 
                    spiritualMode={spiritualMode}
                  />
                </div>
              ) : (
                <>
                  {/* Navigation Tabs */}
                  <nav className="sacred-tabs" role="tablist">
                    {['overview', 'impact', 'gallery', 'testimonials', 'technology'].map(tab => (
                      <button
                        key={tab}
                        role="tab"
                        aria-selected={activeTab === tab}
                        onClick={() => setActiveTab(tab)}
                        className={`tab-button ${activeTab === tab ? 'active' : ''}`}
                        data-spiritual-tab={tab}
                      >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                      </button>
                    ))}
                  </nav>

                  {/* Tab Content */}
                  <div className="tab-content" data-active-tab={activeTab}>
                    {/* Overview Tab */}
                    {activeTab === 'overview' && (
                      <motion.section
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="overview-content"
                      >
                        <div className="project-meta">
                          <span className="project-category">{project.category}</span>
                          <span className="project-year">{project.year}</span>
                          <span className="project-duration">{project.duration}</span>
                        </div>
                        
                        <div className="challenge-solution">
                          <div className="challenge-section">
                            <h3>Sacred Challenge</h3>
                            <p>{project.challenge}</p>
                          </div>
                          
                          <div className="solution-section">
                            <h3>Spiritual Solution</h3>
                            <p>{project.solution}</p>
                          </div>
                        </div>

                        <div className="key-features">
                          <h3>Divine Features</h3>
                          <ul>
                            {project.features?.map((feature, index) => (
                              <li key={index}>{feature}</li>
                            ))}
                          </ul>
                        </div>
                      </motion.section>
                    )}

                    {/* Impact Metrics Tab */}
                    {activeTab === 'impact' && (
                      <motion.section
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="impact-content"
                      >
                        <ImpactMetrics 
                          metrics={project.metrics}
                          spiritualMode={spiritualMode}
                        />
                      </motion.section>
                    )}

                    {/* Gallery Tab */}
                    {activeTab === 'gallery' && project.gallery && (
                      <motion.section
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="gallery-content"
                      >
                        <div className="gallery-container">
                          <button 
                            className="gallery-nav prev"
                            onClick={() => navigateSlide(-1)}
                            aria-label="Previous image"
                          >
                            ‹
                          </button>
                          
                          <div className="current-slide">
                            <img 
                              src={project.gallery[currentSlide]} 
                              alt={`Project visual ${currentSlide + 1}`}
                              loading="lazy"
                            />
                          </div>
                          
                          <button 
                            className="gallery-nav next"
                            onClick={() => navigateSlide(1)}
                            aria-label="Next image"
                          >
                            ›
                          </button>
                          
                          <div className="gallery-indicator">
                            {currentSlide + 1} / {project.gallery.length}
                          </div>
                        </div>
                      </motion.section>
                    )}

                    {/* Testimonials Tab */}
                    {activeTab === 'testimonials' && project.testimonials && (
                      <motion.section
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="testimonials-content"
                      >
                        <TestimonialCarousel 
                          testimonials={project.testimonials}
                          spiritualMode={spiritualMode}
                        />
                      </motion.section>
                    )}

                    {/* Technology Tab */}
                    {activeTab === 'technology' && project.technology && (
                      <motion.section
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="technology-content"
                      >
                        <div className="tech-stack">
                          <h3>Sacred Technology Stack</h3>
                          <div className="tech-grid">
                            {project.technology.map((tech, index) => (
                              <div key={index} className="tech-item">
                                <span className="tech-name">{tech.name}</span>
                                <span className="tech-purpose">{tech.purpose}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.section>
                    )}
                  </div>
                </>
              )}
            </motion.div>

            {/* Spiritual Footer */}
            <motion.footer 
              className="modal-footer sacred-footer"
              variants={contentVariants}
            >
              <div className="footer-actions">
                <button 
                  className="sacred-button secondary"
                  onClick={handleSacredClose}
                >
                  Close Blessing
                </button>
                
                {onNavigate && (
                  <button 
                    className="sacred-button primary"
                    onClick={() => onNavigate(project)}
                    data-spiritual-action="navigate"
                  >
                    Explore Deeper
                  </button>
                )}
              </div>
              
              <div className="legacy-info">
                <span className="legacy-badge">
                  Legacy Impact: {project.legacyImpact || 'Generational'}
                </span>
              </div>
            </motion.footer>
          </motion.div>

          {/* Ethical Alerts Display */}
          <AnimatePresence>
            {ethicalAlerts.length > 0 && (
              <div className="ethical-alerts-container">
                {ethicalAlerts.map((alert, index) => (
                  <EthicalToast
                    key={index}
                    type={alert.severity}
                    message={alert.message}
                    spiritualMode={spiritualMode}
                    autoClose={false}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>,
    portalElement
  );
};

// Prop Validation with Spiritual Requirements
CaseStudyModal.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    category: PropTypes.string,
    year: PropTypes.string,
    duration: PropTypes.string,
    challenge: PropTypes.string,
    solution: PropTypes.string,
    features: PropTypes.arrayOf(PropTypes.string),
    metrics: PropTypes.object,
    gallery: PropTypes.arrayOf(PropTypes.string),
    testimonials: PropTypes.arrayOf(PropTypes.object),
    technology: PropTypes.arrayOf(PropTypes.object),
    compliance: PropTypes.arrayOf(PropTypes.oneOf([
      'ethical_ai',
      'cultural_sensitive', 
      'accessibility',
      'spiritual_aligned'
    ])),
    legacyImpact: PropTypes.string,
    content: PropTypes.object,
    culturalElements: PropTypes.object,
    visuals: PropTypes.object
  }).isRequired,
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onNavigate: PropTypes.func
};

export default React.memo(CaseStudyModal);