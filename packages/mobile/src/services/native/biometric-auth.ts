/**
 * Chereka Biometric Authentication Service
 * Enterprise-grade spiritual biometric authentication with ethical AI integration
 * Supports iOS Touch ID/Face ID, Android Biometric, and WebAuthn with spiritual validation
 */

import { Platform } from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';
import { SpiritualAuthService } from '../spiritual/spiritual-auth-service';
import { EthicalValidator } from '../ethical/ethical-validator';
import { DimensionTracker } from '../analytics/dimension-tracker';

// Spiritual biometric types
export interface SpiritualBiometricConfig {
  enabled: boolean;
  requireSpiritualIntent: boolean;
  ethicalConsentRequired: boolean;
  maxAttempts: number;
  gracePeriod: number;
  fallbackToSacredPasscode: boolean;
  culturalSensitivity: 'high' | 'medium' | 'low';
}

export interface BiometricResult {
  success: boolean;
  spiritualScore: number;
  ethicalCompliance: boolean;
  error?: string;
  spiritualGuidance?: string;
  retryCount: number;
  timestamp: Date;
  dimensionContext?: string;
}

export interface SpiritualBiometricMetrics {
  totalAuthentications: number;
  successfulAuthentications: number;
  failedAuthentications: number;
  averageSpiritualScore: number;
  ethicalViolations: number;
  culturalSensitivityFlags: number;
  lastAuthentication: Date;
}

class CherekaBiometricAuth {
  private spiritualAuth: SpiritualAuthService;
  private ethicalValidator: EthicalValidator;
  private dimensionTracker: DimensionTracker;
  private config: SpiritualBiometricConfig;
  private metrics: SpiritualBiometricMetrics;
  private currentAttempts: number;
  private lastAttemptTime: Date;

  // Spiritual biometric constants
  private readonly SACRED_MAX_ATTEMPTS = 3;
  private readonly SPIRITUAL_GRACE_PERIOD = 30000; // 30 seconds
  private readonly MIN_SPIRITUAL_SCORE = 0.7;

  constructor() {
    this.spiritualAuth = new SpiritualAuthService();
    this.ethicalValidator = new EthicalValidator();
    this.dimensionTracker = new DimensionTracker();
    
    this.config = {
      enabled: true,
      requireSpiritualIntent: true,
      ethicalConsentRequired: true,
      maxAttempts: this.SACRED_MAX_ATTEMPTS,
      gracePeriod: this.SPIRITUAL_GRACE_PERIOD,
      fallbackToSacredPasscode: true,
      culturalSensitivity: 'high'
    };

    this.metrics = {
      totalAuthentications: 0,
      successfulAuthentications: 0,
      failedAuthentications: 0,
      averageSpiritualScore: 0,
      ethicalViolations: 0,
      culturalSensitivityFlags: 0,
      lastAuthentication: new Date()
    };

    this.currentAttempts = 0;
    this.lastAttemptTime = new Date();
    
    this.initializeSpiritualBiometrics();
  }

  /**
   * Initialize spiritual biometric system with ethical validation
   */
  private async initializeSpiritualBiometrics(): Promise<void> {
    try {
      // Check platform capabilities with spiritual consideration
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      
      if (!hasHardware) {
        throw new Error('Biometric hardware not available for spiritual authentication');
      }

      if (!isEnrolled) {
        throw new Error('No biometric credentials enrolled for spiritual access');
      }

      // Validate ethical compliance
      const ethicalCheck = await this.ethicalValidator.validateBiometricUsage({
        platform: Platform.OS,
        purpose: 'spiritual_authentication',
        culturalContext: this.config.culturalSensitivity
      });

      if (!ethicalCheck.approved) {
        throw new Error(`Ethical compliance failed: ${ethicalCheck.reason}`);
      }

      // Initialize spiritual authentication context
      await this.spiritualAuth.initializeBiometricContext({
        requireIntent: this.config.requireSpiritualIntent,
        culturalSensitivity: this.config.culturalSensitivity
      });

      console.log('🕊️ Spiritual Biometric Auth initialized successfully');

    } catch (error) {
      console.error('Failed to initialize spiritual biometrics:', error);
      throw error;
    }
  }

