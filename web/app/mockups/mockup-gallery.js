// web/app/mockups/mockup-gallery.js

'use client';

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useSpiritualContext } from '../../core/contexts/spiritual-context';
import { useEthicalValidation } from '../../core/hooks/use-ethical-validation';
import { useSacredAnimation } from '../../core/hooks/use-sacred-animation';
import { mockupService } from '../../core/services/api/mockup-service';
import { ethicalValidator } from '../../core/services/validation/ethical-validator';
import { spiritualAnalytics } from '../../core/services/analytics-dashboard';

// Constants for mockup categories and configurations
const MOCKUP_CATEGORIES = {
  BUSINESS: [
    'Corporate Branding', 'Startup Identity', 'Enterprise Solutions',
    'Small Business', 'Non-Profit', 'Educational', 'Healthcare',
    'Technology', 'Finance', 'Real Estate', 'Hospitality',
    'Retail', 'Manufacturing', 'Professional Services', 'Creative Agency'
  ],
  INDUSTRY: [
    'E-commerce', 'SaaS', 'Mobile Apps', 'Web Platforms', 'AI Technology',
    'Blockchain', 'Healthcare Tech', 'FinTech', 'EdTech', 'Clean Energy',
    'Sustainable Brands', 'Luxury Goods', 'Food & Beverage', 'Fashion',
    'Beauty & Wellness', 'Sports', 'Entertainment', 'Media', 'Publishing',
    'Travel', 'Automotive', 'Construction', 'Agriculture', 'Legal', 'Government'
  ],
  PLATFORM: [
    'Web Application', 'Mobile Application', 'Desktop Software',
    'Dashboard Interface', 'E-commerce Store', 'Landing Page',
    'Portfolio Website', 'Blog Platform', 'Social Media',
    'Learning Management', 'Customer Portal', 'Admin Panel',
    'Analytics Dashboard', 'Booking System', 'Payment Gateway',
    'API Documentation', 'Help Center', 'Community Forum',
    'Marketplace', 'Progressive Web App'
  ],
  CULTURAL: [
    'African Heritage', 'Ethiopian Traditional', 'Global Fusion',
    'Middle Eastern', 'Asian Influence', 'Western Modern',
    'Indigenous Roots', 'Urban Contemporary', 'Rural Authentic',
    'Digital Native', 'Spiritual Foundation', 'Cultural Hybrid'
  ],
  SEASONAL: [
    'Spring Renewal', 'Summer Energy', 'Autumn Harvest',
    'Winter Reflection', 'Festival Celebration', 'Holy Days',
    'New Beginnings', 'Growth Seasons', 'Transformation'
  ]
};

const MOCKUP_FILTERS = {
  category: 'all',
  industry: 'all',
  platform: 'all',
  cultural: 'all',
  seasonal: 'all',
  tags: [],
  searchQuery: '',
  ethicalScore: 0,
  spiritualAlignment: 'all'
};

