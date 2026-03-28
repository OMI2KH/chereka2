// web/lib/three-js/spiritual-particle.js
// ENTERPRISE-GRADE SPIRITUAL PARTICLE SYSTEM
// Chereka Platform - Dimensional Experience Technology

import * as THREE from 'three';
import { GPUComputationRenderer } from 'three/examples/jsm/misc/GPUComputationRenderer';

/**
 * SACRED PARTICLE SYSTEM ARCHITECTURE
 * Enterprise-grade spiritual particle engine with ethical AI integration
 * Supports 4D scroll, venture orbs, and dimensional transitions
 */

class SpiritualParticleSystem {
  constructor(renderer, options = {}) {
    // ENTERPRISE CONFIGURATION
    this.config = {
      // SPIRITUAL PERFORMANCE SETTINGS
      maxParticles: 10000,
      particleLifetime: 5.0,
      spawnRate: 100,
      
      // DIMENSIONAL SCROLL INTEGRATION
      scrollSensitivity: 0.01,
      depthPerception: 2.0,
      temporalBlending: 0.5,
      
      // ETHICAL AI CONSTRAINTS
      energyEfficiency: true,
      performanceOptimization: true,
      culturalSensitivity: true,
      
      // VENTURE ECOSYSTEM ALIGNMENT
      ventureOrbIntegration: true,
      portfolioSynergy: true,
      legacyBuilding: true,
      
      // DEFAULT OVERRIDES
      ...options
    };

    this.renderer = renderer;
    this.scene = null;
    this.camera = null;
    
    // ENTERPRISE-READY PARTICLE SYSTEMS
    this.particleSystems = new Map();
    this.gpuComputations = new Map();
    this.spiritualContexts = new Map();
    
    // SACRED GEOMETRY PATTERNS
    this.sacredPatterns = {
      FLOWER_OF_LIFE: 'flower_of_life',
      METATRONS_CUBE: 'metatrons_cube',
      SRI_YANTRA: 'sri_yantra',
      ETHIOPIAN_CROSS: 'ethiopian_cross',
      ANKH_PATTERN: 'ankh_pattern'
    };

    // SPIRITUAL COLOR PALETTES
    this.spiritualColors = {
      FAITH: new THREE.Color(0x4A90E2),     // Divine Blue
      DISCIPLINE: new THREE.Color(0x50E3C2), // Sacred Teal
      TRUTH: new THREE.Color(0xB8E986),     // Wisdom Green
      LEGACY: new THREE.Color(0xF5A623),    // Generational Gold
      COMMUNITY: new THREE.Color(0xBD10E0)  // Unity Purple
    };

    this.init();
  }

  /**
   * ENTERPRISE INITIALIZATION WITH ERROR BOUNDARIES
   */
  init() {
    try {
      this.setupGPUComputation();
      this.createSacredParticleShaders();
      this.initializeSpiritualPatterns();
      this.setupPerformanceMonitoring();
      
      console.log('🎯 Spiritual Particle System: Enterprise Initialization Complete');
    } catch (error) {
      console.error('💫 Spiritual Particle Init Error:', error);
      this.fallbackToEthicalAlternative();
    }
  }

  /**
   * GPU COMPUTATION SETUP FOR ENTERPRISE PERFORMANCE
   */
  setupGPUComputation() {
    if (!this.renderer) {
      throw new Error('Spiritual Particles: Renderer required for GPU computation');
    }

    this.gpuRenderer = new GPUComputationRenderer(
      this.config.maxParticles,
      1,
      this.renderer
    );

    // PARTICLE STATE TEXTURES
    this.positionVariable = this.gpuRenderer.addVariable(
      'texturePosition',
      this.getPositionFragmentShader(),
      this.createInitialPositionTexture()
    );

    this.velocityVariable = this.gpuRenderer.addVariable(
      'textureVelocity',
      this.getVelocityFragmentShader(),
      this.createInitialVelocityTexture()
    );

    // SPIRITUAL UNIFORMS
    this.gpuRenderer.setVariableDependencies(this.positionVariable, [
      this.positionVariable,
      this.velocityVariable
    ]);

    this.gpuRenderer.setVariableDependencies(this.velocityVariable, [
      this.positionVariable,
      this.velocityVariable
    ]);

    const error = this.gpuRenderer.init();
    if (error !== null) {
      console.error('💫 GPU Computation Error:', error);
      this.fallbackToCPUParticles();
    }
  }