  /**
   * Authenticate with spiritual intent and ethical validation
   */
  async authenticateWithSpiritualIntent(
    purpose: string,
    spiritualContext?: string
  ): Promise<BiometricResult> {
    const startTime = Date.now();
    
    try {
      // Check attempt limits with grace period
      if (!this.canAttemptAuthentication()) {
        return {
          success: false,
          spiritualScore: 0,
          ethicalCompliance: false,
          error: 'Too many attempts. Please wait for spiritual grace period.',
          retryCount: this.currentAttempts,
          timestamp: new Date()
        };
      }

      // Track dimensional context
      const dimensionContext = await this.dimensionTracker.getCurrentContext();

      // Validate spiritual context
      const spiritualValidation = await this.spiritualAuth.validateAuthenticationIntent({
        purpose,
        context: spiritualContext,
        dimension: dimensionContext
      });

      if (!spiritualValidation.valid) {
        this.recordFailedAttempt();
        return {
          success: false,
          spiritualScore: spiritualValidation.score,
          ethicalCompliance: false,
          error: `Spiritual intent validation failed: ${spiritualValidation.reason}`,
          spiritualGuidance: spiritualValidation.guidance,
          retryCount: this.currentAttempts,
          timestamp: new Date(),
          dimensionContext
        };
      }

      // Perform biometric authentication
      const authResult = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate with Spiritual Intent',
        cancelLabel: 'Use Sacred Passcode',
        disableDeviceFallback: !this.config.fallbackToSacredPasscode,
        requireConfirmation: this.config.requireSpiritualIntent
      });

      this.currentAttempts++;

