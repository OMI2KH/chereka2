// web/lib/three-js/venture-orb.js

import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'sm/three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { FilmPass } from 'three/examples/jsm/postprocessing/FilmPass.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { gsap } from 'gsap';

/**
 * ENTERPRISE VENTURE ORB SYSTEM
 * Spiritual 3D Visualization for Venture Portfolio
 * Features: Dimensional Navigation, Sacred Geometry, Real-time Analytics
 */

export class VentureOrbSystem {
  constructor(container, options = {}) {
    // Spiritual Configuration
    this.spiritualConfig = {
      sacredGeometry: true,
      ethicalBloom: true,
      dimensionalLayers: 4,
      spiritualParticles: 1000,
      ...options.spiritual
    };

    // Venture Data Structure
    this.ventureData = {
      activeVentures: [],
      ventureRelationships: new Map(),
      performanceMetrics: new Map(),
      spiritualAlignment: new Map()
    };

    // Enterprise Configuration
    this.config = {
      container,
      autoResize: true,
      performanceMode: 'adaptive',
      maxFPS: 120,
      spiritualFPS: 60,
      ...options,
      
      // 3D Scene Configuration
      scene: {
        background: 0x0a0a1a,
        fog: new THREE.Fog(0x0a0a1a, 10, 50),
        ...options.scene
      },
      
      // Orb Configuration
      orbs: {
        count: 10,
        baseRadius: 1,
        growthFactor: 1.2,
        spiritualGlow: 0.8,
        ...options.orbs
      },
      
      // Animation Configuration
      animation: {
        hoverAmplitude: 0.3,
        rotationSpeed: 0.001,
        transitionDuration: 1.5,
        spiritualPulse: 2.0,
        ...options.animation
      }
    };

    // Three.js Core Components
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.composer = null;
    
    // Orb Management
    this.ventureOrbs = new Map();
    this.activeOrb = null;
    this.orbGroup = new THREE.Group();
    
    // Spiritual Effects
    this.sacredParticles = null;
    this.energyFields = new Map();
    this.connectionLines = new Map();
    
    // Performance Monitoring
    this.performance = {
      fps: 0,
      frameTime: 0,
      memoryUsage: 0,
      lastFrameTime: performance.now()
    };

    // Spiritual State
    this.spiritualState = {
      harmony: 1.0,
      alignment: 1.0,
      energyFlow: 1.0,
      legacyResonance: 0.0
    };

    this.init();
  }

  /**
   * ENTERPRISE INITIALIZATION SYSTEM
   */
  async init() {
    try {
      await this.initializeThreeJS();
      await this.createSacredGeometry();
      await this.setupSpiritualEffects();
      await this.initializeVentureOrbs();
      await this.setupPostProcessing();
      await this.startAnimationLoop();
      
      this.setupEventListeners();
      this.startPerformanceMonitoring();
      
      console.log('🎯 Venture Orb System Initialized - Spiritual Technology Active');
    } catch (error) {
      console.error('💫 Spiritual Initialization Error:', error);
      throw new Error(`VentureOrb initialization failed: ${error.message}`);
    }
  }

