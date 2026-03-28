// web/components/portfolio/timeline-view.js
'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useScroll, useTransform, motion, AnimatePresence } from 'framer-motion';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { spiritualAnimationPresets } from '../../../core/utils/animation-presets';
import { validateCulturalContext } from '../../../core/services/validation/ethical-validator';
import { generateLegacyImpactMetrics } from '../../../core/services/portfolio/analytics-dashboard';

/**
 * ENTERPRISE PORTFOLIO TIMELINE VIEW
 * Spiritual Technology Compliant Component
 * Features: Dimensional Scroll, Ethical Validation, Legacy Tracking
 */

const TimelineView = ({ 
  projects = [], 
  ventureContext = null,
  spiritualMode = true,
  onProjectSelect,
  culturalSettings = {}
}) => {
  // Spiritual Context Integration
  const { getSacredTiming, calculateSpiritualRhythm } = useSpiritualTiming();
  const { validateContent, checkCulturalAppropriateness } = useEthicalValidation();
  
  // Refs for dimensional scroll
  const timelineRef = useRef(null);
  const containerRef = useRef(null);
  
  // Spiritual animation timing
  const sacredTiming = getSacredTiming('portfolio_timeline');
  
  // State management with ethical considerations
  const [state, setState] = useState({
    projects: [],
    filteredProjects: [],
    selectedEra: 'all',
    spiritualFocus: true,
    culturalContext: 'global',
    loading: true,
    validationStatus: 'pending',
    legacyMetrics: null,
    dimensionalProgress: 0
  });

  // Dimensional scroll integration
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start start", "end end"]
  });

  // Transform scroll progress for spiritual animations
  const dimensionalOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
  const spiritualScale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.9]);
  const legacyGlow = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.3, 0.3, 0]);

  // Enterprise-grade effect hooks
  useEffect(() => {
    initializeTimelineData();
  }, [projects, ventureContext]);

  useEffect(() => {
    calculateLegacyImpact();
  }, [state.filteredProjects]);

  useEffect(() => {
    validateCulturalContent();
  }, [state.filteredProjects, culturalSettings]);

  /**
   * INITIALIZE TIMELINE WITH SPIRITUAL COMPLIANCE
   */
  const initializeTimelineData = async () => {
    try {
      setState(prev => ({ ...prev, loading: true }));
      
      // Ethical validation of all projects
      const validatedProjects = await Promise.all(
        projects.map(async (project) => {
          const validation = await validateCulturalContext(project, culturalSettings);
          return {
            ...project,
            ethicalStatus: validation.status,
            culturalScore: validation.score,
            spiritualAlignment: validation.alignment
          };
        })
      );

      // Sort by spiritual legacy impact
      const sortedProjects = validatedProjects.sort((a, b) => 
        (b.legacyImpact || 0) - (a.legacyImpact || 0)
      );

      setState(prev => ({
        ...prev,
        projects: sortedProjects,
        filteredProjects: sortedProjects,
        loading: false,
        validationStatus: 'completed'
      }));

    } catch (error) {
      console.error('Spiritual timeline initialization failed:', error);
      setState(prev => ({ ...prev, loading: false, validationStatus: 'failed' }));
    }
  };

  /**
   * CALCULATE LEGACY IMPACT METRICS
   */
  const calculateLegacyImpact = async () => {
    if (state.filteredProjects.length === 0) return;

    try {
      const metrics = await generateLegacyImpactMetrics({
        projects: state.filteredProjects,
        ventureContext,
        timeframe: 'generational'
      });

      setState(prev => ({ ...prev, legacyMetrics: metrics }));
    } catch (error) {
      console.error('Legacy impact calculation failed:', error);
    }
  };

  /**
   * VALIDATE CULTURAL CONTENT
   */
  const validateCulturalContent = async () => {
    const validation = await checkCulturalAppropriateness(
      state.filteredProjects, 
      culturalSettings
    );
    
    setState(prev => ({ 
      ...prev, 
      culturalContext: validation.recommendedContext 
    }));
  };

  /**
   * FILTER PROJECTS BY ERA WITH SPIRITUAL CONSIDERATION
   */
  const filterByEra = (era) => {
    const filtered = era === 'all' 
      ? state.projects 
      : state.projects.filter(project => project.era === era);

    setState(prev => ({ 
      ...prev, 
      filteredProjects: filtered,
      selectedEra: era 
    }));
  };

  /**
   * HANDLE PROJECT SELECTION WITH DIMENSIONAL ANIMATION
   */
  const handleProjectSelect = async (project, index) => {
    // Spiritual validation before selection
    const ethicalCheck = await validateContent(project);
    
    if (ethicalCheck.approved) {
      // Trigger dimensional animation
      setState(prev => ({ ...prev, dimensionalProgress: index / state.filteredProjects.length }));
      
      // Call parent handler
      onProjectSelect?.(project, index);
    } else {
      console.warn('Project selection blocked by ethical validation:', ethicalCheck.reasons);
    }
  };

  /**
   * RENDER TIMELINE ERA FILTERS
   */
  const renderEraFilters = () => {
    const eras = ['all', 'foundational', 'growth', 'legacy', 'future'];
    
    return (
      <motion.div 
        className="timeline-filters"
        initial="hidden"
        animate="visible"
        variants={spiritualAnimationPresets.staggerChildren}
      >
        {eras.map((era) => (
          <motion.button
            key={era}
            className={`era-filter ${state.selectedEra === era ? 'active' : ''}`}
            onClick={() => filterByEra(era)}
            variants={spiritualAnimationPresets.fadeInUp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="era-label">{era.charAt(0).toUpperCase() + era.slice(1)}</span>
            {state.selectedEra === era && (
              <motion.div 
                className="spiritual-glow"
                layoutId="eraGlow"
                initial={false}
                transition={sacredTiming.spring}
              />
            )}
          </motion.button>
        ))}
      </motion.div>
    );
  };

  /**
   * RENDER LEGACY IMPACT OVERVIEW
   */
  const renderLegacyOverview = () => {
    if (!state.legacyMetrics) return null;

    return (
      <motion.div 
        className="legacy-overview"
        style={{ opacity: legacyGlow }}
        initial="hidden"
        animate="visible"
        variants={spiritualAnimationPresets.fadeIn}
      >
        <div className="legacy-metrics-grid">
          <div className="metric-card">
            <div className="metric-value">{state.legacyMetrics.generationalImpact}</div>
            <div className="metric-label">Generational Impact</div>
          </div>
          <div className="metric-card">
            <div className="metric-value">{state.legacyMetrics.culturalContribution}%</div>
            <div className="metric-label">Cultural Contribution</div>
          </div>
          <div className="metric-card">
            <div className="metric-value">{state.legacyMetrics.ethicalROI}</div>
            <div className="metric-label">Ethical ROI</div>
          </div>
        </div>
      </motion.div>
    );
  };

  /**
   * RENDER INDIVIDUAL TIMELINE ITEM
   */
  const renderTimelineItem = (project, index) => {
    const spiritualDelay = calculateSpiritualRhythm(index);
    const isEven = index % 2 === 0;

    return (
      <motion.div
        key={project.id}
        className={`timeline-item ${isEven ? 'left' : 'right'}`}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={spiritualAnimationPresets.timelineItem}
        custom={spiritualDelay}
        onClick={() => handleProjectSelect(project, index)}
      >
        {/* Spiritual Connection Line */}
        <motion.div 
          className="timeline-connection"
          variants={spiritualAnimationPresets.connectionLine}
        />
        
        {/* Project Card */}
        <motion.div 
          className="project-card"
          style={{ scale: spiritualScale }}
          whileHover="hover"
          variants={spiritualAnimationPresets.cardHover}
        >
          {/* Ethical Status Badge */}
          {project.ethicalStatus && (
            <div className={`ethical-badge ${project.ethicalStatus}`}>
              {project.ethicalStatus.toUpperCase()}
            </div>
          )}

          {/* Project Image */}
          <div className="project-image-container">
            <img 
              src={project.image} 
              alt={project.title}
              className="project-image"
              loading="lazy"
            />
            <motion.div 
              className="spiritual-overlay"
              variants={spiritualAnimationPresets.spiritualGlow}
            />
          </div>

          {/* Project Content */}
          <div className="project-content">
            <h3 className="project-title">{project.title}</h3>
            <div className="project-era">{project.era}</div>
            <p className="project-description">{project.description}</p>
            
            {/* Legacy Impact Indicator */}
            {project.legacyImpact && (
              <div className="legacy-indicator">
                <div 
                  className="legacy-progress" 
                  style={{ width: `${project.legacyImpact}%` }}
                />
                <span>Legacy Impact: {project.legacyImpact}%</span>
              </div>
            )}

            {/* Cultural Score */}
            {project.culturalScore && (
              <div className="cultural-score">
                Cultural Alignment: {project.culturalScore}/100
              </div>
            )}

            {/* Technology Stack */}
            {project.technologies && (
              <div className="tech-stack">
                {project.technologies.map(tech => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
            )}
          </div>

          {/* Spiritual Validation Seal */}
          {project.spiritualAlignment === 'high' && (
            <motion.div 
              className="spiritual-seal"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={sacredTiming.spring}
            >
              ✨
            </motion.div>
          )}
        </motion.div>

        {/* Timeline Node */}
        <motion.div 
          className="timeline-node"
          variants={spiritualAnimationPresets.timelineNode}
          whileHover={{ scale: 1.2 }}
        >
          <div className="node-core" />
          <motion.div 
            className="node-glow"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    );
  };

  /**
   * RENDER LOADING STATE WITH SPIRITUAL ANIMATION
   */
  const renderLoadingState = () => (
    <motion.div 
      className="timeline-loading"
      initial="hidden"
      animate="visible"
      variants={spiritualAnimationPresets.staggerChildren}
    >
      {[1, 2, 3, 4].map((item) => (
        <motion.div
          key={item}
          className="loading-item"
          variants={spiritualAnimationPresets.pulse}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: item * 0.2 }}
        >
          <div className="loading-glow" />
        </motion.div>
      ))}
    </motion.div>
  );

  /**
   * RENDER VALIDATION STATUS
   */
  const renderValidationStatus = () => {
    if (state.validationStatus === 'failed') {
      return (
        <motion.div 
          className="validation-error"
          initial="hidden"
          animate="visible"
          variants={spiritualAnimationPresets.shake}
        >
          <div className="error-icon">⚠️</div>
          <p>Ethical validation failed. Please check cultural context settings.</p>
        </motion.div>
      );
    }

    return null;
  };

  // Main render with dimensional container
  return (
    <div className="portfolio-timeline-view" ref={containerRef}>
      {/* Spiritual Mode Toggle */}
      {spiritualMode && (
        <div className="spiritual-mode-indicator">
          <motion.div 
            className="mode-glow"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          Spiritual Timeline Active
        </div>
      )}

      {/* Era Filters */}
      {renderEraFilters()}

      {/* Legacy Overview */}
      {renderLegacyOverview()}

      {/* Validation Status */}
      {renderValidationStatus()}

      {/* Main Timeline */}
      <motion.div 
        ref={timelineRef}
        className="timeline-container"
        style={{ opacity: dimensionalOpacity }}
      >
        {/* Central Timeline Line */}
        <motion.div 
          className="timeline-line"
          style={{ scaleY: scrollYProgress }}
        />

        {/* Timeline Items */}
        <div className="timeline-items">
          <AnimatePresence mode="wait">
            {state.loading ? (
              renderLoadingState()
            ) : (
              state.filteredProjects.map(renderTimelineItem)
            )}
          </AnimatePresence>
        </div>

        {/* Dimensional Progress Indicator */}
        <motion.div 
          className="dimensional-progress"
          style={{ scaleX: scrollYProgress }}
        />
      </motion.div>
    </div>
  );
};