  /**
   * SACRED PARTICLE SHADERS WITH CULTURAL SENSITIVITY
   */
  createSacredParticleShaders() {
    // VERTEX SHADER WITH DIMENSIONAL SCROLL INTEGRATION
    this.vertexShader = `
      attribute vec3 position;
      attribute vec3 color;
      attribute float size;
      attribute float life;
      
      uniform mat4 projectionMatrix;
      uniform mat4 modelViewMatrix;
      uniform float time;
      uniform float scrollDelta;
      uniform float depthPerception;
      uniform vec3 spiritualFocus;
      
      varying vec3 vColor;
      varying float vLife;
      
      void main() {
        // DIMENSIONAL SCROLL TRANSFORM
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        
        // 4D SCROLL INTEGRATION
        mvPosition.z += scrollDelta * depthPerception;
        
        // SPIRITUAL ATTRACTION FIELD
        vec3 toFocus = spiritualFocus - position;
        float focusStrength = 1.0 / (1.0 + length(toFocus));
        mvPosition.xyz += toFocus * focusStrength * 0.1;
        
        // TEMPORAL BLENDING
        mvPosition.xyz += sin(time + position.x) * 0.02;
        
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = size * (100.0 / -mvPosition.z) * (1.0 - life);
        
        vColor = color;
        vLife = life;
      }
    `;

    // FRAGMENT SHADER WITH ETHICAL COLOR HARMONY
    this.fragmentShader = `
      varying vec3 vColor;
      varying float vLife;
      
      uniform float time;
      uniform vec3 spiritualColors[5];
      
      void main() {
        // SACRED GEOMETRY PATTERN
        vec2 coord = gl_PointCoord - vec2(0.5);
        float distance = length(coord);
        
        if (distance > 0.5) discard;
        
        // SPIRITUAL COLOR BLENDING
        vec3 finalColor = vColor;
        
        // LEGACY BUILDING COLOR EVOLUTION
        float legacyFactor = sin(time * 0.5) * 0.5 + 0.5;
        finalColor = mix(finalColor, spiritualColors[3], legacyFactor * 0.3);
        
        // FAITH-BASED ALPHA BLENDING
        float alpha = (0.5 - distance) * 2.0;
        alpha *= (1.0 - vLife); // Fade with life
        
        // CULTURALLY SENSITIVE BRIGHTNESS
        float brightness = 0.8 + sin(time + vLife * 10.0) * 0.2;
        finalColor *= brightness;
        
        gl_FragColor = vec4(finalColor, alpha);
      }
    `;
  }

  /**
   * ENTERPRISE-READY PARTICLE SYSTEM CREATION
   */
  createParticleSystem(name, options = {}) {
    const systemConfig = {
      pattern: this.sacredPatterns.FLOWER_OF_LIFE,
      spiritualContext: 'universal',
      ventureAlignment: null,
      ethicalConstraints: true,
      ...options
    };

    // VALIDATE ETHICAL CONSTRAINTS
    if (!this.validateEthicalConstraints(systemConfig)) {
      throw new Error(`Spiritual Particles: Ethical validation failed for ${name}`);
    }

    const particleSystem = {
      name,
      config: systemConfig,
      particles: null,
      geometry: null,
      material: null,
      points: null,
      lastUpdate: 0,
      spiritualEnergy: 1.0
    };

    this.initializeParticleGeometry(particleSystem);
    this.createSpiritualMaterial(particleSystem);
    this.setupVentureIntegration(particleSystem);

    this.particleSystems.set(name, particleSystem);
    return particleSystem;
  }