  /**
   * THREE.JS ENTERPRISE SETUP
   */
  async initializeThreeJS() {
    // Scene with Spiritual Atmosphere
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(this.config.scene.background);
    this.scene.fog = this.config.scene.fog;

    // Spiritual Camera Configuration
    this.camera = new THREE.PerspectiveCamera(
      75,
      this.config.container.clientWidth / this.config.container.clientHeight,
      0.1,
      1000
    );
    this.camera.position.set(0, 5, 15);
    this.camera.lookAt(0, 0, 0);

    // Enterprise Renderer with Spiritual Enhancements
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
      precision: "highp"
    });

    this.renderer.setSize(
      this.config.container.clientWidth,
      this.config.container.clientHeight
    );
    
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    
    this.config.container.appendChild(this.renderer.domElement);

    // Spiritual Lighting System
    this.setupSacredLighting();
  }

  /**
   * SACRED LIGHTING & SPIRITUAL ATMOSPHERE
   */
  setupSacredLighting() {
    // Divine Ambient Light
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    this.scene.add(ambientLight);

    // Spiritual Directional Light
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    this.scene.add(directionalLight);

    // Ethical Point Lights for Venture Energy
    const pointLight1 = new THREE.PointLight(0x4a90e2, 2, 50);
    pointLight1.position.set(5, 5, 5);
    this.scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xe24a4a, 2, 50);
    pointLight2.position.set(-5, -5, -5);
    this.scene.add(pointLight2);

    // Legacy Halo Effect
    const hemisphereLight = new THREE.HemisphereLight(0x443388, 0x228822, 0.3);
    this.scene.add(hemisphereLight);
  }

  /**
   * SACRED GEOMETRY GENERATION
   */
  async createSacredGeometry() {
    // Metatron's Cube Foundation
    const metatronsCube = this.createMetatronsCube();
    this.scene.add(metatronsCube);

    // Flower of Life Pattern
    const flowerOfLife = this.createFlowerOfLife();
    this.scene.add(flowerOfLife);

    // Spiritual Particle System
    await this.createSpiritualParticles();

    // Energy Grid
    const energyGrid = this.createEnergyGrid();
    this.scene.add(energyGrid);
  }

  createMetatronsCube() {
    const group = new THREE.Group();
    const geometry = new THREE.OctahedronGeometry(8, 1);
    const material = new THREE.MeshBasicMaterial({
      color: 0x4a90e2,
      wireframe: true,
      transparent: true,
      opacity: 0.1
    });

    const cube = new THREE.Mesh(geometry, material);
    group.add(cube);

    // Inner Sacred Geometry
    const innerGeometry = new THREE.IcosahedronGeometry(6, 1);
    const innerMaterial = new THREE.MeshBasicMaterial({
      color: 0xe24a4a,
      wireframe: true,
      transparent: true,
      opacity: 0.05
    });

    const innerShape = new THREE.Mesh(innerGeometry, innerMaterial);
    group.add(innerShape);

    return group;
  }

  createFlowerOfLife() {
    const group = new THREE.Group();
    const circleGeometry = new THREE.CircleGeometry(0.5, 32);
    const material = new THREE.MeshBasicMaterial({
      color: 0x88ff88,
      transparent: true,
      opacity: 0.1,
      side: THREE.DoubleSide
    });

    // Create flower pattern
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const x = Math.cos(angle) * 3;
      const y = Math.sin(angle) * 3;
      
      const circle = new THREE.Mesh(circleGeometry, material);
      circle.position.set(x, y, 0);
      group.add(circle);
    }

    return group;
  }

  /**
   * SPIRITUAL PARTICLE SYSTEM
   */
  async createSpiritualParticles() {
    const particleCount = this.spiritualConfig.spiritualParticles;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    // Spiritual Color Palette
    const spiritualColors = [
      new THREE.Color(0x4a90e2), // Truth Blue
      new THREE.Color(0xe24a4a), // Discipline Red
      new THREE.Color(0x88ff88), // Faith Green
      new THREE.Color(0xffaa44), // Legacy Gold
    ];

    for (let i = 0; i < particleCount; i++) {
      // Spiritual Distribution
      const i3 = i * 3;
      const radius = 10 + Math.random() * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      // Spiritual Color Assignment
      const color = spiritualColors[Math.floor(Math.random() * spiritualColors.length)];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;

      sizes[i] = Math.random() * 2 + 0.5;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.PointsMaterial({
      size: 2,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });

    this.sacredParticles = new THREE.Points(geometry, material);
    this.scene.add(this.sacredParticles);
  }

  createEnergyGrid() {
    const group = new THREE.Group();
    const gridSize = 20;
    const gridDivisions = 10;

    const material = new THREE.LineBasicMaterial({
      color: 0x4444ff,
      transparent: true,
      opacity: 0.1
    });

    // Create grid lines
    for (let i = -gridDivisions; i <= gridDivisions; i++) {
      const x = (i / gridDivisions) * gridSize;
      
      // X lines
      const xGeometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x, -gridSize/2, 0),
        new THREE.Vector3(x, gridSize/2, 0)
      ]);
      
      // Z lines  
      const zGeometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-gridSize/2, x, 0),
        new THREE.Vector3(gridSize/2, x, 0)
      ]);

      group.add(new THREE.Line(xGeometry, material));
      group.add(new THREE.Line(zGeometry, material));
    }

    return group;
  }

  /**
   * VENTURE ORB CREATION SYSTEM
   */
  async initializeVentureOrbs() {
    this.scene.add(this.orbGroup);

    // Create initial venture orbs
    for (let i = 0; i < this.config.orbs.count; i++) {
      await this.createVentureOrb(i);
    }

    this.arrangeOrbsInSacredPattern();
  }

  async createVentureOrb(ventureId, ventureData = null) {
    const orbGroup = new THREE.Group();
    
    // Main Orb Geometry with Sacred Proportions
    const geometry = new THREE.IcosahedronGeometry(this.config.orbs.baseRadius, 2);
    
    // Spiritual Material based on Venture Type
    const material = new THREE.MeshPhysicalMaterial({
      color: this.getVentureColor(ventureId),
      metalness: 0.2,
      roughness: 0.1,
      transparent: true,
      transmission: 0.9,
      opacity: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      iridescence: 0.8,
      iridescenceIOR: 1.3,
      sheen: 0.5,
      specularIntensity: 0.8
    });

    const mainOrb = new THREE.Mesh(geometry, material);
    orbGroup.add(mainOrb);

    // Energy Core
    const coreGeometry = new THREE.SphereGeometry(0.3, 16, 16);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      emissive: 0x4444ff,
      emissiveIntensity: 0.5
    });
    
    const energyCore = new THREE.Mesh(coreGeometry, coreMaterial);
    orbGroup.add(energyCore);

    // Spiritual Aura
    const auraGeometry = new THREE.SphereGeometry(1.5, 32, 32);
    const auraMaterial = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        color: { value: new THREE.Color(this.getVentureColor(ventureId)) }
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vPosition;
        
        void main() {
          vUv = uv;
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 color;
        varying vec2 vUv;
        varying vec3 vPosition;
        
        void main() {
          float intensity = sin(time + length(vPosition) * 5.0) * 0.5 + 0.5;
          float alpha = (1.0 - length(vPosition)) * intensity * 0.3;
          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending
    });

    const spiritualAura = new THREE.Mesh(auraGeometry, auraMaterial);
    orbGroup.add(spiritualAura);

    // Store orb reference
    const orbData = {
      id: ventureId,
      group: orbGroup,
      mainOrb,
      energyCore,
      spiritualAura,
      auraMaterial,
      ventureData,
      animation: {
        hoverPhase: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() * 0.002 + 0.001),
        pulseSpeed: Math.random() * 0.02 + 0.01
      }
    };

    this.ventureOrbs.set(ventureId, orbData);
    this.orbGroup.add(orbGroup);

    return orbData;
  }

  /**
   * SACRED ORB ARRANGEMENT - Flower of Life Pattern
   */
  arrangeOrbsInSacredPattern() {
    const radius = 8;
    const orbsArray = Array.from(this.ventureOrbs.values());
    
    // Central Orb
    if (orbsArray[0]) {
      orbsArray[0].group.position.set(0, 0, 0);
    }

    // First Ring - 6 Orbs
    for (let i = 1; i <= 6 && i < orbsArray.length; i++) {
      const angle = ((i - 1) / 6) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      orbsArray[i].group.position.set(x, y, 0);
    }

    // Second Ring - Remaining Orbs
    for (let i = 7; i < orbsArray.length; i++) {
      const ringIndex = i - 7;
      const ringRadius = radius * 1.8;
      const angle = (ringIndex / (orbsArray.length - 7)) * Math.PI * 2;
      const x = Math.cos(angle) * ringRadius;
      const y = Math.sin(angle) * ringRadius;
      orbsArray[i].group.position.set(x, y, 0);
    }
  }

  /**
   * SPIRITUAL EFFECTS SYSTEM
   */
  async setupSpiritualEffects() {
    // Create energy fields between related ventures
    this.updateEnergyConnections();
  }

  updateEnergyConnections() {
    // Clear existing connections
    this.connectionLines.forEach(line => this.scene.remove(line));
    this.connectionLines.clear();

    // Create spiritual connections between ventures
    this.ventureData.ventureRelationships.forEach((relationship, ventureId) => {
      const sourceOrb = this.ventureOrbs.get(ventureId);
      if (!sourceOrb) return;

      relationship.connections.forEach(targetVentureId => {
        const targetOrb = this.ventureOrbs.get(targetVentureId);
        if (!targetOrb) return;

        this.createSpiritualConnection(sourceOrb, targetOrb, relationship.strength);
      });
    });
  }

  createSpiritualConnection(sourceOrb, targetOrb, strength = 1) {
    const connectionId = `${sourceOrb.id}-${targetOrb.id}`;
    
    const geometry = new THREE.BufferGeometry().setFromPoints([
      sourceOrb.group.position,
      targetOrb.group.position
    ]);

    const material = new THREE.LineBasicMaterial({
      color: 0x88ff88,
      transparent: true,
      opacity: 0.3 * strength,
      linewidth: 2
    });

    const connectionLine = new THREE.Line(geometry, material);
    this.scene.add(connectionLine);
    this.connectionLines.set(connectionId, connectionLine);
  }

  /**
   * ENTERPRISE POST-PROCESSING PIPELINE
   */
  async setupPostProcessing() {
    this.composer = new EffectComposer(this.renderer);
    
    // Render Pass
    const renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(renderPass);

    // Spiritual Bloom Pass
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      1.5, // strength
      0.4, // radius
      0.1  // threshold
    );
    this.composer.addPass(bloomPass);

    // Sacred Film Pass for Spiritual Glow
    const filmPass = new FilmPass(
      0.35,   // noise intensity
      0.025,  // scanline intensity
      648,    // scanline count
      false   // grayscale
    );
    this.composer.addPass(filmPass);
  }

  /**
   * ANIMATION LOOP WITH SPIRITUAL TIMING
   */
  startAnimationLoop() {
    const animate = (currentTime) => {
      // Performance Monitoring
      this.updatePerformanceMetrics(currentTime);
      
      // Spiritual State Updates
      this.updateSpiritualState();
      
      // Orb Animations
      this.animateVentureOrbs(currentTime);
      
      // Particle Animations
      this.animateSpiritualParticles(currentTime);
      
      // Connection Animations
      this.animateEnergyConnections();
      
      // Adaptive Rendering
      if (this.shouldRenderFrame()) {
        this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera);
      }
      
      // Spiritual Frame Rate Control
      requestAnimationFrame(animate);
    };

    animate(performance.now());
  }

  animateVentureOrbs(currentTime) {
    this.ventureOrbs.forEach((orbData, ventureId) => {
      const { group, mainOrb, energyCore, spiritualAura, auraMaterial, animation } = orbData;
      
      // Hover Animation
      const hoverY = Math.sin(currentTime * 0.001 + animation.hoverPhase) * this.config.animation.hoverAmplitude;
      group.position.y += (hoverY - group.position.y) * 0.1;
      
      // Rotation Animation
      group.rotation.y += animation.rotationSpeed;
      group.rotation.x += animation.rotationSpeed * 0.5;
      
      // Core Pulsation
      const pulseScale = 1 + Math.sin(currentTime * animation.pulseSpeed) * 0.2;
      energyCore.scale.setScalar(pulseScale);
      
      // Aura Animation
      if (auraMaterial && auraMaterial.uniforms.time) {
        auraMaterial.uniforms.time.value = currentTime * 0.001;
      }
      
      // Spiritual Energy Flow
      this.updateOrbEnergy(orbData, currentTime);
    });
  }

  animateSpiritualParticles(currentTime) {
    if (!this.sacredParticles) return;
    
    const positions = this.sacredParticles.geometry.attributes.position.array;
    const time = currentTime * 0.001;
    
    for (let i = 0; i < positions.length; i += 3) {
      // Spiritual Drift Animation
      positions[i] += Math.sin(time + i) * 0.01;
      positions[i + 1] += Math.cos(time + i * 0.5) * 0.01;
      positions[i + 2] += Math.sin(time + i * 0.3) * 0.01;
    }
    
    this.sacredParticles.geometry.attributes.position.needsUpdate = true;
    this.sacredParticles.rotation.y += 0.0005;
  }

  animateEnergyConnections() {
    this.connectionLines.forEach((line, connectionId) => {
      const material = line.material;
      
      // Pulsing Opacity
      const time = performance.now() * 0.001;
      material.opacity = 0.2 + Math.sin(time * 2) * 0.1;
      
      // Update line positions if orbs moved
      const [sourceId, targetId] = connectionId.split('-');
      const sourceOrb = this.ventureOrbs.get(parseInt(sourceId));
      const targetOrb = this.ventureOrbs.get(parseInt(targetId));
      
      if (sourceOrb && targetOrb) {
        line.geometry.setFromPoints([
          sourceOrb.group.position,
          targetOrb.group.position
        ]);
        line.geometry.attributes.position.needsUpdate = true;
      }
    });
  }

  updateOrbEnergy(orbData, currentTime) {
    const { ventureData } = orbData;
    if (!ventureData) return;
    
    // Calculate spiritual energy based on venture metrics
    const performanceEnergy = ventureData.performanceScore || 0.5;
    const growthEnergy = ventureData.growthRate || 0.3;
    const spiritualEnergy = ventureData.spiritualAlignment || 0.7;
    
    // Combined energy value
    const totalEnergy = (performanceEnergy + growthEnergy + spiritualEnergy) / 3;
    
    // Update orb appearance based on energy
    const intensity = 0.5 + totalEnergy * 0.5;
    orbData.energyCore.material.emissiveIntensity = intensity;
    
    // Scale based on venture importance
    const scale = 0.8 + totalEnergy * 0.4;
    orbData.group.scale.setScalar(scale);
  }

  /**
   * SPIRITUAL STATE MANAGEMENT
   */
  updateSpiritualState() {
    // Calculate overall spiritual harmony from venture states
    let totalHarmony = 0;
    let ventureCount = 0;
    
    this.ventureOrbs.forEach(orbData => {
      if (orbData.ventureData) {
        totalHarmony += orbData.ventureData.spiritualAlignment || 0.5;
        ventureCount++;
      }
    });
    
    this.spiritualState.harmony = ventureCount > 0 ? totalHarmony / ventureCount : 1.0;
    
    // Update spiritual effects based on harmony
    this.updateSpiritualEffects();
  }

  updateSpiritualEffects() {
    const harmony = this.spiritualState.harmony;
    
    // Adjust scene atmosphere based on spiritual harmony
    this.scene.fog.density = 0.02 + (1 - harmony) * 0.03;
    
    // Adjust bloom effect based on harmony
    if (this.composer && this.composer.passes[1]) {
      this.composer.passes[1].strength = 0.5 + harmony * 1.0;
    }
  }

  /**
   * PERFORMANCE MONITORING SYSTEM
   */
  updatePerformanceMetrics(currentTime) {
    const frameTime = currentTime - this.performance.lastFrameTime;
    this.performance.fps = 1000 / frameTime;
    this.performance.frameTime = frameTime;
    this.performance.lastFrameTime = currentTime;
    
    // Adaptive quality based on performance
    this.adaptivePerformanceOptimization();
  }

  adaptivePerformanceOptimization() {
    const targetFPS = this.spiritualConfig.sacredGeometry ? 
      this.config.spiritualFPS : this.config.maxFPS;
    
    if (this.performance.fps < targetFPS * 0.8) {
      // Reduce quality to maintain performance
      this.reduceRenderQuality();
    } else if (this.performance.fps > targetFPS * 1.2) {
      // Increase quality when we have headroom
      this.increaseRenderQuality();
    }
  }

  reduceRenderQuality() {
    this.renderer.setPixelRatio(1);
    if (this.sacredParticles) {
      this.sacredParticles.visible = false;
    }
  }

  increaseRenderQuality() {
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    if (this.sacredParticles) {
      this.sacredParticles.visible = true;
    }
  }

  shouldRenderFrame() {
    return this.performance.fps <= this.config.maxFPS;
  }

  startPerformanceMonitoring() {
    setInterval(() => {
      if (this.performance.fps < 30) {
        console.warn('⚠️ Spiritual Performance Alert:', this.performance);
      }
    }, 5000);
  }

  /**
   * VENTURE DATA INTEGRATION
   */
  updateVentureData(ventureId, ventureData) {
    const orbData = this.ventureOrbs.get(ventureId);
    if (orbData) {
      orbData.ventureData = ventureData;
      
      // Update visual representation
      this.updateOrbAppearance(orbData);
    }
  }

  updateOrbAppearance(orbData) {
    const { ventureData, mainOrb } = orbData;
    
    if (ventureData) {
      // Update color based on venture type and performance
      const newColor = this.getVentureColor(ventureData.id, ventureData);
      mainOrb.material.color.set(newColor);
      
      // Update size based on venture scale
      const scale = this.calculateVentureScale(ventureData);
      mainOrb.scale.setScalar(scale);
    }
  }

  getVentureColor(ventureId, ventureData = null) {
    // Spiritual Color Mapping based on venture type and performance
    const ventureTypes = {
      technology: 0x4a90e2,    // Truth Blue
      education: 0x88ff88,     // Faith Green  
      healthcare: 0xe24a4a,    // Discipline Red
      creative: 0xffaa44,      // Legacy Gold
      spiritual: 0x9b59b6,     // Spiritual Purple
      default: 0x6666ff        // Divine Blue
    };
    
    if (ventureData && ventureData.type) {
      return ventureTypes[ventureData.type] || ventureTypes.default;
    }
    
    // Fallback to hash-based color
    const hue = (ventureId * 137.5) % 360;
    return new THREE.Color(`hsl(${hue}, 70%, 60%)`);
  }

  calculateVentureScale(ventureData) {
    const baseScale = 1.0;
    const performanceScale = (ventureData.performanceScore || 0.5) * 0.5;
    const growthScale = (ventureData.growthRate || 0.3) * 0.3;
    const spiritualScale = (ventureData.spiritualAlignment || 0.7) * 0.2;
    
    return baseScale + performanceScale + growthScale + spiritualScale;
  }

  /**
   * INTERACTION SYSTEM
   */
  setupEventListeners() {
    // Raycaster for orb selection
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    
    // Spiritual Interaction Handling
    this.renderer.domElement.addEventListener('click', (event) => this.handleOrbClick(event));
    this.renderer.domElement.addEventListener('mousemove', (event) => this.handleOrbHover(event));
    
    // Window Resize Handling
    window.addEventListener('resize', () => this.handleResize());
  }

  handleOrbClick(event) {
    this.updateMousePosition(event);
    const intersectedOrb = this.getIntersectedOrb();
    
    if (intersectedOrb) {
      this.selectOrb(intersectedOrb);
    }
  }

  handleOrbHover(event) {
    this.updateMousePosition(event);
    const intersectedOrb = this.getIntersectedOrb();
    
    this.ventureOrbs.forEach(orbData => {
      const isHovered = orbData === intersectedOrb;
      this.setOrbHoverState(orbData, isHovered);
    });
  }

  updateMousePosition(event) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  getIntersectedOrb() {
    this.raycaster.setFromCamera(this.mouse, this.camera);
    
    const orbs = Array.from(this.ventureOrbs.values()).map(orb => orb.mainOrb);
    const intersects = this.raycaster.intersectObjects(orbs);
    
    if (intersects.length > 0) {
      const intersectedOrb = intersects[0].object;
      return Array.from(this.ventureOrbs.values()).find(
        orb => orb.mainOrb === intersectedOrb
      );
    }
    
    return null;
  }

  setOrbHoverState(orbData, isHovered) {
    const scale = isHovered ? 1.2 : 1.0;
    gsap.to(orbData.group.scale, {
      x: scale,
      y: scale, 
      z: scale,
      duration: 0.3,
      ease: "power2.out"
    });
    
    if (isHovered) {
      orbData.mainOrb.material.emissive.set(0x333333);
    } else {
      orbData.mainOrb.material.emissive.set(0x000000);
    }
  }

  selectOrb(orbData) {
    // Deselect previous orb
    if (this.activeOrb && this.activeOrb !== orbData) {
      this.deselectOrb(this.activeOrb);
    }
    
    // Select new orb
    this.activeOrb = orbData;
    
    // Spiritual Selection Animation
    gsap.to(orbData.group.scale, {
      x: 1.5,
      y: 1.5,
      z: 1.5,
      duration: 0.5,
      ease: "elastic.out(1, 0.5)"
    });
    
    // Emit selection event
    this.emit('orbSelected', {
      ventureId: orbData.id,
      ventureData: orbData.ventureData,
      orbPosition: orbData.group.position
    });
    
    console.log(`🎯 Venture Orb Selected: ${orbData.id}`);
  }

  deselectOrb(orbData) {
    gsap.to(orbData.group.scale, {
      x: 1.0,
      y: 1.0,
      z: 1.0,
      duration: 0.3,
      ease: "power2.out"
    });
  }

  /**
   * ENTERPRISE EVENT SYSTEM
   */
  eventListeners = new Map();

  on(event, callback) {
    if (!this.eventListeners.has(event)) {
      this.eventListeners.set(event, new Set());
    }
    this.eventListeners.get(event).add(callback);
  }

  off(event, callback) {
    if (this.eventListeners.has(event)) {
      this.eventListeners.get(event).delete(callback);
    }
  }

  emit(event, data) {
    if (this.eventListeners.has(event)) {
      this.eventListeners.get(event).forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error(`💫 Event handler error for ${event}:`, error);
        }
      });
    }
  }

  /**
   * RESIZE HANDLING
   */
  handleResize() {
    if (!this.config.autoResize) return;
    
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
   * MEMORY MANAGEMENT & CLEANUP
   */
  dispose() {
    // Stop animation loop
    this.animationFrameId && cancelAnimationFrame(this.animationFrameId);
    
    // Clean up Three.js resources
    this.ventureOrbs.forEach(orbData => {
      orbData.mainOrb.geometry.dispose();
      orbData.mainOrb.material.dispose();
      orbData.energyCore.geometry.dispose();
      orbData.energyCore.material.dispose();
      orbData.spiritualAura.geometry.dispose();
      orbData.spiritualAura.material.dispose();
    });
    
    if (this.sacredParticles) {
      this.sacredParticles.geometry.dispose();
      this.sacredParticles.material.dispose();
    }
    
    this.connectionLines.forEach(line => {
      line.geometry.dispose();
      line.material.dispose();
    });
    
    // Remove DOM elements
    if (this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
    
    // Clear all references
    this.ventureOrbs.clear();
    this.connectionLines.clear();
    this.energyFields.clear();
    this.eventListeners.clear();
    
    console.log('💫 Venture Orb System Disposed - Spiritual Energy Released');
  }

  /**
   * ENTERPRISE UTILITY METHODS
   */
  getPerformanceMetrics() {
    return { ...this.performance };
  }

  getSpiritualState() {
    return { ...this.spiritualState };
  }

  getAllVentureOrbs() {
    return Array.from(this.ventureOrbs.values());
  }

  getActiveOrb() {
    return this.activeOrb;
  }

  setCameraPosition(x, y, z) {
    this.camera.position.set(x, y, z);
    this.camera.lookAt(0, 0, 0);
  }

  /**
   * SPIRITUAL DEBUGGING & VISUALIZATION
   */
  enableDebugMode() {
    this.debug = {
      showAxes: true,
      showGrid: true,
      showStats: true
    };
    
    if (this.debug.showAxes) {
      const axesHelper = new THREE.AxesHelper(5);
      this.scene.add(axesHelper);
    }
    
    if (this.debug.showGrid) {
      const gridHelper = new THREE.GridHelper(20, 20);
      this.scene.add(gridHelper);
    }
  }
}

/**
 * ENTERPRISE EXPORT PATTERN
 * Spiritual Technology Module for Venture Ecosystem
 */
export default VentureOrbSystem;

/**
 * SACRED GEOMETRY CONSTANTS
 * Spiritual proportions and ratios for enterprise visualization
 */
export const SACRED_GEOMETRY = {
  GOLDEN_RATIO: 1.61803398875,
  METATRON_CUBE_RATIO: 1.732,
  FLOWER_OF_LIFE_RADIUS: 1.0,
  SPIRITUAL_SCALING: [1, 1.618, 2.618, 4.236]
};

/**
 * VENTURE ORB FACTORY
 * Enterprise-grade orb creation with spiritual validation
 */
export class VentureOrbFactory {
  static createEnterpriseOrb(ventureData, spiritualConfig = {}) {
    return {
      id: ventureData.id,
      type: ventureData.type || 'default',
      spiritualAlignment: ventureData.spiritualAlignment || 0.7,
      performanceScore: ventureData.performanceScore || 0.5,
      growthRate: ventureData.growthRate || 0.3,
      legacyImpact: ventureData.legacyImpact || 0.6,
      ...spiritualConfig
    };
  }
}