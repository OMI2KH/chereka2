/**
 * VentureReveal Component - Enterprise Grade
 * Sacred Technology Implementation for Venture Portfolio Reveals
 * 
 * @version 2.0.0
 * @component Enterprise Venture Animation System
 * @feature Venture Ecosystem Integration
 * @feature Dimensional Scroll Technology
 * @feature Spiritual Animation Framework
 */

import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { sacredAnimationPresets } from '../../../core/utils/animation-presets';
import { dimensionalCalculator } from '../../../core/utils/dimension-calculator';
import { SpiritualLoading } from '../../ui/feedback/spiritual-loading';
import { EthicalToast } from '../../ui/feedback/ethical-toast';
import { VentureCard } from './venture-card';
import './venture-reveal.css';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Enterprise Venture Reveal Component
 * Implements dimensional scroll technology with spiritual animation principles
 */
export const VentureReveal = ({ 
  ventures = [], 
  config = {},
  onVentureSelect,
  spiritualContext 
}) => {
  // Refs for dimensional animation system
  const containerRef = useRef(null);
  const revealTrackRef = useRef(null);
  const orbContainerRef = useRef(null);
  const spiritualEnergyRef = useRef(null);
  
  // State management for enterprise features
  const [activeVenture, setActiveVenture] = useState(null);
  const [dimensionalPhase, setDimensionalPhase] = useState('initial');
  const [spiritualAlignment, setSpiritualAlignment] = useState(0);
  const [ethicalValidated, setEthicalValidated] = useState(false);
  const [animationReady, setAnimationReady] = useState(false);

  // Enterprise hooks integration
  const { getSacredTiming, calculateSpiritualFlow } = useSpiritualTiming();
  const { validateContent, checkCulturalAppropriateness } = useEthicalValidation();

  // Spiritual configuration with enterprise defaults
  const enterpriseConfig = {
    // Dimensional scroll settings
    scrollDepth: config.scrollDepth || 'deep',
    parallaxLayers: config.parallaxLayers || 4,
    magneticStrength: config.magneticStrength || 0.2,
    
    // Spiritual animation parameters
    animationPreset: config.animationPreset || 'sacredReveal',
    timingCurve: config.timingCurve || 'spiritualEase',
    energyFlow: config.energyFlow || 'balanced',
    
    // Ethical compliance settings
    culturalContext: config.culturalContext || 'global',
    validationLevel: config.validationLevel || 'enterprise',
    
    // Performance optimization
    lazyLoad: config.lazyLoad !== false,
    progressiveReveal: config.progressiveReveal !== false,
    
    // Venture ecosystem integration
    maxVentures: config.maxVentures || 10,
    synergyVisualization: config.synergyVisualization !== false,
    
    ...config
  };

  /**
   * Enterprise-grade ethical validation system
   * Ensures all ventures comply with spiritual guidelines
   */
  useEffect(() => {
    const validateVentures = async () => {
      try {
        const validationPromises = ventures.map(venture => 
          validateContent({
            content: venture,
            type: 'venture_reveal',
            context: enterpriseConfig.culturalContext,
            validationLevel: enterpriseConfig.validationLevel
          })
        );

        const results = await Promise.all(validationPromises);
        const allValid = results.every(result => result.valid);
        
        if (allValid) {
          setEthicalValidated(true);
          initializeSpiritualEnergy();
        } else {
          console.warn('Ethical validation failed for some ventures:', results);
          setEthicalValidated(false);
        }
      } catch (error) {
        console.error('Ethical validation error:', error);
        setEthicalValidated(false);
      }
    };

    if (ventures.length > 0) {
      validateVentures();
    }
  }, [ventures, enterpriseConfig]);

  /**
   * Spiritual Energy Initialization
   * Prepares the dimensional animation system with sacred timing
   */
  const initializeSpiritualEnergy = () => {
    const sacredTiming = getSacredTiming('venture_reveal');
    
    gsap.delayedCall(sacredTiming.initializationDelay, () => {
      setAnimationReady(true);
      createDimensionalOrbs();
      setupScrollReveal();
    });
  };

  /**
   * Dimensional Orb Creation System
   * Generates spiritual energy orbs for each venture
   */
  const createDimensionalOrbs = () => {
    if (!orbContainerRef.current || !ethicalValidated) return;

    const orbs = ventures.map((venture, index) => {
      const orb = document.createElement('div');
      orb.className = `venture-orb venture-orb-${index}`;
      orb.setAttribute('data-venture-id', venture.id);
      orb.setAttribute('data-spiritual-energy', venture.spiritualAlignment || 50);
      
      // Apply sacred geometry principles
      const geometry = calculateSacredGeometry(index, ventures.length);
      gsap.set(orb, {
        x: geometry.x,
        y: geometry.y,
        scale: geometry.scale,
        opacity: 0
      });

      return orb;
    });

    orbs.forEach(orb => orbContainerRef.current.appendChild(orb));
    animateOrbEntrance(orbs);
  };

  /**
   * Sacred Geometry Calculator
   * Positions orbs according to spiritual mathematical principles
   */
  const calculateSacredGeometry = (index, total) => {
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    const angle = (index * 2 * Math.PI) / total;
    const radius = 100 + (index % 3) * 50; // Varied orbits
    
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius * 0.6, // Elliptical orbit
      scale: 0.8 + (Math.sin(angle) * 0.2),
      rotation: angle * (180 / Math.PI)
    };
  };

  /**
   * Spiritual Orb Entrance Animation
   * Uses sacred timing and energy flow principles
   */
  const animateOrbEntrance = (orbs) => {
    const timeline = gsap.timeline({
      defaults: {
        ease: sacredAnimationPresets[enterpriseConfig.timingCurve]
      }
    });

    orbs.forEach((orb, index) => {
      const delay = index * getSacredTiming('orbReveal').stagger;
      
      timeline.to(orb, {
        opacity: 1,
        scale: 1,
        duration: getSacredTiming('orbReveal').duration,
        delay: delay
      }, `reveal-${index}`);
    });

    timeline.eventCallback('onComplete', () => {
      setDimensionalPhase('orbsActive');
      activateOrbInteractions(orbs);
    });
  };

  /**
   * Orb Interaction System
   * Enables magnetic and spiritual energy interactions
   */
  const activateOrbInteractions = (orbs) => {
    orbs.forEach(orb => {
      // Magnetic cursor effect
      orb.addEventListener('mouseenter', handleOrbHover);
      orb.addEventListener('mouseleave', handleOrbLeave);
      orb.addEventListener('click', handleOrbClick);
      
      // Spiritual energy pulse
      startEnergyPulse(orb);
    });
  };

  /**
   * Magnetic Hover Effect with Spiritual Energy
   */
  const handleOrbHover = (event) => {
    const orb = event.currentTarget;
    const ventureId = orb.getAttribute('data-venture-id');
    const energyLevel = parseInt(orb.getAttribute('data-spiritual-energy'));
    
    gsap.to(orb, {
      scale: 1.2,
      duration: 0.3,
      ease: 'power2.out'
    });

    // Spiritual energy visualization
    gsap.to(spiritualEnergyRef.current, {
      opacity: energyLevel / 100,
      scale: energyLevel / 50,
      duration: 0.5
    });

    setSpiritualAlignment(energyLevel);
  };

  const handleOrbLeave = (event) => {
    const orb = event.currentTarget;
    
    gsap.to(orb, {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out'
    });

    gsap.to(spiritualEnergyRef.current, {
      opacity: 0,
      scale: 0.1,
      duration: 0.5
    });
  };

  /**
   * Orb Click Handler with Venture Reveal
   */
  const handleOrbClick = (event) => {
    const orb = event.currentTarget;
    const ventureId = orb.getAttribute('data-venture-id');
    const venture = ventures.find(v => v.id === ventureId);
    
    if (venture) {
      revealVentureDetails(venture, orb);
    }
  };

  /**
   * Enterprise Venture Reveal Animation
   * Full dimensional reveal with spiritual timing
   */
  const revealVentureDetails = (venture, triggerOrb) => {
    setActiveVenture(venture);
    setDimensionalPhase('ventureReveal');

    const timeline = gsap.timeline({
      defaults: {
        ease: sacredAnimationPresets.sacredReveal
      }
    });

    // Orb transformation to venture card
    timeline.to(triggerOrb, {
      scale: 8,
      opacity: 0.8,
      duration: getSacredTiming('ventureTransform').duration,
      onComplete: () => {
        if (onVentureSelect) {
          onVentureSelect(venture);
        }
      }
    });

    // Background dimensional shift
    timeline.to(containerRef.current, {
      backgroundColor: 'rgba(0,0,0,0.8)',
      duration: 0.5
    }, '-=0.3');

    // Spiritual energy focus
    timeline.to(spiritualEnergyRef.current, {
      scale: 3,
      opacity: 0.6,
      duration: 0.7
    }, '-=0.5');
  };

  /**
   * Spiritual Energy Pulse System
   * Creates living, breathing energy effects
   */
  const startEnergyPulse = (orb) => {
    const energyLevel = parseInt(orb.getAttribute('data-spiritual-energy'));
    const pulseTiming = calculateSpiritualFlow(energyLevel);
    
    gsap.to(orb, {
      scale: 1 + (energyLevel * 0.002),
      duration: pulseTiming.pulseDuration,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  };

  /**
   * Dimensional Scroll Reveal Setup
   * Integrates with 4D scroll system
   */
  const setupScrollReveal = () => {
    if (!containerRef.current) return;

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top 80%',
      end: 'bottom 20%',
      onEnter: () => setDimensionalPhase('scrollActivated'),
      onLeaveBack: () => setDimensionalPhase('initial'),
      markers: false // Set to true for development
    });

    // Parallax layers for dimensional depth
    for (let i = 0; i < enterpriseConfig.parallaxLayers; i++) {
      createParallaxLayer(i);
    }
  };

  /**
   * Parallax Layer Creation
   * Enhances dimensional depth perception
   */
  const createParallaxLayer = (layerIndex) => {
    const layer = document.createElement('div');
    layer.className = `parallax-layer layer-${layerIndex}`;
    containerRef.current.appendChild(layer);

    const depth = (layerIndex + 1) * 0.2;
    
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        gsap.set(layer, {
          y: -self.progress * 100 * depth
        });
      }
    });
  };

  /**
   * Performance Optimization
   * Cleanup and resource management
   */
  useEffect(() => {
    return () => {
      // Clean up GSAP instances
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === containerRef.current) {
          trigger.kill();
        }
      });

      // Remove event listeners
      if (orbContainerRef.current) {
        const orbs = orbContainerRef.current.querySelectorAll('.venture-orb');
        orbs.forEach(orb => {
          orb.removeEventListener('mouseenter', handleOrbHover);
          orb.removeEventListener('mouseleave', handleOrbLeave);
          orb.removeEventListener('click', handleOrbClick);
        });
      }
    };
  }, []);

  /**
   * Render Spiritual Energy Field
   */
  const renderSpiritualEnergy = () => (
    <div 
      ref={spiritualEnergyRef}
      className="spiritual-energy-field"
      style={{
        '--spiritual-alignment': `${spiritualAlignment}%`
      }}
    >
      <div className="energy-core" />
      <div className="energy-ripple" />
      <div className="energy-aura" />
    </div>
  );

  /**
   * Render Venture Orb Container
   */
  const renderOrbContainer = () => (
    <div 
      ref={orbContainerRef}
      className="venture-orb-container"
      data-dimensional-phase={dimensionalPhase}
    >
      {renderSpiritualEnergy()}
    </div>
  );

  /**
   * Render Active Venture Details
   */
  const renderActiveVenture = () => {
    if (!activeVenture) return null;

    return (
      <div className="active-venture-details">
        <VentureCard 
          venture={activeVenture}
          variant="detailed"
          spiritualContext={spiritualContext}
          onClose={() => {
            setActiveVenture(null);
            setDimensionalPhase('orbsActive');
            resetOrbPositions();
          }}
        />
      </div>
    );
  };

  /**
   * Reset Orb Positions after Venture View
   */
  const resetOrbPositions = () => {
    const orbs = orbContainerRef.current?.querySelectorAll('.venture-orb');
    if (orbs) {
      gsap.to(orbs, {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out'
      });
    }

    gsap.to(containerRef.current, {
      backgroundColor: 'transparent',
      duration: 0.5
    });
  };

  // Main render with enterprise conditional rendering
  return (
    <div 
      ref={containerRef}
      className={`venture-reveal-system ${dimensionalPhase} ${animationReady ? 'ready' : 'loading'}`}
      data-ethical-validated={ethicalValidated}
      data-venture-count={ventures.length}
      style={{
        '--magnetic-strength': enterpriseConfig.magneticStrength,
        '--parallax-layers': enterpriseConfig.parallaxLayers
      }}
    >
      {/* Loading State with Spiritual Animation */}
      {!animationReady && (
        <div className="venture-reveal-loading">
          <SpiritualLoading 
            type="orbital"
            message="Initializing Spiritual Energy Matrix"
            size="large"
          />
        </div>
      )}

      {/* Ethical Validation Status */}
      {!ethicalValidated && animationReady && (
        <EthicalToast 
          type="warning"
          message="Venture content undergoing ethical validation"
          position="top-center"
          duration={5000}
        />
      )}

      {/* Dimensional Reveal System */}
      {animationReady && ethicalValidated && (
        <>
          <div ref={revealTrackRef} className="venture-reveal-track">
            {renderOrbContainer()}
            {renderActiveVenture()}
          </div>
          
          {/* Spiritual Guidance Overlay */}
          <div className="spiritual-guidance">
            <div className="guidance-message">
              {dimensionalPhase === 'initial' && 'Focus your intention...'}
              {dimensionalPhase === 'orbsActive' && 'Select a venture to explore its essence'}
              {dimensionalPhase === 'ventureReveal' && 'Witness the venture spirit unfold'}
            </div>
          </div>
        </>
      )}

      {/* Performance Monitoring */}
      <div className="performance-monitor" data-enterprise-mode="true">
        <div className="spiritual-alignment-indicator">
          Spiritual Alignment: {spiritualAlignment}%
        </div>
        <div className="dimensional-phase-indicator">
          Phase: {dimensionalPhase}
        </div>
      </div>
    </div>
  );
};

