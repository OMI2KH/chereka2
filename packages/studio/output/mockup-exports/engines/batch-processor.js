// studio/output/mockup-exports/engines/batch-processor.js

const { EventEmitter } = require('events');
const { createHash } = require('crypto');
const fs = require('fs').promises;
const path = require('path');
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');

/**
 * Enterprise Batch Processor for Mockup Exports
 * Features: Spiritual Compliance, Parallel Processing, Memory Management, Error Recovery
 */

class SacredBatchProcessor extends EventEmitter {
  constructor(options = {}) {
    super();
    
    // Spiritual Configuration
    this.spiritualConfig = {
      maxConcurrent: options.maxConcurrent || 4,
      batchSize: options.batchSize || 50,
      timeout: options.timeout || 300000, // 5 minutes
      retryAttempts: options.retryAttempts || 3,
      ethicalValidation: options.ethicalValidation !== false,
      culturalSensitivity: options.culturalSensitivity !== false,
      legacyPreservation: options.legacyPreservation !== false
    };

    // Performance Tracking
    this.metrics = {
      processed: 0,
      succeeded: 0,
      failed: 0,
      skipped: 0,
      spiritualViolations: 0,
      startTime: null,
      endTime: null
    };

    // State Management
    this.state = {
      isProcessing: false,
      isPaused: false,
      currentBatch: 0,
      activeWorkers: new Map(),
      queue: [],
      results: new Map(),
      spiritualAudit: []
    };

    // Enterprise Features
    this.workerPool = [];
    this.circuitBreaker = {
      failures: 0,
      lastFailure: 0,
      isOpen: false,
      threshold: 10,
      resetTimeout: 60000 // 1 minute
    };

    this.init();
  }

  /**
   * Initialize Spiritual Batch Processor
   */
  async init() {
    try {
      // Load Ethical Guidelines
      await this.loadEthicalGuidelines();
      
      // Initialize Worker Pool
      await this.initWorkerPool();
      
      // Setup Spiritual Monitoring
      this.setupSpiritualMonitoring();
      
      this.emit('initialized', {
        timestamp: new Date(),
        config: this.spiritualConfig,
        workerCount: this.workerPool.length
      });
      
    } catch (error) {
      this.emit('error', {
        phase: 'initialization',
        error: error.message,
        timestamp: new Date()
      });
      throw error;
    }
  }

  /**
   * Load Ethical and Spiritual Guidelines
   */
  async loadEthicalGuidelines() {
    const guidelinesPath = path.join(__dirname, '../../../../shared/config/spiritual-guidelines.js');
    try {
      const { ethicalRules, culturalContext, spiritualSymbolism } = require(guidelinesPath);
      
      this.ethicalRules = ethicalRules;
      this.culturalContext = culturalContext;
      this.spiritualSymbolism = spiritualSymbolism;
      
      this.emit('guidelinesLoaded', {
        ethicalRules: Object.keys(ethicalRules).length,
        culturalContexts: Object.keys(culturalContext).length,
        spiritualSymbols: Object.keys(spiritualSymbolism).length
      });
    } catch (error) {
      // Fallback to embedded guidelines
      this.loadEmbeddedGuidelines();
    }
  }

  /**
   * Embedded Spiritual Guidelines for Fallback
   */
  loadEmbeddedGuidelines() {
    this.ethicalRules = {
      content: {
        violence: false,
        discrimination: false,
        exploitation: false,
        culturalAppropriation: false
      },
      symbolism: {
        sacredGeometry: true,
        culturalRespect: true,
        spiritualAlignment: true
      },
      legacy: {
        generationalValue: true,
        culturalPreservation: true,
        wisdomTransmission: true
      }
    };

    this.culturalContext = {
      african: {
        colors: ['red', 'green', 'yellow', 'black'],
        symbols: ['ankh', 'adinkra', 'cowrie'],
        patterns: ['kente', 'bogolan', 'ndebele']
      },
      global: {
        universalSymbols: ['circle', 'tree', 'water', 'mountain'],
        spiritualThemes: ['unity', 'growth', 'harmony', 'legacy']
      }
    };

    this.emit('embeddedGuidelinesLoaded');
  }

