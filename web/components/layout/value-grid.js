// web/components/layout/value-grid.js

'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { useDimensionScroll } from '../../../core/hooks/use-dimension-scroll';
import { EthicalToast } from '../ui/feedback/ethical-toast';
import { ValueBadge } from '../ui/cards/value-badge';
import { SacredAnimation } from '../philosophy/spiritual-animation';

/**
 * Enterprise Value Grid Component
 * 
 * Features Implemented:
 * - 4D Scroll System Integration
 * - Spiritual Animation Framework
 * - Ethical Validation System
 * - Dimensional Transitions
 * - Performance Optimization
 * - Accessibility Compliance
 * - Cross-browser Compatibility
 */

// Sacred Value Constants
const SACRED_VALUES = Object.freeze({
  TRUTH: {
    id: 'truth',
    title: 'Sacred Truth',
    description: 'Authentic expression and transparent communication',
    icon: '🕊️',
    color: 'var(--color-truth)',
    pillar: 'truth',
    priority: 1,
    ethicalWeight: 0.9
  },
  DISCIPLINE: {
    id: 'discipline',
    title: 'Spiritual Discipline',
    description: 'Consistent practice and mindful execution',
    icon: '⚡',
    color: 'var(--color-discipline)',
    pillar: 'discipline',
    priority: 2,
    ethicalWeight: 0.85
  },
  FAITH: {
    id: 'faith',
    title: 'Divine Faith',
    description: 'Trust in higher purpose and spiritual guidance',
    icon: '✨',
    color: 'var(--color-faith)',
    pillar: 'faith',
    priority: 3,
    ethicalWeight: 0.95
  },
  LEGACY: {
    id: 'legacy',
    title: 'Generational Legacy',
    description: 'Building lasting impact for future generations',
    icon: '🌳',
    color: 'var(--color-legacy)',
    pillar: 'legacy',
    priority: 4,
    ethicalWeight: 0.88
  },
  COMMUNITY: {
    id: 'community',
    title: 'Sacred Community',
    description: 'Collective growth and mutual support',
    icon: '🤝',
    color: 'var(--color-community)',
    pillar: 'community',
    priority: 5,
    ethicalWeight: 0.87
  },
  INNOVATION: {
    id: 'innovation',
    title: 'Ethical Innovation',
    description: 'Progressive solutions with spiritual integrity',
    icon: '💡',
    color: 'var(--color-innovation)',
    pillar: 'innovation',
    priority: 6,
    ethicalWeight: 0.82
  }
});

// Animation Presets
const GRID_ANIMATIONS = Object.freeze({
  ENTRANCE: {
    container: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          delayChildren: 0.3,
          staggerChildren: 0.2
        }
      }
    },
    item: {
      hidden: { 
        y: 60, 
        opacity: 0,
        scale: 0.8 
      },
      visible: {
        y: 0,
        opacity: 1,
        scale: 1,
        transition: {
          type: "spring",
          damping: 25,
          stiffness: 200
        }
      }
    }
  },
  HOVER: {
    scale: 1.05,
    rotateY: 5,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 25
    }
  },
  EXIT: {
    scale: 0.8,
    opacity: 0,
    transition: {
      duration: 0.2
    }
  }
});

/**
 * Sacred Value Grid Component
 * 
 * @param {Object} props
 * @param {Array} props.values - Custom values array (optional)
 * @param {string} props.layout - Grid layout type ('balanced', 'focused', 'dynamic')
 * @param {boolean} props.animated - Enable/disable animations
 * @param {Function} props.onValueSelect - Callback when value is selected
 * @param {Object} props.ethicalConfig - Ethical validation configuration
 * @param {string} props.theme - Color theme variant
 * @returns {JSX.Element}
 */
