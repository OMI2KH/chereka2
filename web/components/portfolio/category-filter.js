// web/components/portfolio/category-filter.js

'use client';

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolio } from '../../../core/hooks/use-portfolio';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { EthicalToast } from '../../ui/feedback/ethical-toast';
import { ValueBadge } from '../../ui/cards/value-badge';
import { SacredButton } from '../../ui/buttons/sacred-button';

/**
 * Enterprise Portfolio Category Filter Component
 * Features: Spiritual Animation, Ethical Filtering, Dimensional Transitions
 * Part of: Portfolio System (42 Features)
 */

// Sacred category definitions with spiritual meanings
const SACRED_CATEGORIES = {
  ALL: {
    id: 'all',
    name: 'All Ventures',
    description: 'Complete portfolio showcasing all spiritual ventures',
    icon: '🌍',
    color: 'sacred-primary',
    spiritualMeaning: 'Unity and wholeness in diversity',
    ethicalScore: 95,
    culturalContext: 'Universal acceptance and inclusion'
  },
  BRANDING: {
    id: 'branding',
    name: 'Sacred Branding',
    description: 'Spiritually aligned brand identities and visual systems',
    icon: '🎨',
    color: 'sacred-creative',
    spiritualMeaning: 'Creative expression with purpose',
    ethicalScore: 98,
    culturalContext: 'Cultural preservation through design'
  },
  TECHNOLOGY: {
    id: 'technology',
    name: 'Spiritual Tech',
    description: 'Ethical technology solutions with soulful impact',
    icon: '⚡',
    color: 'sacred-innovation',
    spiritualMeaning: 'Technology serving humanity',
    ethicalScore: 96,
    culturalContext: 'Appropriate technology for local contexts'
  },
  SOCIAL: {
    id: 'social',
    name: 'Social Impact',
    description: 'Ventures creating positive community transformation',
    icon: '❤️',
    color: 'sacred-compassion',
    spiritualMeaning: 'Service and compassion in action',
    ethicalScore: 99,
    culturalContext: 'Community-led development'
  },
  EDUCATION: {
    id: 'education',
    name: 'Wisdom Sharing',
    description: 'Educational platforms for knowledge transmission',
    icon: '📚',
    color: 'sacred-wisdom',
    spiritualMeaning: 'Light of knowledge and enlightenment',
    ethicalScore: 97,
    culturalContext: 'Indigenous knowledge preservation'
  },
  LEGACY: {
    id: 'legacy',
    name: 'Legacy Projects',
    description: 'Multi-generational impact initiatives',
    icon: '🌳',
    color: 'sacred-legacy',
    spiritualMeaning: 'Planting seeds for future generations',
    ethicalScore: 100,
    culturalContext: 'Intergenerational responsibility'
  }
};

// Spiritual animation variants
const SPIRITUAL_ANIMATIONS = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  },
  item: {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    },
    active: {
      scale: 1.05,
      backgroundColor: "var(--sacred-primary)",
      color: "var(--sacred-light)",
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15
      }
    }
  },
  badge: {
    hidden: { scale: 0, rotate: -180 },
    visible: { 
      scale: 1, 
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 150,
        damping: 12
      }
    }
  }
};

/**
 * Main Category Filter Component
 * Implements: Dynamic Categorization, Tag-Based Organization, Search & Discovery
 */