  /**
   * Initialize Worker Thread Pool
   */
  async initWorkerPool() {
    const workerPath = path.join(__dirname, 'batch-worker.js');
    
    for (let i = 0; i < this.spiritualConfig.maxConcurrent; i++) {
      try {
        const worker = new Worker(workerPath, {
          workerData: {
            workerId: i,
            ethicalRules: this.ethicalRules,
            culturalContext: this.culturalContext
          }
        });

        worker.on('message', (message) => this.handleWorkerMessage(i, message));
        worker.on('error', (error) => this.handleWorkerError(i, error));
        worker.on('exit', (code) => this.handleWorkerExit(i, code));

        this.workerPool.push({
          id: i,
          worker,
          busy: false,
          currentTask: null,
          performance: {
            tasksCompleted: 0,
            averageTime: 0,
            lastActivity: null
          }
        });

      } catch (error) {
        this.emit('workerError', {
          workerId: i,
          error: error.message,
          timestamp: new Date()
        });
      }
    }
  }

  /**
   * Setup Spiritual Monitoring System
   */
  setupSpiritualMonitoring() {
    // Memory Usage Monitoring
    this.memoryMonitor = setInterval(() => {
      const memoryUsage = process.memoryUsage();
      const spiritualEfficiency = this.calculateSpiritualEfficiency();
      
      this.emit('spiritualMetrics', {
        memory: {
          heapUsed: memoryUsage.heapUsed,
          heapTotal: memoryUsage.heapTotal,
          external: memoryUsage.external,
          rss: memoryUsage.rss
        },
        efficiency: spiritualEfficiency,
        activeWorkers: this.workerPool.filter(w => !w.busy).length,
        queueLength: this.state.queue.length,
        timestamp: new Date()
      });

      // Spiritual Memory Protection
      if (memoryUsage.heapUsed > 500 * 1024 * 1024) { // 500MB
        this.emit('memoryWarning', {
          usage: memoryUsage.heapUsed,
          threshold: '500MB',
          action: 'pausing processing'
        });
        this.pauseProcessing();
      }

    }, 30000); // Every 30 seconds

    // Spiritual Compliance Audit
    this.complianceMonitor = setInterval(() => {
      this.performSpiritualAudit();
    }, 60000); // Every minute
  }

  /**
   * Calculate Spiritual Processing Efficiency
   */
  calculateSpiritualEfficiency() {
    const total = this.metrics.processed;
    if (total === 0) return 100;

    const successRate = (this.metrics.succeeded / total) * 100;
    const violationRate = (this.metrics.spiritualViolations / total) * 100;
    const efficiency = successRate - violationRate;
    
    return Math.max(0, Math.min(100, efficiency));
  }

  /**
   * Process Batch of Mockup Generation Tasks
   */
  async processBatch(tasks, batchId = null) {
    if (this.circuitBreaker.isOpen) {
      throw new Error('Circuit breaker is open - processing suspended due to high failure rate');
    }

    if (this.state.isProcessing) {
      throw new Error('Batch processor is already processing');
    }

    const batchIdentifier = batchId || `batch-${Date.now()}-${createHash('md5').update(JSON.stringify(tasks)).digest('hex').substring(0, 8)}`;
    
    this.state.isProcessing = true;
    this.metrics.startTime = new Date();
    this.state.currentBatch = batchIdentifier;

    this.emit('batchStarted', {
      batchId: batchIdentifier,
      taskCount: tasks.length,
      timestamp: this.metrics.startTime,
      spiritualConfig: this.spiritualConfig
    });

    // Validate Spiritual Compliance Before Processing
    const validationResults = await this.validateBatchSpiritualCompliance(tasks);
    if (!validationResults.valid) {
      this.emit('spiritualValidationFailed', {
        batchId: batchIdentifier,
        violations: validationResults.violations,
        timestamp: new Date()
      });
      throw new Error(`Spiritual validation failed: ${validationResults.violations.join(', ')}`);
    }

    // Queue Tasks
    this.state.queue = tasks.map((task, index) => ({
      ...task,
      taskId: `${batchIdentifier}-${index}`,
      batchId: batchIdentifier,
      attempts: 0,
      status: 'queued',
      timestamp: new Date()
    }));

    // Start Processing
    await this.processQueue();

    return {
      batchId: batchIdentifier,
      totalTasks: tasks.length,
      status: 'completed',
      metrics: this.getBatchMetrics()
    };
  }

