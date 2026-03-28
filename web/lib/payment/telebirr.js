// web/lib/payment/telebirr.js

/**
 * @file Telebirr Payment Integration
 * @description Enterprise-grade Telebirr payment processing with spiritual compliance
 * @version 1.0.0
 * @module payment/telebirr
 */

import crypto from 'crypto';
import axios from 'axios';

/**
 * @class TelebirrPayment
 * @classdesc Enterprise Telebirr payment processor with spiritual compliance
 */
class TelebirrPayment {
  constructor(config = {}) {
    this.config = {
      // Telebirr API endpoints
      baseUrl: config.baseUrl || 'https://api.telebirr.com/v1',
      sandboxUrl: config.sandboxUrl || 'https://sandbox.telebirr.com/v1',
      
      // Merchant credentials
      appId: config.appId || process.env.TELEBIRR_APP_ID,
      appKey: config.appKey || process.env.TELEBIRR_APP_KEY,
      merchantCode: config.merchantCode || process.env.TELEBIRR_MERCHANT_CODE,
      
      // Spiritual compliance settings
      ethicalValidation: config.ethicalValidation !== false,
      culturalCompliance: config.culturalCompliance !== false,
      
      // Payment settings
      timeout: config.timeout || 30000,
      maxRetries: config.maxRetries || 3,
      currency: config.currency || 'ETB',
      
      // Enterprise features
      logging: config.logging !== false,
      analytics: config.analytics !== false,
      encryption: config.encryption !== false,
      
      ...config
    };

    this.httpClient = axios.create({
      timeout: this.config.timeout,
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'CherekaPlatform/1.0.0'
      }
    });

    // Spiritual compliance validators
    this.ethicalValidators = [];
    this.culturalValidators = [];
    
