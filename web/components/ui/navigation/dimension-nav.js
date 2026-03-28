// web/components/navigation/dimension-nav.js

'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useDimensionScroll } from '../../../core/hooks/use-dimension-scroll';
import { useSpiritualTiming } from '../../../core/hooks/use-spiritual-timing';
import { useEthicalValidation } from '../../../core/hooks/use-ethical-validation';
import { sacredNavigation } from '../../../core/utils/sacred-formatters';
import { calculateDimensionPath } from '../../../core/utils/dimension-calculator';
import { validateNavigationIntent } from '../../../core/utils/ethical-constants';

/**
 * DimensionNav - Enterprise 4D Navigation System
 * 
 * Implements the award-winning dimensional scroll technology with:
 * - 4D Parallax Navigation
 * - Spiritual Intent Validation
 * - Ethical Route Guardrails
 * - Temporal Storytelling
 * - Multi-layered Context Awareness
 */

const DimensionNav = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [activeDimension, setActiveDimension] = useState('2d');
  const [navigationIntent, setNavigationIntent] = useState('');
  const [spiritualAlignment, setSpiritualAlignment] = useState(100);
  const [isNavigating, setIsNavigating] = useState(false);
  
  const navRef = useRef(null);
  const timelineRef = useRef(null);
  const orbRef = useRef(null);

  // Custom hooks for spiritual technology integration
  const { scrollToDimension, getCurrentDimension } = useDimensionScroll();
  const { getSacredTiming, isAppropriateTiming } = useSpiritualTiming();
  const { validateContent, getEthicalScore } = useEthicalValidation();

  // Navigation structure aligned with spiritual architecture
  const DIMENSIONAL_ROUTES = {
    '1d': {
      path: '/accessibility',
      name: 'Accessibility Mode',
      icon: '♿',
      spiritualWeight: 0.8,
      ethicalRequirements: ['performance', 'clarity']
    },
    '2d': {
      path: '/',
      name: 'Enhanced Experience',
      icon: '🖼️',
      spiritualWeight: 1.0,
      ethicalRequirements: ['balance', 'harmony']
    },
    '3d': {
      path: '/ventures',
      name: 'Spatial Interface',
      icon: '🌐',
      spiritualWeight: 1.2,
      ethicalRequirements: ['depth', 'presence']
    },
    '4d': {
      path: '/philosophy',
      name: 'Temporal Journey',
      icon: '⏳',
      spiritualWeight: 1.5,
      ethicalRequirements: ['legacy', 'purpose']
    }
  };

  const VENTURE_ORBS = [
    { id: 'brand-studio', name: 'AI Branding Studio', path: '/studio', dimension: '3d' },
    { id: 'portfolio', name: 'Portfolio Showcase', path: '/portfolio', dimension: '3d' },
    { id: 'agency', name: 'Agency Services', path: '/agency', dimension: '2d' },
    { id: 'philosophy', name: 'Core Philosophy', path: '/philosophy', dimension: '4d' }
  ];

  /**
   * Sacred Navigation Validator
   * Ensures all navigation aligns with spiritual principles
   */
  const validateSacredNavigation = useCallback(async (targetPath, intent) => {
    try {
      const validation = await validateNavigationIntent({
        targetPath,
        currentPath: pathname,
        userIntent: intent,
        spiritualContext: getSacredTiming(),
        ethicalRequirements: DIMENSIONAL_ROUTES[getCurrentDimension()]?.ethicalRequirements || []
      });

      if (!validation.approved) {
        console.warn('Navigation blocked by spiritual guardrails:', validation.reason);
        return false;
      }

      setSpiritualAlignment(validation.alignmentScore);
      return true;
    } catch (error) {
      console.error('Sacred navigation validation failed:', error);
      return false;
    }
  }, [pathname, getCurrentDimension, getSacredTiming]);

  /**
   * 4D Dimensional Transition
   * Implements parallax, depth, and temporal effects
   */
  const navigateToDimension = useCallback(async (targetDimension, intent = 'explore') => {
    if (isNavigating) return;

    setIsNavigating(true);
    setNavigationIntent(intent);

    // Validate spiritual alignment
    const targetRoute = DIMENSIONAL_ROUTES[targetDimension];
    if (!targetRoute || !await validateSacredNavigation(targetRoute.path, intent)) {
      setIsNavigating(false);
      return;
    }

    // Create dimensional transition timeline
    const transitionTimeline = await createDimensionalTransition(
      activeDimension,
      targetDimension,
      intent
    );

    // Execute navigation with spiritual timing
    await transitionTimeline.play();

    // Update state and perform navigation
    setActiveDimension(targetDimension);
    scrollToDimension(targetDimension);
    
    // Use spiritual timing for smooth transition
    setTimeout(() => {
      router.push(targetRoute.path);
      setIsNavigating(false);
      setNavigationIntent('');
    }, getSacredTiming().transitionDelay);
  }, [isNavigating, activeDimension, validateSacredNavigation, router, scrollToDimension, getSacredTiming]);

  /**
   * Create Dimensional Transition Animation
   * Implements 4D scroll physics and spiritual motion
   */
  const createDimensionalTransition = useCallback(async (fromDim, toDim, intent) => {
    // This would integrate with GSAP and Three.js for actual animations
    // For now, we'll return a mock timeline object
    return {
      play: async () => {
        // Simulate dimensional transition effects
        console.log(`Transitioning from ${fromDim} to ${toDim} with intent: ${intent}`);
        
        // Apply spiritual motion principles
        await applySpiritualMotion(fromDim, toDim, intent);
      }
    };
  }, []);

  /**
   * Apply Spiritual Motion Principles
   * Ensures animations align with sacred geometry
   */
  const applySpiritualMotion = useCallback(async (fromDim, toDim, intent) => {
    const motionConfig = {
      duration: getSacredTiming().motionDuration,
      ease: 'spiritual.harmonic',
      intent: intent,
      dimensions: { from: fromDim, to: toDim }
    };

    // This would be implemented with GSAP spiritual motion plugin
    console.log('Applying spiritual motion:', motionConfig);
  }, [getSacredTiming]);

  /**
   * Venture Orb Navigation Handler
   * 3D spatial navigation between ventures
   */
  const navigateToVenture = useCallback(async (venture) => {
    const validation = await validateSacredNavigation(venture.path, 'venture-exploration');
    
    if (validation) {
      await navigateToDimension(venture.dimension, 'venture-focus');
    }
  }, [validateSacredNavigation, navigateToDimension]);

  /**
   * Magnetic Scroll Effect
   * Enhanced 2D navigation with physics
   */
  const applyMagneticEffects = useCallback((element, mouseEvent) => {
    if (!element || !navRef.current) return;

    const navRect = navRef.current.getBoundingClientRect();
    const elementRect = element.getBoundingClientRect();
    
    const centerX = elementRect.left + elementRect.width / 2;
    const centerY = elementRect.top + elementRect.height / 2;
    
    const distanceX = mouseEvent.clientX - centerX;
    const distanceY = mouseEvent.clientY - centerY;
    
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    const maxDistance = 100;
    
    if (distance < maxDistance) {
      const force = 1 - (distance / maxDistance);
      const moveX = distanceX * force * 0.3;
      const moveY = distanceY * force * 0.3;
      
      element.style.transform = `translate(${moveX}px, ${moveY}px)`;
    }
  }, []);

  /**
   * Reset Magnetic Effects
   */
  const resetMagneticEffects = useCallback((element) => {
    if (element) {
      element.style.transform = 'translate(0px, 0px)';
    }
  }, []);

  // Initialize dimensional navigation system
  useEffect(() => {
    const currentDim = getCurrentDimension();
    setActiveDimension(currentDim);

    // Initialize spiritual alignment monitoring
    const updateSpiritualAlignment = async () => {
      const alignment = await getEthicalScore('navigation', pathname);
      setSpiritualAlignment(alignment);
    };

    updateSpiritualAlignment();

    // Set up magnetic scroll listeners for 2D mode
    const navElements = navRef.current?.querySelectorAll('.nav-item');
    if (navElements && activeDimension === '2d') {
      const handleMouseMove = (e) => {
        navElements.forEach(element => {
          applyMagneticEffects(element, e);
        });
      };

      const handleMouseLeave = () => {
        navElements.forEach(element => {
          resetMagneticEffects(element);
        });
      };

      document.addEventListener('mousemove', handleMouseMove);
      navRef.current?.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        navRef.current?.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, [getCurrentDimension, pathname, getEthicalScore, activeDimension, applyMagneticEffects, resetMagneticEffects]);

  return (
    <nav 
      ref={navRef}
      className={`dimension-nav dimension-${activeDimension} ${
        isNavigating ? 'navigating' : ''
      }`}
      data-spiritual-alignment={spiritualAlignment}
      data-navigation-intent={navigationIntent}
    >
      {/* Dimensional Orb Indicator */}
      <div className="dimension-orb" ref={orbRef}>
        <div className="orb-core" data-dimension={activeDimension}>
          <span className="orb-icon">
            {DIMENSIONAL_ROUTES[activeDimension]?.icon}
          </span>
        </div>
        <div className="orb-rings">
          <div className="ring ring-1"></div>
          <div className="ring ring-2"></div>
          <div className="ring ring-3"></div>
        </div>
      </div>

      {/* Main Dimensional Navigation */}
      <div className="dimension-controls">
        {Object.entries(DIMENSIONAL_ROUTES).map(([dim, route]) => (
          <button
            key={dim}
            className={`nav-item dimension-${dim} ${
              activeDimension === dim ? 'active' : ''
            }`}
            onClick={() => navigateToDimension(dim, 'dimensional-shift')}
            disabled={isNavigating}
            data-spiritual-weight={route.spiritualWeight}
            data-ethical-requirements={route.ethicalRequirements.join(',')}
          >
            <span className="nav-icon">{route.icon}</span>
            <span className="nav-label">{route.name}</span>
            <span className="nav-tooltip">
              {route.name} - {route.ethicalRequirements.join(' • ')}
            </span>
          </button>
        ))}
      </div>

      {/* Venture Orb Navigation (3D Spatial) */}
      {activeDimension === '3d' && (
        <div className="venture-orbs">
          {VENTURE_ORBS.map(venture => (
            <button
              key={venture.id}
              className="venture-orb"
              onClick={() => navigateToVenture(venture)}
              data-venture-id={venture.id}
              data-dimension={venture.dimension}
            >
              <div className="orb-glow"></div>
              <span className="venture-name">{venture.name}</span>
            </button>
          ))}
        </div>
      )}

      {/* Spiritual Navigation Status */}
      <div className="spiritual-status">
        <div className="alignment-meter">
          <div 
            className="alignment-fill" 
            style={{ width: `${spiritualAlignment}%` }}
          ></div>
          <span className="alignment-text">
            Spiritual Alignment: {spiritualAlignment}%
          </span>
        </div>
        
        {isNavigating && (
          <div className="navigation-loading">
            <div className="sacred-spinner"></div>
            <span>Navigating with Purpose...</span>
          </div>
        )}
      </div>

      {/* Accessibility Layer (1D) */}
      <div className="accessibility-layer">
        <button 
          className="skip-to-main"
          onClick={() => navigateToDimension('1d', 'accessibility')}
        >
          Skip to Accessibility Mode
        </button>
      </div>

      <style jsx>{`
        .dimension-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: var(--sacred-background);
          border-bottom: 1px solid var(--ethical-border);
          transition: all 0.6s var(--spiritual-ease);
          padding: 1rem 2rem;
        }

        .dimension-nav.navigating {
          opacity: 0.8;
          pointer-events: none;
        }

        .dimension-orb {
          position: absolute;
          top: 50%;
          left: 2rem;
          transform: translateY(-50%);
          width: 3rem;
          height: 3rem;
        }

        .orb-core {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: var(--dimensional-gradient);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.8s var(--spiritual-ease);
          position: relative;
          z-index: 2;
        }

        .orb-rings {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 200%;
          height: 200%;
        }

        .ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border: 1px solid var(--sacred-light);
          border-radius: 50%;
          opacity: 0;
          animation: orb-pulse 3s infinite var(--spiritual-ease);
        }

        .ring-1 {
          width: 100%;
          height: 100%;
          animation-delay: 0s;
        }

        .ring-2 {
          width: 150%;
          height: 150%;
          animation-delay: 1s;
        }

        .ring-3 {
          width: 200%;
          height: 200%;
          animation-delay: 2s;
        }

        .dimension-controls {
          display: flex;
          justify-content: center;
          gap: 2rem;
          align-items: center;
        }

        .nav-item {
          background: none;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: var(--sacred-radius);
          cursor: pointer;
          transition: all 0.4s var(--spiritual-ease);
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          color: var(--sacred-text);
        }

        .nav-item:hover {
          transform: translateY(-2px);
          background: var(--ethical-hover);
        }

        .nav-item.active {
          background: var(--dimensional-active);
          color: var(--sacred-light);
        }

        .nav-icon {
          font-size: 1.5rem;
          transition: transform 0.3s var(--spiritual-ease);
        }

        .nav-item:hover .nav-icon {
          transform: scale(1.2);
        }

        .nav-label {
          font-size: 0.875rem;
          font-weight: 500;
        }

        .nav-tooltip {
          position: absolute;
          bottom: -3rem;
          background: var(--ethical-tooltip);
          color: var(--sacred-light);
          padding: 0.5rem 1rem;
          border-radius: var(--sacred-radius);
          font-size: 0.75rem;
          opacity: 0;
          transform: translateY(10px);
          transition: all 0.3s var(--spiritual-ease);
          pointer-events: none;
          white-space: nowrap;
        }

        .nav-item:hover .nav-tooltip {
          opacity: 1;
          transform: translateY(0);
        }

        .venture-orbs {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: var(--sacred-background);
          padding: 1rem;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          border-top: 1px solid var(--ethical-border);
        }

        .venture-orb {
          background: var(--dimensional-orb);
          border: none;
          padding: 1rem;
          border-radius: var(--sacred-radius);
          cursor: pointer;
          transition: all 0.4s var(--spiritual-ease);
          position: relative;
          overflow: hidden;
        }

        .venture-orb:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: var(--dimensional-shadow);
        }

        .orb-glow {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--dimensional-glow);
          opacity: 0;
          transition: opacity 0.3s var(--spiritual-ease);
        }

        .venture-orb:hover .orb-glow {
          opacity: 0.1;
        }

        .spiritual-status {
          position: absolute;
          top: 50%;
          right: 2rem;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.5rem;
        }

        .alignment-meter {
          width: 8rem;
          height: 0.5rem;
          background: var(--ethical-background);
          border-radius: 1rem;
          overflow: hidden;
          position: relative;
        }

        .alignment-fill {
          height: 100%;
          background: var(--spiritual-gradient);
          transition: width 1s var(--spiritual-ease);
          border-radius: 1rem;
        }

        .alignment-text {
          font-size: 0.75rem;
          color: var(--sacred-text-secondary);
        }

        .navigation-loading {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          color: var(--sacred-text-secondary);
        }

        .sacred-spinner {
          width: 1rem;
          height: 1rem;
          border: 2px solid var(--ethical-border);
          border-top: 2px solid var(--spiritual-primary);
          border-radius: 50%;
          animation: sacred-spin 1s linear infinite;
        }

        .accessibility-layer {
          position: absolute;
          top: -100px;
          left: 0;
        }

        .skip-to-main {
          position: absolute;
          top: 0;
          left: 0;
          background: var(--ethical-focus);
          color: var(--sacred-light);
          padding: 0.5rem 1rem;
          border: none;
          text-decoration: none;
          z-index: 10000;
        }

        .skip-to-main:focus {
          top: 0;
        }

        @keyframes orb-pulse {
          0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.8;
          }
          100% {
            transform: translate(-50%, -50%) scale(1.5);
            opacity: 0;
          }
        }

        @keyframes sacred-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Dimension-specific styles */
        .dimension-1d .dimension-controls {
          flex-direction: column;
          gap: 0.5rem;
        }

        .dimension-2d .nav-item {
          transform-style: preserve-3d;
        }

        .dimension-3d .dimension-nav {
          background: var(--spatial-background);
        }

        .dimension-4d .dimension-nav {
          animation: temporal-shift 10s infinite linear;
        }

        @keyframes temporal-shift {
          0% { opacity: 1; }
          50% { opacity: 0.95; }
          100% { opacity: 1; }
        }

        /* Responsive design */
        @media (max-width: 768px) {
          .dimension-nav {
            padding: 1rem;
          }

          .dimension-controls {
            gap: 1rem;
          }

          .nav-item {
            padding: 0.5rem 1rem;
          }

          .nav-label {
            display: none;
          }

          .spiritual-status {
            position: static;
            transform: none;
            margin-top: 1rem;
            align-items: center;
          }
        }
      `}</style>
    </nav>
  );
};

export default DimensionNav;