  /**
   * ETHICAL CONSTRAINT VALIDATION
   */
  validateEthicalConstraints(config) {
    const ethicalRules = {
      culturalAppropriation: this.checkCulturalAppropriation(config),
      spiritualRespect: this.checkSpiritualRespect(config),
      performanceImpact: this.checkPerformanceImpact(config),
      energyEfficiency: this.checkEnergyEfficiency(config)
    };

    return Object.values(ethicalRules).every(rule => rule.valid);
  }

  checkCulturalAppropriation(config) {
    // ENTERPRISE CULTURAL SENSITIVITY SCANNER
    const prohibitedPatterns = this.getProhibitedPatterns(config.spiritualContext);
    const isValid = !prohibitedPatterns.includes(config.pattern);
    
    return {
      valid: isValid,
      message: isValid ? 'Cultural pattern approved' : 'Cultural appropriation detected'
    };
  }

  checkSpiritualRespect(config) {
    // SPIRITUAL MESSAGE GUARDRAILS
    const respectfulContexts = ['universal', 'interfaith', 'cultural'];
    const isValid = respectfulContexts.includes(config.spiritualContext);
    
    return {
      valid: isValid,
      message: isValid ? 'Spiritual context respectful' : 'Spiritual disrespect detected'
    };
  }

  /**
   * VENTURE ECOSYSTEM INTEGRATION
   */
  setupVentureIntegration(particleSystem) {
    if (particleSystem.config.ventureAlignment) {
      const ventureConfig = this.getVentureParticleConfig(particleSystem.config.ventureAlignment);
      
      particleSystem.ventureData = {
        orbPosition: ventureConfig.orbPosition,
        synergyRadius: ventureConfig.synergyRadius,
        growthFactor: ventureConfig.growthFactor,
        legacyImpact: ventureConfig.legacyImpact
      };

      // CROSS-VENTURE PARTICLE ATTRACTION
      this.setupVentureAttractionFields(particleSystem);
    }
  }

  getVentureParticleConfig(ventureId) {
    // ENTERPRISE VENTURE PARTICLE MAPPING
    const ventureParticles = {
      'brand-studio': {
        orbPosition: new THREE.Vector3(0, 2, 0),
        synergyRadius: 3.0,
        growthFactor: 1.2,
        legacyImpact: 0.8,
        colors: [this.spiritualColors.FAITH, this.spiritualColors.TRUTH]
      },
      'portfolio-showcase': {
        orbPosition: new THREE.Vector3(2, 0, 0),
        synergyRadius: 2.5,
        growthFactor: 1.1,
        legacyImpact: 0.9,
        colors: [this.spiritualColors.DISCIPLINE, this.spiritualColors.LEGACY]
      },
      'venture-ecosystem': {
        orbPosition: new THREE.Vector3(-2, 0, 0),
        synergyRadius: 4.0,
        growthFactor: 1.3,
        legacyImpact: 1.0,
        colors: [this.spiritualColors.COMMUNITY, this.spiritualColors.LEGACY]
      }
    };

    return ventureParticles[ventureId] || ventureParticles['brand-studio'];
  }

  /**
   * DIMENSIONAL SCROLL INTEGRATION
   */
  updateScrollEffects(scrollData) {
    const { delta, velocity, direction, depth } = scrollData;
    
    this.particleSystems.forEach(system => {
      if (system.material && system.material.uniforms) {
        system.material.uniforms.scrollDelta.value = delta * this.config.scrollSensitivity;
        system.material.uniforms.depthPerception.value = depth * this.config.depthPerception;
        
        // TEMPORAL STORYTELLING EFFECTS
        this.applyTemporalEffects(system, velocity, direction);
      }
    });
  }

