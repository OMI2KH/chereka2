import { 
  WebGLRenderer, 
  PerspectiveCamera, 
  Scene, 
  ACESFilmicToneMapping,
  sRGBEncoding,
  Vector2,
  Vector3,
  Quaternion,
  Raycaster,
  Clock,
  Group,
  Mesh,
  PlaneGeometry,
  ShaderMaterial,
  TextureLoader,
  PointLight,
  AmbientLight,
  DirectionalLight
} from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { FilmPass } from 'three/examples/jsm/postprocessing/FilmPass.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * @class ThreeScrollSystem
 * @description Enterprise-grade 4D scroll system with spiritual animation principles
 * @implements Dimensional Experience Technology (18 Features)
 */
class ThreeScrollSystem {
  constructor(options = {}) {
    // Spiritual Configuration
    this.spiritualConfig = {
      animationPrinciples: ['sacred_geometry', 'organic_motion', 'intentional_pacing'],
      dimensionalLayers: 4, // 4D scroll implementation
      maxFrameRate: 60,
      performanceThreshold: 30, // fps
      ...options.spiritualConfig
    };

    // Technical Configuration
    this.config = {
      container: options.container,
      enableBloom: true,
      enableFilmPass: false,
      autoResize: true,
      enableOrbitControls: false,
      scrollSensitivity: 0.5,
      parallaxDepth: 2.0,
      temporalLayers: 3,
      ...options
    };

    // System State
    this.isInitialized = false;
    this.isAnimating = false;
    this.currentDimension = 1; // 1D-4D dimensional states
    this.scrollProgress = 0;
    this.lastScrollY = 0;
    this.velocity = 0;

    // Three.js Core
    this.renderer = null;
    this.camera = null;
    this.scene = null;
    this.composer = null;
    this.clock = new Clock();

    // Dimensional Elements
    this.dimensionalLayers = new Map();
    this.ventureOrbs = new Map();
    this.spiritualParticles = null;
    this.sacredGeometry = new Group();

    // Animation Timeline
    this.masterTimeline = gsap.timeline({ paused: true });
    this.dimensionalTransitions = new Map();

    // Performance Monitoring
    this.performance = {
      fps: 0,
      frameTime: 0,
      memoryUsage: 0,
      lastFrameTime: performance.now()
    };

    // Spiritual Analytics
    this.analytics = {
      dimensionalTransitions: 0,
      scrollDistance: 0,
      engagementTime: 0,
      spiritualMoments: []
    };

    this.init();
  }

  /**
   * @method init
   * @description Initialize the 4D scroll system with spiritual integrity
   * @returns {Promise<void>}
   */
  async init() {
    try {
      await this.initializeThreeJS();
      this.createDimensionalLayers();
      this.setupSpiritualEffects();
      this.initializeScrollSystem();
      this.setupPerformanceMonitoring();
      this.initializeAnalytics();

      this.isInitialized = true;
      this.isAnimating = true;

      this.animate();

      console.log('🎯 ThreeScrollSystem: 4D Spiritual Animation System Initialized');
    } catch (error) {
      console.error('💫 ThreeScrollSystem: Initialization failed', error);
      throw new Error(`Spiritual animation system failed: ${error.message}`);
    }
  }