  /**
   * Validate Batch for Spiritual Compliance
   */
  async validateBatchSpiritualCompliance(tasks) {
    const violations = [];

    for (const task of tasks) {
      // Content Validation
      if (task.content && this.ethicalRules.content) {
        const contentViolations = this.validateContent(task.content);
        if (contentViolations.length > 0) {
          violations.push(...contentViolations.map(v => `Content: ${v}`));
        }
      }

      // Cultural Sensitivity Validation
      if (task.culturalContext && this.culturalContext) {
        const culturalViolations = this.validateCulturalSensitivity(task.culturalContext);
        if (culturalViolations.length > 0) {
          violations.push(...culturalViolations.map(v => `Cultural: ${v}`));
        }
      }

      // Spiritual Symbolism Validation
      if (task.symbolism && this.spiritualSymbolism) {
        const symbolismViolations = this.validateSpiritualSymbolism(task.symbolism);
        if (symbolismViolations.length > 0) {
          violations.push(...symbolismViolations.map(v => `Symbolism: ${v}`));
        }
      }
    }

    return {
      valid: violations.length === 0,
      violations,
      checkedTasks: tasks.length
    };
  }

  /**
   * Validate Content Against Ethical Rules
   */
  validateContent(content) {
    const violations = [];

    if (this.ethicalRules.content.violence && content.violentImagery) {
      violations.push('Violent imagery detected');
    }

    if (this.ethicalRules.content.discrimination && content.discriminatoryElements) {
      violations.push('Discriminatory elements detected');
    }

    if (this.ethicalRules.content.exploitation && content.exploitativeContent) {
      violations.push('Exploitative content detected');
    }

    if (this.ethicalRules.content.culturalAppropriation && content.culturalAppropriation) {
      violations.push('Cultural appropriation detected');
    }

    return violations;
  }

  /**
   * Validate Cultural Sensitivity
   */
  validateCulturalSensitivity(culturalContext) {
    const violations = [];

    if (culturalContext.culturalOrigin && this.culturalContext[culturalContext.culturalOrigin]) {
      const guidelines = this.culturalContext[culturalContext.culturalOrigin];
      
      if (culturalContext.colors) {
        const invalidColors = culturalContext.colors.filter(color => 
          !guidelines.colors.includes(color)
        );
        if (invalidColors.length > 0) {
          violations.push(`Invalid colors for ${culturalContext.culturalOrigin}: ${invalidColors.join(', ')}`);
        }
      }

      if (culturalContext.symbols) {
        const invalidSymbols = culturalContext.symbols.filter(symbol =>
          !guidelines.symbols.includes(symbol)
        );
        if (invalidSymbols.length > 0) {
          violations.push(`Invalid symbols for ${culturalContext.culturalOrigin}: ${invalidSymbols.join(', ')}`);
        }
      }
    }

    return violations;
  }

  /**
   * Validate Spiritual Symbolism
   */
  validateSpiritualSymbolism(symbolism) {
    const violations = [];

    if (symbolism.sacredGeometry && !this.ethicalRules.symbolism.sacredGeometry) {
      violations.push('Sacred geometry not permitted');
    }

    if (symbolism.spiritualAlignment && !this.ethicalRules.symbolism.spiritualAlignment) {
      violations.push('Spiritual alignment not permitted');
    }

    return violations;
  }

  /**
   * Process Queue with Available Workers
   */
  async processQueue() {
    while (this.state.queue.length > 0 && !this.state.isPaused) {
      const availableWorker = this.getAvailableWorker();
      
      if (!availableWorker) {
        // No workers available, wait a bit
        await new Promise(resolve => setTimeout(resolve, 100));
        continue;
      }

      const task = this.state.queue.shift();
      await this.assignTaskToWorker(availableWorker, task);
    }

    // Wait for all workers to complete
    await this.waitForCompletion();
  }

  /**
   * Get Available Worker with Load Balancing
   */
  getAvailableWorker() {
    const availableWorkers = this.workerPool.filter(worker => !worker.busy);
    
    if (availableWorkers.length === 0) return null;

    // Simple load balancing - choose worker with least tasks completed
    return availableWorkers.reduce((leastBusy, current) => {
      return current.performance.tasksCompleted < leastBusy.performance.tasksCompleted ? current : leastBusy;
    });
  }