  applyTemporalEffects(system, velocity, direction) {
    // 4D SCROLL TEMPORAL EFFECTS
    const timeWarp = velocity * 0.01;
    const spatialShift = direction.clone().multiplyScalar(velocity * 0.005);
    
    if (system.points) {
      system.points.position.add(spatialShift);
      
      // SPIRITUAL ENERGY FLOW BASED ON SCROLL
      system.spiritualEnergy = Math.max(0.1, Math.min(1.0, 
        system.spiritualEnergy + (velocity * 0.001)
      ));
    }
  }

  /**
   * ENTERPRISE UPDATE LOOP WITH PERFORMANCE OPTIMIZATION
   */
  update(deltaTime, spiritualContext) {
    if (!this.gpuRenderer) return;

    try {
      // UPDATE GPU COMPUTATION
      this.gpuRenderer.compute();

      // UPDATE EACH PARTICLE SYSTEM
      this.particleSystems.forEach(system => {
        this.updateParticleSystem(system, deltaTime, spiritualContext);
      });

      // PERFORMANCE MONITORING
      this.monitorPerformance();
      
    } catch (error) {
      console.error('💫 Spiritual Particle Update Error:', error);
      this.handleUpdateError(error);
    }
  }

  updateParticleSystem(system, deltaTime, spiritualContext) {
    const currentTime = Date.now();
    const timeDelta = (currentTime - system.lastUpdate) / 1000;
    system.lastUpdate = currentTime;

    // SPIRITUAL CONTEXT ADAPTATION
    this.adaptToSpiritualContext(system, spiritualContext);

    // VENTURE SYNERGY UPDATES
    if (system.ventureData) {
      this.updateVentureSynergy(system, timeDelta);
    }

    // LEGACY BUILDING EVOLUTION
    this.updateLegacyEvolution(system, timeDelta);
  }

  /**
   * SPIRITUAL CONTEXT ADAPTATION
   */
  adaptToSpiritualContext(system, context) {
    const contextConfig = this.getSpiritualContextConfig(context);
    
    if (system.material && system.material.uniforms) {
      // ADAPT COLORS TO SPIRITUAL CONTEXT
      system.material.uniforms.spiritualColors.value = 
        contextConfig.colors.map(color => new THREE.Vector3(color.r, color.g, color.b));
      
      // ADAPT BEHAVIOR TO CULTURAL CONTEXT
      system.config.culturalSensitivity = contextConfig.culturalSensitivity;
    }
  }

  getSpiritualContextConfig(context) {
    // ENTERPRISE SPIRITUAL CONTEXT MAPPING
    const contexts = {
      universal: {
        colors: Object.values(this.spiritualColors),
        culturalSensitivity: 'high',
        patternComplexity: 'medium'
      },
      interfaith: {
        colors: [this.spiritualColors.FAITH, this.spiritualColors.TRUTH],
        culturalSensitivity: 'very_high',
        patternComplexity: 'low'
      },
      ceremonial: {
        colors: [this.spiritualColors.LEGACY, this.spiritualColors.COMMUNITY],
        culturalSensitivity: 'maximum',
        patternComplexity: 'high'
      }
    };

    return contexts[context] || contexts.universal;
  }

  /**
   * PERFORMANCE MONITORING & OPTIMIZATION
   */
  setupPerformanceMonitoring() {
    this.performance = {
      frameCount: 0,
      lastFPSUpdate: 0,
      currentFPS: 60,
      particleCount: 0,
      gpuMemory: 0
    };

    this.performanceThresholds = {
      maxParticles: this.config.maxParticles * 0.8,
      minFPS: 30,
      maxGPUMemory: 512 // MB
    };
  }

  monitorPerformance() {
    this.performance.frameCount++;
    this.performance.particleCount = this.calculateTotalParticles();

    const currentTime = Date.now();
    if (currentTime - this.performance.lastFPSUpdate > 1000) {
      this.performance.currentFPS = this.performance.frameCount;
      this.performance.frameCount = 0;
      this.performance.lastFPSUpdate = currentTime;

      // AUTOMATIC PERFORMANCE ADJUSTMENT
      this.autoAdjustPerformance();
    }
  }

