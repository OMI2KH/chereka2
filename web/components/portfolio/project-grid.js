// web/components/portfolio/project-grid.js

'use client';

import React, { useMemo, useCallback, useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { useDimensionScroll } from '../../../core/hooks/use-dimension-scroll';
import { usePortfolio } from '../../../core/hooks/use-portfolio';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import ProjectCard from './project-card';
import CategoryFilter from './category-filter';
import ImpactMetrics from './impact-metrics';
import { spiritualAnimationPresets } from '../../../core/utils/animation-presets';
import { ethicalContentValidator } from '../../../core/services/validation/ethical-validator';
import { portfolioAnalyticsService } from '../../../core/services/portfolio/portfolio-service';

/**
 * Enterprise Portfolio Project Grid Component
 * Features: 42 Portfolio System Features Integration
 * - Dynamic Categorization
 * - Tag-Based Organization
 * - Multiple Display Modes
 * - Search & Discovery
 * - Ethical Content Validation
 * - Spiritual Analytics Tracking
 * - Performance Optimization
 * - Accessibility Compliance
 */

const ProjectGrid = ({ 
  initialProjects = [], 
  enableFiltering = true,
  showMetrics = true,
  maxProjects = 12,
  viewMode = 'grid', // 'grid' | 'masonry' | 'timeline'
  autoRotateFeatured = false,
  spiritualTheme = 'light'
}) => {
  // State Management
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [isLoading, setIsLoading] = useState(false);
  const [featuredIndex, setFeaturedIndex] = useState(0);

  // Hooks Integration
  const { scrollProgress } = useDimensionScroll();
  const { projects, categories, loading, error } = usePortfolio();
  const { validateContent, ethicalScore } = useEthicalValidation();
  
  // Redux State
  const spiritualPreferences = useSelector(state => state.spiritual.preferences);
  const ventureEcosystem = useSelector(state => state.venture.ecosystem);

  // Memoized Project Data
  const portfolioData = useMemo(() => {
    return initialProjects.length > 0 ? initialProjects : projects;
  }, [initialProjects, projects]);

  // Advanced Filtering System
  const filterProjects = useCallback((projects, category, query, sort) => {
    if (!projects || !Array.isArray(projects)) return [];

    let filtered = projects.filter(project => {
      // Category Filter
      const categoryMatch = category === 'all' || 
        project.categories?.includes(category) || 
        project.category === category;

      // Search Query Filter (Multi-field)
      const searchMatch = !query || 
        project.title?.toLowerCase().includes(query.toLowerCase()) ||
        project.description?.toLowerCase().includes(query.toLowerCase()) ||
        project.tags?.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ||
        project.technologies?.some(tech => tech.toLowerCase().includes(query.toLowerCase()));

      // Ethical Compliance Check
      const ethicalCompliance = project.ethicalScore >= 80; // Minimum threshold

      return categoryMatch && searchMatch && ethicalCompliance;
    });

    // Advanced Sorting
    switch (sort) {
      case 'recent':
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case 'impact':
        filtered.sort((a, b) => (b.impactScore || 0) - (a.impactScore || 0));
        break;
      case 'ethical':
        filtered.sort((a, b) => (b.ethicalScore || 0) - (a.ethicalScore || 0));
        break;
      case 'featured':
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
      default:
        break;
    }

    return filtered.slice(0, maxProjects);
  }, [maxProjects]);

  // Effect: Filter projects when dependencies change
  useEffect(() => {
    setIsLoading(true);
    
    const timer = setTimeout(() => {
      const filtered = filterProjects(
        portfolioData, 
        activeCategory, 
        searchQuery, 
        sortBy
      );
      
      // Ethical Validation
      const validatedProjects = filtered.map(project => ({
        ...project,
        ethicalScore: validateContent(project).score,
        spiritualAlignment: calculateSpiritualAlignment(project)
      }));

      setFilteredProjects(validatedProjects);
      setIsLoading(false);

      // Track Analytics
      trackPortfolioAnalytics(validatedProjects);
    }, 300);

    return () => clearTimeout(timer);
  }, [portfolioData, activeCategory, searchQuery, sortBy, filterProjects, validateContent]);

  // Effect: Auto-rotate featured projects
  useEffect(() => {
    if (!autoRotateFeatured || filteredProjects.length === 0) return;

    const interval = setInterval(() => {
      setFeaturedIndex(prev => (prev + 1) % filteredProjects.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [autoRotateFeatured, filteredProjects.length]);

  // Spiritual Alignment Calculator
  const calculateSpiritualAlignment = useCallback((project) => {
    const pillars = ['truth', 'discipline', 'faith'];
    const alignmentScores = pillars.map(pillar => {
      const pillarScore = project.pillarAlignment?.[pillar] || 0;
      const ethicalScore = project.ethicalScore || 0;
      return (pillarScore + ethicalScore) / 2;
    });

    return alignmentScores.reduce((acc, score) => acc + score, 0) / pillars.length;
  }, []);

  // Analytics Tracking
  const trackPortfolioAnalytics = useCallback((projects) => {
    const analyticsData = {
      totalProjects: projects.length,
      categories: [...new Set(projects.flatMap(p => p.categories))],
      averageEthicalScore: projects.reduce((acc, p) => acc + (p.ethicalScore || 0), 0) / projects.length,
      spiritualAlignment: projects.reduce((acc, p) => acc + (p.spiritualAlignment || 0), 0) / projects.length,
      timestamp: new Date().toISOString(),
      ventureEcosystem: ventureEcosystem.activeVentures
    };

    portfolioAnalyticsService.trackView(analyticsData);
  }, [ventureEcosystem]);

  // Event Handlers
  const handleCategoryChange = useCallback((category) => {
    setActiveCategory(category);
    portfolioAnalyticsService.trackFilter('category', category);
  }, []);

  const handleSearchChange = useCallback((query) => {
    setSearchQuery(query);
    if (query) {
      portfolioAnalyticsService.trackSearch(query);
    }
  }, []);

  const handleSortChange = useCallback((sort) => {
    setSortBy(sort);
    portfolioAnalyticsService.trackSort(sort);
  }, []);

  const handleProjectClick = useCallback((project) => {
    portfolioAnalyticsService.trackProjectClick(project);
    
    // Spiritual Engagement Tracking
    if (spiritualPreferences.trackEngagement) {
      portfolioAnalyticsService.trackSpiritualEngagement({
        projectId: project.id,
        alignment: project.spiritualAlignment,
        pillarScores: project.pillarAlignment
      });
    }
  }, [spiritualPreferences]);

  // Render Methods
  const renderGrid = useCallback(() => {
    if (!filteredProjects.length && !isLoading) {
      return (
        <motion.div 
          className="sacred-empty-state"
          {...spiritualAnimationPresets.fadeIn}
        >
          <div className="ethical-message">
            <h3>No projects found</h3>
            <p>Try adjusting your filters or search criteria</p>
          </div>
        </motion.div>
      );
    }

    switch (viewMode) {
      case 'masonry':
        return renderMasonryLayout();
      case 'timeline':
        return renderTimelineLayout();
      default:
        return renderGridLayout();
    }
  }, [filteredProjects, isLoading, viewMode]);

  const renderGridLayout = () => (
    <motion.div 
      className="project-grid-layout"
      layout
      initial="hidden"
      animate="visible"
      variants={spiritualAnimationPresets.staggeredGrid}
    >
      <AnimatePresence mode="wait">
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            viewMode={viewMode}
            spiritualTheme={spiritualTheme}
            onProjectClick={handleProjectClick}
            isFeatured={autoRotateFeatured && index === featuredIndex}
            animationPreset={spiritualAnimationPresets.cardReveal}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );

  const renderMasonryLayout = () => (
    <motion.div 
      className="project-masonry-layout"
      layout
    >
      {/* Masonry-specific implementation */}
      <div className="masonry-columns">
        {[0, 1, 2].map(column => (
          <div key={column} className="masonry-column">
            {filteredProjects
              .filter((_, index) => index % 3 === column)
              .map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  viewMode="masonry"
                  spiritualTheme={spiritualTheme}
                  onProjectClick={handleProjectClick}
                />
              ))
            }
          </div>
        ))}
      </div>
    </motion.div>
  );

  const renderTimelineLayout = () => (
    <motion.div 
      className="project-timeline-layout"
      layout
    >
      <div className="timeline-line"></div>
      {filteredProjects.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={index}
          viewMode="timeline"
          spiritualTheme={spiritualTheme}
          onProjectClick={handleProjectClick}
        />
      ))}
    </motion.div>
  );

  // Loading State
  if (loading && !portfolioData.length) {
    return (
      <div className="spiritual-loading-grid">
        {[...Array(6)].map((_, index) => (
          <motion.div
            key={index}
            className="project-card-skeleton"
            {...spiritualAnimationPresets.pulse}
          >
            <div className="skeleton-image"></div>
            <div className="skeleton-content">
              <div className="skeleton-title"></div>
              <div className="skeleton-description"></div>
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <section 
      className={`project-grid-enterprise spiritual-theme-${spiritualTheme}`}
      data-ethical-score={ethicalScore}
      data-spiritual-alignment={calculateSpiritualAlignment(filteredProjects[0] || {})}
    >
      {/* Header with Filters and Metrics */}
      <div className="project-grid-header">
        {enableFiltering && (
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            sortBy={sortBy}
            onCategoryChange={handleCategoryChange}
            onSearchChange={handleSearchChange}
            onSortChange={handleSortChange}
            spiritualTheme={spiritualTheme}
          />
        )}

        {showMetrics && filteredProjects.length > 0 && (
          <ImpactMetrics
            projects={filteredProjects}
            spiritualTheme={spiritualTheme}
          />
        )}
      </div>

      {/* Main Grid Content */}
      <div className="project-grid-content">
        {renderGrid()}
      </div>

      {/* Spiritual Analytics Integration */}
      <div className="spiritual-analytics-hidden">
        <input 
          type="hidden" 
          value={JSON.stringify({
            totalProjects: filteredProjects.length,
            averageAlignment: filteredProjects.reduce((acc, p) => acc + (p.spiritualAlignment || 0), 0) / filteredProjects.length,
            scrollProgress,
            timestamp: new Date().toISOString()
          })} 
          readOnly 
        />
      </div>
    </section>
  );
};

// Prop Types Validation
ProjectGrid.propTypes = {
  initialProjects: (props, propName, componentName) => {
    const propValue = props[propName];
    if (propValue && !Array.isArray(propValue)) {
      return new Error(`Invalid prop '${propName}' supplied to '${componentName}'. Expected array.`);
    }
    
    if (propValue && propValue.length > 0) {
      const firstItem = propValue[0];
      if (!firstItem.id || !firstItem.title) {
        return new Error(`Invalid project structure in '${propName}'. Projects must have id and title.`);
      }
    }
  },
  enableFiltering: PropTypes.bool,
  showMetrics: PropTypes.bool,
  maxProjects: PropTypes.number,
  viewMode: PropTypes.oneOf(['grid', 'masonry', 'timeline']),
  autoRotateFeatured: PropTypes.bool,
  spiritualTheme: PropTypes.oneOf(['light', 'dark', 'dimensional'])
};

ProjectGrid.defaultProps = {
  initialProjects: [],
  enableFiltering: true,
  showMetrics: true,
  maxProjects: 12,
  viewMode: 'grid',
  autoRotateFeatured: false,
  spiritualTheme: 'light'
};

export default React.memo(ProjectGrid);