  /**
   * Assign Task to Worker
   */
  async assignTaskToWorker(workerInfo, task) {
    workerInfo.busy = true;
    workerInfo.currentTask = task.taskId;
    workerInfo.performance.lastActivity = new Date();

    this.state.activeWorkers.set(task.taskId, {
      workerId: workerInfo.id,
      startTime: new Date(),
      task: task
    });

    workerInfo.worker.postMessage({
      type: 'processTask',
      task: task,
      batchId: task.batchId
    });

    this.emit('taskAssigned', {
      taskId: task.taskId,
      workerId: workerInfo.id,
      timestamp: new Date()
    });
  }

  /**
   * Handle Worker Messages
   */
  handleWorkerMessage(workerId, message) {
    const workerInfo = this.workerPool.find(w => w.id === workerId);
    if (!workerInfo) return;

    switch (message.type) {
      case 'taskCompleted':
        this.handleTaskCompletion(workerInfo, message);
        break;
      
      case 'taskFailed':
        this.handleTaskFailure(workerInfo, message);
        break;
      
      case 'spiritualViolation':
        this.handleSpiritualViolation(workerInfo, message);
        break;
      
      case 'workerReady':
        workerInfo.busy = false;
        workerInfo.currentTask = null;
        break;
      
      default:
        this.emit('unknownMessage', { workerId, message });
    }
  }

  /**
   * Handle Task Completion
   */
  handleTaskCompletion(workerInfo, message) {
    const { taskId, result, processingTime, spiritualMetrics } = message;
    
    workerInfo.busy = false;
    workerInfo.currentTask = null;
    workerInfo.performance.tasksCompleted++;
    workerInfo.performance.averageTime = this.calculateMovingAverage(
      workerInfo.performance.averageTime,
      workerInfo.performance.tasksCompleted,
      processingTime
    );

    this.state.activeWorkers.delete(taskId);
    this.state.results.set(taskId, {
      status: 'completed',
      result,
      processingTime,
      spiritualMetrics,
      timestamp: new Date()
    });

    this.metrics.processed++;
    this.metrics.succeeded++;

    this.emit('taskCompleted', {
      taskId,
      workerId: workerInfo.id,
      processingTime,
      spiritualMetrics,
      timestamp: new Date()
    });

    // Continue processing if queue has items
    if (this.state.queue.length > 0 && !this.state.isPaused) {
      setImmediate(() => this.processQueue());
    }
  }

  /**
   * Handle Task Failure
   */
  handleTaskFailure(workerInfo, message) {
    const { taskId, error, attempt } = message;
    
    const task = this.state.queue.find(t => t.taskId === taskId) || 
                 Array.from(this.state.activeWorkers.values())
                   .find(w => w.task.taskId === taskId)?.task;

    if (task && task.attempts < this.spiritualConfig.retryAttempts) {
      // Retry task
      task.attempts++;
      task.status = 'retrying';
      this.state.queue.unshift(task);
      
      this.emit('taskRetry', {
        taskId,
        attempt: task.attempts,
        maxAttempts: this.spiritualConfig.retryAttempts,
        error: error.message,
        timestamp: new Date()
      });
    } else {
      // Final failure
      workerInfo.busy = false;
      workerInfo.currentTask = null;
      this.state.activeWorkers.delete(taskId);

      this.state.results.set(taskId, {
        status: 'failed',
        error: error.message,
        attempts: task?.attempts || 1,
        timestamp: new Date()
      });

      this.metrics.processed++;
      this.metrics.failed++;

      this.circuitBreaker.failures++;
      this.circuitBreaker.lastFailure = Date.now();

      // Check circuit breaker
      if (this.circuitBreaker.failures >= this.circuitBreaker.threshold) {
        this.circuitBreaker.isOpen = true;
        setTimeout(() => {
          this.circuitBreaker.isOpen = false;
          this.circuitBreaker.failures = 0;
        }, this.circuitBreaker.resetTimeout);
        
        this.emit('circuitBreakerOpened', {
          failures: this.circuitBreaker.failures,
          resetTimeout: this.circuitBreaker.resetTimeout,
          timestamp: new Date()
        });
      }

      this.emit('taskFailed', {
        taskId,
        workerId: workerInfo.id,
        error: error.message,
        attempts: task?.attempts || 1,
        timestamp: new Date()
      });
    }
  }

