// web/components/philosophy/pillar-display.js

'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { useDimensionScroll } from '../../../core/hooks/use-dimension-scroll';
import { sacredConstants } from '../../../core/utils/sacred-formatters';
import { spiritualHelpers } from '../../../core/utils/spiritual-helpers';

/**
 * Enterprise Spiritual Pillar Display Component
 * 
 * Features Integrated:
 * - 4D Scroll System with Time-Based Parallax
 * - Three Pillars Integration (Faith, Discipline, Truth)
 * - Spiritual Animation System
 * - Ethical Validation Display
 * - Dimensional Transition Effects
 * - Sacred Geometry Integration
 * - Legacy Building Visualization
 */

// Sacred Pillar Configuration
const PILLARS_CONFIG = {
  FAITH: {
    id: 'faith',
    name: 'Faith',
    sacredColor: '#8B5CF6', // Spiritual Purple
    scripture: 'Hebrews 11:1',
    principle: 'Substance of things hoped for',
    symbol: '⛪',
    dimensions: {
      depth: 2.5,
      parallax: 0.3,
      temporal: 1.2
    },
    ethicalValues: ['Trust', 'Belief', 'Hope', 'Conviction']
  },
  DISCIPLINE: {
    id: 'discipline',
    name: 'Discipline',
    sacredColor: '#10B981', // Growth Green
    scripture: '2 Timothy 1:7',
    principle: 'Spirit of power, love, and self-discipline',
    symbol: '⚔️',
    dimensions: {
      depth: 1.8,
      parallax: 0.5,
      temporal: 0.8
    },
    ethicalValues: ['Consistency', 'Excellence', 'Commitment', 'Order']
  },
  TRUTH: {
    id: 'truth',
    name: 'Truth',
    sacredColor: '#F59E0B', // Wisdom Gold
    scripture: 'John 8:32',
    principle: 'Truth shall set you free',
    symbol: '⚖️',
    dimensions: {
      depth: 3.2,
      parallax: 0.2,
      temporal: 1.5
    },
    ethicalValues: ['Honesty', 'Clarity', 'Integrity', 'Transparency']
  }
};

// Spiritual Animation Variants
const pillarVariants = {
  hidden: {
    opacity: 0,
    y: 100,
    scale: 0.8,
    rotateX: -45
  },
  visible: (custom) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      duration: 1.2,
      delay: custom * 0.3,
      ease: [0.25, 0.46, 0.45, 0.94],
      type: "spring",
      stiffness: 80
    }
  }),
  dimensional: (custom) => ({
    y: [0, -20, 0],
    scale: [1, 1.05, 1],
    rotateZ: [0, custom * 0.5, 0],
    transition: {
      duration: 4,
      delay: custom * 0.5,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "reverse"
    }
  })
};

// Sacred Geometry Patterns
const SacredGeometry = ({ type, color, size }) => {
  const patterns = {
    circle: (
      <div 
        className="absolute inset-0 rounded-full border-2 opacity-20"
        style={{ borderColor: color }}
      />
    ),
    triangle: (
      <div 
        className="absolute inset-0 border-l-2 border-r-2 border-t-2 opacity-15"
        style={{ 
          borderColor: color,
          clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'
        }}
      />
    ),
    square: (
      <div 
        className="absolute inset-0 border-2 opacity-10"
        style={{ borderColor: color }}
      />
    )
  };

  return patterns[type] || patterns.circle;
};

/**
 * Individual Pillar Component with Dimensional Effects
 */
const SpiritualPillar = ({ pillar, index, isInView, scrollProgress }) => {
  const pillarRef = useRef(null);
  const { calculateSpiritualTiming } = useSpiritualTiming();
  const { getDimensionDepth } = useDimensionScroll();

  // 4D Scroll Effects
  const parallaxY = useTransform(
    scrollProgress,
    [0, 1],
    [0, -50 * pillar.dimensions.parallax]
  );

  const depthScale = useTransform(
    scrollProgress,
    [0, 1],
    [1, 1 + (pillar.dimensions.depth * 0.1)]
  );

  const opacity = useTransform(
    scrollProgress,
    [0, 0.2, 0.8, 1],
    [0.3, 1, 1, 0.3]
  );

  // Spiritual Timing Effects
  const spiritualTiming = calculateSpiritualTiming(index);
  const dimensionalDepth = getDimensionDepth(pillar.dimensions.depth);

  return (
    <motion.div
      ref={pillarRef}
      className="relative"
      custom={index}
      variants={pillarVariants}
      initial="hidden"
      animate={isInView ? ["visible", "dimensional"] : "hidden"}
      style={{
        y: parallaxY,
        scale: depthScale,
        opacity
      }}
    >
      {/* Sacred Geometry Background */}
      <div className="absolute inset-0 flex items-center justify-center">
        <SacredGeometry type="circle" color={pillar.sacredColor} size="full" />
        <SacredGeometry type="triangle" color={pillar.sacredColor} size="full" />
        <SacredGeometry type="square" color={pillar.sacredColor} size="full" />
      </div>

      {/* Main Pillar Card */}
      <div 
        className="relative bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl 
                   rounded-3xl p-8 shadow-2xl border border-white/20 
                   spiritual-glow"
        style={{
          '--glow-color': pillar.sacredColor,
        }}
      >
        {/* Pillar Symbol */}
        <div className="text-center mb-6">
          <motion.div 
            className="text-6xl mb-4"
            animate={{
              rotateY: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {pillar.symbol}
          </motion.div>
          
          <h3 className="text-3xl font-bold mb-2 sacred-text">
            {pillar.name}
          </h3>
          
          <div 
            className="h-1 w-20 mx-auto rounded-full mb-4"
            style={{ backgroundColor: pillar.sacredColor }}
          />
        </div>

        {/* Scripture Reference */}
        <motion.div 
          className="text-sm text-gray-600 dark:text-gray-400 text-center mb-4 italic"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 + (index * 0.2) }}
        >
          "{pillar.scripture}"
        </motion.div>

        {/* Principle */}
        <motion.p 
          className="text-lg text-center mb-6 font-medium text-gray-800 dark:text-gray-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 + (index * 0.2) }}
        >
          {pillar.principle}
        </motion.p>

        {/* Ethical Values Grid */}
        <motion.div 
          className="grid grid-cols-2 gap-3 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 + (index * 0.2) }}
        >
          {pillar.ethicalValues.map((value, valueIndex) => (
            <motion.div
              key={value}
              className="text-center p-2 rounded-lg bg-black/5 dark:bg-white/5 
                         border border-white/10 text-sm font-medium"
              whileHover={{
                scale: 1.05,
                backgroundColor: `${pillar.sacredColor}20`,
                transition: { duration: 0.2 }
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                delay: 1.4 + (valueIndex * 0.1) + (index * 0.2),
                type: "spring",
                stiffness: 200
              }}
            >
              {value}
            </motion.div>
          ))}
        </motion.div>

        {/* Spiritual Progress Indicator */}
        <motion.div 
          className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.6 + (index * 0.2), duration: 1 }}
        >
          <motion.div
            className="h-2 rounded-full"
            style={{ backgroundColor: pillar.sacredColor }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ 
              delay: 1.8 + (index * 0.2), 
              duration: 2,
              ease: "easeOut"
            }}
          />
        </motion.div>

        {/* Dimensional Depth Indicator */}
        <motion.div 
          className="absolute bottom-4 right-4 text-xs opacity-60"
          animate={{
            opacity: [0.3, 0.8, 0.3]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          Depth: {dimensionalDepth}
        </motion.div>
      </div>
    </motion.div>
  );
};

