// web/components/philosophy/spiritual-animation.js

'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSpiritualContext } from '../../../core/contexts/spiritual-context';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { sacredAnimationPresets } from '../../../core/utils/animation-presets';
import { calculateSpiritualTiming } from '../../../core/utils/spiritual-helpers';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Enterprise Spiritual Animation Component
 * 
 * @feature SPIRITUAL CORE - Spiritual Growth Monitor
 * @feature DIMENSIONAL UX - 4D Scroll System, Temporal Storytelling
 * @feature SPIRITUAL ANALYTICS - Soulful Engagement Metrics
 * 
 * @principles Truth, Discipline, Faith
 * @version 1.0.0
 */

const SpiritualAnimation = React.memo(({
  children,
  animationType = 'sacredReveal',
  duration = 1.5,
  delay = 0,
  threshold = 0.1,
  spiritualIntensity = 'balanced',
  ethicalValidation = true,
  onAnimationStart,
  onAnimationComplete,
  onSpiritualImpact,
  className = '',
  ...props
}) => {
  // Refs
  const containerRef = useRef(null);
  const animationRef = useRef(null);
  const spiritualMetricsRef = useRef({
    startTime: null,
    completionTime: null,
    engagementDuration: 0,
    spiritualResonance: 0
  });

  // State
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [spiritualState, setSpiritualState] = useState('dormant');

  // Context
  const { 
    spiritualPrinciples, 
    updateSpiritualMetrics,
    currentPillar,
    sacredTiming 
  } = useSpiritualContext();

  const { validateEthicalContent, checkCulturalAppropriateness } = useEthicalValidation();

  /**
   * Sacred Animation Preset System
   */
  const getSacredAnimation = useCallback((type, element) => {
    const presets = {
      // Truth Pillar Animations
      sacredReveal: () => gsap.fromTo(element, 
        { 
          opacity: 0, 
          y: 60,
          scale: 0.95,
          rotationX: -5 
        },
        { 
          opacity: 1, 
          y: 0,
          scale: 1,
          rotationX: 0,
          duration: calculateSpiritualTiming(duration, 'truth'),
          ease: "power3.out",
          transformOrigin: "center center"
        }
      ),

      // Discipline Pillar Animations  
      disciplinedEntrance: () => gsap.fromTo(element,
        {
          opacity: 0,
          x: -100,
          filter: "blur(10px)"
        },
        {
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          duration: calculateSpiritualTiming(duration, 'discipline'),
          ease: "expo.out",
          stagger: 0.1
        }
      ),

      // Faith Pillar Animations
      faithfulAscension: () => gsap.fromTo(element,
        {
          opacity: 0,
          y: 100,
          rotationZ: -2
        },
        {
          opacity: 1,
          y: 0,
          rotationZ: 0,
          duration: calculateSpiritualTiming(duration, 'faith'),
          ease: "back.out(1.7)",
          stagger: {
            amount: 0.3,
            from: "random"
          }
        }
      ),

      // Dimensional Experience Animations
      dimensionalFlow: () => {
        const tl = gsap.timeline();
        tl.fromTo(element,
          {
            opacity: 0,
            scale: 0.8,
            rotationY: 90,
            transformPerspective: 1000
          },
          {
            opacity: 1,
            scale: 1,
            rotationY: 0,
            duration: calculateSpiritualTiming(duration, 'dimensional'),
            ease: "power3.inOut"
          }
        );
        return tl;
      },

      // Legacy Building Animations
      legacyReveal: () => gsap.fromTo(element,
        {
          opacity: 0,
          y: 50,
          filter: "brightness(0.5) contrast(1.2)"
        },
        {
          opacity: 1,
          y: 0,
          filter: "brightness(1) contrast(1)",
          duration: calculateSpiritualTiming(duration, 'legacy'),
          ease: "circ.out",
          onComplete: () => handleLegacyImpact()
        }
      )
    };

    return presets[type] ? presets[type]() : presets.sacredReveal();
  }, [duration]);

  /**
   * Spiritual Impact Analytics
   */
  const trackSpiritualMetrics = useCallback((metric, value) => {
    spiritualMetricsRef.current[metric] = value;
    
    if (metric === 'completionTime' && spiritualMetricsRef.current.startTime) {
      const engagementDuration = spiritualMetricsRef.current.completionTime - spiritualMetricsRef.current.startTime;
      spiritualMetricsRef.current.engagementDuration = engagementDuration;
      
      // Calculate spiritual resonance based on engagement and timing
      const resonance = Math.min(engagementDuration / 1000, 10) * 
                       sacredTiming.resonanceMultiplier;
      spiritualMetricsRef.current.spiritualResonance = resonance;

      // Report to spiritual analytics
      updateSpiritualMetrics({
        component: 'SpiritualAnimation',
        animationType,
        engagementDuration,
        spiritualResonance: resonance,
        pillar: currentPillar,
        timestamp: new Date().toISOString()
      });

      // Trigger spiritual impact callback
      if (onSpiritualImpact) {
        onSpiritualImpact({
          resonance,
          duration: engagementDuration,
          pillar: currentPillar,
          intensity: spiritualIntensity
        });
      }
    }
  }, [animationType, currentPillar, onSpiritualImpact, sacredTiming, updateSpiritualMetrics]);

  /**
   * Legacy Building Impact Handler
   */
  const handleLegacyImpact = useCallback(() => {
    const legacyImpact = {
      type: 'animation_completion',
      component: 'SpiritualAnimation',
      impactScore: calculateLegacyScore(),
      generationalValue: calculateGenerationalValue(),
      timestamp: new Date().toISOString()
    };

    // Dispatch legacy event for analytics
    window.dispatchEvent(new CustomEvent('legacyImpact', {
      detail: legacyImpact
    }));
  }, []);

  /**
   * Calculate Legacy Building Score
   */
  const calculateLegacyScore = () => {
    const baseScore = 0.7;
    const intensityMultiplier = {
      subtle: 0.5,
      balanced: 1,
      profound: 1.5,
      transcendent: 2
    }[spiritualIntensity] || 1;

    const durationBonus = Math.min(duration / 3, 0.3);
    return (baseScore + durationBonus) * intensityMultiplier;
  };

  /**
   * Calculate Generational Value
   */
  const calculateGenerationalValue = () => {
    const principles = Object.values(spiritualPrinciples).filter(p => p.active);
    const principleBonus = principles.length * 0.1;
    return 0.5 + principleBonus;
  };

  /**
   * Ethical Content Validation
   */
  const validateAnimationContent = useCallback(async () => {
    if (!ethicalValidation) return true;

    try {
      const validationResult = await validateEthicalContent({
        content: children,
        context: 'spiritual_animation',
        animationType,
        spiritualIntensity
      });

      const culturalResult = await checkCulturalAppropriateness({
        animationStyle: animationType,
        spiritualIntensity,
        targetAudience: 'global'
      });

      return validationResult.isValid && culturalResult.isAppropriate;
    } catch (error) {
      console.warn('Ethical validation warning:', error);
      return true; // Fail open for graceful degradation
    }
  }, [children, ethicalValidation, validateEthicalContent, checkCulturalAppropriateness, animationType, spiritualIntensity]);

  /**
   * Core Animation Initialization
   */
  useEffect(() => {
    if (!containerRef.current) return;

    const initializeAnimation = async () => {
      // Validate ethical content
      const isValid = await validateAnimationContent();
      if (!isValid) {
        console.warn('Spiritual animation ethical validation failed');
        return;
      }

      // Set up scroll trigger for spiritual reveal
      const scrollTriggerConfig = {
        trigger: containerRef.current,
        start: "top 85%",
        end: "bottom 20%",
        threshold,
        toggleActions: "play none none reverse",
        onEnter: () => {
          setIsVisible(true);
          setSpiritualState('activating');
          spiritualMetricsRef.current.startTime = performance.now();
          
          // Trigger animation start callback
          if (onAnimationStart) {
            onAnimationStart({
              type: animationType,
              intensity: spiritualIntensity,
              pillar: currentPillar
            });
          }
        },
        onEnterBack: () => {
          setIsVisible(true);
          setSpiritualState('reactivating');
        },
        onLeave: () => {
          setIsVisible(false);
          setSpiritualState('completed');
        },
        onLeaveBack: () => {
          setIsVisible(false);
          setSpiritualState('dormant');
        }
      };

      // Create animation timeline
      const tl = gsap.timeline({
        scrollTrigger: scrollTriggerConfig,
        onComplete: () => {
          setHasAnimated(true);
          setSpiritualState('completed');
          spiritualMetricsRef.current.completionTime = performance.now();
          trackSpiritualMetrics('completionTime', spiritualMetricsRef.current.completionTime);
          
          if (onAnimationComplete) {
            onAnimationComplete({
              type: animationType,
              duration: spiritualMetricsRef.current.engagementDuration,
              spiritualState
            });
          }
        }
      });

      // Add sacred animation to timeline
      const animation = getSacredAnimation(animationType, containerRef.current);
      if (animation) {
        tl.add(animation);
      }

      animationRef.current = tl;
    };

    initializeAnimation();

    // Cleanup function
    return () => {
      if (animationRef.current) {
        animationRef.current.kill();
        animationRef.current.scrollTrigger?.kill();
      }
    };
  }, [
    animationType,
    threshold,
    spiritualIntensity,
    currentPillar,
    onAnimationStart,
    onAnimationComplete,
    getSacredAnimation,
    validateAnimationContent,
    trackSpiritualMetrics
  ]);

  /**
   * Spiritual State Class Mapping
   */
  const getSpiritualStateClass = () => {
    const stateClasses = {
      dormant: 'spiritual-dormant',
      activating: 'spiritual-activating',
      active: 'spiritual-active',
      completed: 'spiritual-completed',
      reactivating: 'spiritual-reactivating'
    };
    return stateClasses[spiritualState] || 'spiritual-dormant';
  };

  /**
   * Render with Spiritual Attributes
   */
  return (
    <div
      ref={containerRef}
      className={`
        spiritual-animation 
        spiritual-intensity-${spiritualIntensity}
        spiritual-pillar-${currentPillar}
        ${getSpiritualStateClass()}
        ${className}
      `}
      data-spiritual-type={animationType}
      data-spiritual-state={spiritualState}
      data-has-animated={hasAnimated}
      data-visible={isVisible}
      data-pillar={currentPillar}
      {...props}
    >
      {children}
      
      {/* Spiritual Analytics Beacon */}
      <div 
        className="spiritual-analytics-beacon" 
        aria-hidden="true"
        data-metrics={JSON.stringify(spiritualMetricsRef.current)}
      />
    </div>
  );
});

// Add display name for debugging
SpiritualAnimation.displayName = 'SpiritualAnimation';

// Prop Types
SpiritualAnimation.propTypes = {
  children: PropTypes.node.isRequired,
  animationType: PropTypes.oneOf([
    'sacredReveal',
    'disciplinedEntrance', 
    'faithfulAscension',
    'dimensionalFlow',
    'legacyReveal',
    'truthReveal',
    'disciplineFlow',
    'faithAscension'
  ]),
  duration: PropTypes.number,
  delay: PropTypes.number,
  threshold: PropTypes.number,
  spiritualIntensity: PropTypes.oneOf(['subtle', 'balanced', 'profound', 'transcendent']),
  ethicalValidation: PropTypes.bool,
  onAnimationStart: PropTypes.func,
  onAnimationComplete: PropTypes.func,
  onSpiritualImpact: PropTypes.func,
  className: PropTypes.string
};

// Default Props
SpiritualAnimation.defaultProps = {
  animationType: 'sacredReveal',
  duration: 1.5,
  delay: 0,
  threshold: 0.1,
  spiritualIntensity: 'balanced',
  ethicalValidation: true,
  className: ''
};

export default SpiritualAnimation;