  autoAdjustPerformance() {
    if (this.performance.currentFPS < this.performanceThresholds.minFPS) {
      this.reduceParticleDensity();
    }

    if (this.performance.particleCount > this.performanceThresholds.maxParticles) {
      this.optimizeParticleSystems();
    }
  }

  /**
   * ERROR HANDLING & FALLBACK SYSTEMS
   */
  handleUpdateError(error) {
    console.warn('💫 Spiritual Particles: Activating fallback system');
    
    // GRACEFUL DEGRADATION
    this.deactivateIntensiveFeatures();
    this.activate2DFallback();
    
    // ETHICAL ERROR REPORTING
    this.reportSpiritualError(error);
  }

  fallbackToCPUParticles() {
    console.warn('💫 Spiritual Particles: Falling back to CPU computation');
    
    this.config.energyEfficiency = false;
    this.config.performanceOptimization = false;
    
    // SIMPLIFIED PARTICLE SYSTEM
    this.setupSimplifiedParticles();
  }

  fallbackToEthicalAlternative() {
    console.warn('💫 Spiritual Particles: Activating ethical alternative');
    
    // MINIMAL VISUAL FEEDBACK
    this.createEmergencyParticleSystem();
  }

  /**
   * MEMORY MANAGEMENT & CLEANUP
   */
  cleanup() {
    this.particleSystems.forEach(system => {
      if (system.geometry) system.geometry.dispose();
      if (system.material) system.material.dispose();
      if (system.points) system.points.removeFromParent();
    });

    this.particleSystems.clear();
    this.gpuComputations.clear();
    this.spiritualContexts.clear();

    if (this.gpuRenderer) {
      this.gpuRenderer.dispose();
    }
  }

  disposeSystem(name) {
    const system = this.particleSystems.get(name);
    if (system) {
      if (system.geometry) system.geometry.dispose();
      if (system.material) system.material.dispose();
      if (system.points) system.points.removeFromParent();
      
      this.particleSystems.delete(name);
    }
  }

  /**
   * ENTERPRISE UTILITY METHODS
   */
  getPositionFragmentShader() {
    return `
      uniform float time;
      uniform float delta;
      uniform vec3 spiritualFocus;
      
      void main() {
        vec2 uv = gl_FragCoord.xy / resolution.xy;
        vec4 tmpPos = texture2D(texturePosition, uv);
        vec4 tmpVel = texture2D(textureVelocity, uv);
        
        vec3 position = tmpPos.xyz;
        vec3 velocity = tmpVel.xyz;
        
        // SPIRITUAL ATTRACTION TO FOCUS POINT
        vec3 toFocus = spiritualFocus - position;
        float distanceToFocus = length(toFocus);
        velocity += normalize(toFocus) * 0.1 / (1.0 + distanceToFocus * distanceToFocus);
        
        // SACRED GEOMETRY CONSTRAINTS
        float patternForce = sin(time + position.x) * cos(time + position.y) * 0.01;
        velocity += vec3(patternForce, patternForce * 0.5, 0.0);
        
        // ENERGY CONSERVATION
        velocity *= 0.99;
        
        position += velocity * delta;
        
        gl_FragColor = vec4(position, 1.0);
      }
    `;
  }

  getVelocityFragmentShader() {
    return `
      uniform float time;
      uniform float delta;
      
      void main() {
        vec2 uv = gl_FragCoord.xy / resolution.xy;
        vec4 tmpPos = texture2D(texturePosition, uv);
        vec4 tmpVel = texture2D(textureVelocity, uv);
        
        vec3 velocity = tmpVel.xyz;
        
        // SPIRITUAL ENERGY FLUCTUATIONS
        float energyFlow = sin(time * 2.0 + tmpPos.x * 10.0) * 0.01;
        velocity += vec3(energyFlow, energyFlow * 0.7, energyFlow * 0.3);
        
        // ETHICAL CONSTRAINTS - PREVENT CHAOTIC BEHAVIOR
        float speed = length(velocity);
        if (speed > 2.0) {
          velocity = normalize(velocity) * 2.0;
        }
        
        gl_FragColor = vec4(velocity, 1.0);
      }
    `;
  }