/**
 * Main Pillar Display Component
 */
const PillarDisplay = ({ 
  variant = 'default',
  showEthicalValidation = true,
  enableDimensionalEffects = true,
  spiritualMode = 'balanced'
}) => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { 
    once: false, 
    amount: 0.3,
    margin: "-100px"
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const [activePillar, setActivePillar] = useState(null);

  // Spiritual Analytics Tracking
  useEffect(() => {
    if (isInView) {
      // Track spiritual engagement
      spiritualHelpers.trackSpiritualEngagement('pillars_display_view', {
        variant,
        spiritualMode,
        timestamp: new Date().toISOString()
      });
    }
  }, [isInView, variant, spiritualMode]);

  // Handle pillar interaction for legacy building
  const handlePillarInteraction = (pillarId) => {
    setActivePillar(pillarId);
    
    // Spiritual analytics for pillar engagement
    spiritualHelpers.trackSpiritualEngagement('pillar_interaction', {
      pillarId,
      interactionType: 'focus',
      spiritualAlignment: spiritualMode
    });
  };

  return (
    <section 
      ref={containerRef}
      className="relative py-20 overflow-hidden"
      id="spiritual-pillars"
    >
      {/* Dimensional Background Effects */}
      {enableDimensionalEffects && (
        <div className="absolute inset-0 dimensional-bg">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-amber-500/10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/5 to-transparent" />
        </div>
      )}

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 sacred-title">
            Three Sacred Pillars
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-amber-500 mx-auto mb-6" />
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Foundational principles guiding our spiritual technology architecture 
            and ethical decision-making framework
          </p>
        </motion.div>

        {/* Pillars Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.3,
                delayChildren: 0.2
              }
            }
          }}
        >
          {Object.values(PILLARS_CONFIG).map((pillar, index) => (
            <div 
              key={pillar.id}
              onClick={() => handlePillarInteraction(pillar.id)}
              className="cursor-pointer transform transition-all duration-300 
                         hover:scale-105 active:scale-95"
            >
              <SpiritualPillar
                pillar={pillar}
                index={index}
                isInView={isInView}
                scrollProgress={scrollYProgress}
              />
            </div>
          ))}
        </motion.div>

        {/* Ethical Validation Footer */}
        {showEthicalValidation && (
          <motion.div 
            className="text-center mt-12 p-6 bg-white/10 dark:bg-black/10 
                       rounded-2xl backdrop-blur-sm border border-white/10"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            <div className="flex items-center justify-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Ethically Validated</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                <span>Spiritually Aligned</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                <span>Legacy Compliant</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Active Pillar Legacy Visualization */}
      {activePillar && (
        <motion.div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActivePillar(null)}
        >
          <motion.div 
            className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-md mx-4"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold mb-4">
              {PILLARS_CONFIG[activePillar.toUpperCase()]?.name} Legacy
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Exploring the generational impact of {PILLARS_CONFIG[activePillar.toUpperCase()]?.name.toLowerCase()} principle...
            </p>
            <button 
              className="w-full py-3 bg-gray-100 dark:bg-gray-800 rounded-xl 
                         hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              onClick={() => setActivePillar(null)}
            >
              Close Legacy View
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

// Prop validation with spiritual requirements
PillarDisplay.propTypes = {
  variant: spiritualHelpers.validateSpiritualVariant,
  showEthicalValidation: spiritualHelpers.validateBooleanWithSoul,
  enableDimensionalEffects: spiritualHelpers.validateBooleanWithSoul,
  spiritualMode: spiritualHelpers.validateSpiritualMode
};

export default React.memo(PillarDisplay);

// Export for spiritual testing
export { PILLARS_CONFIG, SpiritualPillar, SacredGeometry };