      if (authResult.success) {
        // Successful authentication - validate spiritual alignment
        const spiritualAlignment = await this.validateSpiritualAlignment(
          purpose,
          spiritualContext,
          dimensionContext
        );

        if (spiritualAlignment.success) {
          await this.recordSuccessfulAuthentication(spiritualAlignment.score);
          
          return {
            success: true,
            spiritualScore: spiritualAlignment.score,
            ethicalCompliance: true,
            spiritualGuidance: spiritualAlignment.guidance,
            retryCount: this.currentAttempts,
            timestamp: new Date(),
            dimensionContext
          };
        } else {
          // Biometric success but spiritual misalignment
          await this.recordSpiritualMisalignment();
          
          return {
            success: false,
            spiritualScore: spiritualAlignment.score,
            ethicalCompliance: false,
            error: 'Biometric success but spiritual misalignment detected',
            spiritualGuidance: spiritualAlignment.guidance,
            retryCount: this.currentAttempts,
            timestamp: new Date(),
            dimensionContext
          };
        }
      } else {
        // Biometric authentication failed
        await this.recordFailedAuthentication();
        
        return {
          success: false,
          spiritualScore: 0,
          ethicalCompliance: false,
          error: this.getSpiritualErrorMessage(authResult.error),
          retryCount: this.currentAttempts,
          timestamp: new Date(),
          dimensionContext
        };
      }

    } catch (error) {
      console.error('Spiritual biometric authentication error:', error);
      
      return {
        success: false,
        spiritualScore: 0,
        ethicalCompliance: false,
        error: 'Unexpected spiritual authentication error',
        retryCount: this.currentAttempts,
        timestamp: new Date()
      };
    } finally {
      // Track performance metrics
      const duration = Date.now() - startTime;
      await this.dimensionTracker.trackAuthenticationPerformance(duration, this.currentAttempts);
    }
  }

  /**
   * Validate spiritual alignment after biometric success
   */
  private async validateSpiritualAlignment(
    purpose: string,
    context?: string,
    dimension?: string
  ): Promise<{ success: boolean; score: number; guidance?: string }> {
    try {
      const alignmentCheck = await this.spiritualAuth.validateAlignment({
        authenticationMethod: 'biometric',
        purpose,
        context,
        dimension,
        timestamp: new Date()
      });

      // Check ethical compliance
      const ethicalCheck = await this.ethicalValidator.validatePostAuthentication({
        spiritualScore: alignmentCheck.score,
        culturalContext: this.config.culturalSensitivity,
        userIntent: purpose
      });

      if (!ethicalCheck.approved) {
        return {
          success: false,
          score: alignmentCheck.score,
          guidance: ethicalCheck.guidance
        };
      }

      return {
        success: alignmentCheck.score >= this.MIN_SPIRITUAL_SCORE,
        score: alignmentCheck.score,
        guidance: alignmentCheck.guidance
      };

    } catch (error) {
      console.error('Spiritual alignment validation error:', error);
      return {
        success: false,
        score: 0,
        guidance: 'Unable to validate spiritual alignment'
      };
    }
  }

  /**
   * Check if authentication can be attempted based on spiritual limits
   */
  private canAttemptAuthentication(): boolean {
    const now = new Date();
    const timeSinceLastAttempt = now.getTime() - this.lastAttemptTime.getTime();

    // Reset attempts if grace period has passed
    if (timeSinceLastAttempt > this.config.gracePeriod) {
      this.currentAttempts = 0;
    }

    // Check if within attempt limits
    if (this.currentAttempts >= this.config.maxAttempts) {
      return false;
    }

    this.lastAttemptTime = now;
    return true;
  }

  /**
   * Get spiritual error message for biometric failures
   */
  private getSpiritualErrorMessage(error: string): string {
    const errorMessages: { [key: string]: string } = {
      'user_cancel': 'Authentication cancelled. Please approach with spiritual focus.',
      'app_cancel': 'Authentication interrupted. Maintain mindful presence.',
      'system_cancel': 'System interrupted authentication. Re-center and try again.',
      'passcode_not_set': 'Sacred passcode not set. Please configure device security.',
      'lockout': 'Temporarily locked out. Practice patience and try again later.',
      'not_available': 'Biometric authentication not available in current spiritual state.',
      'not_enrolled': 'Biometric credentials not enrolled for spiritual access.',
      'unknown': 'Unknown spiritual authentication error. Seek guidance.'
    };

    return errorMessages[error] || 'Spiritual authentication failed. Maintain mindful intention.';
  }

  /**
   * Record successful authentication with spiritual metrics
   */
  private async recordSuccessfulAuthentication(spiritualScore: number): Promise<void> {
    this.metrics.totalAuthentications++;
    this.metrics.successfulAuthentications++;
    this.metrics.lastAuthentication = new Date();
    
    // Update average spiritual score
    this.metrics.averageSpiritualScore = 
      (this.metrics.averageSpiritualScore * (this.metrics.successfulAuthentications - 1) + spiritualScore) / 
      this.metrics.successfulAuthentications;

    // Reset attempt counter on success
    this.currentAttempts = 0;

    // Store metrics securely
    await SecureStore.setItemAsync(
      'spiritual_biometric_metrics',
      JSON.stringify(this.metrics)
    );

    // Track spiritual success
    await this.dimensionTracker.trackSpiritualEvent('biometric_success', {
      score: spiritualScore,
      attempts: this.currentAttempts
    });
  }

  /**
   * Record failed authentication attempt
   */
  private async recordFailedAttempt(): Promise<void> {
    this.metrics.totalAuthentications++;
    this.metrics.failedAuthentications++;

    await SecureStore.setItemAsync(
      'spiritual_biometric_metrics',
      JSON.stringify(this.metrics)
    );

    await this.dimensionTracker.trackSpiritualEvent('biometric_failure', {
      reason: 'spiritual_validation_failed',
      attempts: this.currentAttempts
    });
  }

  /**
   * Record failed biometric authentication
   */
  private async recordFailedAuthentication(): Promise<void> {
    this.metrics.totalAuthentications++;
    this.metrics.failedAuthentications++;

    await SecureStore.setItemAsync(
      'spiritual_biometric_metrics',
      JSON.stringify(this.metrics)
    );

    await this.dimensionTracker.trackSpiritualEvent('biometric_failure', {
      reason: 'biometric_authentication_failed',
      attempts: this.currentAttempts
    });
  }

  /**
   * Record spiritual misalignment
   */
  private async recordSpiritualMisalignment(): Promise<void> {
    this.metrics.ethicalViolations++;

    await SecureStore.setItemAsync(
      'spiritual_biometric_metrics',
      JSON.stringify(this.metrics)
    );

    await this.dimensionTracker.trackSpiritualEvent('spiritual_misalignment', {
      context: 'biometric_authentication',
      severity: 'medium'
    });
  }

  /**
   * Get current biometric configuration
   */
  getConfig(): SpiritualBiometricConfig {
    return { ...this.config };
  }

  /**
   * Update biometric configuration with ethical validation
   */
  async updateConfig(newConfig: Partial<SpiritualBiometricConfig>): Promise<void> {
    // Validate ethical compliance of new configuration
    const ethicalCheck = await this.ethicalValidator.validateConfigurationChange({
      current: this.config,
      proposed: newConfig,
      context: 'biometric_authentication'
    });

    if (!ethicalCheck.approved) {
      throw new Error(`Configuration update ethically prohibited: ${ethicalCheck.reason}`);
    }

    this.config = { ...this.config, ...newConfig };

    // Store updated configuration
    await SecureStore.setItemAsync(
      'spiritual_biometric_config',
      JSON.stringify(this.config)
    );
  }

  /**
   * Get spiritual biometric metrics
   */
  getMetrics(): SpiritualBiometricMetrics {
    return { ...this.metrics };
  }

  /**
   * Reset spiritual biometric system
   */
  async resetSystem(): Promise<void> {
    this.currentAttempts = 0;
    this.lastAttemptTime = new Date();
    
    this.metrics = {
      totalAuthentications: 0,
      successfulAuthentications: 0,
      failedAuthentications: 0,
      averageSpiritualScore: 0,
      ethicalViolations: 0,
      culturalSensitivityFlags: 0,
      lastAuthentication: new Date()
    };

    // Clear stored data
    await SecureStore.deleteItemAsync('spiritual_biometric_metrics');
    await SecureStore.deleteItemAsync('spiritual_biometric_config');

    // Reinitialize system
    await this.initializeSpiritualBiometrics();
  }

  /**
   * Check if spiritual biometrics are available
   */
  async isSpiritualBiometricsAvailable(): Promise<{
    available: boolean;
    hardware: boolean;
    enrolled: boolean;
    spirituallyReady: boolean;
    message: string;
  }> {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      const spiritualReady = await this.spiritualAuth.isReadyForBiometrics();

      return {
        available: hasHardware && isEnrolled && spiritualReady,
        hardware: hasHardware,
        enrolled: isEnrolled,
        spirituallyReady: spiritualReady,
        message: spiritualReady 
          ? 'Spiritual biometric authentication available' 
          : 'Spiritual preparation required for biometric access'
      };
    } catch (error) {
      return {
        available: false,
        hardware: false,
        enrolled: false,
        spirituallyReady: false,
        message: 'Unable to determine biometric availability'
      };
    }
  }

  /**
   * Export spiritual biometric data for legacy building
   */
  async exportSpiritualBiometricData(): Promise<{
    metrics: SpiritualBiometricMetrics;
    config: SpiritualBiometricConfig;
    spiritualInsights: any;
  }> {
    const ethicalCheck = await this.ethicalValidator.validateDataExport({
      dataType: 'biometric_metrics',
      purpose: 'legacy_building'
    });

    if (!ethicalCheck.approved) {
      throw new Error(`Data export ethically prohibited: ${ethicalCheck.reason}`);
    }

    const spiritualInsights = await this.spiritualAuth.generateBiometricInsights();

    return {
      metrics: this.getMetrics(),
      config: this.getConfig(),
      spiritualInsights
    };
  }
}

// Export singleton instance
export const biometricAuth = new CherekaBiometricAuth();

// Export types for spiritual integration
export type { SpiritualBiometricConfig, BiometricResult, SpiritualBiometricMetrics };

/**
 * Spiritual Biometric Hook for React Components
 */
export const useSpiritualBiometrics = () => {
  return {
    authenticate: biometricAuth.authenticateWithSpiritualIntent.bind(biometricAuth),
    getConfig: biometricAuth.getConfig.bind(biometricAuth),
    getMetrics: biometricAuth.getMetrics.bind(biometricAuth),
    isAvailable: biometricAuth.isSpiritualBiometricsAvailable.bind(biometricAuth),
    reset: biometricAuth.resetSystem.bind(biometricAuth)
  };
};

export default biometricAuth;