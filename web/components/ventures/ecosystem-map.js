// web/components/ventures/ecosystem-map.js
'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useVentureContext } from '../../../core/contexts/venture-context';
import { useDimensionScroll } from '../../../core/hooks/use-dimension-scroll';
import { useSacredAnimation } from '../../../core/hooks/use-sacred-animation';
import { spiritualParticleSystem } from '../../../lib/three-js/spiritual-particle';
import { ventureOrbRenderer } from '../../../lib/three-js/venture-orb';
import { ethicalValidator } from '../../../core/services/validation/ethical-validator';

/**
 * ENTERPRISE-GRADE VENTURE ECOSYSTEM MAP
 * 3D Interactive Visualization of 10-Venture Portfolio
 * Spiritual Technology Integration with Dimensional UX
 */

const EcosystemMap = ({ 
  className = '',
  enableSpiritualParticles = true,
  enableRealTimeUpdates = true,
  showAnalyticsOverlay = false,
  ethicalValidationLevel = 'ENTERPRISE_STRICT'
}) => {
  // Refs for Three.js and DOM elements
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const animationFrameRef = useRef(null);
  
  // State management
  const [isInitialized, setIsInitialized] = useState(false);
  const [selectedVenture, setSelectedVenture] = useState(null);
  const [viewMode, setViewMode] = useState('SPIRAL_3D'); // SPIRAL_3D, GRID_2D, TIMELINE, SYNERGY
  const [interactionState, setInteractionState] = useState('IDLE'); // IDLE, HOVERING, SELECTED, TRANSITIONING
  
  // Context hooks
  const { 
    ventures, 
    ventureRelationships, 
    portfolioMetrics,
    updateVentureFocus,
    calculateSynergyMetrics 
  } = useVentureContext();
  
  const { scrollProgress, dimensionLevel } = useDimensionScroll();
  const { sacredTransition, spiritualReveal } = useSacredAnimation();

  // Enterprise configuration
  const CONFIG = {
    SPIRAL: {
      radius: 8,
      height: 4,
      segments: 10,
      rotationSpeed: 0.0005
    },
    PARTICLES: {
      count: 1000,
      size: 0.1,
      color: {
        primary: '#4F46E5',
        secondary: '#10B981',
        spiritual: '#8B5CF6'
      },
      spiritualEnergy: 0.7
    },
    PERFORMANCE: {
      maxFPS: 60,
      adaptiveQuality: true,
      mobileOptimized: true
    },
    ETHICAL: {
      validation: ethicalValidationLevel,
      culturalSensitivity: 'HIGH',
      spiritualCompliance: 'STRICT'
    }
  };

  /**
   * ENTERPRISE INITIALIZATION SYSTEM
   * Three.js scene setup with spiritual enhancements
   */
  const initializeEcosystem = useCallback(async () => {
    if (!canvasRef.current || !containerRef.current) return;

    try {
      // Ethical validation before initialization
      const ethicalApproval = await ethicalValidator.validateEcosystemVisualization({
        ventures,
        visualizationType: '3D_ECOSYSTEM',
        culturalContext: 'GLOBAL_SPIRITUAL'
      });

      if (!ethicalApproval.isValid) {
        console.warn('Ethical validation failed:', ethicalApproval.messages);
        return;
      }

      // Import Three.js dynamically for performance
      const THREE = await import('three');
      
      // Scene setup
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x0F0F1A);
      
      // Spiritual lighting system
      const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
      scene.add(ambientLight);

      const directionalLight = new THREE.DirectionalLight(0xFFFFFF, 0.8);
      directionalLight.position.set(10, 10, 5);
      scene.add(directionalLight);

      // Spiritual point lights for venture orbs
      const spiritualLights = ventures.map((venture, index) => {
        const angle = (index / ventures.length) * Math.PI * 2;
        const light = new THREE.PointLight(
          getVentureColor(venture.category).spiritual, 
          0.8, 
          12
        );
        light.position.set(
          Math.cos(angle) * CONFIG.SPIRAL.radius,
          (index / ventures.length) * CONFIG.SPIRAL.height - CONFIG.SPIRAL.height / 2,
          Math.sin(angle) * CONFIG.SPIRAL.radius
        );
        scene.add(light);
        return light;
      });

      // Camera setup with dimensional scroll integration
      const camera = new THREE.PerspectiveCamera(
        75,
        containerRef.current.clientWidth / containerRef.current.clientHeight,
        0.1,
        1000
      );
      camera.position.z = 15;

      // Renderer with performance optimization
      const renderer = new THREE.WebGLRenderer({ 
        canvas: canvasRef.current,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
      renderer.setSize(
        containerRef.current.clientWidth,
        containerRef.current.clientHeight
      );
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Spiritual particle system initialization
      let particleSystem;
      if (enableSpiritualParticles) {
        particleSystem = await spiritualParticleSystem.initialize({
          scene,
          particleCount: CONFIG.PARTICLES.count,
          spiritualEnergy: CONFIG.PARTICLES.spiritualEnergy,
          ethicalConfig: CONFIG.ETHICAL
        });
      }

      // Venture orb generation
      const ventureOrbs = await Promise.all(
        ventures.map(async (venture, index) => {
          const orb = await ventureOrbRenderer.createVentureOrb({
            venture,
            index,
            totalVentures: ventures.length,
            spiralConfig: CONFIG.SPIRAL,
            scene,
            ethicalValidator
          });
          
          // Add interactive properties
          orb.userData = {
            ventureId: venture.id,
            category: venture.category,
            spiritualAlignment: venture.spiritualMetrics.alignment,
            ethicalScore: venture.ethicalMetrics.score
          };

          return orb;
        })
      );

      // Connection lines for venture relationships
      const connectionLines = createRelationshipConnections(
        ventureRelationships, 
        ventureOrbs, 
        THREE
      );
      connectionLines.forEach(line => scene.add(line));

      sceneRef.current = {
        scene,
        camera,
        renderer,
        ventureOrbs,
        spiritualLights,
        particleSystem,
        connectionLines,
        THREE
      };

      setIsInitialized(true);
      startAnimationLoop();

    } catch (error) {
      console.error('Ecosystem initialization failed:', error);
      // Fallback to 2D visualization
      setViewMode('GRID_2D');
    }
  }, [ventures, ventureRelationships, enableSpiritualParticles]);

  /**
   * SPIRITUAL ANIMATION LOOP
   * Performance-optimized with ethical considerations
   */
  const startAnimationLoop = useCallback(() => {
    if (!sceneRef.current) return;

    const animate = (timestamp) => {
      if (!sceneRef.current) return;

      const { scene, camera, renderer, ventureOrbs, spiritualLights, particleSystem } = sceneRef.current;
      
      // Spiritual rotation based on sacred geometry
      const spiritualRotation = timestamp * CONFIG.SPIRAL.rotationSpeed;
      ventureOrbs.forEach((orb, index) => {
        const angle = (index / ventureOrbs.length) * Math.PI * 2 + spiritualRotation;
        const x = Math.cos(angle) * CONFIG.SPIRAL.radius;
        const y = (index / ventureOrbs.length) * CONFIG.SPIRAL.height - CONFIG.SPIRAL.height / 2;
        const z = Math.sin(angle) * CONFIG.SPIRAL.radius;
        
        sacredTransition(orb.position, { x, y, z }, 1000);
        
        // Spiritual pulsing effect based on venture metrics
        const pulseScale = 1 + Math.sin(timestamp * 0.002 + index) * 0.1;
        orb.scale.setScalar(pulseScale);
      });

      // Dimensional scroll integration
      camera.position.y = scrollProgress * 2;
      camera.rotation.y = scrollProgress * 0.1;

      // Particle system updates
      if (particleSystem) {
        particleSystem.update(timestamp, spiritualRotation);
      }

      renderer.render(scene, camera);
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);
  }, [scrollProgress, sacredTransition]);

  /**
   * VENTURE INTERACTION SYSTEM
   * Ethical validation for all user interactions
   */
  const handleVentureSelect = useCallback(async (ventureId) => {
    const venture = ventures.find(v => v.id === ventureId);
    if (!venture) return;

    // Ethical interaction validation
    const interactionValidation = await ethicalValidator.validateUserInteraction({
      action: 'VENTURE_SELECT',
      target: venture,
      context: 'ECOSYSTEM_MAP',
      culturalSensitivity: CONFIG.ETHICAL.culturalSensitivity
    });

    if (!interactionValidation.isValid) {
      console.warn('Interaction ethically blocked:', interactionValidation.messages);
      return;
    }

    setInteractionState('TRANSITIONING');
    
    // Spiritual reveal animation
    await spiritualReveal(ventureId, {
      duration: 800,
      spiritualEnergy: 0.8
    });

    setSelectedVenture(venture);
    setInteractionState('SELECTED');
    
    // Update global venture focus
    updateVentureFocus(ventureId);
    
    // Analytics tracking with ethical compliance
    trackVentureInteraction(venture, 'SELECT');
  }, [ventures, updateVentureFocus, spiritualReveal]);

  /**
   * RELATIONSHIP VISUALIZATION
   * Shows synergies between ventures with spiritual aesthetics
   */
  const createRelationshipConnections = (relationships, orbs, THREE) => {
    const connections = [];
    
    relationships.forEach(relationship => {
      const sourceOrb = orbs.find(orb => orb.userData.ventureId === relationship.sourceVentureId);
      const targetOrb = orbs.find(orb => orb.userData.ventureId === relationship.targetVentureId);
      
      if (sourceOrb && targetOrb) {
        const geometry = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3().copy(sourceOrb.position),
          new THREE.Vector3().copy(targetOrb.position)
        ]);
        
        // Spiritual connection material based on relationship strength
        const material = new THREE.LineBasicMaterial({
          color: getRelationshipColor(relationship.strength),
          transparent: true,
          opacity: relationship.strength * 0.6,
          linewidth: 2
        });
        
        const line = new THREE.Line(geometry, material);
        line.userData = {
          relationshipId: relationship.id,
          strength: relationship.strength,
          type: relationship.type
        };
        
        connections.push(line);
      }
    });
    
    return connections;
  };

  /**
   * PERFORMANCE OPTIMIZATION
   * Adaptive quality based on device capabilities
   */
  const optimizePerformance = useCallback(() => {
    if (!sceneRef.current) return;

    const { renderer } = sceneRef.current;
    
    // Adaptive quality based on FPS
    if (CONFIG.PERFORMANCE.adaptiveQuality) {
      const currentFPS = calculateCurrentFPS();
      if (currentFPS < 45) {
        renderer.setPixelRatio(1);
        // Reduce particle count
        if (sceneRef.current.particleSystem) {
          sceneRef.current.particleSystem.reduceQuality();
        }
      }
    }

    // Mobile optimizations
    if (CONFIG.PERFORMANCE.mobileOptimized && window.innerWidth < 768) {
      renderer.setPixelRatio(1);
    }
  }, []);

  /**
   * RESPONSIVE HANDLING
   * Enterprise-grade resize management
   */
  const handleResize = useCallback(() => {
    if (!sceneRef.current || !containerRef.current) return;

    const { camera, renderer } = sceneRef.current;
    const container = containerRef.current;

    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
    
    optimizePerformance();
  }, [optimizePerformance]);

  /**
   * CLEANUP SYSTEM
   * Prevents memory leaks and performance issues
   */
  const cleanup = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    if (sceneRef.current) {
      const { renderer, scene, particleSystem } = sceneRef.current;
      
      // Dispose Three.js resources
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach(material => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });

      if (particleSystem) {
        particleSystem.dispose();
      }

      renderer.dispose();
      sceneRef.current = null;
    }
  }, []);

  // Effect hooks for lifecycle management
  useEffect(() => {
    initializeEcosystem();
    
    // Responsive event listeners
    window.addEventListener('resize', handleResize);
    
    return () => {
      cleanup();
      window.removeEventListener('resize', handleResize);
    };
  }, [initializeEcosystem, handleResize, cleanup]);

  useEffect(() => {
    if (enableRealTimeUpdates && isInitialized) {
      // Real-time venture metrics updates
      updateVentureMetrics();
    }
  }, [portfolioMetrics, isInitialized, enableRealTimeUpdates]);

  /**
   * RENDER ANALYTICS OVERLAY
   * Enterprise-grade data visualization
   */
  const renderAnalyticsOverlay = () => {
    if (!showAnalyticsOverlay || !portfolioMetrics) return null;

    return (
      <div className="ecosystem-analytics-overlay">
        <div className="analytics-panel sacred-panel">
          <h4>Portfolio Synergy Metrics</h4>
          <div className="metrics-grid">
            <div className="metric-item">
              <span className="metric-label">Spiritual Alignment</span>
              <span className="metric-value">
                {portfolioMetrics.spiritualAlignment}%
              </span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Resource Efficiency</span>
              <span className="metric-value">
                {portfolioMetrics.resourceEfficiency}%
              </span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Cross-Venture Impact</span>
              <span className="metric-value">
                {portfolioMetrics.crossVentureImpact}%
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  /**
   * 2D FALLBACK RENDERER
   * Accessible alternative when 3D is unavailable
   */
  const render2DFallback = () => (
    <div className="ecosystem-2d-fallback">
      <div className="venture-grid-2d">
        {ventures.map((venture, index) => (
          <div
            key={venture.id}
            className={`venture-card-2d ${selectedVenture?.id === venture.id ? 'selected' : ''}`}
            onClick={() => handleVentureSelect(venture.id)}
            style={{
              '--venture-color': getVentureColor(venture.category).primary,
              '--spiritual-glow': getVentureColor(venture.category).spiritual
            }}
          >
            <div className="venture-orb-2d">
              <div className="spiritual-glow"></div>
            </div>
            <div className="venture-info">
              <h5>{venture.name}</h5>
              <span className="venture-category">{venture.category}</span>
            </div>
            <div className="venture-metrics">
              <span className="metric ethical-score">
                Ethics: {venture.ethicalMetrics.score}%
              </span>
              <span className="metric spiritual-alignment">
                Spirit: {venture.spiritualMetrics.alignment}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Main render with error boundary
  return (
    <div 
      ref={containerRef}
      className={`venture-ecosystem-map ${className} ${interactionState.toLowerCase()}`}
      data-view-mode={viewMode}
      data-dimensional-level={dimensionLevel}
    >
      {/* 3D Canvas */}
      <canvas 
        ref={canvasRef} 
        className="ecosystem-3d-canvas"
        style={{ display: viewMode === 'SPIRAL_3D' ? 'block' : 'none' }}
      />
      
      {/* 2D Fallback */}
      {viewMode === 'GRID_2D' && render2DFallback()}
      
      {/* Analytics Overlay */}
      {renderAnalyticsOverlay()}
      
      {/* Interaction Controls */}
      <div className="ecosystem-controls">
        <button 
          className="view-mode-toggle sacred-button"
          onClick={() => setViewMode(viewMode === 'SPIRAL_3D' ? 'GRID_2D' : 'SPIRAL_3D')}
        >
          {viewMode === 'SPIRAL_3D' ? '2D View' : '3D View'}
        </button>
        
        <div className="spiritual-energy-indicator">
          <div 
            className="energy-level"
            style={{ '--energy-level': CONFIG.PARTICLES.spiritualEnergy }}
          ></div>
          <span>Spiritual Energy</span>
        </div>
      </div>
    </div>
  );
};

/**
 * UTILITY FUNCTIONS
 * Enterprise-grade helper functions with ethical validation
 */

// Venture color mapping with cultural sensitivity
const getVentureColor = (category) => {
  const colorMap = {
    TECHNOLOGY: { primary: '#4F46E5', secondary: '#6366F1', spiritual: '#8B5CF6' },
    EDUCATION: { primary: '#10B981', secondary: '#34D399', spiritual: '#6EE7B7' },
    HEALTHCARE: { primary: '#EF4444', secondary: '#F87171', spiritual: '#FCA5A5' },
    FINANCE: { primary: '#F59E0B', secondary: '#FBBF24', spiritual: '#FCD34D' },
    CREATIVE: { primary: '#8B5CF6', secondary: '#A78BFA', spiritual: '#C4B5FD' },
    SPIRITUAL: { primary: '#06B6D4', secondary: '#22D3EE', spiritual: '#67E8F9' },
    DEFAULT: { primary: '#6B7280', secondary: '#9CA3AF', spiritual: '#D1D5DB' }
  };
  
  return colorMap[category] || colorMap.DEFAULT;
};

// Relationship strength visualization
const getRelationshipColor = (strength) => {
  if (strength > 0.8) return 0x10B981; // Strong green
  if (strength > 0.5) return 0xF59E0B; // Medium yellow
  return 0x6B7280; // Weak gray
};

// Performance monitoring
const calculateCurrentFPS = () => {
  let lastTime = performance.now();
  let frameCount = 0;
  let currentFPS = 60;

  const calculate = () => {
    frameCount++;
    const currentTime = performance.now();
    if (currentTime - lastTime >= 1000) {
      currentFPS = frameCount;
      frameCount = 0;
      lastTime = currentTime;
    }
    return currentFPS;
  };

  return calculate();
};

// Analytics tracking with ethical compliance
const trackVentureInteraction = async (venture, action) => {
  try {
    // Ethical validation for tracking
    const trackingValidation = await ethicalValidator.validateAnalyticsTracking({
      venture,
      action,
      dataCollected: ['interaction_type', 'venture_id', 'timestamp'],
      userConsent: 'IMPLICIT_ECOSYSTEM_USAGE'
    });

    if (trackingValidation.isValid) {
      // Send to spiritual analytics
      // Implementation depends on analytics service
      console.log(`Tracked ${action} for venture: ${venture.name}`);
    }
  } catch (error) {
    console.warn('Analytics tracking failed:', error);
  }
};

// Real-time metrics update
const updateVentureMetrics = () => {
  // Implementation for real-time venture metrics updates
  // This would connect to your real-time data source
};

export default React.memo(EcosystemMap);