const MockupGallery = () => {
  // Spiritual Context Integration
  const { spiritualPrinciples, ethicalGuidelines, culturalContext } = useSpiritualContext();
  
  // State Management
  const [mockups, setMockups] = useState([]);
  const [filteredMockups, setFilteredMockups] = useState([]);
  const [filters, setFilters] = useState(MOCKUP_FILTERS);
  const [selectedMockup, setSelectedMockup] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [previewMode, setPreviewMode] = useState('grid'); // grid, masonry, timeline
  const [sortBy, setSortBy] = useState('relevance');

  // Custom Hooks
  const { validateContent } = useEthicalValidation();
  const { animateElement, createSacredTransition } = useSacredAnimation();

  // Analytics Tracking
  useEffect(() => {
    spiritualAnalytics.trackMockupGalleryView({
      timestamp: new Date().toISOString(),
      filters: filters,
      culturalContext: culturalContext
    });
  }, [filters, culturalContext]);

  // Load Mockups on Component Mount
  useEffect(() => {
    loadMockups();
  }, []);

  const loadMockups = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const mockupData = await mockupService.getMockupTemplates({
        culturalContext: culturalContext,
        ethicalGuidelines: ethicalGuidelines,
        spiritualPrinciples: spiritualPrinciples
      });

      // Validate ethical compliance
      const validatedMockups = await Promise.all(
        mockupData.map(async (mockup) => {
          const validation = await validateContent(mockup);
          return {
            ...mockup,
            ethicalScore: validation.score,
            spiritualAlignment: validation.alignment,
            culturalAppropriateness: validation.culturalApproval
          };
        })
      );

      setMockups(validatedMockups);
      setFilteredMockups(validatedMockups);

      // Track successful load
      spiritualAnalytics.trackMockupLoadSuccess({
        count: validatedMockups.length,
        averageEthicalScore: validatedMockups.reduce((acc, curr) => acc + curr.ethicalScore, 0) / validatedMockups.length
      });

    } catch (err) {
      setError(err.message);
      spiritualAnalytics.trackMockupLoadError({
        error: err.message,
        timestamp: new Date().toISOString()
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Advanced Filtering System
  const applyFilters = useCallback(() => {
    let filtered = [...mockups];

    // Category Filter
    if (filters.category !== 'all') {
      filtered = filtered.filter(mockup => 
        mockup.categories?.includes(filters.category)
      );
    }

    // Industry Filter
    if (filters.industry !== 'all') {
      filtered = filtered.filter(mockup => 
        mockup.industries?.includes(filters.industry)
      );
    }

    // Platform Filter
    if (filters.platform !== 'all') {
      filtered = filtered.filter(mockup => 
        mockup.platforms?.includes(filters.platform)
      );
    }

    // Cultural Filter
    if (filters.cultural !== 'all') {
      filtered = filtered.filter(mockup => 
        mockup.culturalContexts?.includes(filters.cultural)
      );
    }

    // Seasonal Filter
    if (filters.seasonal !== 'all') {
      filtered = filtered.filter(mockup => 
        mockup.seasonalThemes?.includes(filters.seasonal)
      );
    }

    // Ethical Score Filter
    if (filters.ethicalScore > 0) {
      filtered = filtered.filter(mockup => 
        mockup.ethicalScore >= filters.ethicalScore
      );
    }

    // Spiritual Alignment Filter
    if (filters.spiritualAlignment !== 'all') {
      filtered = filtered.filter(mockup => 
        mockup.spiritualAlignment === filters.spiritualAlignment
      );
    }

    // Search Query Filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(mockup =>
        mockup.name.toLowerCase().includes(query) ||
        mockup.description.toLowerCase().includes(query) ||
        mockup.tags?.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Tag Filter
    if (filters.tags.length > 0) {
      filtered = filtered.filter(mockup =>
        filters.tags.every(tag => mockup.tags?.includes(tag))
      );
    }

    setFilteredMockups(filtered);
  }, [mockups, filters]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  // Sorting Functionality
  const sortMockups = (mockupsToSort, sortMethod) => {
    const sorted = [...mockupsToSort];
    
    switch (sortMethod) {
      case 'relevance':
        return sorted.sort((a, b) => b.ethicalScore - a.ethicalScore);
      case 'name':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case 'date':
        return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      case 'spiritual':
        return sorted.sort((a, b) => b.spiritualAlignment - a.spiritualAlignment);
      default:
        return sorted;
    }
  };

  const sortedMockups = useMemo(() => 
    sortMockups(filteredMockups, sortBy),
    [filteredMockups, sortBy]
  );

  // Mockup Selection Handler
  const handleMockupSelect = async (mockup) => {
    try {
      // Sacred animation transition
      await createSacredTransition('mockupSelection', {
        element: `mockup-${mockup.id}`,
        duration: 800,
        spiritualIntent: 'creative_revelation'
      });

      setSelectedMockup(mockup);

      // Analytics tracking
      spiritualAnalytics.trackMockupSelection({
        mockupId: mockup.id,
        mockupName: mockup.name,
        ethicalScore: mockup.ethicalScore,
        spiritualAlignment: mockup.spiritualAlignment,
        culturalContext: culturalContext
      });

    } catch (error) {
      console.error('Error selecting mockup:', error);
      spiritualAnalytics.trackMockupSelectionError({
        mockupId: mockup.id,
        error: error.message
      });
    }
  };

  // Filter Handlers
  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleSearch = (query) => {
    handleFilterChange('searchQuery', query);
  };

  const handleTagToggle = (tag) => {
    setFilters(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }));
  };

  // Render Loading State
  if (isLoading) {
    return (
      <div className="sacred-loading-container">
        <div className="spiritual-loader">
          <div className="sacred-spinner"></div>
          <p>Loading sacred mockup templates with ethical validation...</p>
        </div>
      </div>
    );
  }

  // Render Error State
  if (error) {
    return (
      <div className="ethical-error-container">
        <div className="spiritual-error-message">
          <h3>Sacred Content Unavailable</h3>
          <p>{error}</p>
          <button 
            onClick={loadMockups}
            className="sacred-retry-button"
          >
            Retry with Spiritual Intent
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mockup-gallery-container">
      {/* Spiritual Header */}
      <div className="sacred-gallery-header">
        <h1>Sacred Mockup Gallery</h1>
        <p>Ethically crafted templates aligned with spiritual principles</p>
        
        {/* Cultural Context Badge */}
        <div className="cultural-context-badge">
          <span>Cultural Context: {culturalContext}</span>
        </div>
      </div>

      {/* Advanced Filter System */}
      <div className="mockup-filter-system">
        <div className="filter-section">
          <h3>Sacred Filters</h3>
          
          {/* Category Filter */}
          <select 
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="ethical-select"
          >
            <option value="all">All Categories</option>
            {MOCKUP_CATEGORIES.BUSINESS.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          {/* Industry Filter */}
          <select 
            value={filters.industry}
            onChange={(e) => handleFilterChange('industry', e.target.value)}
            className="ethical-select"
          >
            <option value="all">All Industries</option>
            {MOCKUP_CATEGORIES.INDUSTRY.map(ind => (
              <option key={ind} value={ind}>{ind}</option>
            ))}
          </select>

          {/* Ethical Score Filter */}
          <div className="ethical-score-filter">
            <label>Minimum Ethical Score: {filters.ethicalScore}</label>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={filters.ethicalScore}
              onChange={(e) => handleFilterChange('ethicalScore', parseInt(e.target.value))}
            />
          </div>

          {/* Search Input */}
          <input
            type="text"
            placeholder="Search sacred mockups..."
            value={filters.searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="sacred-search-input"
          />
        </div>

        {/* View Controls */}
        <div className="view-controls">
          <button 
            onClick={() => setPreviewMode('grid')}
            className={previewMode === 'grid' ? 'active' : ''}
          >
            Grid View
          </button>
          <button 
            onClick={() => setPreviewMode('masonry')}
            className={previewMode === 'masonry' ? 'active' : ''}
          >
            Masonry View
          </button>
          <button 
            onClick={() => setPreviewMode('timeline')}
            className={previewMode === 'timeline' ? 'active' : ''}
          >
            Timeline View
          </button>
        </div>

        {/* Sort Controls */}
        <div className="sort-controls">
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="ethical-select"
          >
            <option value="relevance">Spiritual Relevance</option>
            <option value="name">Name</option>
            <option value="date">Date Created</option>
            <option value="spiritual">Spiritual Alignment</option>
          </select>
        </div>
      </div>

      {/* Mockup Grid */}
      <div className={`mockup-display-${previewMode}`}>
        {sortedMockups.map((mockup) => (
          <MockupCard
            key={mockup.id}
            mockup={mockup}
            onSelect={handleMockupSelect}
            previewMode={previewMode}
          />
        ))}
      </div>

      {/* Empty State */}
      {sortedMockups.length === 0 && (
        <div className="sacred-empty-state">
          <h3>No Sacred Mockups Found</h3>
          <p>Try adjusting your filters or search criteria</p>
          <button 
            onClick={() => setFilters(MOCKUP_FILTERS)}
            className="sacred-reset-button"
          >
            Reset Spiritual Filters
          </button>
        </div>
      )}

      {/* Mockup Preview Modal */}
      {selectedMockup && (
        <MockupPreviewModal
          mockup={selectedMockup}
          onClose={() => setSelectedMockup(null)}
        />
      )}
    </div>
  );
};

// Individual Mockup Card Component
const MockupCard = React.memo(({ mockup, onSelect, previewMode }) => {
  const { animateElement } = useSacredAnimation();

  const handleClick = async () => {
    await animateElement(`mockup-card-${mockup.id}`, {
      type: 'sacredReveal',
      duration: 500
    });
    onSelect(mockup);
  };

  return (
    <div 
      id={`mockup-card-${mockup.id}`}
      className={`mockup-card ${previewMode}`}
      onClick={handleClick}
    >
      {/* Ethical Score Badge */}
      <div className="ethical-score-badge">
        <span>Ethical: {mockup.ethicalScore}%</span>
      </div>

      {/* Spiritual Alignment Indicator */}
      <div className={`spiritual-alignment ${mockup.spiritualAlignment}`}>
        <span>{mockup.spiritualAlignment}</span>
      </div>

      {/* Mockup Image */}
      <div className="mockup-image-container">
        <img 
          src={mockup.previewImage} 
          alt={mockup.name}
          loading="lazy"
        />
        <div className="mockup-overlay">
          <h4>{mockup.name}</h4>
          <p>{mockup.description}</p>
        </div>
      </div>

      {/* Mockup Metadata */}
      <div className="mockup-metadata">
        <div className="mockup-tags">
          {mockup.tags?.slice(0, 3).map(tag => (
            <span key={tag} className="sacred-tag">{tag}</span>
          ))}
        </div>
        <div className="mockup-stats">
          <span>Uses: {mockup.usageCount || 0}</span>
          <span>Rating: {mockup.rating || 'New'}</span>
        </div>
      </div>
    </div>
  );
});

MockupCard.displayName = 'MockupCard';

// Mockup Preview Modal Component
const MockupPreviewModal = ({ mockup, onClose }) => {
  const { createSacredTransition } = useSacredAnimation();

  const handleClose = async () => {
    await createSacredTransition('modalClose', {
      element: 'mockup-preview-modal',
      duration: 400,
      spiritualIntent: 'peaceful_closure'
    });
    onClose();
  };

  const handleUseTemplate = async () => {
    // Implement template usage logic
    spiritualAnalytics.trackMockupUsage({
      mockupId: mockup.id,
      action: 'template_selected',
      timestamp: new Date().toISOString()
    });
  };

  return (
    <div className="mockup-preview-modal-overlay" onClick={handleClose}>
      <div 
        className="mockup-preview-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close-button" onClick={handleClose}>
          ×
        </button>

        <div className="preview-header">
          <h2>{mockup.name}</h2>
          <div className="preview-meta">
            <span className="ethical-score">Ethical: {mockup.ethicalScore}%</span>
            <span className="spiritual-alignment">{mockup.spiritualAlignment}</span>
          </div>
        </div>

        <div className="preview-content">
          <div className="preview-image">
            <img src={mockup.fullImage} alt={mockup.name} />
          </div>
          
          <div className="preview-details">
            <p>{mockup.description}</p>
            
            <div className="preview-tags">
              {mockup.tags?.map(tag => (
                <span key={tag} className="sacred-tag">{tag}</span>
              ))}
            </div>

            <div className="preview-actions">
              <button 
                onClick={handleUseTemplate}
                className="sacred-use-button"
              >
                Use This Sacred Template
              </button>
              <button className="sacred-customize-button">
                Customize with Spiritual Intent
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MockupGallery;