  /**
   * Handle Spiritual Violation
   */
  handleSpiritualViolation(workerInfo, message) {
    const { taskId, violation, severity } = message;
    
    workerInfo.busy = false;
    workerInfo.currentTask = null;
    this.state.activeWorkers.delete(taskId);

    this.state.spiritualAudit.push({
      taskId,
      violation,
      severity,
      workerId: workerInfo.id,
      timestamp: new Date()
    });

    this.state.results.set(taskId, {
      status: 'violation',
      violation,
      severity,
      timestamp: new Date()
    });

    this.metrics.processed++;
    this.metrics.spiritualViolations++;

    this.emit('spiritualViolation', {
      taskId,
      workerId: workerInfo.id,
      violation,
      severity,
      timestamp: new Date()
    });
  }

  /**
   * Calculate Moving Average for Performance Metrics
   */
  calculateMovingAverage(currentAverage, count, newValue) {
    return (currentAverage * (count - 1) + newValue) / count;
  }

  /**
   * Wait for All Tasks to Complete
   */
  async waitForCompletion() {
    const maxWaitTime = this.spiritualConfig.timeout;
    const startTime = Date.now();

    while (this.state.activeWorkers.size > 0) {
      if (Date.now() - startTime > maxWaitTime) {
        this.emit('timeout', {
          activeWorkers: this.state.activeWorkers.size,
          maxWaitTime,
          timestamp: new Date()
        });
        throw new Error(`Batch processing timeout after ${maxWaitTime}ms`);
      }

      if (this.state.isPaused) {
        this.emit('processingPaused', {
          activeWorkers: this.state.activeWorkers.size,
          timestamp: new Date()
        });
        break;
      }

      await new Promise(resolve => setTimeout(resolve, 100));
    }

    this.metrics.endTime = new Date();
    this.state.isProcessing = false;

    this.emit('batchCompleted', {
      batchId: this.state.currentBatch,
      metrics: this.getBatchMetrics(),
      duration: this.metrics.endTime - this.metrics.startTime,
      timestamp: this.metrics.endTime
    });
  }

  /**
   * Get Comprehensive Batch Metrics
   */
  getBatchMetrics() {
    const duration = this.metrics.endTime - this.metrics.startTime;
    const tasksPerSecond = this.metrics.processed / (duration / 1000);
    
    return {
      ...this.metrics,
      duration,
      tasksPerSecond: Math.round(tasksPerSecond * 100) / 100,
      spiritualEfficiency: this.calculateSpiritualEfficiency(),
      workerPerformance: this.workerPool.map(w => ({
        workerId: w.id,
        tasksCompleted: w.performance.tasksCompleted,
        averageTime: Math.round(w.performance.averageTime * 100) / 100,
        lastActivity: w.performance.lastActivity
      })),
      spiritualAudit: {
        totalViolations: this.metrics.spiritualViolations,
        recentViolations: this.state.spiritualAudit.slice(-10)
      }
    };
  }

  /**
   * Perform Spiritual Audit
   */
  performSpiritualAudit() {
    const audit = {
      timestamp: new Date(),
      metrics: this.getBatchMetrics(),
      activeWorkers: this.workerPool.filter(w => w.busy).length,
      queueStatus: {
        length: this.state.queue.length,
        nextTasks: this.state.queue.slice(0, 5).map(t => t.taskId)
      },
      spiritualHealth: this.calculateSpiritualEfficiency(),
      recommendations: []
    };

    if (audit.spiritualHealth < 80) {
      audit.recommendations.push('Spiritual efficiency below 80% - review ethical guidelines');
    }

    if (this.metrics.spiritualViolations > 0) {
      audit.recommendations.push('Spiritual violations detected - review content guidelines');
    }

    this.emit('spiritualAudit', audit);
    return audit;
  }

  /**
   * Pause Processing
   */
  pauseProcessing() {
    this.state.isPaused = true;
    this.emit('processingPaused', {
      timestamp: new Date(),
      activeTasks: this.state.activeWorkers.size,
      queuedTasks: this.state.queue.length
    });
  }

