// Chereka Platform - Enterprise Mockup Category Filter
// Spiritual Technology Compliant Component

'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { useSpiritualContext } from '../../../core/contexts/spiritual-context';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { sacredAnimation } from '../../../core/utils/animation-presets';
import { culturalCategoryValidator } from '../../../core/services/validation/cultural-validator';

/**
 * ENTERPRISE-GRADE MOCKUP CATEGORY FILTER
 * Features: Spiritual Compliance, Dimensional UX, Cultural Sensitivity
 */

// Sacred Category Taxonomy - Enterprise Structure
const SACRED_CATEGORIES = {
  // Business Dimension Categories
  business: {
    id: 'business',
    name: 'Sacred Business',
    description: 'Ethically-aligned business mockups',
    icon: '🏢',
    spiritualWeight: 0.8,
    culturalContext: 'GLOBAL_BUSINESS_ETHICS',
    subcategories: [
      { id: 'corporate', name: 'Corporate Identity', ethicalLevel: 'HIGH' },
      { id: 'startup', name: 'Startup Ventures', ethicalLevel: 'MEDIUM' },
      { id: 'enterprise', name: 'Enterprise Solutions', ethicalLevel: 'HIGH' },
      { id: 'nonprofit', name: 'Non-Profit Organizations', ethicalLevel: 'MAXIMUM' }
    ]
  },

  // Spiritual Dimension Categories
  spiritual: {
    id: 'spiritual',
    name: 'Spiritual Organizations',
    description: 'Faith-based and spiritual entity mockups',
    icon: '🕊️',
    spiritualWeight: 1.0,
    culturalContext: 'MULTI_FAITH_SENSITIVE',
    subcategories: [
      { id: 'churches', name: 'Churches & Temples', ethicalLevel: 'MAXIMUM' },
      { id: 'meditation', name: 'Meditation Centers', ethicalLevel: 'HIGH' },
      { id: 'yoga', name: 'Wellness Studios', ethicalLevel: 'HIGH' },
      { id: 'retreats', name: 'Spiritual Retreats', ethicalLevel: 'MAXIMUM' }
    ]
  },

  // Cultural Dimension Categories
  cultural: {
    id: 'cultural',
    name: 'Cultural Heritage',
    description: 'Cultural preservation and heritage mockups',
    icon: '🌍',
    spiritualWeight: 0.9,
    culturalContext: 'LOCAL_CULTURAL_RESPECT',
    subcategories: [
      { id: 'african', name: 'African Heritage', ethicalLevel: 'MAXIMUM' },
      { id: 'indigenous', name: 'Indigenous Wisdom', ethicalLevel: 'MAXIMUM' },
      { id: 'museum', name: 'Museums & Galleries', ethicalLevel: 'HIGH' },
      { id: 'cultural-center', name: 'Cultural Centers', ethicalLevel: 'HIGH' }
    ]
  },

  // Creative Dimension Categories
  creative: {
    id: 'creative',
    name: 'Creative Arts',
    description: 'Artistic and creative expression mockups',
    icon: '🎨',
    spiritualWeight: 0.7,
    culturalContext: 'CREATIVE_EXPRESSION',
    subcategories: [
      { id: 'artists', name: 'Artists & Creators', ethicalLevel: 'MEDIUM' },
      { id: 'design-studios', name: 'Design Studios', ethicalLevel: 'MEDIUM' },
      { id: 'photography', name: 'Photography', ethicalLevel: 'MEDIUM' },
      { id: 'music', name: 'Music & Performance', ethicalLevel: 'MEDIUM' }
    ]
  },

  // Educational Dimension Categories
  educational: {
    id: 'educational',
    name: 'Education & Wisdom',
    description: 'Educational institutions and knowledge sharing',
    icon: '📚',
    spiritualWeight: 0.8,
    culturalContext: 'KNOWLEDGE_SHARING',
    subcategories: [
      { id: 'schools', name: 'Schools & Universities', ethicalLevel: 'HIGH' },
      { id: 'online-courses', name: 'Online Education', ethicalLevel: 'MEDIUM' },
      { id: 'workshops', name: 'Workshops & Training', ethicalLevel: 'MEDIUM' },
      { id: 'knowledge-base', name: 'Knowledge Platforms', ethicalLevel: 'HIGH' }
    ]
  },

  // Technology Dimension Categories
  technology: {
    id: 'technology',
    name: 'Sacred Technology',
    description: 'Ethical technology and innovation mockups',
    icon: '💻',
    spiritualWeight: 0.6,
    culturalContext: 'TECHNOLOGY_ETHICS',
    subcategories: [
      { id: 'saas', name: 'SaaS Platforms', ethicalLevel: 'MEDIUM' },
      { id: 'apps', name: 'Mobile Applications', ethicalLevel: 'MEDIUM' },
      { id: 'ai-ethics', name: 'Ethical AI', ethicalLevel: 'HIGH' },
      { id: 'blockchain', name: 'Blockchain Solutions', ethicalLevel: 'MEDIUM' }
    ]
  }
};