// Prop validation with enterprise requirements
VentureReveal.propTypes = {
  ventures: (props, propName, componentName) => {
    const ventures = props[propName];
    if (!Array.isArray(ventures)) {
      return new Error(`Invalid prop '${propName}' supplied to '${componentName}'. Expected array.`);
    }
    if (ventures.length > 10) {
      console.warn(`Enterprise limit: Maximum 10 ventures supported in '${componentName}'.`);
    }
  },
  config: (props, propName, componentName) => {
    const config = props[propName];
    if (config && typeof config !== 'object') {
      return new Error(`Invalid prop '${propName}' supplied to '${componentName}'. Expected object.`);
    }
  },
  onVentureSelect: (props, propName, componentName) => {
    const callback = props[propName];
    if (callback && typeof callback !== 'function') {
      return new Error(`Invalid prop '${propName}' supplied to '${componentName}'. Expected function.`);
    }
  },
  spiritualContext: (props, propName, componentName) => {
    const context = props[propName];
    if (context && typeof context !== 'object') {
      return new Error(`Invalid prop '${propName}' supplied to '${componentName}'. Expected object.`);
    }
  }
};

// Default props with enterprise values
VentureReveal.defaultProps = {
  ventures: [],
  config: {},
  onVentureSelect: null,
  spiritualContext: {}
};

export default VentureReveal;