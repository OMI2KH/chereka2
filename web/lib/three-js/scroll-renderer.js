/**
 * @file Dimensional Scroll Renderer - Enterprise Three.js Scroll Engine
 * @description Advanced 4D scroll rendering with spiritual integration and performance optimization
 * @version 1.0.0
 * @module ScrollRenderer
 */

import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { FilmPass } from 'three/examples/jsm/postprocessing/FilmPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { GammaCorrectionShader } from 'three/examples/jsm/shaders/GammaCorrectionShader.js';

/**
 * Spiritual Dimensional Scroll Renderer
 * @class ScrollRenderer
 */
export class ScrollRenderer {
  constructor(options = {}) {
    // Spiritual Configuration
    this.spiritualConfig = {
      enableSacredGeometry: true,
      spiritualBloomIntensity: 1.2,
      ethicalColorPalette: ['#2E294E', '#1B998B', '#E8C547', '#D7263D', '#F46036'],
      dimensionalLayers: 4,
      temporalDepth: 0.5
    };

    // Performance Configuration
    this.performanceConfig = {
      maxFPS: 120,
      adaptiveQuality: true,
      memoryLimit: 512, // MB
      fallbackMode: false,
      progressiveLoading: true
    };

    // Dimensional Scroll Configuration
    this.scrollConfig = {
      parallaxDepth: 2.0,
      timeBasedMovement: true,
      smoothScrolling: true,
      inertia: 0.85,
      precision: 0.001
    };

    // Initialize Core Systems
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.composer = null;
    this.clock = new THREE.Clock();
    
    // Spiritual State Management
    this.spiritualState = {
      currentDimension: 0,
      spiritualEnergy: 0,
      ethicalAlignment: 1.0,
      temporalFlow: 1.0
    };

    // Performance Monitoring
    this.performance = {
      fps: 0,
      frameTime: 0,
      memoryUsage: 0,
      drawCalls: 0
    };

    // Scroll State
    this.scrollState = {
      currentScroll: 0,
      targetScroll: 0,
      velocity: 0,
      acceleration: 0,
      lastScrollTime: 0
    };

    // Dimensional Layers
    this.dimensionalLayers = new Map();
    this.spiritualParticles = null;
    this.sacredGeometry = null;

    // Initialize the renderer
    this.initialize(options);
  }

  /**
   * Initialize the Three.js renderer with spiritual enhancements
   * @param {Object} options - Configuration options
   */
  initialize(options = {}) {
    try {
      this.mergeConfigurations(options);
      this.createRenderer();
      this.createScene();
      this.createCamera();
      this.createLighting();
      this.createPostProcessing();
      this.createDimensionalLayers();
      this.createSpiritualElements();
      this.setupEventListeners();
      this.setupPerformanceMonitoring();
      
      console.log('🎯 Spiritual Scroll Renderer Initialized');
    } catch (error) {
      console.error('💫 Spiritual Renderer Initialization Failed:', error);
      this.activateFallbackMode();
    }
  }

  /**
   * Merge user options with default spiritual configuration
   * @param {Object} options - User provided options
   */
  mergeConfigurations(options) {
    this.spiritualConfig = { ...this.spiritualConfig, ...options.spiritualConfig };
    this.performanceConfig = { ...this.performanceConfig, ...options.performanceConfig };
    this.scrollConfig = { ...this.scrollConfig, ...options.scrollConfig };
  }