// Prop validation with spiritual requirements
TimelineView.propTypes = {
  projects: (props, propName, componentName) => {
    const projects = props[propName];
    if (!Array.isArray(projects)) {
      return new Error(`Invalid prop '${propName}' supplied to '${componentName}'. Expected array.`);
    }
    
    // Check for required spiritual properties
    projects.forEach((project, index) => {
      if (!project.id) {
        console.warn(`Project at index ${index} missing 'id' property`);
      }
      if (!project.title) {
        console.warn(`Project at index ${index} missing 'title' property`);
      }
      // Legacy impact is recommended but not required
      if (project.legacyImpact && (project.legacyImpact < 0 || project.legacyImpact > 100)) {
        console.warn(`Project '${project.title}' has invalid legacy impact: ${project.legacyImpact}`);
      }
    });
  },
  ventureContext: (props, propName, componentName) => {
    const context = props[propName];
    if (context && typeof context !== 'object') {
      return new Error(`Invalid prop '${propName}' supplied to '${componentName}'. Expected object.`);
    }
  },
  spiritualMode: (props, propName, componentName) => {
    const mode = props[propName];
    if (typeof mode !== 'boolean') {
      return new Error(`Invalid prop '${propName}' supplied to '${componentName}'. Expected boolean.`);
    }
  },
  onProjectSelect: (props, propName, componentName) => {
    const handler = props[propName];
    if (handler && typeof handler !== 'function') {
      return new Error(`Invalid prop '${propName}' supplied to '${componentName}'. Expected function.`);
    }
  },
  culturalSettings: (props, propName, componentName) => {
    const settings = props[propName];
    if (settings && typeof settings !== 'object') {
      return new Error(`Invalid prop '${propName}' supplied to '${componentName}'. Expected object.`);
    }
  }
};

// Default props with spiritual defaults
TimelineView.defaultProps = {
  projects: [],
  spiritualMode: true,
  culturalSettings: {
    region: 'global',
    sensitivity: 'high',
    preservation: true
  }
};

export default React.memo(TimelineView);