  /**
   * Resume Processing
   */
  resumeProcessing() {
    this.state.isPaused = false;
    this.emit('processingResumed', {
      timestamp: new Date(),
      activeTasks: this.state.activeWorkers.size,
      queuedTasks: this.state.queue.length
    });

    if (this.state.queue.length > 0) {
      setImmediate(() => this.processQueue());
    }
  }

  /**
   * Graceful Shutdown
   */
  async shutdown() {
    this.emit('shutdownInitiated', {
      timestamp: new Date(),
      activeWorkers: this.state.activeWorkers.size,
      queuedTasks: this.state.queue.length
    });

    // Clear monitors
    if (this.memoryMonitor) clearInterval(this.memoryMonitor);
    if (this.complianceMonitor) clearInterval(this.complianceMonitor);

    // Wait for current tasks to complete
    this.state.isPaused = true;
    await this.waitForCompletion();

    // Terminate workers
    for (const workerInfo of this.workerPool) {
      try {
        await workerInfo.worker.terminate();
      } catch (error) {
        this.emit('workerTerminationError', {
          workerId: workerInfo.id,
          error: error.message
        });
      }
    }

    this.emit('shutdownCompleted', {
      timestamp: new Date(),
      finalMetrics: this.getBatchMetrics()
    });
  }

  /**
   * Get Processor Status
   */
  getStatus() {
    return {
      isProcessing: this.state.isProcessing,
      isPaused: this.state.isPaused,
      currentBatch: this.state.currentBatch,
      metrics: this.getBatchMetrics(),
      workers: this.workerPool.map(w => ({
        id: w.id,
        busy: w.busy,
        currentTask: w.currentTask,
        performance: w.performance
      })),
      queue: {
        length: this.state.queue.length,
        nextTasks: this.state.queue.slice(0, 10).map(t => ({
          taskId: t.taskId,
          status: t.status,
          attempts: t.attempts
        }))
      },
      circuitBreaker: {
        isOpen: this.circuitBreaker.isOpen,
        failures: this.circuitBreaker.failures,
        lastFailure: this.circuitBreaker.lastFailure
      }
    };
  }
}

// Worker Thread Implementation
if (!isMainThread) {
  const { ethicalRules, culturalContext, workerId } = workerData;
  
  parentPort.on('message', async (message) => {
    if (message.type === 'processTask') {
      await processTask(message.task, message.batchId);
    }
  });

  async function processTask(task, batchId) {
    const startTime = Date.now();
    
    try {
      // Spiritual Validation in Worker
      const spiritualValidation = await validateTaskSpiritually(task);
      if (!spiritualValidation.valid) {
        parentPort.postMessage({
          type: 'spiritualViolation',
          taskId: task.taskId,
          violation: spiritualValidation.violations[0],
          severity: 'high',
          timestamp: new Date()
        });
        return;
      }

      // Simulate Mockup Processing
      const result = await generateMockup(task);
      const processingTime = Date.now() - startTime;

      parentPort.postMessage({
        type: 'taskCompleted',
        taskId: task.taskId,
        batchId,
        result,
        processingTime,
        spiritualMetrics: spiritualValidation.metrics,
        timestamp: new Date()
      });

    } catch (error) {
      parentPort.postMessage({
        type: 'taskFailed',
        taskId: task.taskId,
        error: {
          message: error.message,
          stack: error.stack
        },
        attempt: task.attempts || 1,
        timestamp: new Date()
      });
    }
  }

  async function validateTaskSpiritually(task) {
    // Implement spiritual validation logic
    const violations = [];
    const metrics = {
      ethicalScore: 100,
      culturalAppropriateness: 100,
      spiritualAlignment: 100
    };

    // Example validation checks
    if (task.content && ethicalRules.content) {
      // Content validation logic
    }

    return {
      valid: violations.length === 0,
      violations,
      metrics
    };
  }

  async function generateMockup(task) {
    // Mock implementation - replace with actual mockup generation
    return {
      mockupId: `mockup-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      format: task.format || 'png',
      dimensions: task.dimensions || { width: 1200, height: 800 },
      url: `https://cdn.chereka.com/mockups/${task.taskId}.png`,
      spiritualMetadata: {
        ethicalScore: 95,
        culturalContext: task.culturalContext,
        legacyValue: task.legacyValue || 80
      }
    };
  }

  // Signal worker readiness
  parentPort.postMessage({ type: 'workerReady' });
}

module.exports = SacredBatchProcessor;