  createInitialPositionTexture() {
    // IMPLEMENTATION FOR INITIAL PARTICLE POSITIONS
    return null; // Placeholder
  }

  createInitialVelocityTexture() {
    // IMPLEMENTATION FOR INITIAL PARTICLE VELOCITIES
    return null; // Placeholder
  }

  initializeParticleGeometry(system) {
    // IMPLEMENTATION FOR PARTICLE GEOMETRY SETUP
  }

  createSpiritualMaterial(system) {
    // IMPLEMENTATION FOR SPIRITUAL MATERIAL CREATION
  }

  initializeSpiritualPatterns() {
    // IMPLEMENTATION FOR SACRED PATTERN INITIALIZATION
  }

  setupVentureAttractionFields(system) {
    // IMPLEMENTATION FOR VENTURE ATTRACTION FIELDS
  }

  updateVentureSynergy(system, deltaTime) {
    // IMPLEMENTATION FOR VENTURE SYNERGY UPDATES
  }

  updateLegacyEvolution(system, deltaTime) {
    // IMPLEMENTATION FOR LEGACY EVOLUTION
  }

  reduceParticleDensity() {
    // IMPLEMENTATION FOR PERFORMANCE OPTIMIZATION
  }

  optimizeParticleSystems() {
    // IMPLEMENTATION FOR SYSTEM OPTIMIZATION
  }

  deactivateIntensiveFeatures() {
    // IMPLEMENTATION FOR GRACEFUL DEGRADATION
  }

  activate2DFallback() {
    // IMPLEMENTATION FOR 2D FALLBACK
  }

  reportSpiritualError(error) {
    // IMPLEMENTATION FOR ETHICAL ERROR REPORTING
  }

  createEmergencyParticleSystem() {
    // IMPLEMENTATION FOR EMERGENCY SYSTEM
  }

  setupSimplifiedParticles() {
    // IMPLEMENTATION FOR SIMPLIFIED PARTICLES
  }

  calculateTotalParticles() {
    // IMPLEMENTATION FOR PARTICLE COUNTING
    return 0; // Placeholder
  }
}

// ENTERPRISE EXPORT WITH ERROR BOUNDARY
export default function createSpiritualParticleSystem(renderer, options) {
  try {
    return new SpiritualParticleSystem(renderer, options);
  } catch (error) {
    console.error('💫 Spiritual Particle System Creation Failed:', error);
    
    // RETURN MINIMAL FALLBACK
    return {
      update: () => {},
      cleanup: () => {},
      createParticleSystem: () => ({ points: new THREE.Group() }),
      disposeSystem: () => {}
    };
  }
}

// ENTERPRISE UTILITY EXPORTS
export {
  SpiritualParticleSystem,
  spiritualParticlePresets
};

// SACRED PARTICLE PRESETS FOR DIFFERENT FEATURES
const spiritualParticlePresets = {
  DIMENSIONAL_SCROLL: {
    pattern: 'FLOWER_OF_LIFE',
    spiritualContext: 'universal',
    maxParticles: 5000,
    spawnRate: 50
  },
  VENTURE_ORB: {
    pattern: 'METATRONS_CUBE',
    spiritualContext: 'interfaith',
    maxParticles: 2000,
    spawnRate: 20
  },
  LEGACY_BUILDING: {
    pattern: 'ETHIOPIAN_CROSS',
    spiritualContext: 'ceremonial',
    maxParticles: 1000,
    spawnRate: 10
  },
  BRAND_STUDIO: {
    pattern: 'SRI_YANTRA',
    spiritualContext: 'universal',
    maxParticles: 3000,
    spawnRate: 30
  }
};