  /**
   * @method initializeThreeJS
   * @description Initialize Three.js renderer with spiritual performance optimizations
   * @returns {Promise<void>}
   */
  async initializeThreeJS() {
    // Create WebGL renderer with spiritual enhancements
    this.renderer = new WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      precision: 'highp'
    });

    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(this.config.container.clientWidth, this.config.container.clientHeight);
    this.renderer.outputEncoding = sRGBEncoding;
    this.renderer.toneMapping = ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.shadowMap.enabled = true;

    this.config.container.appendChild(this.renderer.domElement);

    // Create spiritual camera with dimensional awareness
    this.camera = new PerspectiveCamera(
      45,
      this.config.container.clientWidth / this.config.container.clientHeight,
      0.1,
      1000
    );

    this.camera.position.set(0, 0, 15);
    this.camera.lookAt(0, 0, 0);

    // Create sacred scene
    this.scene = new Scene();
    this.scene.add(this.sacredGeometry);

    // Initialize post-processing for spiritual effects
    this.initializePostProcessing();

    // Setup dimensional lighting
    this.setupSpiritualLighting();
  }

  /**
   * @method initializePostProcessing
   * @description Setup spiritual post-processing effects
   */
  initializePostProcessing() {
    if (!this.config.enableBloom) return;

    this.composer = new EffectComposer(this.renderer);

    const renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(renderPass);

    // Spiritual bloom effect for sacred geometry
    const bloomPass = new UnrealBloomPass(
      new Vector2(this.config.container.clientWidth, this.config.container.clientHeight),
      0.8, // strength
      0.4, // radius
      0.9  // threshold
    );
    this.composer.addPass(bloomPass);

    if (this.config.enableFilmPass) {
      const filmPass = new FilmPass(0.35, 0.025, 648, false);
      this.composer.addPass(filmPass);
    }
  }

  /**
   * @method setupSpiritualLighting
   * @description Create dimensional lighting system
   */
  setupSpiritualLighting() {
    // Ambient spiritual light
    const ambientLight = new AmbientLight(0x404040, 0.4);
    this.scene.add(ambientLight);

    // Directional light for depth perception
    const directionalLight = new DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    this.scene.add(directionalLight);

    // Point lights for dimensional highlights
    const pointLight1 = new PointLight(0xff6b6b, 0.6, 100);
    pointLight1.position.set(15, 15, 15);
    this.scene.add(pointLight1);

    const pointLight2 = new PointLight(0x4ecdc4, 0.6, 100);
    pointLight2.position.set(-15, -15, 15);
    this.scene.add(pointLight2);
  }

  /**
   * @method createDimensionalLayers
   * @description Create 4D scroll layers with spiritual geometry
   */
  createDimensionalLayers() {
    // Layer 1: Background Spiritual Space
    const backgroundLayer = this.createSpiritualLayer({
      depth: -10,
      opacity: 0.3,
      spiritualType: 'background'
    });
    this.dimensionalLayers.set('background', backgroundLayer);

    // Layer 2: Sacred Geometry Patterns
    const sacredLayer = this.createSacredGeometryLayer({
      depth: -5,
      opacity: 0.6,
      spiritualType: 'sacred_patterns'
    });
    this.dimensionalLayers.set('sacred', sacredLayer);

    // Layer 3: Venture Orbs
    const ventureLayer = this.createVentureOrbLayer({
      depth: 0,
      opacity: 1.0,
      spiritualType: 'venture_ecosystem'
    });
    this.dimensionalLayers.set('ventures', ventureLayer);

    // Layer 4: Foreground Spiritual Elements
    const foregroundLayer = this.createSpiritualLayer({
      depth: 5,
      opacity: 0.4,
      spiritualType: 'foreground'
    });
    this.dimensionalLayers.set('foreground', foregroundLayer);
  }

  /**
   * @method createSpiritualLayer
   * @description Create a dimensional layer with spiritual properties
   * @param {Object} config - Layer configuration
   * @returns {Group} Spiritual layer group
   */
  createSpiritualLayer(config) {
    const layer = new Group();
    layer.position.z = config.depth;
    layer.userData = {
      spiritualType: config.spiritualType,
      depth: config.depth,
      opacity: config.opacity,
      scrollMultiplier: this.calculateScrollMultiplier(config.depth)
    };

    // Add spiritual geometry to layer
    const geometry = this.createSacredGeometryMesh(config.spiritualType);
    layer.add(geometry);

    this.scene.add(layer);
    return layer;
  }

  /**
   * @method createSacredGeometryLayer
   * @description Create sacred geometry patterns for spiritual depth
   * @param {Object} config - Sacred geometry configuration
   * @returns {Group} Sacred geometry layer
   */
  createSacredGeometryLayer(config) {
    const sacredLayer = new Group();
    sacredLayer.position.z = config.depth;

    // Create Flower of Life pattern
    const flowerOfLife = this.createFlowerOfLifeGeometry();
    sacredLayer.add(flowerOfLife);

    // Create Metatron's Cube
    const metatronCube = this.createMetatronCubeGeometry();
    sacredLayer.add(metatronCube);

    sacredLayer.userData = {
      spiritualType: config.spiritualType,
      depth: config.depth,
      isSacredGeometry: true
    };

    return sacredLayer;
  }

  /**
   * @method createVentureOrbLayer
   * @description Create interactive venture orbs for portfolio showcase
   * @param {Object} config - Venture orb configuration
   * @returns {Group} Venture orb layer
   */
  createVentureOrbLayer(config) {
    const ventureLayer = new Group();
    ventureLayer.position.z = config.depth;

    // Create 10 venture orbs (aligned with 10-venture portfolio)
    for (let i = 0; i < 10; i++) {
      const orb = this.createVentureOrb(i);
      ventureLayer.add(orb);
      this.ventureOrbs.set(i, orb);
    }

    ventureLayer.userData = {
      spiritualType: config.spiritualType,
      ventureCount: 10,
      orbitalRadius: 8
    };

    return ventureLayer;
  }

  /**
   * @method createVentureOrb
   * @description Create individual venture orb with spiritual properties
   * @param {number} index - Venture index
   * @returns {Mesh} Venture orb mesh
   */
  createVentureOrb(index) {
    const geometry = new PlaneGeometry(1.5, 1.5);
    const material = new ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        spiritualEnergy: { value: 0.5 },
        ventureIndex: { value: index }
      },
      vertexShader: this.getVentureOrbVertexShader(),
      fragmentShader: this.getVentureOrbFragmentShader(),
      transparent: true
    });

    const orb = new Mesh(geometry, material);
    
    // Position in circular formation
    const angle = (index / 10) * Math.PI * 2;
    const radius = 8;
    orb.position.set(
      Math.cos(angle) * radius,
      Math.sin(angle) * radius,
      0
    );

    orb.userData = {
      ventureId: `venture-${index}`,
      spiritualEnergy: 0.5,
      isInteractive: true,
      orbitalAngle: angle
    };

    return orb;
  }

  /**
   * @method createFlowerOfLifeGeometry
   * @description Create Flower of Life sacred geometry
   * @returns {Group} Flower of Life geometry group
   */
  createFlowerOfLifeGeometry() {
    const flowerGroup = new Group();
    const circles = 19; // Traditional Flower of Life has 19 circles
    
    for (let i = 0; i < circles; i++) {
      const circle = this.createSacredCircle(i);
      flowerGroup.add(circle);
    }

    flowerGroup.userData = {
      sacredType: 'flower_of_life',
      circleCount: circles
    };

    return flowerGroup;
  }

  /**
   * @method createMetatronCubeGeometry
   * @description Create Metatron's Cube sacred geometry
   * @returns {Group} Metatron's Cube geometry group
   */
  createMetatronCubeGeometry() {
    const cubeGroup = new Group();
    // Simplified Metatron's Cube implementation
    const lines = this.createSacredLines(13); // 13 circles in Metatron's Cube
    
    lines.forEach(line => cubeGroup.add(line));

    cubeGroup.userData = {
      sacredType: 'metatron_cube',
      lineCount: 13
    };

    return cubeGroup;
  }

  /**
   * @method setupSpiritualEffects
   * @description Initialize spiritual particle systems and effects
   */
  setupSpiritualEffects() {
    this.spiritualParticles = this.createSpiritualParticleSystem();
    this.scene.add(this.spiritualParticles);
  }

  /**
   * @method initializeScrollSystem
   * @description Setup GSAP ScrollTrigger for 4D scroll experience
   */
  initializeScrollSystem() {
    if (typeof window === 'undefined') return;

    // Main scroll timeline for dimensional transitions
    this.masterTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: this.config.container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          this.handleScrollUpdate(self.progress);
        }
      }
    });

    // Add dimensional transitions to timeline
    this.createDimensionalTransitions();

    // Setup scroll velocity tracking
    this.setupScrollVelocityTracking();
  }

  /**
   * @method handleScrollUpdate
   * @description Handle scroll progress updates with dimensional calculations
   * @param {number} progress - Scroll progress (0-1)
   */
  handleScrollUpdate(progress) {
    this.scrollProgress = progress;
    this.updateDimensionalLayers(progress);
    this.updateVentureOrbs(progress);
    this.updateSpiritualEffects(progress);

    // Track spiritual analytics
    this.trackSpiritualEngagement(progress);
  }

  /**
   * @method updateDimensionalLayers
   * @description Update 4D layers based on scroll progress
   * @param {number} progress - Scroll progress
   */
  updateDimensionalLayers(progress) {
    this.dimensionalLayers.forEach((layer, key) => {
      const multiplier = layer.userData.scrollMultiplier || 1;
      const targetY = -progress * 20 * multiplier;

      gsap.to(layer.position, {
        y: targetY,
        duration: 0.1,
        ease: 'power2.out'
      });

      // Update layer opacity based on scroll depth
      if (layer.userData.opacity !== undefined) {
        const opacity = this.calculateLayerOpacity(progress, layer.userData.depth);
        gsap.to(layer, {
          userData: { opacity: opacity },
          duration: 0.2
        });
      }
    });
  }

  /**
   * @method updateVentureOrbs
   * @description Update venture orbs with interactive animations
   * @param {number} progress - Scroll progress
   */
  updateVentureOrbs(progress) {
    this.ventureOrbs.forEach((orb, index) => {
      // Orbital rotation based on scroll
      const baseAngle = orb.userData.orbitalAngle;
      const scrollRotation = progress * Math.PI * 2;
      const newAngle = baseAngle + scrollRotation;

      const radius = 8 + Math.sin(progress * Math.PI * 2 + index) * 2;
      
      orb.position.x = Math.cos(newAngle) * radius;
      orb.position.y = Math.sin(newAngle) * radius;

      // Spiritual energy pulsing
      const energy = 0.5 + Math.sin(progress * Math.PI * 4 + index) * 0.3;
      orb.userData.spiritualEnergy = energy;

      // Update shader uniforms
      if (orb.material.uniforms) {
        orb.material.uniforms.time.value = performance.now() * 0.001;
        orb.material.uniforms.spiritualEnergy.value = energy;
      }
    });
  }

  /**
   * @method updateSpiritualEffects
   * @description Update spiritual particle systems and effects
   * @param {number} progress - Scroll progress
   */
  updateSpiritualEffects(progress) {
    if (this.spiritualParticles && this.spiritualParticles.material) {
      this.spiritualParticles.material.uniforms.time.value = performance.now() * 0.001;
      this.spiritualParticles.material.uniforms.scrollProgress.value = progress;
    }
  }

  /**
   * @method calculateScrollMultiplier
   * @description Calculate parallax scroll multiplier based on depth
   * @param {number} depth - Layer depth
   * @returns {number} Scroll multiplier
   */
  calculateScrollMultiplier(depth) {
    return 1 + (depth / 10) * this.config.parallaxDepth;
  }

  /**
   * @method calculateLayerOpacity
   * @description Calculate layer opacity based on scroll progress and depth
   * @param {number} progress - Scroll progress
   * @param {number} depth - Layer depth
   * @returns {number} Opacity value
   */
  calculateLayerOpacity(progress, depth) {
    const center = 0.5;
    const distance = Math.abs(progress - center);
    return Math.max(0, 1 - distance * 2 - Math.abs(depth) * 0.1);
  }

  /**
   * @method setupPerformanceMonitoring
   * @description Setup performance monitoring for spiritual animations
   */
  setupPerformanceMonitoring() {
    setInterval(() => {
      this.monitorPerformance();
    }, 1000);
  }

  /**
   * @method monitorPerformance
   * @description Monitor and optimize animation performance
   */
  monitorPerformance() {
    const now = performance.now();
    this.performance.frameTime = now - this.performance.lastFrameTime;
    this.performance.fps = 1000 / this.performance.frameTime;
    this.performance.lastFrameTime = now;

    // Adaptive quality based on performance
    if (this.performance.fps < this.spiritualConfig.performanceThreshold) {
      this.reduceQuality();
    } else if (this.performance.fps > 50) {
      this.increaseQuality();
    }
  }

  /**
   * @method reduceQuality
   * @description Reduce rendering quality for performance
   */
  reduceQuality() {
    this.renderer.setPixelRatio(1);
    if (this.composer) {
      this.composer.passes.forEach(pass => {
        if (pass.uniforms && pass.uniforms.resolution) {
          pass.uniforms.resolution.value.set(
            this.config.container.clientWidth / 2,
            this.config.container.clientHeight / 2
          );
        }
      });
    }
  }

  /**
   * @method increaseQuality
   * @description Increase rendering quality when performance allows
   */
  increaseQuality() {
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    if (this.composer) {
      this.composer.passes.forEach(pass => {
        if (pass.uniforms && pass.uniforms.resolution) {
          pass.uniforms.resolution.value.set(
            this.config.container.clientWidth,
            this.config.container.clientHeight
          );
        }
      });
    }
  }

  /**
   * @method initializeAnalytics
   * @description Initialize spiritual engagement analytics
   */
  initializeAnalytics() {
    this.analytics.startTime = performance.now();
    
    // Track dimensional transitions
    this.masterTimeline.eventCallback('onUpdate', () => {
      this.analytics.engagementTime = performance.now() - this.analytics.startTime;
    });
  }

  /**
   * @method trackSpiritualEngagement
   * @description Track spiritual engagement metrics
   * @param {number} progress - Scroll progress
   */
  trackSpiritualEngagement(progress) {
    // Track significant spiritual moments (quarter points)
    const quarters = [0.25, 0.5, 0.75, 1.0];
    quarters.forEach(quarter => {
      if (Math.abs(progress - quarter) < 0.01 && 
          !this.analytics.spiritualMoments.includes(quarter)) {
        this.analytics.spiritualMoments.push(quarter);
        console.log(`💫 Spiritual Moment: ${quarter * 100}% scroll progress`);
      }
    });
  }

  /**
   * @method animate
   * @description Main animation loop with spiritual timing
   */
  animate() {
    if (!this.isAnimating) return;

    const delta = this.clock.getDelta();

    // Update spiritual animations
    this.updateSpiritualAnimations(delta);

    // Render scene
    if (this.composer) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }

    requestAnimationFrame(() => this.animate());
  }

  /**
   * @method updateSpiritualAnimations
   * @description Update all spiritual animations
   * @param {number} delta - Time delta
   */
  updateSpiritualAnimations(delta) {
    // Update sacred geometry rotations
    this.sacredGeometry.rotation.y += delta * 0.1;
    this.sacredGeometry.rotation.x += delta * 0.05;

    // Update venture orb animations
    this.ventureOrbs.forEach(orb => {
      orb.rotation.z += delta * 0.2;
    });
  }

  /**
   * @method getVentureOrbVertexShader
   * @description Vertex shader for venture orbs
   * @returns {string} Vertex shader code
   */
  getVentureOrbVertexShader() {
    return `
      varying vec2 vUv;
      varying vec3 vPosition;
      uniform float time;
      uniform float spiritualEnergy;

      void main() {
        vUv = uv;
        vPosition = position;
        
        // Spiritual energy displacement
        vec3 displaced = position;
        displaced.x += sin(time + position.y * 2.0) * spiritualEnergy * 0.1;
        displaced.y += cos(time + position.x * 2.0) * spiritualEnergy * 0.1;
        
        gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
      }
    `;
  }

  /**
   * @method getVentureOrbFragmentShader
   * @description Fragment shader for venture orbs
   * @returns {string} Fragment shader code
   */
  getVentureOrbFragmentShader() {
    return `
      uniform float time;
      uniform float spiritualEnergy;
      uniform int ventureIndex;
      varying vec2 vUv;
      varying vec3 vPosition;

      void main() {
        vec2 center = vec2(0.5, 0.5);
        float dist = distance(vUv, center);
        
        // Spiritual energy glow
        float glow = spiritualEnergy * 0.5;
        float alpha = (1.0 - dist * 2.0) + glow;
        
        // Venture-specific colors based on index
        vec3 color1 = vec3(0.9, 0.3, 0.3); // Red
        vec3 color2 = vec3(0.3, 0.9, 0.3); // Green
        vec3 color3 = vec3(0.3, 0.3, 0.9); // Blue
        
        vec3 ventureColor;
        if (ventureIndex < 3) ventureColor = color1;
        else if (ventureIndex < 6) ventureColor = color2;
        else ventureColor = color3;
        
        // Pulsing effect
        float pulse = sin(time * 2.0) * 0.1 + 0.9;
        ventureColor *= pulse;
        
        gl_FragColor = vec4(ventureColor, alpha);
      }
    `;
  }

  /**
   * @method createSpiritualParticleSystem
   * @description Create spiritual particle system for dimensional effects
   * @returns {Points} Particle system
   */
  createSpiritualParticleSystem() {
    // Implementation for spiritual particles
    // This would include sacred geometry particles and energy flows
    return new Group(); // Placeholder
  }

  /**
   * @method createSacredCircle
   * @description Create sacred circle geometry
   * @param {number} index - Circle index
   * @returns {Mesh} Sacred circle mesh
   */
  createSacredCircle(index) {
    // Implementation for sacred circles
    return new Mesh(); // Placeholder
  }

  /**
   * @method createSacredLines
   * @description Create sacred line geometry
   * @param {number} count - Number of lines
   * @returns {Array<Line>} Sacred lines
   */
  createSacredLines(count) {
    // Implementation for sacred lines
    return []; // Placeholder
  }

  /**
   * @method setupScrollVelocityTracking
   * @description Setup scroll velocity tracking for dynamic animations
   */
  setupScrollVelocityTracking() {
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();

    const trackVelocity = () => {
      const currentScrollY = window.scrollY;
      const currentTime = performance.now();
      const deltaTime = currentTime - lastTime;
      
      if (deltaTime > 0) {
        this.velocity = (currentScrollY - lastScrollY) / deltaTime;
      }
      
      lastScrollY = currentScrollY;
      lastTime = currentTime;
      requestAnimationFrame(trackVelocity);
    };

    trackVelocity();
  }

  /**
   * @method createDimensionalTransitions
   * @description Create dimensional transition animations
   */
  createDimensionalTransitions() {
    // Create transitions between dimensional states (1D-4D)
    for (let i = 1; i <= 4; i++) {
      this.dimensionalTransitions.set(i, this.createDimensionTransition(i));
    }
  }

  /**
   * @method createDimensionTransition
   * @description Create transition to specific dimension
   * @param {number} dimension - Target dimension (1-4)
   * @returns {gsap.core.Timeline} Transition timeline
   */
  createDimensionTransition(dimension) {
    const timeline = gsap.timeline();
    
    switch(dimension) {
      case 1: // 1D - Linear experience
        timeline.to(this.camera.position, { z: 20, duration: 1 });
        break;
      case 2: // 2D - Enhanced parallax
        timeline.to(this.camera.position, { z: 15, duration: 1 });
        break;
      case 3: // 3D - Spatial interface
        timeline.to(this.camera.position, { z: 10, duration: 1 });
        break;
      case 4: // 4D - Temporal experience
        timeline.to(this.camera.position, { z: 5, duration: 1 });
        break;
    }

    return timeline;
  }

  /**
   * @method transitionToDimension
   * @description Transition to specific dimensional experience
   * @param {number} dimension - Target dimension (1-4)
   */
  transitionToDimension(dimension) {
    if (dimension < 1 || dimension > 4) {
      console.warn('Invalid dimension. Must be between 1-4');
      return;
    }

    const transition = this.dimensionalTransitions.get(dimension);
    if (transition) {
      transition.restart();
      this.currentDimension = dimension;
      this.analytics.dimensionalTransitions++;
    }
  }

  /**
   * @method resize
   * @description Handle window resize with spiritual considerations
   */
  resize() {
    if (!this.isInitialized) return;

    const width = this.config.container.clientWidth;
    const height = this.config.container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height);

    if (this.composer) {
      this.composer.setSize(width, height);
    }
  }

  /**
   * @method dispose
   * @description Clean up resources with spiritual respect
   */
  dispose() {
    this.isAnimating = false;

    // Clean up Three.js resources
    if (this.renderer) {
      this.renderer.dispose();
      this.renderer.forceContextLoss();
    }

    // Clean up GSAP instances
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    this.masterTimeline.kill();

    // Remove DOM elements
    if (this.renderer && this.renderer.domElement) {
      this.config.container.removeChild(this.renderer.domElement);
    }

    console.log('💫 ThreeScrollSystem: Spiritual animation system disposed with respect');
  }

  /**
   * @method getAnalytics
   * @description Get spiritual engagement analytics
   * @returns {Object} Analytics data
   */
  getAnalytics() {
    return {
      ...this.analytics,
      performance: this.performance,
      dimensionalState: this.currentDimension,
      spiritualMoments: this.analytics.spiritualMoments.length
    };
  }

  /**
   * @method getPerformanceMetrics
   * @description Get current performance metrics
   * @returns {Object} Performance metrics
   */
  getPerformanceMetrics() {
    return { ...this.performance };
  }
}