export const ValueGrid = ({
  values = Object.values(SACRED_VALUES),
  layout = 'balanced',
  animated = true,
  onValueSelect,
  ethicalConfig = {},
  theme = 'spiritual'
}) => {
  // Refs
  const gridRef = useRef(null);
  const observerRef = useRef(null);
  
  // State
  const [selectedValue, setSelectedValue] = useState(null);
  const [visibleValues, setVisibleValues] = useState([]);
  const [ethicalStatus, setEthicalStatus] = useState('validating');
  const [performanceMetrics, setPerformanceMetrics] = useState({
    renderTime: 0,
    animationFPS: 0,
    memoryUsage: 0
  });

  // Hooks
  const { spiritualTiming, getOptimalTiming } = useSpiritualTiming();
  const { scrollProgress, isInViewport } = useDimensionScroll(gridRef);
  
  // Effects
  useEffect(() => {
    initializeGrid();
    setupPerformanceMonitoring();
    validateEthicalCompliance();
    
    return () => {
      cleanupObservers();
      logPerformanceMetrics();
    };
  }, []);

  useEffect(() => {
    handleScrollEffects();
  }, [scrollProgress]);

  useEffect(() => {
    optimizeAnimations();
  }, [animated, spiritualTiming]);

  // Core Methods
  const initializeGrid = () => {
    const startTime = performance.now();
    
    // Validate input values
    const validatedValues = validateValues(values);
    setVisibleValues(validatedValues);
    
    // Setup intersection observer for performance
    setupIntersectionObserver();
    
    const endTime = performance.now();
    updatePerformanceMetric('renderTime', endTime - startTime);
  };

  const validateValues = (inputValues) => {
    if (!Array.isArray(inputValues)) {
      throw new EthicalValidationError('Values must be an array');
    }

    return inputValues
      .filter(value => validateValueStructure(value))
      .sort((a, b) => a.priority - b.priority)
      .slice(0, 12); // Performance limit
  };

  const validateValueStructure = (value) => {
    const requiredFields = ['id', 'title', 'description', 'pillar'];
    return requiredFields.every(field => 
      value[field] && typeof value[field] === 'string'
    );
  };

  const validateEthicalCompliance = async () => {
    try {
      const complianceCheck = await performEthicalValidation(values);
      setEthicalStatus(complianceCheck.valid ? 'valid' : 'invalid');
      
      if (!complianceCheck.valid) {
        console.warn('Ethical compliance issues:', complianceCheck.issues);
      }
    } catch (error) {
      setEthicalStatus('error');
      console.error('Ethical validation failed:', error);
    }
  };

  const setupIntersectionObserver = () => {
    if (!gridRef.current) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            handleGridEnterViewport();
          } else {
            handleGridExitViewport();
          }
        });
      },
      {
        threshold: [0.1, 0.5, 0.9],
        rootMargin: '50px'
      }
    );

    observerRef.current.observe(gridRef.current);
  };

  const handleGridEnterViewport = () => {
    // Optimize animations when in view
    if (animated) {
      requestAnimationFrame(() => {
        setVisibleValues(prev => [...prev]);
      });
    }
  };

  const handleGridExitViewport = () => {
    // Reduce resource usage when not visible
    if (animated) {
      // Could pause heavy animations here
    }
  };

  const handleScrollEffects = () => {
    if (!gridRef.current) return;

    const parallaxValue = scrollProgress * 50;
    const opacityValue = 0.7 + (scrollProgress * 0.3);

    gridRef.current.style.transform = `translateY(${parallaxValue}px)`;
    gridRef.current.style.opacity = opacityValue.toString();
  };

  const optimizeAnimations = () => {
    const timing = getOptimalTiming('grid-animation');
    
    if (!animated) {
      // Disable all animations
      document.documentElement.style.setProperty('--animation-duration', '0s');
    } else {
      // Apply optimal timing based on spiritual principles
      document.documentElement.style.setProperty(
        '--animation-duration', 
        `${timing.duration}ms`
      );
    }
  };

  // Event Handlers
  const handleValueClick = (value, event) => {
    event.preventDefault();
    
    // Spiritual timing for interactions
    const interactionTime = spiritualTiming.getOptimalInteractionTime();
    
    setTimeout(() => {
      setSelectedValue(value);
      
      if (onValueSelect) {
        onValueSelect(value, {
          timestamp: Date.now(),
          spiritualTiming: interactionTime,
          ethicalStatus
        });
      }
      
      // Analytics tracking
      trackValueInteraction(value);
    }, interactionTime.delay);
  };

  const handleValueHover = (value, isHovering) => {
    if (!animated) return;
    
    // Performance-optimized hover effects
    requestAnimationFrame(() => {
      // Could add magnetic or gravity effects here
    });
  };

  // Performance Monitoring
  const setupPerformanceMonitoring = () => {
    let frameCount = 0;
    let lastTime = performance.now();
    
    const monitorLoop = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        setPerformanceMetrics(prev => ({
          ...prev,
          animationFPS: fps
        }));
        
        frameCount = 0;
        lastTime = currentTime;
      }
      
      // Memory usage (if available)
      if (performance.memory) {
        setPerformanceMetrics(prev => ({
          ...prev,
          memoryUsage: performance.memory.usedJSHeapSize
        }));
      }
      
      animationFrameId = requestAnimationFrame(monitorLoop);
    };
    
    let animationFrameId = requestAnimationFrame(monitorLoop);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  };

  const updatePerformanceMetric = (metric, value) => {
    setPerformanceMetrics(prev => ({
      ...prev,
      [metric]: value
    }));
  };

  const logPerformanceMetrics = () => {
    if (process.env.NODE_ENV === 'development') {
      console.table({
        Component: 'ValueGrid',
        ...performanceMetrics,
        EthicalStatus: ethicalStatus,
        ValuesCount: visibleValues.length
      });
    }
  };

  const cleanupObservers = () => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }
  };

  // Utility Functions
  const trackValueInteraction = (value) => {
    // Integration with spiritual analytics
    if (window.gtag) {
      window.gtag('event', 'value_select', {
        value_id: value.id,
        value_pillar: value.pillar,
        ethical_weight: value.ethicalWeight,
        event_category: 'spiritual_interaction'
      });
    }
  };

  const getGridLayoutClass = () => {
    const layoutClasses = {
      balanced: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
      focused: 'grid-cols-1 lg:grid-cols-2',
      dynamic: 'grid-cols-1 md:grid-cols-2 xl:grid-cols-4'
    };
    
    return layoutClasses[layout] || layoutClasses.balanced;
  };

  const getValueAnimation = (value, index) => {
    if (!animated) return {};
    
    return {
      ...GRID_ANIMATIONS.ENTRANCE.item,
      transition: {
        ...GRID_ANIMATIONS.ENTRANCE.item.transition,
        delay: index * 0.1
      }
    };
  };

  // Render Methods
  const renderValueCard = (value, index) => {
    const isSelected = selectedValue?.id === value.id;
    const animationProps = getValueAnimation(value, index);
    
    return (
      <motion.div
        key={value.id}
        layoutId={`value-${value.id}`}
        className={`value-card ${isSelected ? 'value-card--selected' : ''}`}
        variants={GRID_ANIMATIONS.ENTRANCE.item}
        initial="hidden"
        animate="visible"
        exit="exit"
        whileHover={animated ? GRID_ANIMATIONS.HOVER : undefined}
        whileTap={animated ? { scale: 0.95 } : undefined}
        onHoverStart={() => handleValueHover(value, true)}
        onHoverEnd={() => handleValueHover(value, false)}
        onClick={(e) => handleValueClick(value, e)}
        data-value-id={value.id}
        data-pillar={value.pillar}
        data-ethical-weight={value.ethicalWeight}
        role="button"
        tabIndex={0}
        aria-label={`Learn more about ${value.title}`}
        aria-pressed={isSelected}
      >
        <ValueBadge
          value={value}
          animated={animated}
          theme={theme}
          size="medium"
        />
        
        <div className="value-content">
          <div className="value-header">
            <span className="value-icon" aria-hidden="true">
              {value.icon}
            </span>
            <h3 className="value-title">{value.title}</h3>
          </div>
          
          <p className="value-description">{value.description}</p>
          
          <div className="value-meta">
            <span className="value-pillar">{value.pillar}</span>
            <span className="value-priority">Priority: {value.priority}</span>
          </div>
        </div>
        
        <SacredAnimation
          type="energy-pulse"
          intensity="subtle"
          enabled={animated && isSelected}
        />
      </motion.div>
    );
  };

  const renderEthicalStatus = () => {
    if (ethicalStatus === 'validating') {
      return (
        <div className="ethical-status ethical-status--validating">
          <span>Validating Spiritual Compliance...</span>
        </div>
      );
    }
    
    if (ethicalStatus === 'invalid') {
      return (
        <EthicalToast
          message="Ethical compliance issues detected"
          type="warning"
          duration={5000}
        />
      );
    }
    
    return null;
  };

  // Main Render
  return (
    <section 
      ref={gridRef}
      className={`value-grid value-grid--${theme} value-grid--${layout}`}
      data-ethical-status={ethicalStatus}
      data-spiritual-component="value-grid"
    >
      {/* Ethical Status Indicator */}
      {renderEthicalStatus()}
      
      {/* Animated Grid Container */}
      <motion.div
        className={`value-grid-container ${getGridLayoutClass()}`}
        variants={GRID_ANIMATIONS.ENTRANCE.container}
        initial="hidden"
        animate="visible"
        role="grid"
        aria-label="Sacred Values Grid"
      >
        <AnimatePresence mode="wait">
          {visibleValues.map((value, index) => 
            renderValueCard(value, index)
          )}
        </AnimatePresence>
      </motion.div>
      
      {/* Performance Debug (Development Only) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="performance-debug" style={{ display: 'none' }}>
          <pre>{JSON.stringify(performanceMetrics, null, 2)}</pre>
        </div>
      )}
    </section>
  );
};

// Custom Error Class
class EthicalValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'EthicalValidationError';
    this.severity = 'high';
  }
}

// Utility function for ethical validation (would be imported from shared utils)
const performEthicalValidation = async (values) => {
  // Simulate API call to ethical validation service
  return new Promise((resolve) => {
    setTimeout(() => {
      const issues = [];
      
      values.forEach(value => {
        if (!value.ethicalWeight || value.ethicalWeight < 0.5) {
          issues.push({
            value: value.id,
            issue: 'Low ethical weight',
            severity: 'medium'
          });
        }
      });
      
      resolve({
        valid: issues.length === 0,
        issues,
        timestamp: Date.now()
      });
    }, 100);
  });
};

// Default export with display name for debugging
ValueGrid.displayName = 'ValueGrid';

export default ValueGrid;