export const CategoryFilter = ({ 
  onCategoryChange, 
  initialCategory = 'all',
  showEthicalScores = true,
  enableSpiritualAnimations = true,
  compactMode = false,
  className = '' 
}) => {
  // Spiritual context and hooks
  const { 
    categories, 
    activeCategory, 
    setActiveCategory,
    portfolioStats,
    spiritualAlignment
  } = usePortfolio();

  const { getSacredTiming } = useSpiritualTiming();
  
  // State management
  const [localActiveCategory, setLocalActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllCategories, setShowAllCategories] = useState(!compactMode);
  const [ethicalToast, setEthicalToast] = useState(null);

  // Memoized category data with spiritual analytics
  const enhancedCategories = useMemo(() => {
    return Object.values(SACRED_CATEGORIES).map(category => ({
      ...category,
      projectCount: portfolioStats?.categories?.[category.id] || 0,
      impactScore: calculateSpiritualImpact(category),
      isActive: category.id === localActiveCategory
    }));
  }, [portfolioStats, localActiveCategory]);

  // Filtered categories based on search
  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return enhancedCategories;
    
    return enhancedCategories.filter(category =>
      category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.spiritualMeaning.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [enhancedCategories, searchQuery]);

  // Spiritual impact calculation
  function calculateSpiritualImpact(category) {
    const baseScore = category.ethicalScore;
    const alignmentBonus = spiritualAlignment * 10;
    const projectBonus = (portfolioStats?.categories?.[category.id] || 0) * 2;
    
    return Math.min(100, baseScore + alignmentBonus + projectBonus);
  }

  // Sacred category change handler
  const handleCategoryChange = useCallback((categoryId) => {
    const previousCategory = localActiveCategory;
    const newCategory = categoryId;
    
    setLocalActiveCategory(newCategory);
    
    // Spiritual timing for transitions
    const transitionTiming = getSacredTiming('category-transition');
    
    setTimeout(() => {
      setActiveCategory(newCategory);
      onCategoryChange?.(newCategory, previousCategory);
      
      // Ethical validation feedback
      if (SACRED_CATEGORIES[newCategory]?.ethicalScore >= 95) {
        setEthicalToast({
          type: 'success',
          message: `Selected ${SACRED_CATEGORIES[newCategory]?.name} - High Spiritual Alignment`,
          duration: 3000
        });
      }
    }, transitionTiming);
    
  }, [localActiveCategory, setActiveCategory, onCategoryChange, getSacredTiming]);

  // Search with debouncing
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery) {
        // Spiritual analytics tracking
        console.log(`Sacred Search: ${searchQuery}`);
      }
    }, 500);
    
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Keyboard navigation for accessibility
  const handleKeyPress = useCallback((event, categoryId) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleCategoryChange(categoryId);
    }
  }, [handleCategoryChange]);

  // Spiritual category item component
  const CategoryItem = ({ category }) => (
    <motion.div
      variants={SPIRITUAL_ANIMATIONS.item}
      whileHover={{ 
        scale: 1.02,
        transition: { type: "spring", stiffness: 300 }
      }}
      whileTap={{ scale: 0.98 }}
      animate={category.isActive ? "active" : "visible"}
      className={`
        sacred-category-item 
        ${category.isActive ? 'sacred-category-active' : ''}
        ${compactMode ? 'sacred-category-compact' : ''}
      `}
      role="button"
      tabIndex={0}
      aria-pressed={category.isActive}
      aria-label={`Filter projects by ${category.name}. ${category.description} Spiritual impact score: ${category.impactScore}`}
      onClick={() => handleCategoryChange(category.id)}
      onKeyPress={(e) => handleKeyPress(e, category.id)}
    >
      {/* Sacred Icon */}
      <div className="sacred-category-icon">
        <span className="sacred-icon-emoji">{category.icon}</span>
        {enableSpiritualAnimations && (
          <motion.div
            className="sacred-icon-aura"
            animate={category.isActive ? { scale: 1.5, opacity: 0.4 } : { scale: 1, opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        )}
      </div>

      {/* Category Content */}
      <div className="sacred-category-content">
        <div className="sacred-category-header">
          <h3 className="sacred-category-name">{category.name}</h3>
          {showEthicalScores && (
            <motion.div
              variants={SPIRITUAL_ANIMATIONS.badge}
              initial="hidden"
              animate="visible"
            >
              <ValueBadge 
                value={category.impactScore}
                type="spiritual"
                size="sm"
              />
            </motion.div>
          )}
        </div>
        
        {!compactMode && (
          <>
            <p className="sacred-category-description">{category.description}</p>
            <p className="sacred-category-meaning">{category.spiritualMeaning}</p>
            <div className="sacred-category-stats">
              <span className="sacred-project-count">
                {category.projectCount} ventures
              </span>
              <span className="sacred-cultural-context">
                {category.culturalContext}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Spiritual Active Indicator */}
      {category.isActive && (
        <motion.div
          className="sacred-active-indicator"
          layoutId="activeCategoryIndicator"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}
    </motion.div>
  );

  return (
    <div className={`sacred-category-filter ${className}`}>
      {/* Spiritual Filter Header */}
      <div className="sacred-filter-header">
        <motion.h2 
          className="sacred-filter-title"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Venture Categories
          <span className="sacred-filter-subtitle">
            Filter by spiritual purpose and impact
          </span>
        </motion.h2>

        {/* Sacred Search Interface */}
        {!compactMode && (
          <div className="sacred-search-container">
            <input
              type="text"
              placeholder="Search categories by name, purpose, or spiritual meaning..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="sacred-search-input"
              aria-label="Search venture categories"
            />
            <div className="sacred-search-icon">🔍</div>
          </div>
        )}

        {/* Compact Mode Toggle */}
        {compactMode && (
          <SacredButton
            variant="subtle"
            size="sm"
            onClick={() => setShowAllCategories(!showAllCategories)}
            spiritualIntent="reveal"
          >
            {showAllCategories ? 'Show Less' : 'Show All Categories'}
          </SacredButton>
        )}
      </div>

      {/* Animated Categories Grid */}
      <motion.div
        className={`
          sacred-categories-grid 
          ${compactMode ? 'sacred-categories-compact' : 'sacred-categories-expanded'}
          ${showAllCategories ? '' : 'sacred-categories-collapsed'}
        `}
        variants={SPIRITUAL_ANIMATIONS.container}
        initial="hidden"
        animate="visible"
        role="tablist"
        aria-label="Venture category selection"
      >
        <AnimatePresence mode="popLayout">
          {filteredCategories.map((category) => (
            <CategoryItem 
              key={category.id} 
              category={category}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Spiritual Guidance */}
      {filteredCategories.length === 0 && (
        <motion.div
          className="sacred-no-results"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="sacred-guidance-icon">🌿</div>
          <h3>No categories found</h3>
          <p>Try adjusting your search terms or explore all spiritual venture categories</p>
          <SacredButton
            onClick={() => setSearchQuery('')}
            spiritualIntent="clear"
          >
            Clear Search
          </SacredButton>
        </motion.div>
      )}

      {/* Ethical Toast Notifications */}
      <EthicalToast
        toast={ethicalToast}
        onClose={() => setEthicalToast(null)}
      />

      {/* Spiritual Analytics Tracking */}
      <div className="sacred-analytics-hidden">
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.sacredCategoryInteractions = ${JSON.stringify({
                activeCategory: localActiveCategory,
                searchQueries: searchQuery,
                timestamp: new Date().toISOString(),
                spiritualAlignment: spiritualAlignment
              })};
            `
          }}
        />
      </div>
    </div>
  );
};

// Prop validation with spiritual requirements
CategoryFilter.propTypes = {
  onCategoryChange: PropTypes.func,
  initialCategory: PropTypes.oneOf(Object.keys(SACRED_CATEGORIES)),
  showEthicalScores: PropTypes.bool,
  enableSpiritualAnimations: PropTypes.bool,
  compactMode: PropTypes.bool,
  className: PropTypes.string
};

CategoryFilter.defaultProps = {
  onCategoryChange: () => {},
  initialCategory: 'all',
  showEthicalScores: true,
  enableSpiritualAnimations: true,
  compactMode: false,
  className: ''
};

export default CategoryFilter;