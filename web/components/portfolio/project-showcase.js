'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDimensionScroll } from '../../../core/hooks/use-dimension-scroll';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import EthicalDialog from '../ui/modals/ethical-dialog';
import SpiritualLoading from '../ui/feedback/spiritual-loading';
import DimensionPreview from '../ui/modals/dimension-preview';
import ImpactMetrics from './impact-metrics';
import CaseStudyModal from './case-study-modal';
import ClientLogos from './client-logos';
import TestimonialCarousel from './testimonial-carousel';
import AwardBadge from './award-badge';

/**
 * ENTERPRISE-GRADE PROJECT SHOWCASE COMPONENT
 * Spiritual Technology Compliant | 4D Ready | Legacy Building Enabled
 */

const ProjectShowcase = ({ 
  project, 
  ventureId, 
  showcaseMode = 'dimensional',
  ethicalValidationLevel = 'enterprise'
}) => {
  // Spiritual State Management
  const [currentDimension, setCurrentDimension] = useState('overview');
  const [isEthicalValid, setIsEthicalValid] = useState(false);
  const [spiritualLoading, setSpiritualLoading] = useState(true);
  const [showCaseStudy, setShowCaseStudy] = useState(false);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  // Enterprise Refs
  const showcaseRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const ethicalValidatorRef = useRef(null);

  // Spiritual Hooks
  const { registerScrollElement, getScrollProgress } = useDimensionScroll();
  const { validateContent, getEthicalScore } = useEthicalValidation();
  const { getSacredTiming, waitForSpiritualReady } = useSpiritualTiming();

  // Dimensional Configuration
  const DIMENSIONS = {
    overview: { depth: 0, parallax: 1.0 },
    gallery: { depth: 50, parallax: 1.2 },
    impact: { depth: 100, parallax: 1.5 },
    legacy: { depth: 150, parallax: 2.0 }
  };

  /**
   * ENTERPRISE INITIALIZATION
   * Spiritual Compliance First
   */
  useEffect(() => {
    const initializeSacredShowcase = async () => {
      try {
        setSpiritualLoading(true);

        // 1. Ethical Validation
        const ethicalResult = await validateContent({
          type: 'project_showcase',
          content: project,
          ventureId,
          validationLevel: ethicalValidationLevel
        });

        if (!ethicalResult.approved) {
          throw new Error(`Ethical validation failed: ${ethicalResult.reason}`);
        }

        setIsEthicalValid(true);

        // 2. Spiritual Timing Alignment
        await waitForSpiritualReady('project_reveal');

        // 3. Dimensional Scroll Registration
        if (showcaseRef.current) {
          registerScrollElement(showcaseRef.current, {
            type: 'project_showcase',
            dimensions: DIMENSIONS,
            spiritualWeight: project.legacyScore || 50
          });
        }

        // 4. Legacy Building Initialization
        if (project.legacyMetrics) {
          initializeLegacyTracking();
        }

      } catch (error) {
        console.error('Sacred showcase initialization failed:', error);
        // Fallback to ethical error state
        handleEthicalFailure(error);
      } finally {
        setSpiritualLoading(false);
      }
    };

    initializeSacredShowcase();
  }, [project, ventureId]);

  /**
   * LEGACY BUILDING SYSTEM
   * Enterprise-Grade Impact Tracking
   */
  const initializeLegacyTracking = () => {
    if (typeof window !== 'undefined' && window.spiritualAnalytics) {
      window.spiritualAnalytics.trackLegacyEvent({
        type: 'project_view',
        projectId: project.id,
        ventureId,
        legacyScore: project.legacyScore,
        generationalImpact: project.generationalImpact
      });
    }
  };

  /**
   * ETHICAL FAILURE HANDLING
   * Spiritual Compliance Protocol
   */
  const handleEthicalFailure = (error) => {
    // Log to spiritual analytics
    if (typeof window !== 'undefined' && window.ethicalMonitor) {
      window.ethicalMonitor.reportViolation({
        component: 'ProjectShowcase',
        error: error.message,
        severity: 'high',
        spiritualContext: project.spiritualContext
      });
    }
  };

  /**
   * DIMENSIONAL TRANSITION SYSTEM
   * 4D Scroll Integration
   */
  const handleDimensionChange = async (newDimension) => {
    // Spiritual timing for transitions
    await getSacredTiming('dimension_transition');
    
    setCurrentDimension(newDimension);
    
    // Track dimensional analytics
    if (typeof window !== 'undefined' && window.dimensionalAnalytics) {
      window.dimensionalAnalytics.trackDimensionChange({
        from: currentDimension,
        to: newDimension,
        projectId: project.id,
        scrollProgress: getScrollProgress()
      });
    }
  };

  /**
   * CASE STUDY REVEAL
   * Spiritual Storytelling Protocol
   */
  const handleCaseStudyReveal = async () => {
    // Ethical validation for case study content
    const caseStudyValidation = await validateContent({
      type: 'case_study',
      content: project.caseStudy,
      validationLevel: 'strict'
    });

    if (caseStudyValidation.approved) {
      setShowCaseStudy(true);
      
      // Spiritual analytics for engagement
      if (typeof window !== 'undefined' && window.spiritualAnalytics) {
        window.spiritualAnalytics.trackEngagement({
          type: 'case_study_view',
          projectId: project.id,
          spiritualDepth: project.spiritualContext?.depth || 'medium'
        });
      }
    }
  };

  /**
   * GALLERY NAVIGATION
   * 3D Spatial Interface Ready
   */
  const handleGalleryNavigation = (direction) => {
    const newIndex = direction === 'next' 
      ? (activeGalleryIndex + 1) % project.gallery.length
      : (activeGalleryIndex - 1 + project.gallery.length) % project.gallery.length;
    
    setActiveGalleryIndex(newIndex);

    // 3D spatial analytics
    if (typeof window !== 'undefined' && window.spatialAnalytics) {
      window.spatialAnalytics.trackGalleryNavigation({
        projectId: project.id,
        fromIndex: activeGalleryIndex,
        toIndex: newIndex,
        interactionType: 'gallery_swipe'
      });
    }
  };

  /**
   * LEGACY IMPACT CALCULATION
   * Generational Value Engine
   */
  const calculateLegacyImpact = () => {
    if (!project.impactMetrics) return null;

    const {
      culturalPreservation = 0,
      communityGrowth = 0,
      spiritualAlignment = 0,
      ethicalROI = 0
    } = project.impactMetrics;

    // Sacred algorithm for legacy scoring
    const legacyScore = (
      (culturalPreservation * 0.3) +
      (communityGrowth * 0.25) + 
      (spiritualAlignment * 0.3) +
      (ethicalROI * 0.15)
    );

    return {
      score: Math.min(100, Math.max(0, legacyScore)),
      breakdown: {
        culturalPreservation,
        communityGrowth,
        spiritualAlignment,
        ethicalROI
      }
    };
  };

  // Render spiritual loading state
  if (spiritualLoading) {
    return (
      <div className="sacred-loading-container">
        <SpiritualLoading 
          type="project_reveal"
          message="Initializing sacred showcase..."
          spiritualContext={project.spiritualContext}
        />
      </div>
    );
  }

  // Render ethical failure state
  if (!isEthicalValid) {
    return (
      <EthicalDialog
        type="content_rejection"
        message="This project content requires spiritual review"
        severity="medium"
        onResolution={handleEthicalFailure}
      />
    );
  }

  return (
    <div 
      ref={showcaseRef}
      className="project-showcase sacred-container"
      data-venture={ventureId}
      data-spiritual-context={project.spiritualContext?.level || 'standard'}
      data-legacy-score={project.legacyScore}
    >
      {/* DIMENSIONAL NAVIGATION ORB */}
      <div className="dimensional-nav-orb">
        {Object.keys(DIMENSIONS).map((dimension) => (
          <motion.button
            key={dimension}
            className={`dimension-tab ${currentDimension === dimension ? 'active' : ''}`}
            onClick={() => handleDimensionChange(dimension)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            data-depth={DIMENSIONS[dimension].depth}
          >
            {dimension.charAt(0).toUpperCase() + dimension.slice(1)}
          </motion.button>
        ))}
      </div>

      {/* SCROLL-CONTAINER WITH 4D EFFECTS */}
      <div 
        ref={scrollContainerRef}
        className="dimensional-scroll-container"
        data-current-dimension={currentDimension}
      >
        <AnimatePresence mode="wait">
          {/* OVERVIEW DIMENSION */}
          {currentDimension === 'overview' && (
            <motion.section
              key="overview"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="showcase-dimension overview-dimension"
            >
              {/* SACRED PROJECT HEADER */}
              <div className="sacred-project-header">
                <div className="legacy-badges">
                  {project.awards?.map((award, index) => (
                    <AwardBadge
                      key={award.id}
                      award={award}
                      index={index}
                      spiritualContext={project.spiritualContext}
                    />
                  ))}
                </div>
                
                <h1 className="project-title sacred-text">
                  {project.title}
                </h1>
                
                <p className="project-subtitle spiritual-message">
                  {project.subtitle}
                </p>

                {/* LEGACY SCORE INDICATOR */}
                {project.legacyScore && (
                  <div className="legacy-score-indicator">
                    <div 
                      className="legacy-score-fill"
                      style={{ width: `${project.legacyScore}%` }}
                      data-score={project.legacyScore}
                    />
                    <span className="legacy-score-text">
                      Legacy Impact: {project.legacyScore}%
                    </span>
                  </div>
                )}
              </div>

              {/* CLIENT LOGOS WITH SPIRITUAL VALIDATION */}
              {project.clients && (
                <ClientLogos 
                  clients={project.clients}
                  ventureId={ventureId}
                  validationLevel={ethicalValidationLevel}
                />
              )}

              {/* PROJECT GALLERY PREVIEW */}
              {project.gallery && project.gallery.length > 0 && (
                <div className="gallery-preview">
                  <motion.div 
                    className="main-gallery-image"
                    onClick={() => handleDimensionChange('gallery')}
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <img 
                      src={project.gallery[0]} 
                      alt={`${project.title} showcase`}
                      loading="lazy"
                    />
                    <div className="gallery-overlay">
                      <span>Explore Gallery</span>
                    </div>
                  </motion.div>
                </div>
              )}

              {/* CASE STUDY CTA */}
              {project.caseStudy && (
                <motion.button
                  className="case-study-cta sacred-button"
                  onClick={handleCaseStudyReveal}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Explore Sacred Story
                </motion.button>
              )}
            </motion.section>
          )}

          {/* GALLERY DIMENSION */}
          {currentDimension === 'gallery' && (
            <motion.section
              key="gallery"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="showcase-dimension gallery-dimension"
            >
              <div className="gallery-container">
                <button 
                  className="gallery-nav prev"
                  onClick={() => handleGalleryNavigation('prev')}
                  aria-label="Previous image"
                >
                  ‹
                </button>

                <motion.div 
                  key={activeGalleryIndex}
                  className="gallery-image-active"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <img 
                    src={project.gallery[activeGalleryIndex]} 
                    alt={`${project.title} - Image ${activeGalleryIndex + 1}`}
                  />
                </motion.div>

                <button 
                  className="gallery-nav next"
                  onClick={() => handleGalleryNavigation('next')}
                  aria-label="Next image"
                >
                  ›
                </button>

                <div className="gallery-indicators">
                  {project.gallery.map((_, index) => (
                    <button
                      key={index}
                      className={`indicator ${index === activeGalleryIndex ? 'active' : ''}`}
                      onClick={() => setActiveGalleryIndex(index)}
                    />
                  ))}
                </div>
              </div>
            </motion.section>
          )}

          {/* IMPACT DIMENSION */}
          {currentDimension === 'impact' && (
            <motion.section
              key="impact"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="showcase-dimension impact-dimension"
            >
              <ImpactMetrics
                metrics={project.impactMetrics}
                legacyImpact={calculateLegacyImpact()}
                ventureId={ventureId}
                spiritualContext={project.spiritualContext}
              />

              {/* TESTIMONIAL CAROUSEL */}
              {project.testimonials && project.testimonials.length > 0 && (
                <TestimonialCarousel
                  testimonials={project.testimonials}
                  autoPlay={true}
                  spiritualValidation={true}
                />
              )}
            </motion.section>
          )}

          {/* LEGACY DIMENSION */}
          {currentDimension === 'legacy' && (
            <motion.section
              key="legacy"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -100 }}
              className="showcase-dimension legacy-dimension"
            >
              <div className="legacy-building-interface">
                <h2 className="legacy-title sacred-text">
                  Generational Impact
                </h2>
                
                <div className="legacy-metrics-grid">
                  <div className="legacy-metric">
                    <div className="metric-value">
                      {project.legacyMetrics?.culturalPreservation || 0}%
                    </div>
                    <div className="metric-label">Cultural Preservation</div>
                  </div>
                  
                  <div className="legacy-metric">
                    <div className="metric-value">
                      {project.legacyMetrics?.communityGrowth || 0}%
                    </div>
                    <div className="metric-label">Community Growth</div>
                  </div>
                  
                  <div className="legacy-metric">
                    <div className="metric-value">
                      {project.legacyMetrics?.spiritualAlignment || 0}%
                    </div>
                    <div className="metric-label">Spiritual Alignment</div>
                  </div>
                  
                  <div className="legacy-metric">
                    <div className="metric-value">
                      {project.legacyMetrics?.generationalValue || 0}%
                    </div>
                    <div className="metric-label">Generational Value</div>
                  </div>
                </div>

                {/* LEGACY PROJECTION CHART */}
                {project.legacyProjection && (
                  <div className="legacy-projection">
                    <h3>7-Generation Impact Projection</h3>
                    <div className="projection-chart">
                      {project.legacyProjection.map((projection, index) => (
                        <div key={index} className="projection-bar">
                          <div 
                            className="projection-fill"
                            style={{ height: `${projection.impact}%` }}
                          />
                          <span className="projection-label">
                            Gen {index + 1}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      {/* CASE STUDY MODAL */}
      <AnimatePresence>
        {showCaseStudy && project.caseStudy && (
          <CaseStudyModal
            caseStudy={project.caseStudy}
            project={project}
            isOpen={showCaseStudy}
            onClose={() => setShowCaseStudy(false)}
            ventureId={ventureId}
          />
        )}
      </AnimatePresence>

      {/* DIMENSIONAL PREVIEW MODAL */}
      <DimensionPreview
        project={project}
        currentDimension={currentDimension}
        dimensions={DIMENSIONS}
      />

      {/* SPIRITUAL ANALYTICS TRACKING */}
      <script
        type="application/json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            component: 'ProjectShowcase',
            projectId: project.id,
            ventureId,
            spiritualContext: project.spiritualContext,
            legacyScore: project.legacyScore,
            ethicalValidation: isEthicalValid,
            timestamp: new Date().toISOString()
          })
        }}
      />
    </div>
  );
};

// Enterprise Prop Validation
ProjectShowcase.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    subtitle: PropTypes.string,
    spiritualContext: PropTypes.shape({
      level: PropTypes.oneOf(['standard', 'elevated', 'sacred']),
      depth: PropTypes.string
    }),
    legacyScore: PropTypes.number,
    legacyMetrics: PropTypes.object,
    legacyProjection: PropTypes.array,
    impactMetrics: PropTypes.object,
    gallery: PropTypes.arrayOf(PropTypes.string),
    caseStudy: PropTypes.object,
    testimonials: PropTypes.array,
    awards: PropTypes.array,
    clients: PropTypes.array
  }).isRequired,
  ventureId: PropTypes.string.isRequired,
  showcaseMode: PropTypes.oneOf(['dimensional', 'standard', 'legacy']),
  ethicalValidationLevel: PropTypes.oneOf(['standard', 'strict', 'enterprise'])
};

export default React.memo(ProjectShowcase);