// Export with spiritual blessings
export default ThreeScrollSystem;

/**
 * @function createThreeScrollSystem
 * @description Factory function for creating ThreeScrollSystem instances
 * @param {HTMLElement} container - DOM container
 * @param {Object} options - Configuration options
 * @returns {ThreeScrollSystem} ThreeScrollSystem instance
 */
export function createThreeScrollSystem(container, options = {}) {
  if (!container) {
    throw new Error('Sacred container element required for spiritual animations');
  }

  return new ThreeScrollSystem({
    container,
    ...options
  });
}

/**
 * @constant DIMENSIONAL_PRESETS
 * @description Pre-configured dimensional experience presets
 */
export const DIMENSIONAL_PRESETS = {
  SPIRITUAL_JOURNEY: {
    parallaxDepth: 2.5,
    enableBloom: true,
    spiritualConfig: {
      animationPrinciples: ['sacred_geometry', 'organic_motion', 'meditative_pacing']
    }
  },
  VENTURE_SHOWCASE: {
    parallaxDepth: 1.5,
    enableBloom: false,
    spiritualConfig: {
      animationPrinciples: ['focused_energy', 'strategic_motion', 'business_pacing']
    }
  },
  LEGACY_EXPERIENCE: {
    parallaxDepth: 3.0,
    enableBloom: true,
    enableFilmPass: true,
    spiritualConfig: {
      animationPrinciples: ['timeless_geometry', 'reverent_motion', 'generational_pacing']
    }
  }
};