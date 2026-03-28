// web/core/hooks/use-portfolio.js

import { useState, useCallback, useMemo, useEffect } from 'react';
import { useSpiritualContext } from '../contexts/spiritual-context';
import { useEthicalContext } from '../contexts/ethical-context';
import portfolioService from '../services/portfolio/portfolio-service';
import analyticsDashboard from '../services/portfolio/analytics-dashboard';
import caseStudyGenerator from '../services/portfolio/case-study-generator';

/**
 * Enterprise Portfolio Management Hook
 * 
 * Features Supported:
 * - Project Management (Easy Addition, Dynamic Categorization, Tag Organization)
 * - Advanced Display Modes (Grid, Masonry, Timeline, Filtering)
 * - Case Study System (Challenge-Solution-Results Framework)
 * - Interactive Elements (Modals, Galleries, Demos)
 * - Analytics & Optimization (Engagement Tracking, SEO, Performance)
 * - Spiritual Compliance & Ethical Validation
 */

export const usePortfolio = (initialOptions = {}) => {
  // Spiritual and Ethical Contexts
  const { spiritualPrinciples, validateSpiritualAlignment } = useSpiritualContext();
  const { ethicalGuidelines, validateEthicalContent } = useEthicalContext();

  // Portfolio State Management
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [displayMode, setDisplayMode] = useState('grid'); // grid, masonry, timeline
  const [filters, setFilters] = useState({
    category: null,
    tags: [],
    searchQuery: '',
    featured: false,
    dateRange: null,
    impactLevel: null
  });

  // Loading and Error States
  const [loading, setLoading] = useState({
    projects: false,
    analytics: false,
    caseStudy: false
  });
  const [error, setError] = useState(null);

  // Analytics and Metrics
  const [analytics, setAnalytics] = useState({
    engagement: {},
    conversions: {},
    performance: {},
    spiritualImpact: {}
  });

  // Spiritual Compliance State
  const [compliance, setCompliance] = useState({
    ethicalScore: 0,
    spiritualAlignment: 0,
    culturalSensitivity: 0,
    legacyValue: 0
  });

  /**
   * Load Portfolio Projects with Spiritual Validation
   */
  const loadProjects = useCallback(async (options = {}) => {
    try {
      setLoading(prev => ({ ...prev, projects: true }));
      setError(null);

      // Load projects from service
      const projectData = await portfolioService.getAllProjects({
        includeAnalytics: true,
        validateEthical: true,
        spiritualAudit: true,
        ...options
      });

      // Validate spiritual and ethical compliance
      const validatedProjects = await Promise.all(
        projectData.map(async (project) => {
          const ethicalValidation = await validateEthicalContent(project);
          const spiritualAlignment = await validateSpiritualAlignment(project);
          
          return {
            ...project,
            compliance: {
              ethical: ethicalValidation.score,
              spiritual: spiritualAlignment.score,
              cultural: ethicalValidation.culturalSensitivity,
              legacy: spiritualAlignment.legacyValue
            },
            analytics: project.analytics || {},
            caseStudy: project.caseStudy || null
          };
        })
      );

      setProjects(validatedProjects);
      setFilteredProjects(validatedProjects);

      // Extract categories and tags
      const allCategories = [...new Set(validatedProjects.flatMap(p => p.categories))];
      const allTags = [...new Set(validatedProjects.flatMap(p => p.tags))];
      
      setCategories(allCategories);
      setTags(allTags);

      // Calculate overall compliance scores
      calculateComplianceScores(validatedProjects);

    } catch (err) {
      setError({
        message: 'Failed to load portfolio projects',
        details: err.message,
        spiritualGuidance: 'Practice patience and review the project data structure'
      });
      console.error('Portfolio loading error:', err);
    } finally {
      setLoading(prev => ({ ...prev, projects: false }));
    }
  }, [validateEthicalContent, validateSpiritualAlignment]);

  /**
   * Calculate Spiritual and Ethical Compliance Scores
   */
  const calculateComplianceScores = useCallback((projectList) => {
    const scores = projectList.reduce((acc, project) => {
      acc.ethicalScore += project.compliance.ethical;
      acc.spiritualAlignment += project.compliance.spiritual;
      acc.culturalSensitivity += project.compliance.cultural;
      acc.legacyValue += project.compliance.legacy;
      return acc;
    }, { ethicalScore: 0, spiritualAlignment: 0, culturalSensitivity: 0, legacyValue: 0 });

    const projectCount = projectList.length;
    setCompliance({
      ethicalScore: scores.ethicalScore / projectCount,
      spiritualAlignment: scores.spiritualAlignment / projectCount,
      culturalSensitivity: scores.culturalSensitivity / projectCount,
      legacyValue: scores.legacyValue / projectCount
    });
  }, []);

  /**
   * Filter Projects Based on Multiple Criteria
   */
  const applyFilters = useCallback((newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));

    const filtered = projects.filter(project => {
      // Category filter
      if (newFilters.category && !project.categories.includes(newFilters.category)) {
        return false;
      }

      // Tag filter
      if (newFilters.tags.length > 0 && !newFilters.tags.some(tag => project.tags.includes(tag))) {
        return false;
      }

      // Search query filter
      if (newFilters.searchQuery) {
        const query = newFilters.searchQuery.toLowerCase();
        const searchableText = `
          ${project.title} ${project.description} ${project.client} 
          ${project.technologies.join(' ')} ${project.tags.join(' ')}
        `.toLowerCase();
        
        if (!searchableText.includes(query)) {
          return false;
        }
      }

      // Featured filter
      if (newFilters.featured && !project.featured) {
        return false;
      }

      // Date range filter
      if (newFilters.dateRange) {
        const projectDate = new Date(project.date);
        if (projectDate < newFilters.dateRange.start || projectDate > newFilters.dateRange.end) {
          return false;
        }
      }

      // Impact level filter
      if (newFilters.impactLevel && project.impactLevel !== newFilters.impactLevel) {
        return false;
      }

      return true;
    });

    setFilteredProjects(filtered);
  }, [projects]);

  /**
   * Add New Project with Spiritual Validation
   */
  const addProject = useCallback(async (projectData) => {
    try {
      setLoading(prev => ({ ...prev, projects: true }));

      // Pre-validate project data
      const validation = await portfolioService.validateProject(projectData);
      
      if (!validation.valid) {
        throw new Error(`Project validation failed: ${validation.errors.join(', ')}`);
      }

      // Generate case study if not provided
      const caseStudy = projectData.caseStudy || 
        await caseStudyGenerator.generate({
          project: projectData,
          framework: 'challenge-solution-results',
          includeTestimonials: true,
          impactMetrics: true
        });

      // Create complete project object
      const completeProject = {
        ...projectData,
        caseStudy,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        spiritualSignature: generateSpiritualSignature(projectData)
      };

      // Add to portfolio
      const newProject = await portfolioService.addProject(completeProject);
      
      // Update local state
      setProjects(prev => [...prev, newProject]);
      setFilteredProjects(prev => [...prev, newProject]);

      // Update categories and tags
      updateCategoriesAndTags([...projects, newProject]);

      return newProject;

    } catch (err) {
      setError({
        message: 'Failed to add project',
        details: err.message,
        spiritualGuidance: 'Ensure project aligns with core values before submission'
      });
      throw err;
    } finally {
      setLoading(prev => ({ ...prev, projects: false }));
    }
  }, [projects]);

  /**
   * Update Categories and Tags from Project List
   */
  const updateCategoriesAndTags = useCallback((projectList) => {
    const newCategories = [...new Set(projectList.flatMap(p => p.categories))];
    const newTags = [...new Set(projectList.flatMap(p => p.tags))];
    
    setCategories(newCategories);
    setTags(newTags);
  }, []);

  /**
   * Generate Spiritual Signature for Project
   */
  const generateSpiritualSignature = useCallback((project) => {
    const principles = spiritualPrinciples.join('');
    const timestamp = Date.now();
    const projectHash = btoa(JSON.stringify(project)).slice(0, 16);
    
    return `spiritual_${principles}_${timestamp}_${projectHash}`;
  }, [spiritualPrinciples]);

  /**
   * Load Project Analytics
   */
  const loadProjectAnalytics = useCallback(async (projectId) => {
    try {
      setLoading(prev => ({ ...prev, analytics: true }));

      const projectAnalytics = await analyticsDashboard.getProjectAnalytics(projectId, {
        includeSpiritualMetrics: true,
        trackEngagement: true,
        conversionTracking: true
      });

      setAnalytics(prev => ({
        ...prev,
        [projectId]: projectAnalytics
      }));

      return projectAnalytics;

    } catch (err) {
      setError({
        message: 'Failed to load project analytics',
        details: err.message,
        spiritualGuidance: 'Analytics should serve understanding, not just metrics'
      });
      throw err;
    } finally {
      setLoading(prev => ({ ...prev, analytics: false }));
    }
  }, []);

  /**
   * Generate Case Study for Project
   */
  const generateCaseStudy = useCallback(async (projectId, options = {}) => {
    try {
      setLoading(prev => ({ ...prev, caseStudy: true }));

      const project = projects.find(p => p.id === projectId);
      if (!project) {
        throw new Error('Project not found');
      }

      const caseStudy = await caseStudyGenerator.generate({
        project,
        framework: options.framework || 'challenge-solution-results',
        includeTestimonials: options.includeTestimonials !== false,
        impactMetrics: options.impactMetrics !== false,
        spiritualContext: options.spiritualContext || true
      });

      // Update project with new case study
      const updatedProject = await portfolioService.updateProject(projectId, {
        caseStudy,
        updatedAt: new Date().toISOString()
      });

      // Update local state
      setProjects(prev => prev.map(p => 
        p.id === projectId ? { ...p, caseStudy } : p
      ));
      setFilteredProjects(prev => prev.map(p => 
        p.id === projectId ? { ...p, caseStudy } : p
      ));

      return caseStudy;

    } catch (err) {
      setError({
        message: 'Failed to generate case study',
        details: err.message,
        spiritualGuidance: 'Every project tells a story of growth and learning'
      });
      throw err;
    } finally {
      setLoading(prev => ({ ...prev, caseStudy: false }));
    }
  }, [projects]);

  /**
   * Export Portfolio Data
   */
  const exportPortfolio = useCallback(async (format = 'json', options = {}) => {
    try {
      const exportData = await portfolioService.exportData({
        format,
        includeAnalytics: options.includeAnalytics !== false,
        includeCaseStudies: options.includeCaseStudies !== false,
        spiritualCompliance: options.spiritualCompliance !== false,
        ethicalValidation: options.ethicalValidation !== false
      });

      return exportData;
    } catch (err) {
      setError({
        message: 'Failed to export portfolio data',
        details: err.message,
        spiritualGuidance: 'Sharing knowledge should maintain integrity and context'
      });
      throw err;
    }
  }, []);

  /**
   * Get Project by ID with Enhanced Data
   */
  const getProject = useCallback(async (projectId) => {
    try {
      const project = projects.find(p => p.id === projectId);
      if (!project) {
        // Fallback to service if not in local state
        return await portfolioService.getProject(projectId, {
          includeFullData: true,
          spiritualAudit: true
        });
      }
      return project;
    } catch (err) {
      setError({
        message: 'Failed to get project',
        details: err.message,
        spiritualGuidance: 'Each project holds unique lessons and blessings'
      });
      throw err;
    }
  }, [projects]);

  /**
   * Featured Projects with Spiritual Significance
   */
  const featuredProjects = useMemo(() => {
    return filteredProjects
      .filter(project => project.featured)
      .sort((a, b) => {
        // Prioritize projects with high spiritual alignment
        const aScore = a.compliance.spiritual * 0.6 + a.compliance.legacy * 0.4;
        const bScore = b.compliance.spiritual * 0.6 + b.compliance.legacy * 0.4;
        return bScore - aScore;
      });
  }, [filteredProjects]);

  /**
   * Projects Grouped by Category
   */
  const projectsByCategory = useMemo(() => {
    return categories.reduce((acc, category) => {
      acc[category] = filteredProjects.filter(project => 
        project.categories.includes(category)
      );
      return acc;
    }, {});
  }, [filteredProjects, categories]);

  /**
   * Spiritual Impact Summary
   */
  const spiritualImpact = useMemo(() => {
    return filteredProjects.reduce((acc, project) => {
      acc.totalProjects += 1;
      acc.averageEthicalScore += project.compliance.ethical;
      acc.averageSpiritualAlignment += project.compliance.spiritual;
      acc.legacyValue += project.compliance.legacy;
      return acc;
    }, {
      totalProjects: 0,
      averageEthicalScore: 0,
      averageSpiritualAlignment: 0,
      legacyValue: 0
    });
  }, [filteredProjects]);

  // Initialize portfolio on mount
  useEffect(() => {
    loadProjects(initialOptions);
  }, [loadProjects, initialOptions]);

  // Return hook interface
  return {
    // State
    projects: filteredProjects,
    allProjects: projects,
    categories,
    tags,
    selectedProject,
    displayMode,
    filters,
    loading,
    error,
    analytics,
    compliance,
    spiritualImpact,

    // Featured and Grouped Data
    featuredProjects,
    projectsByCategory,

    // Actions
    loadProjects,
    applyFilters,
    addProject,
    getProject,
    setSelectedProject,
    setDisplayMode,
    loadProjectAnalytics,
    generateCaseStudy,
    exportPortfolio,

    // Utility Functions
    clearError: () => setError(null),
    refreshPortfolio: () => loadProjects(initialOptions),

    // Spiritual Guidance
    spiritualPrinciples,
    ethicalGuidelines
  };
};

// Export default with spiritual validation
export default usePortfolio;