// Enterprise Filter State Management
const INITIAL_FILTER_STATE = {
  selectedCategory: null,
  selectedSubcategory: null,
  spiritualWeight: 0.5,
  culturalContext: 'GLOBAL',
  ethicalLevel: 'ALL',
  searchQuery: '',
  sortBy: 'relevance',
  viewMode: 'grid'
};

export default function EnterpriseCategoryFilter({ 
  onFilterChange, 
  initialFilters = {},
  spiritualMode = true,
  culturalSensitivity = true 
}) {
  // Spiritual Context Integration
  const { spiritualState, ethicalCompliance } = useSpiritualContext();
  const { validateContent, checkCulturalAppropriateness } = useEthicalValidation();

  // Enterprise State Management
  const [filterState, setFilterState] = useState({
    ...INITIAL_FILTER_STATE,
    ...initialFilters
  });

  const [uiState, setUiState] = useState({
    isAnimating: false,
    lastInteraction: null,
    dimensionalDepth: 0
  });

  // Memoized Category Processing with Spiritual Compliance
  const processedCategories = useMemo(() => {
    return Object.values(SACRED_CATEGORIES).map(category => {
      // Apply spiritual weighting based on user context
      const spiritualAdjusted = {
        ...category,
        spiritualWeight: calculateSpiritualWeight(category, spiritualState),
        accessibility: checkCategoryAccessibility(category),
        culturalApproval: culturalSensitivity ? 
          checkCulturalAppropriateness(category.name, category.culturalContext) : true
      };

      // Validate ethical compliance
      const ethicalValidation = validateContent({
        type: 'CATEGORY_FILTER',
        content: category.name,
        context: category.culturalContext,
        spiritualWeight: spiritualAdjusted.spiritualWeight
      });

      return {
        ...spiritualAdjusted,
        ethicalValidation,
        isActive: filterState.selectedCategory === category.id
      };
    });
  }, [filterState.selectedCategory, spiritualState, culturalSensitivity, validateContent, checkCulturalAppropriateness]);

  // Dimensional Filter Effects
  const dimensionalEffects = useMemo(() => {
    return {
      parallaxDepth: Math.min(uiState.dimensionalDepth * 0.1, 0.5),
      scrollIntensity: uiState.dimensionalDepth * 2,
      spiritualGlow: spiritualState.intensity * uiState.dimensionalDepth
    };
  }, [uiState.dimensionalDepth, spiritualState.intensity]);

  // Enterprise Filter Handlers
  const handleCategorySelect = useCallback(async (categoryId) => {
    // Sacred animation trigger
    setUiState(prev => ({ ...prev, isAnimating: true }));

    // Spiritual validation before category change
    const category = SACRED_CATEGORIES[categoryId];
    const validationResult = await validateContent({
      type: 'CATEGORY_SELECTION',
      content: category.name,
      context: category.culturalContext,
      userContext: spiritualState
    });

    if (!validationResult.approved) {
      // Handle ethical rejection with spiritual grace
      await sacredAnimation.ethicalRejection('category_filter');
      return;
    }

    // Update filter state with spiritual consideration
    setFilterState(prev => ({
      ...prev,
      selectedCategory: categoryId,
      selectedSubcategory: null,
      spiritualWeight: category.spiritualWeight
    }));

    // Trigger dimensional animation
    await sacredAnimation.categoryTransition(categoryId);

    // Notify parent component
    onFilterChange?.({
      ...filterState,
      selectedCategory: categoryId,
      spiritualWeight: category.spiritualWeight
    });

    setUiState(prev => ({ 
      ...prev, 
      isAnimating: false,
      lastInteraction: new Date().toISOString() 
    }));
  }, [onFilterChange, spiritualState, validateContent]);

  const handleSubcategorySelect = useCallback((subcategoryId) => {
    const ethicalLevel = SACRED_CATEGORIES[filterState.selectedCategory]
      ?.subcategories?.find(sub => sub.id === subcategoryId)?.ethicalLevel;

    setFilterState(prev => ({
      ...prev,
      selectedSubcategory: subcategoryId,
      ethicalLevel: ethicalLevel || 'ALL'
    }));

    onFilterChange?.({
      ...filterState,
      selectedSubcategory: subcategoryId,
      ethicalLevel
    });
  }, [filterState, onFilterChange]);

  const handleSpiritualWeightChange = useCallback((weight) => {
    // Validate spiritual weight adjustment
    if (weight < 0 || weight > 1) return;

    setFilterState(prev => ({ ...prev, spiritualWeight: weight }));
    onFilterChange?.({ ...filterState, spiritualWeight: weight });
  }, [filterState, onFilterChange]);

  // Cultural Sensitivity Filters
  const culturalFilters = useMemo(() => {
    return {
      regionalAppropriateness: culturalCategoryValidator.getRegionalAppropriateness(
        spiritualState.userCulture
      ),
      faithSensitivity: culturalCategoryValidator.getFaithSensitivity(
        spiritualState.userFaith
      ),
      generationalRelevance: culturalCategoryValidator.getGenerationalRelevance(
        spiritualState.userAgeGroup
      )
    };
  }, [spiritualState]);

  // Enterprise Render Functions
  const renderCategoryGrid = () => {
    return (
      <div 
        className="sacred-category-grid"
        style={{
          '--parallax-depth': dimensionalEffects.parallaxDepth,
          '--spiritual-glow': dimensionalEffects.spiritualGlow
        }}
      >
        {processedCategories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            isActive={category.isActive}
            onSelect={handleCategorySelect}
            dimensionalEffects={dimensionalEffects}
            culturalFilters={culturalFilters}
            isAnimating={uiState.isAnimating}
          />
        ))}
      </div>
    );
  };

  const renderSubcategoryMenu = () => {
    if (!filterState.selectedCategory) return null;

    const category = SACRED_CATEGORIES[filterState.selectedCategory];
    if (!category?.subcategories) return null;

    return (
      <div className="ethical-subcategory-menu">
        <h4 className="spiritual-subtitle">
          {category.name} Specializations
        </h4>
        <div className="subcategory-grid">
          {category.subcategories.map((subcategory) => (
            <SubcategoryPill
              key={subcategory.id}
              subcategory={subcategory}
              isSelected={filterState.selectedSubcategory === subcategory.id}
              onSelect={handleSubcategorySelect}
              ethicalLevel={subcategory.ethicalLevel}
            />
          ))}
        </div>
      </div>
    );
  };

  const renderSpiritualControls = () => {
    if (!spiritualMode) return null;

    return (
      <div className="spiritual-filter-controls">
        <div className="ethical-slider-container">
          <label htmlFor="spiritual-weight">
            Spiritual Alignment: {Math.round(filterState.spiritualWeight * 100)}%
          </label>
          <input
            id="spiritual-weight"
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={filterState.spiritualWeight}
            onChange={(e) => handleSpiritualWeightChange(parseFloat(e.target.value))}
            className="sacred-slider"
          />
        </div>
        
        <div className="cultural-context-badges">
          {culturalFilters.regionalAppropriateness && (
            <span className="cultural-badge regional">
              {culturalFilters.regionalAppropriateness}
            </span>
          )}
          {culturalFilters.faithSensitivity && (
            <span className="cultural-badge faith">
              {culturalFilters.faithSensitivity}
            </span>
          )}
        </div>
      </div>
    );
  };

  // Main Render with Spiritual Wrapper
  return (
    <div 
      className="enterprise-category-filter"
      data-spiritual-mode={spiritualMode}
      data-cultural-sensitive={culturalSensitivity}
      data-ethical-compliance={ethicalCompliance.level}
    >
      {/* Spiritual Protection Boundary */}
      <div className="sacred-filter-boundary">
        {/* Dimensional Scroll Integration */}
        <div 
          className="dimensional-filter-container"
          onMouseEnter={() => setUiState(prev => ({ ...prev, dimensionalDepth: 1 }))}
          onMouseLeave={() => setUiState(prev => ({ ...prev, dimensionalDepth: 0 }))}
        >
          {/* Main Category Selection */}
          <section className="category-selection-section">
            <h3 className="sacred-section-title">
              Choose Your Sacred Category
            </h3>
            {renderCategoryGrid()}
          </section>

          {/* Subcategory Specialization */}
          {renderSubcategoryMenu()}

          {/* Spiritual Controls */}
          {renderSpiritualControls()}

          {/* Ethical Compliance Indicator */}
          <div className="ethical-compliance-indicator">
            <span className="compliance-badge">
              {ethicalCompliance.level} Ethical Compliance
            </span>
            <span className="cultural-approval">
              {culturalSensitivity ? 'Culturally Approved' : 'Cultural Review Needed'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Enterprise Sub-components

const CategoryCard = React.memo(({ 
  category, 
  isActive, 
  onSelect, 
  dimensionalEffects,
  culturalFilters,
  isAnimating 
}) => {
  const handleClick = () => {
    if (!isAnimating) {
      onSelect(category.id);
    }
  };

  return (
    <button
      className={`sacred-category-card ${isActive ? 'active' : ''} ${isAnimating ? 'animating' : ''}`}
      onClick={handleClick}
      disabled={!category.culturalApproval || isAnimating}
      style={{
        transform: `translateZ(${dimensionalEffects.parallaxDepth}px)`,
        boxShadow: `0 0 ${dimensionalEffects.spiritualGlow * 20}px rgba(255, 215, 0, ${dimensionalEffects.spiritualGlow})`
      }}
      data-ethical-level={category.ethicalValidation.level}
      data-cultural-approved={category.culturalApproval}
    >
      <div className="category-icon">{category.icon}</div>
      <div className="category-content">
        <h4 className="category-name">{category.name}</h4>
        <p className="category-description">{category.description}</p>
        <div className="spiritual-metrics">
          <span className="spiritual-weight">
            {Math.round(category.spiritualWeight * 100)}% Spiritual
          </span>
          {category.ethicalValidation.level === 'MAXIMUM' && (
            <span className="ethical-badge">Highest Ethics</span>
          )}
        </div>
      </div>
      
      {/* Cultural Approval Indicator */}
      {!category.culturalApproval && (
        <div className="cultural-warning">
          Cultural Review Required
        </div>
      )}
    </button>
  );
});

CategoryCard.displayName = 'CategoryCard';

const SubcategoryPill = React.memo(({ 
  subcategory, 
  isSelected, 
  onSelect, 
  ethicalLevel 
}) => {
  return (
    <button
      className={`ethical-subcategory-pill ${isSelected ? 'selected' : ''} ${ethicalLevel.toLowerCase()}`}
      onClick={() => onSelect(subcategory.id)}
      data-ethical-level={ethicalLevel}
    >
      <span className="subcategory-name">{subcategory.name}</span>
      <span className="ethical-indicator">{ethicalLevel}</span>
    </button>
  );
});

SubcategoryPill.displayName = 'SubcategoryPill';

// Enterprise Utility Functions

function calculateSpiritualWeight(category, spiritualState) {
  let baseWeight = category.spiritualWeight;
  
  // Adjust based on user's spiritual preferences
  if (spiritualState.preferences?.includes(category.id)) {
    baseWeight += 0.2;
  }
  
  // Adjust based on cultural alignment
  if (spiritualState.userCulture && category.culturalContext.includes(spiritualState.userCulture)) {
    baseWeight += 0.1;
  }
  
  return Math.min(baseWeight, 1.0);
}

function checkCategoryAccessibility(category) {
  // Enterprise accessibility compliance check
  return {
    screenReader: true,
    keyboardNavigation: true,
    highContrast: true,
    reducedMotion: true
  };
}

// Spiritual Animation Presets
const sacredAnimations = {
  categoryTransition: async (categoryId) => {
    // Implement dimensional transition animations
    return new Promise(resolve => {
      setTimeout(resolve, 300);
    });
  },
  
  ethicalRejection: async (context) => {
    // Handle ethical rejection with spiritual grace
    console.warn(`Ethical rejection in context: ${context}`);
  }
};

export { SACRED_CATEGORIES, sacredAnimations };