    this.initializeValidators();
    this.setupInterceptors();
  }

  /**
   * Initialize spiritual and ethical validators
   * @private
   */
  initializeValidators() {
    if (this.config.ethicalValidation) {
      this.ethicalValidators = [
        this.validateEthicalContent.bind(this),
        this.validateBusinessEthics.bind(this),
        this.validateSpiritualAlignment.bind(this)
      ];
    }

    if (this.config.culturalCompliance) {
      this.culturalValidators = [
        this.validateCulturalAppropriateness.bind(this),
        this.validateLocalBusinessPractices.bind(this),
        this.validateCommunityImpact.bind(this)
      ];
    }
  }

  /**
   * Setup HTTP interceptors for logging and analytics
   * @private
   */
  setupInterceptors() {
    // Request interceptor
    this.httpClient.interceptors.request.use(
      (config) => {
        if (this.config.logging) {
          console.log(`🔄 Telebirr Request: ${config.method?.toUpperCase()} ${config.url}`, {
            timestamp: new Date().toISOString(),
            headers: config.headers
          });
        }
        return config;
      },
      (error) => {
        console.error('❌ Telebirr Request Error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.httpClient.interceptors.response.use(
      (response) => {
        if (this.config.logging) {
          console.log(`✅ Telebirr Response: ${response.status}`, {
            timestamp: new Date().toISOString(),
            data: response.data
          });
        }

        if (this.config.analytics) {
          this.trackPaymentAnalytics('success', response.data);
        }

        return response;
      },
      (error) => {
        console.error('❌ Telebirr Response Error:', {
          message: error.message,
          status: error.response?.status,
          data: error.response?.data
        });

        if (this.config.analytics) {
          this.trackPaymentAnalytics('error', error.response?.data);
        }

        return Promise.reject(this.normalizeError(error));
      }
    );
  }

  /**
   * Generate Telebirr signature for request authentication
   * @param {Object} data - Request data
   * @returns {string} - HMAC-SHA256 signature
   * @private
   */
  generateSignature(data) {
    const sortedData = this.sortObject(data);
    const signString = Object.keys(sortedData)
      .map(key => `${key}=${sortedData[key]}`)
      .join('&');
    
    return crypto
      .createHmac('sha256', this.config.appKey)
      .update(signString)
      .digest('hex')
      .toUpperCase();
  }

  /**
   * Sort object keys alphabetically for consistent signing
   * @param {Object} obj - Object to sort
   * @returns {Object} - Sorted object
   * @private
   */
  sortObject(obj) {
    return Object.keys(obj)
      .sort()
      .reduce((result, key) => {
        result[key] = obj[key];
        return result;
      }, {});
  }

  /**
   * Validate payment request for spiritual and ethical compliance
   * @param {Object} paymentData - Payment request data
   * @returns {Object} - Validation result
   * @private
   */
  async validateSpiritualCompliance(paymentData) {
    const validationResults = {
      isValid: true,
      errors: [],
      warnings: []
    };

    // Run ethical validators
    for (const validator of this.ethicalValidators) {
      try {
        const result = await validator(paymentData);
        if (!result.isValid) {
          validationResults.isValid = false;
          validationResults.errors.push(...result.errors);
        }
        if (result.warnings?.length) {
          validationResults.warnings.push(...result.warnings);
        }
      } catch (error) {
        console.error('Ethical validation error:', error);
        validationResults.isValid = false;
        validationResults.errors.push('Ethical validation failed');
      }
    }

    // Run cultural validators
    for (const validator of this.culturalValidators) {
      try {
        const result = await validator(paymentData);
        if (!result.isValid) {
          validationResults.isValid = false;
          validationResults.errors.push(...result.errors);
        }
        if (result.warnings?.length) {
          validationResults.warnings.push(...result.warnings);
        }
      } catch (error) {
        console.error('Cultural validation error:', error);
        validationResults.isValid = false;
        validationResults.errors.push('Cultural validation failed');
      }
    }

    return validationResults;
  }

  /**
   * Validate ethical content in payment data
   * @param {Object} paymentData - Payment data
   * @returns {Object} - Validation result
   * @private
   */
  async validateEthicalContent(paymentData) {
    const errors = [];
    const warnings = [];

    // Check for prohibited business types
    const prohibitedBusinesses = ['gambling', 'adult', 'weapons', 'exploitative'];
    const businessType = paymentData.businessType?.toLowerCase();
    
    if (prohibitedBusinesses.some(prohibited => businessType?.includes(prohibited))) {
      errors.push(`Business type "${paymentData.businessType}" violates ethical guidelines`);
    }

    // Validate product/service ethical compliance
    if (paymentData.productDescription) {
      const unethicalKeywords = ['exploit', 'deceive', 'harm', 'manipulate'];
      const description = paymentData.productDescription.toLowerCase();
      
      unethicalKeywords.forEach(keyword => {
        if (description.includes(keyword)) {
          warnings.push(`Product description contains potentially problematic language`);
        }
      });
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * Validate business ethics alignment
   * @param {Object} paymentData - Payment data
   * @returns {Object} - Validation result
   * @private
   */
  async validateBusinessEthics(paymentData) {
    const errors = [];
    const warnings = [];

    // Check pricing fairness
    if (paymentData.amount) {
      const amount = parseFloat(paymentData.amount);
      if (amount <= 0) {
        errors.push('Payment amount must be positive');
      }
      
      // Check for reasonable pricing (context-dependent)
      if (amount > 1000000) { // 1 million ETB
        warnings.push('Large transaction amount detected - ensure value alignment');
      }
    }

    // Validate refund policy compliance
    if (!paymentData.refundPolicy && paymentData.amount > 10000) {
      warnings.push('Consider providing refund policy for larger transactions');
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * Validate spiritual alignment with Chereka principles
   * @param {Object} paymentData - Payment data
   * @returns {Object} - Validation result
   * @private
   */
  async validateSpiritualAlignment(paymentData) {
    const errors = [];
    const warnings = [];

    // Check for alignment with Three Pillars
    const threePillars = ['truth', 'discipline', 'faith'];
    const missingPillars = threePillars.filter(pillar => 
      !paymentData.spiritualAlignment?.includes(pillar)
    );

    if (missingPillars.length > 0) {
      warnings.push(`Consider aligning with spiritual pillars: ${missingPillars.join(', ')}`);
    }

    // Validate legacy impact consideration
    if (!paymentData.legacyImpact) {
      warnings.push('Consider documenting legacy impact for spiritual compliance');
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * Validate cultural appropriateness for Ethiopian context
   * @param {Object} paymentData - Payment data
   * @returns {Object} - Validation result
   * @private
   */
  async validateCulturalAppropriateness(paymentData) {
    const errors = [];
    const warnings = [];

    // Validate language and cultural references
    if (paymentData.description) {
      const description = paymentData.description.toLowerCase();
      
      // Check for culturally sensitive terms
      const sensitiveTerms = ['tribal', 'ethnic', 'religious'];
      sensitiveTerms.forEach(term => {
        if (description.includes(term)) {
          warnings.push(`Description contains culturally sensitive term: ${term}`);
        }
      });

      // Validate Amharic character support
      if (/[ሀ-ፚ]/.test(paymentData.description)) {
        // Amharic characters detected - ensure proper encoding
        if (!paymentData.encoding || paymentData.encoding !== 'UTF-8') {
          warnings.push('Amharic text detected - ensure UTF-8 encoding for proper display');
        }
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * Validate local business practices compliance
   * @param {Object} paymentData - Payment data
   * @returns {Object} - Validation result
   * @private
   */
  async validateLocalBusinessPractices(paymentData) {
    const errors = [];
    const warnings = [];

    // Validate Ethiopian business regulations
    if (paymentData.amount > 500000) { // 500k ETB
      warnings.push('Large transaction - ensure compliance with National Bank of Ethiopia regulations');
    }

    // Check for required Ethiopian business fields
    const requiredFields = ['customerPhone', 'customerName'];
    const missingFields = requiredFields.filter(field => !paymentData[field]);
    
    if (missingFields.length > 0) {
      warnings.push(`Consider including Ethiopian business fields: ${missingFields.join(', ')}`);
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * Validate community impact considerations
   * @param {Object} paymentData - Payment data
   * @returns {Object} - Validation result
   * @private
   */
  async validateCommunityImpact(paymentData) {
    const warnings = [];

    // Encourage community-positive transactions
    if (paymentData.businessType && !paymentData.communityImpact) {
      warnings.push('Consider documenting community impact for cultural compliance');
    }

    // Suggest local economic development considerations
    if (paymentData.amount > 10000) {
      warnings.push('Large transaction - consider local economic development impact');
    }

    return {
      isValid: true, // Community impact is encouraged but not required
      errors: [],
      warnings
    };
  }

  /**
   * Initialize payment request to Telebirr
   * @param {Object} paymentData - Payment initialization data
   * @returns {Promise<Object>} - Payment initialization response
   */
  async initializePayment(paymentData) {
    try {
      // Validate spiritual compliance first
      if (this.config.ethicalValidation || this.config.culturalCompliance) {
        const complianceCheck = await this.validateSpiritualCompliance(paymentData);
        
        if (!complianceCheck.isValid) {
          throw new Error(`Spiritual compliance validation failed: ${complianceCheck.errors.join(', ')}`);
        }

        if (complianceCheck.warnings.length > 0) {
          console.warn('Spiritual compliance warnings:', complianceCheck.warnings);
        }
      }

      // Prepare Telebirr request payload
      const requestPayload = {
        appId: this.config.appId,
        merchantCode: this.config.merchantCode,
        nonce: this.generateNonce(),
        timestamp: Date.now().toString(),
        subject: paymentData.subject || 'Chereka Platform Payment',
        totalAmount: paymentData.amount.toString(),
        outTradeNo: paymentData.reference || this.generateReference(),
        timeoutExpress: paymentData.timeout || '30m',
        notifyUrl: paymentData.webhookUrl || `${process.env.BASE_URL}/api/payments/telebirr/webhook`,
        returnUrl: paymentData.returnUrl || `${process.env.BASE_URL}/payment/success`,
        ...paymentData.extraParams
      };

      // Generate signature
      requestPayload.sign = this.generateSignature(requestPayload);

      // Make API request with retry logic
      const response = await this.makeRequestWithRetry(
        '/payment/initiate',
        requestPayload
      );

      // Track successful payment initiation
      if (this.config.analytics) {
        this.trackPaymentEvent('payment_initiated', {
          reference: requestPayload.outTradeNo,
          amount: paymentData.amount,
          currency: this.config.currency,
          spiritualAlignment: paymentData.spiritualAlignment
        });
      }

      return {
        success: true,
        data: response.data,
        paymentUrl: response.data.paymentUrl,
        reference: requestPayload.outTradeNo,
        qrCode: response.data.qrCode,
        spiritualCompliance: {
          validated: true,
          warnings: []
        }
      };

    } catch (error) {
      console.error('Payment initialization error:', error);
      
      // Track failed payment initiation
      if (this.config.analytics) {
        this.trackPaymentEvent('payment_failed', {
          error: error.message,
          reference: paymentData.reference
        });
      }

      throw this.normalizeError(error);
    }
  }

  /**
   * Check payment status
   * @param {string} reference - Payment reference number
   * @returns {Promise<Object>} - Payment status response
   */
  async checkPaymentStatus(reference) {
    try {
      const requestPayload = {
        appId: this.config.appId,
        merchantCode: this.config.merchantCode,
        nonce: this.generateNonce(),
        timestamp: Date.now().toString(),
        outTradeNo: reference
      };

      requestPayload.sign = this.generateSignature(requestPayload);

      const response = await this.makeRequestWithRetry(
        '/payment/query',
        requestPayload
      );

      const statusData = response.data;

      // Track status check
      if (this.config.analytics) {
        this.trackPaymentEvent('status_checked', {
          reference,
          status: statusData.tradeStatus,
          amount: statusData.totalAmount
        });
      }

      return {
        success: true,
        reference,
        status: this.mapPaymentStatus(statusData.tradeStatus),
        amount: statusData.totalAmount,
        currency: statusData.currency || 'ETB',
        transactionId: statusData.transactionId,
        paidAt: statusData.paidAt ? new Date(statusData.paidAt) : null,
        spiritualImpact: this.calculateSpiritualImpact(statusData)
      };

    } catch (error) {
      console.error('Payment status check error:', error);
      throw this.normalizeError(error);
    }
  }

  /**
   * Process payment webhook from Telebirr
   * @param {Object} webhookData - Webhook payload
   * @returns {Promise<Object>} - Webhook processing result
   */
  async processWebhook(webhookData) {
    try {
      // Verify webhook signature
      if (!this.verifyWebhookSignature(webhookData)) {
        throw new Error('Invalid webhook signature');
      }

      const paymentStatus = this.mapPaymentStatus(webhookData.tradeStatus);
      
      // Track webhook reception
      if (this.config.analytics) {
        this.trackPaymentEvent('webhook_received', {
          reference: webhookData.outTradeNo,
          status: paymentStatus,
          amount: webhookData.totalAmount
        });
      }

      // Process based on payment status
      switch (paymentStatus) {
        case 'SUCCESS':
          await this.handleSuccessfulPayment(webhookData);
          break;
        case 'FAILED':
          await this.handleFailedPayment(webhookData);
          break;
        case 'PENDING':
          await this.handlePendingPayment(webhookData);
          break;
        default:
          console.warn('Unknown payment status:', paymentStatus);
      }

      return {
        success: true,
        processed: true,
        reference: webhookData.outTradeNo,
        status: paymentStatus,
        spiritualImpact: this.calculateSpiritualImpact(webhookData)
      };

    } catch (error) {
      console.error('Webhook processing error:', error);
      
      // Track webhook processing failure
      if (this.config.analytics) {
        this.trackPaymentEvent('webhook_failed', {
          error: error.message,
          reference: webhookData.outTradeNo
        });
      }

      throw this.normalizeError(error);
    }
  }

  /**
   * Handle successful payment
   * @param {Object} paymentData - Payment data
   * @private
   */
  async handleSuccessfulPayment(paymentData) {
    // Implement business logic for successful payments
    console.log('Payment successful:', paymentData.outTradeNo);
    
    // Track spiritual impact of successful transaction
    if (this.config.analytics) {
      this.trackSpiritualImpact('payment_success', paymentData);
    }

    // TODO: Integrate with venture ecosystem
    // await this.updateVentureFinancials(paymentData);
  }

  /**
   * Handle failed payment
   * @param {Object} paymentData - Payment data
   * @private
   */
  async handleFailedPayment(paymentData) {
    console.log('Payment failed:', paymentData.outTradeNo);
    
    // Track for spiritual analytics
    if (this.config.analytics) {
      this.trackSpiritualImpact('payment_failed', paymentData);
    }
  }

  /**
   * Handle pending payment
   * @param {Object} paymentData - Payment data
   * @private
   */
  async handlePendingPayment(paymentData) {
    console.log('Payment pending:', paymentData.outTradeNo);
  }

  /**
   * Verify webhook signature
   * @param {Object} webhookData - Webhook data
   * @returns {boolean} - Signature validity
   * @private
   */
  verifyWebhookSignature(webhookData) {
    const receivedSign = webhookData.sign;
    const calculatedSign = this.generateSignature(webhookData);
    
    return crypto.timingSafeEqual(
      Buffer.from(receivedSign),
      Buffer.from(calculatedSign)
    );
  }

  /**
   * Map Telebirr status to internal status
   * @param {string} telebirrStatus - Telebirr status code
   * @returns {string} - Internal status
   * @private
   */
  mapPaymentStatus(telebirrStatus) {
    const statusMap = {
      'SUCCESS': 'SUCCESS',
      'FAILED': 'FAILED',
      'PENDING': 'PENDING',
      'CLOSED': 'CLOSED',
      'REFUNDED': 'REFUNDED'
    };

    return statusMap[telebirrStatus] || 'UNKNOWN';
  }

  /**
   * Calculate spiritual impact of payment
   * @param {Object} paymentData - Payment data
   * @returns {Object} - Spiritual impact metrics
   * @private
   */
  calculateSpiritualImpact(paymentData) {
    const impact = {
      ethicalScore: 0.9, // Base score
      communityImpact: 'neutral',
      legacyValue: 0,
      spiritualAlignment: []
    };

    // Calculate based on transaction characteristics
    if (paymentData.amount > 1000) {
      impact.legacyValue += 0.1;
    }

    if (paymentData.businessType === 'social_enterprise') {
      impact.ethicalScore += 0.1;
      impact.communityImpact = 'positive';
    }

    // Add spiritual alignment based on Three Pillars
    if (paymentData.spiritualAlignment) {
      impact.spiritualAlignment = paymentData.spiritualAlignment;
    }

    return impact;
  }

  /**
   * Generate unique nonce for request
   * @returns {string} - Unique nonce
   * @private
   */
  generateNonce() {
    return crypto.randomBytes(16).toString('hex');
  }

  /**
   * Generate payment reference
   * @returns {string} - Unique reference
   * @private
   */
  generateReference() {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substr(2, 9);
    return `CHK${timestamp}${random}`.toUpperCase();
  }

  /**
   * Make HTTP request with retry logic
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request data
   * @param {number} retries - Current retry count
   * @returns {Promise<Object>} - API response
   * @private
   */
  async makeRequestWithRetry(endpoint, data, retries = 0) {
    try {
      const url = `${this.config.baseUrl}${endpoint}`;
      const response = await this.httpClient.post(url, data);
      return response;
    } catch (error) {
      if (retries < this.config.maxRetries && this.isRetryableError(error)) {
        const delay = Math.pow(2, retries) * 1000; // Exponential backoff
        await new Promise(resolve => setTimeout(resolve, delay));
        return this.makeRequestWithRetry(endpoint, data, retries + 1);
      }
      throw error;
    }
  }

  /**
   * Check if error is retryable
   * @param {Error} error - Error object
   * @returns {boolean} - Retryability
   * @private
   */
  isRetryableError(error) {
    const retryableStatusCodes = [408, 429, 500, 502, 503, 504];
    const retryableMessages = ['timeout', 'network', 'connection'];
    
    return (
      retryableStatusCodes.includes(error.response?.status) ||
      retryableMessages.some(msg => error.message.toLowerCase().includes(msg))
    );
  }

  /**
   * Normalize error for consistent handling
   * @param {Error} error - Original error
   * @returns {Error} - Normalized error
   * @private
   */
  normalizeError(error) {
    if (error.response?.data) {
      const telebirrError = error.response.data;
      return new Error(
        `Telebirr API Error: ${telebirrError.msg || telebirrError.message} (Code: ${telebirrError.code})`
      );
    }
    
    return error;
  }

  /**
   * Track payment analytics
   * @param {string} event - Event type
   * @param {Object} data - Event data
   * @private
   */
  trackPaymentAnalytics(event, data) {
    // Integrate with spiritual analytics system
    console.log(`📊 Payment Analytics: ${event}`, data);
    
    // TODO: Integrate with spiritual analytics dashboard
    // this.spiritualAnalytics.trackPaymentEvent(event, data);
  }

  /**
   * Track payment event
   * @param {string} event - Event name
   * @param {Object} properties - Event properties
   * @private
   */
  trackPaymentEvent(event, properties) {
    // Implementation for event tracking
    console.log(`🎯 Payment Event: ${event}`, properties);
  }

  /**
   * Track spiritual impact
   * @param {string} event - Event type
   * @param {Object} data - Event data
   * @private
   */
  trackSpiritualImpact(event, data) {
    // Implementation for spiritual impact tracking
    console.log(`🙏 Spiritual Impact: ${event}`, data);
  }

  /**
   * Get payment configuration
   * @returns {Object} - Configuration object
   */
  getConfig() {
    return {
      ...this.config,
      appKey: '[REDACTED]' // Never expose the app key
    };
  }

  /**
   * Validate configuration
   * @returns {Object} - Validation result
   */
  validateConfig() {
    const errors = [];
    
    if (!this.config.appId) errors.push('Missing appId');
    if (!this.config.appKey) errors.push('Missing appKey');
    if (!this.config.merchantCode) errors.push('Missing merchantCode');
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

// Export singleton instance
let telebirrInstance = null;

/**
 * Get Telebirr payment instance (singleton)
 * @param {Object} config - Configuration object
 * @returns {TelebirrPayment} - Telebirr instance
 */
export function getTelebirrInstance(config = {}) {
  if (!telebirrInstance) {
    telebirrInstance = new TelebirrPayment(config);
    
    // Validate configuration
    const configValidation = telebirrInstance.validateConfig();
    if (!configValidation.isValid) {
      throw new Error(`Invalid Telebirr configuration: ${configValidation.errors.join(', ')}`);
    }
  }
  
  return telebirrInstance;
}

/**
 * Create new Telebirr payment instance
 * @param {Object} config - Configuration object
 * @returns {TelebirrPayment} - New Telebirr instance
 */
export function createTelebirrPayment(config) {
  return new TelebirrPayment(config);
}

export default TelebirrPayment;