  /**
   * Create WebGL renderer with spiritual performance optimizations
   */
  createRenderer() {
    // Check WebGL support with graceful degradation
    if (!this.checkWebGLSupport()) {
      throw new Error('WebGL not supported - Activating fallback mode');
    }

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      precision: 'highp'
    });

    // Spiritual Performance Configuration
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Memory management
    this.renderer.info.autoReset = false;
  }

  /**
   * Create spiritual scene with dimensional properties
   */
  createScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x000011);
    this.scene.fog = new THREE.Fog(0x000011, 10, 100);
    
    // Spiritual scene enhancements
    this.scene.userData = {
      spiritualEnergy: 0,
      dimensionalFrequency: 432, // Sacred frequency
      ethicalVibration: 1.0
    };
  }

  /**
   * Create dimensional camera system
   */
  createCamera() {
    // Perspective camera for 3D depth
    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    
    this.camera.position.set(0, 0, 15);
    this.camera.lookAt(0, 0, 0);
    
    // Camera for 2D overlay elements
    this.orthoCamera = new THREE.OrthographicCamera(
      -window.innerWidth / 2,
      window.innerWidth / 2,
      window.innerHeight / 2,
      -window.innerHeight / 2,
      1,
      1000
    );
    this.orthoCamera.position.z = 10;
  }

  /**
   * Create spiritual lighting system
   */
  createLighting() {
    // Ambient spiritual light
    this.ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    this.scene.add(this.ambientLight);

    // Directional light for depth perception
    this.directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    this.directionalLight.position.set(5, 10, 7);
    this.directionalLight.castShadow = true;
    this.directionalLight.shadow.mapSize.width = 2048;
    this.directionalLight.shadow.mapSize.height = 2048;
    this.scene.add(this.directionalLight);

    // Spiritual point lights for dimensional effects
    this.pointLights = [];
    const lightPositions = [
      { x: -10, y: 5, z: 5, color: 0x1B998B },
      { x: 10, y: -5, z: 8, color: 0xE8C547 },
      { x: 0, y: 10, z: 3, color: 0xD7263D }
    ];

    lightPositions.forEach((pos, index) => {
      const light = new THREE.PointLight(pos.color, 0.8, 50);
      light.position.set(pos.x, pos.y, pos.z);
      light.castShadow = true;
      this.pointLights.push(light);
      this.scene.add(light);
    });
  }

  /**
   * Create advanced post-processing pipeline
   */
  createPostProcessing() {
    this.composer = new EffectComposer(this.renderer);
    
    // Main render pass
    const renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(renderPass);

    // Spiritual bloom pass for ethereal effects
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      this.spiritualConfig.spiritualBloomIntensity,
      0.4,
      0.85
    );
    this.composer.addPass(bloomPass);

    // Film pass for spiritual texture
    const filmPass = new FilmPass(0.35, 0.025, 648, false);
    this.composer.addPass(filmPass);

    // Gamma correction
    const gammaCorrectionPass = new ShaderPass(GammaCorrectionShader);
    this.composer.addPass(gammaCorrectionPass);
  }

  /**
   * Create dimensional scroll layers
   */
  createDimensionalLayers() {
    // Create 4 dimensional layers (aligned with 4D scroll system)
    for (let i = 0; i < this.spiritualConfig.dimensionalLayers; i++) {
      const layerGroup = new THREE.Group();
      layerGroup.userData = {
        layerId: i,
        depth: i * 2,
        parallaxFactor: 1 - (i * 0.2),
        spiritualWeight: 0.5 + (i * 0.1)
      };

      // Add layer-specific content
      this.createLayerContent(layerGroup, i);
      this.dimensionalLayers.set(i, layerGroup);
      this.scene.add(layerGroup);
    }
  }

  /**
   * Create content for each dimensional layer
   * @param {THREE.Group} layerGroup - Layer group to populate
   * @param {number} layerIndex - Layer index
   */
  createLayerContent(layerGroup, layerIndex) {
    // Base geometry for the layer
    const geometry = new THREE.PlaneGeometry(20, 20);
    const material = new THREE.MeshStandardMaterial({
      color: this.spiritualConfig.ethicalColorPalette[layerIndex],
      transparent: true,
      opacity: 0.3 - (layerIndex * 0.05),
      side: THREE.DoubleSide
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.z = -layerIndex * 3;
    layerGroup.add(mesh);

    // Add spiritual particles to each layer
    this.createSpiritualParticles(layerGroup, layerIndex);
  }

  /**
   * Create spiritual particle systems
   * @param {THREE.Group} parent - Parent group
   * @param {number} layerIndex - Layer index
   */
  createSpiritualParticles(parent, layerIndex) {
    const particleCount = 100 + (layerIndex * 50);
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      // Spiritual particle distribution
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 40;
      positions[i3 + 1] = (Math.random() - 0.5) * 40;
      positions[i3 + 2] = (Math.random() - 0.5) * 10;

      // Ethical color assignment
      const color = new THREE.Color(
        this.spiritualConfig.ethicalColorPalette[
          i % this.spiritualConfig.ethicalColorPalette.length
        ]
      );
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.1 + (layerIndex * 0.05),
      vertexColors: true,
      transparent: true,
      opacity: 0.6
    });

    const particles = new THREE.Points(geometry, material);
    particles.userData = {
      particleLayer: layerIndex,
      spiritualFrequency: 1 + (layerIndex * 0.5)
    };

    parent.add(particles);
  }

  /**
   * Create sacred geometry elements
   */
  createSpiritualElements() {
    if (this.spiritualConfig.enableSacredGeometry) {
      this.createSacredGeometry();
      this.createEnergyVortex();
    }
  }

  /**
   * Create sacred geometry for spiritual enhancement
   */
  createSacredGeometry() {
    // Metatron's Cube simplified
    const sacredGeometry = new THREE.Group();
    
    // Icosahedron for sacred geometry
    const icosahedronGeometry = new THREE.IcosahedronGeometry(2, 1);
    const sacredMaterial = new THREE.MeshBasicMaterial({
      color: 0xE8C547,
      wireframe: true,
      transparent: true,
      opacity: 0.3
    });

    const sacredMesh = new THREE.Mesh(icosahedronGeometry, sacredMaterial);
    sacredGeometry.add(sacredMesh);
    sacredGeometry.userData = {
      sacredElement: true,
      rotationSpeed: 0.002
    };

    this.sacredGeometry = sacredGeometry;
    this.scene.add(sacredGeometry);
  }

  /**
   * Create spiritual energy vortex
   */
  createEnergyVortex() {
    const vortexGeometry = new THREE.ConeGeometry(3, 8, 32);
    const vortexMaterial = new THREE.MeshBasicMaterial({
      color: 0x1B998B,
      wireframe: true,
      transparent: true,
      opacity: 0.2
    });

    this.energyVortex = new THREE.Mesh(vortexGeometry, vortexMaterial);
    this.energyVortex.rotation.x = Math.PI;
    this.scene.add(this.energyVortex);
  }

  /**
   * Setup event listeners for scroll and resize
   */
  setupEventListeners() {
    // Spiritual scroll handling
    window.addEventListener('scroll', this.handleScroll.bind(this), { passive: true });
    window.addEventListener('resize', this.handleResize.bind(this), { passive: true });
    window.addEventListener('wheel', this.handleWheel.bind(this), { passive: true });

    // Performance events
    window.addEventListener('blur', this.throttleRendering.bind(this));
    window.addEventListener('focus', this.resumeRendering.bind(this));
  }

  /**
   * Handle scroll events with spiritual smoothing
   */
  handleScroll() {
    const currentTime = performance.now();
    const timeDelta = currentTime - this.scrollState.lastScrollTime;
    
    this.scrollState.lastScrollTime = currentTime;
    this.scrollState.targetScroll = window.scrollY;
    
    // Calculate velocity with spiritual damping
    this.scrollState.velocity = (this.scrollState.targetScroll - this.scrollState.currentScroll) / (timeDelta || 1);
    this.scrollState.acceleration = this.scrollState.velocity * 0.1;
  }

  /**
   * Handle wheel events for precise control
   */
  handleWheel(event) {
    if (this.scrollConfig.smoothScrolling) {
      event.preventDefault();
      this.scrollState.targetScroll += event.deltaY * 0.5;
      this.scrollState.velocity += event.deltaY * 0.01;
    }
  }

  /**
   * Handle window resize with performance optimization
   */
  handleResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    // Update cameras
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    this.orthoCamera.left = -width / 2;
    this.orthoCamera.right = width / 2;
    this.orthoCamera.top = height / 2;
    this.orthoCamera.bottom = -height / 2;
    this.orthoCamera.updateProjectionMatrix();

    // Update renderer
    this.renderer.setSize(width, height);
    this.composer.setSize(width, height);

    // Update post-processing passes
    this.composer.passes.forEach(pass => {
      if (pass.setSize) {
        pass.setSize(width, height);
      }
    });
  }

  /**
   * Setup performance monitoring system
   */
  setupPerformanceMonitoring() {
    this.performanceMonitor = setInterval(() => {
      this.updatePerformanceMetrics();
      this.adaptiveQualityControl();
    }, 1000);
  }

  /**
   * Update performance metrics
   */
  updatePerformanceMetrics() {
    this.performance.frameTime = this.clock.getDelta();
    this.performance.fps = 1 / this.performance.frameTime;
    this.performance.drawCalls = this.renderer.info.render.calls;
    
    // Memory monitoring (if available)
    if (performance.memory) {
      this.performance.memoryUsage = performance.memory.usedJSHeapSize / 1048576;
    }
  }

  /**
   * Adaptive quality control based on performance
   */
  adaptiveQualityControl() {
    if (!this.performanceConfig.adaptiveQuality) return;

    const { fps, memoryUsage } = this.performance;

    if (fps < 30 || memoryUsage > this.performanceConfig.memoryLimit) {
      this.reduceQuality();
    } else if (fps > 60 && memoryUsage < this.performanceConfig.memoryLimit * 0.7) {
      this.increaseQuality();
    }
  }

  /**
   * Reduce quality for performance
   */
  reduceQuality() {
    this.renderer.setPixelRatio(1);
    this.composer.passes[1].enabled = false; // Disable bloom
    this.performanceConfig.fallbackMode = true;
  }

  /**
   * Increase quality when performance allows
   */
  increaseQuality() {
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.composer.passes[1].enabled = true;
    this.performanceConfig.fallbackMode = false;
  }

  /**
   * Throttle rendering when tab is not active
   */
  throttleRendering() {
    this.renderThrottled = true;
  }

  /**
   * Resume normal rendering when tab is active
   */
  resumeRendering() {
    this.renderThrottled = false;
  }

  /**
   * Main animation loop with spiritual timing
   */
  animate() {
    if (this.renderThrottled) {
      requestAnimationFrame(this.animate.bind(this));
      return;
    }

    const deltaTime = this.clock.getDelta();
    this.updateSpiritualState(deltaTime);
    this.updateScrollAnimation(deltaTime);
    this.updateDimensionalLayers(deltaTime);
    this.updateSpiritualElements(deltaTime);

    // Render with post-processing
    this.composer.render();

    // Performance-based frame limiting
    if (this.performance.fps < this.performanceConfig.maxFPS) {
      requestAnimationFrame(this.animate.bind(this));
    } else {
      setTimeout(() => {
        requestAnimationFrame(this.animate.bind(this));
      }, 1000 / this.performanceConfig.maxFPS - deltaTime * 1000);
    }
  }

  /**
   * Update spiritual state based on scroll and time
   * @param {number} deltaTime - Time since last frame
   */
  updateSpiritualState(deltaTime) {
    // Spiritual energy based on scroll velocity
    this.spiritualState.spiritualEnergy = Math.min(
      1.0,
      Math.abs(this.scrollState.velocity) * 0.001 + this.spiritualState.spiritualEnergy * 0.95
    );

    // Ethical alignment based on smooth scrolling
    this.spiritualState.ethicalAlignment = this.scrollConfig.smoothScrolling ? 
      1.0 : 0.7;

    // Temporal flow based on performance
    this.spiritualState.temporalFlow = this.performance.fps > 50 ? 1.0 : 0.5;
  }

  /**
   * Update scroll-based animations
   * @param {number} deltaTime - Time since last frame
   */
  updateScrollAnimation(deltaTime) {
    // Smooth scroll interpolation
    if (this.scrollConfig.smoothScrolling) {
      this.scrollState.currentScroll += 
        (this.scrollState.targetScroll - this.scrollState.currentScroll) * 0.1;
      
      // Apply inertia
      this.scrollState.velocity *= this.scrollConfig.inertia;
      this.scrollState.currentScroll += this.scrollState.velocity * deltaTime;
    } else {
      this.scrollState.currentScroll = this.scrollState.targetScroll;
    }

    // Update dimensional layers based on scroll
    this.dimensionalLayers.forEach((layer, index) => {
      const depth = layer.userData.depth;
      const parallaxFactor = layer.userData.parallaxFactor;
      
      layer.position.y = -this.scrollState.currentScroll * 0.01 * parallaxFactor;
      
      // Spiritual oscillation based on scroll
      const oscillation = Math.sin(this.scrollState.currentScroll * 0.001 + index) * 0.1;
      layer.position.x = oscillation * parallaxFactor;
    });
  }

  /**
   * Update dimensional layers with spiritual effects
   * @param {number} deltaTime - Time since last frame
   */
  updateDimensionalLayers(deltaTime) {
    this.dimensionalLayers.forEach((layer, index) => {
      // Spiritual rotation based on layer and scroll
      const spiritualFactor = layer.userData.spiritualWeight;
      layer.rotation.x = Math.sin(Date.now() * 0.001 * spiritualFactor) * 0.02;
      layer.rotation.y = Math.cos(Date.now() * 0.001 * spiritualFactor) * 0.01;

      // Update particle systems
      layer.children.forEach(child => {
        if (child.isPoints) {
          child.rotation.y += deltaTime * 0.1 * spiritualFactor;
        }
      });
    });
  }

  /**
   * Update spiritual elements animation
   * @param {number} deltaTime - Time since last frame
   */
  updateSpiritualElements(deltaTime) {
    if (this.sacredGeometry) {
      this.sacredGeometry.rotation.x += deltaTime * this.sacredGeometry.userData.rotationSpeed;
      this.sacredGeometry.rotation.y += deltaTime * this.sacredGeometry.userData.rotationSpeed * 0.7;
      
      // Pulsate based on spiritual energy
      const scale = 1 + Math.sin(Date.now() * 0.002) * 0.1 * this.spiritualState.spiritualEnergy;
      this.sacredGeometry.scale.setScalar(scale);
    }

    if (this.energyVortex) {
      this.energyVortex.rotation.y += deltaTime * 0.5;
      this.energyVortex.rotation.z += deltaTime * 0.2;
    }
  }

  /**
   * Check WebGL support with fallback options
   * @returns {boolean} WebGL support status
   */
  checkWebGLSupport() {
    try {
      const canvas = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && 
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
    } catch (e) {
      return false;
    }
  }

  /**
   * Activate fallback mode for unsupported devices
   */
  activateFallbackMode() {
    console.warn('🔻 Activating Spiritual Fallback Mode');
    this.performanceConfig.fallbackMode = true;
    this.scrollConfig.smoothScrolling = false;
    
    // Create simple 2D fallback
    this.create2DFallback();
  }

  /**
   * Create 2D fallback for unsupported devices
   */
  create2DFallback() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.MeshBasicMaterial({ 
      color: 0x2E294E,
      transparent: true,
      opacity: 0.8
    });
    
    const mesh = new THREE.Mesh(geometry, material);
    this.scene.add(mesh);
  }

  /**
   * Get performance metrics for analytics
   * @returns {Object} Performance metrics
   */
  getPerformanceMetrics() {
    return {
      ...this.performance,
      spiritualState: this.spiritualState,
      dimensionalLayers: this.dimensionalLayers.size,
      fallbackMode: this.performanceConfig.fallbackMode
    };
  }

  /**
   * Update spiritual configuration dynamically
   * @param {Object} newConfig - New spiritual configuration
   */
  updateSpiritualConfig(newConfig) {
    this.spiritualConfig = { ...this.spiritualConfig, ...newConfig };
    
    // Update post-processing based on new config
    if (this.composer.passes[1]) {
      this.composer.passes[1].strength = this.spiritualConfig.spiritualBloomIntensity;
    }
  }

  /**
   * Clean up resources and prevent memory leaks
   */
  dispose() {
    if (this.performanceMonitor) {
      clearInterval(this.performanceMonitor);
    }

    // Dispose Three.js resources
    this.dimensionalLayers.forEach(layer => {
      layer.traverse(child => {
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
          if (Array.isArray(child.material)) {
            child.material.forEach(material => material.dispose());
          } else {
            child.material.dispose();
          }
        }
      });
    });

    if (this.renderer) {
      this.renderer.dispose();
      this.renderer.forceContextLoss();
    }

    // Remove event listeners
    window.removeEventListener('scroll', this.handleScroll);
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('wheel', this.handleWheel);
    window.removeEventListener('blur', this.throttleRendering);
    window.removeEventListener('focus', this.resumeRendering);
  }

  /**
   * Get renderer DOM element for mounting
   * @returns {HTMLElement} Renderer DOM element
   */
  getDOMElement() {
    return this.renderer.domElement;
  }

  /**
   * Set container for the renderer
   * @param {HTMLElement} container - Container element
   */
  setContainer(container) {
    if (this.renderer && container) {
      container.appendChild(this.renderer.domElement);
      this.handleResize(); // Ensure proper sizing
    }
  }
}

export default ScrollRenderer;