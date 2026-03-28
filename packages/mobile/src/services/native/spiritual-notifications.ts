/**
 * Spiritual Notifications Service
 * Enterprise-grade notification system with spiritual integrity and ethical compliance
 * @version 1.0.0
 * @package @chereka/spiritual-notifications
 */

import { Platform } from 'react-native';
import Notifications, { 
  AndroidImportance, 
  Notification, 
  NotificationRequest 
} from 'react-native-notifications';
import { SpiritualEvent, SacredTiming, EthicalPriority } from '../../shared/types/spiritual-types';
import { validateEthicalContent } from '../../shared/utils/ethical-validators';
import { calculateSacredTiming } from '../../shared/utils/spiritual-timing';
import { logSpiritualEvent } from '../analytics/spiritual-analytics';

// Types for spiritual notification system
export interface SpiritualNotification {
  id: string;
  title: string;
  body: string;
  category: SpiritualCategory;
  priority: EthicalPriority;
  timing: SacredTiming;
  metadata: SpiritualMetadata;
  actions?: SpiritualAction[];
  vibrationPattern?: number[];
  lightPattern?: LightPattern;
  sound?: SpiritualSound;
}

export interface SpiritualMetadata {
  ventureId?: string;
  pillar: 'truth' | 'discipline' | 'faith';
  spiritualIntent: string;
  culturalContext: string;
  legacyImpact: number;
  ethicalScore: number;
  expirationTime?: number;
}

export interface SpiritualAction {
  id: string;
  title: string;
  spiritualIntent: string;
  ethicalValidation: boolean;
  foreground: boolean;
  destructive?: boolean;
}

export interface SpiritualSound {
  name: string;
  culturalAppropriateness: boolean;
  spiritualHarmony: number;
  volume: number;
}

export interface LightPattern {
  colors: string[];
  pattern: number[];
  duration: number;
}

export enum SpiritualCategory {
  LEGACY_UPDATE = 'legacy_update',
  ETHICAL_ALERT = 'ethical_alert',
  VENTURE_MILESTONE = 'venture_milestone',
  SPIRITUAL_REMINDER = 'spiritual_reminder',
  COMMUNITY_IMPACT = 'community_impact',
  CULTURAL_EVENT = 'cultural_event',
  SYSTEM_UPDATE = 'system_update'
}

export enum NotificationChannel {
  SPIRITUAL_HIGH = 'spiritual_high_priority',
  ETHICAL_ALERTS = 'ethical_alerts',
  VENTURE_UPDATES = 'venture_updates',
  LEGACY_BUILDING = 'legacy_building',
  COMMUNITY_LOVE = 'community_love',
  CULTURAL_WISDOM = 'cultural_wisdom'
}

// Spiritual Notification Service Class
class SpiritualNotificationsService {
  private static instance: SpiritualNotificationsService;
  private isInitialized: boolean = false;
  private notificationChannels: Set<string> = new Set();
  private scheduledNotifications: Map<string, SpiritualNotification> = new Map();
  private spiritualListeners: Map<string, Function[]> = new Map();

  // Spiritual vibration patterns for different categories
  private readonly VIBRATION_PATTERNS = {
    [SpiritualCategory.LEGACY_UPDATE]: [0, 500, 200, 500],
    [SpiritualCategory.ETHICAL_ALERT]: [0, 300, 100, 300, 100, 300],
    [SpiritualCategory.VENTURE_MILESTONE]: [0, 200, 100, 200, 100, 200, 100, 200],
    [SpiritualCategory.SPIRITUAL_REMINDER]: [0, 1000],
    [SpiritualCategory.COMMUNITY_IMPACT]: [0, 400, 200, 400],
    [SpiritualCategory.CULTURAL_EVENT]: [0, 600, 300, 600]
  };

  // Spiritual light patterns for devices with LED support
  private readonly LIGHT_PATTERNS = {
    [SpiritualCategory.LEGACY_UPDATE]: {
      colors: ['#4ADE80', '#22D3EE'],
      pattern: [1000, 1000, 1000],
      duration: 3000
    },
    [SpiritualCategory.ETHICAL_ALERT]: {
      colors: ['#F87171', '#FBBF24'],
      pattern: [500, 500, 500, 500],
      duration: 2000
    },
    [SpiritualCategory.VENTURE_MILESTONE]: {
      colors: ['#A855F7', '#EC4899'],
      pattern: [300, 300, 300, 300, 300],
      duration: 1500
    }
  };

  private constructor() {
    this.initializeService();
  }

  public static getInstance(): SpiritualNotificationsService {
    if (!SpiritualNotificationsService.instance) {
      SpiritualNotificationsService.instance = new SpiritualNotificationsService();
    }
    return SpiritualNotificationsService.instance;
  }

  /**
   * Initialize the spiritual notification service
   */
  private async initializeService(): Promise<void> {
    try {
      // Request permissions with spiritual intent
      const permissions = await Notifications.requestPermissions();
      
      if (permissions) {
        await this.createSpiritualChannels();
        this.setupEventListeners();
        this.isInitialized = true;
        
        await logSpiritualEvent({
          type: 'NOTIFICATION_SERVICE_INIT',
          category: 'system',
          spiritualImpact: 0.8,
          metadata: { platform: Platform.OS, status: 'initialized' }
        });
      }
    } catch (error) {
      console.error('Failed to initialize spiritual notifications:', error);
      await logSpiritualEvent({
        type: 'NOTIFICATION_SERVICE_ERROR',
        category: 'system',
        spiritualImpact: -0.5,
        metadata: { error: error.message, platform: Platform.OS }
      });
    }
  }

  /**
   * Create spiritual notification channels with ethical considerations
   */
  private async createSpiritualChannels(): Promise<void> {
    if (Platform.OS === 'android') {
      const channels = [
        {
          channelId: NotificationChannel.SPIRITUAL_HIGH,
          name: 'Spiritual High Priority',
          description: 'Important spiritual updates and legacy building notifications',
          importance: AndroidImportance.HIGH,
          vibration: true,
          light: true,
          spiritualPriority: 1
        },
        {
          channelId: NotificationChannel.ETHICAL_ALERTS,
          name: 'Ethical Alerts',
          description: 'Notifications about ethical considerations and spiritual compliance',
          importance: AndroidImportance.HIGH,
          vibration: true,
          spiritualPriority: 1
        },
        {
          channelId: NotificationChannel.VENTURE_UPDATES,
          name: 'Venture Updates',
          description: 'Updates from your spiritual ventures and projects',
          importance: AndroidImportance.DEFAULT,
          vibration: true,
          spiritualPriority: 2
        },
        {
          channelId: NotificationChannel.LEGACY_BUILDING,
          name: 'Legacy Building',
          description: 'Notifications about your generational impact and legacy progress',
          importance: AndroidImportance.DEFAULT,
          spiritualPriority: 2
        },
        {
          channelId: NotificationChannel.COMMUNITY_LOVE,
          name: 'Community Love',
          description: 'Community updates and spiritual connections',
          importance: AndroidImportance.LOW,
          spiritualPriority: 3
        },
        {
          channelId: NotificationChannel.CULTURAL_WISDOM,
          name: 'Cultural Wisdom',
          description: 'Cultural events and traditional wisdom reminders',
          importance: AndroidImportance.LOW,
          spiritualPriority: 3
        }
      ];

      for (const channel of channels) {
        await Notifications.setNotificationChannel(channel);
        this.notificationChannels.add(channel.channelId);
      }
    }
  }

  /**
   * Setup spiritual event listeners
   */
  private setupEventListeners(): void {
    // Notification received in foreground
    Notifications.events().registerNotificationReceivedForeground(
      (notification: Notification, completion: (response: any) => void) => {
        this.handleForegroundNotification(notification);
        completion({ alert: true, sound: true, badge: true });
      }
    );

    // Notification opened
    Notifications.events().registerNotificationOpened(
      (notification: Notification, completion: () => void, action: any) => {
        this.handleNotificationOpened(notification, action);
        completion();
      }
    );

    // Remote notifications registration
    Notifications.events().registerRemoteNotificationsRegistered(
      (deviceToken: string) => {
        this.handleTokenRegistration(deviceToken);
      }
    );
  }

  /**
   * Send a spiritual notification with ethical validation
   */
  public async sendSpiritualNotification(
    notification: Omit<SpiritualNotification, 'id' | 'timing'>
  ): Promise<string> {
    try {
      // Validate ethical content
      const ethicalValidation = await validateEthicalContent({
        title: notification.title,
        body: notification.body,
        category: notification.category,
        culturalContext: notification.metadata.culturalContext
      });

      if (!ethicalValidation.valid) {
        throw new Error(`Ethical validation failed: ${ethicalValidation.reason}`);
      }

      // Calculate sacred timing
      const timing = await calculateSacredTiming(notification.category);
      
      const completeNotification: SpiritualNotification = {
        ...notification,
        id: this.generateSpiritualId(),
        timing
      };

      // Prepare notification request
      const request: NotificationRequest = {
        identifier: completeNotification.id,
        title: completeNotification.title,
        body: completeNotification.body,
        payload: {
          spiritualData: completeNotification.metadata,
          category: completeNotification.category,
          ethicalScore: completeNotification.metadata.ethicalScore
        },
        sound: completeNotification.sound?.name || 'default',
        badge: 1,
        type: 'spiritual',
        thread: completeNotification.metadata.ventureId
      };

      // Platform-specific configurations
      if (Platform.OS === 'android') {
        request.android = {
          channelId: this.getChannelForCategory(completeNotification.category),
          vibration: completeNotification.vibrationPattern || 
                    this.VIBRATION_PATTERNS[completeNotification.category],
          light: completeNotification.lightPattern || 
                 this.LIGHT_PATTERNS[completeNotification.category],
          priority: completeNotification.priority === 'high' ? 'high' : 'default',
          autoCancel: true,
          onlyAlertOnce: false
        };
      } else if (Platform.OS === 'ios') {
        request.ios = {
          threadId: completeNotification.metadata.ventureId,
          category: completeNotification.category,
          attachments: []
        };
      }

      // Schedule the notification
      await Notifications.postLocalNotification(request);
      
      // Store for potential cancellation
      this.scheduledNotifications.set(completeNotification.id, completeNotification);

      // Log spiritual event
      await logSpiritualEvent({
        type: 'NOTIFICATION_SENT',
        category: completeNotification.category,
        spiritualImpact: completeNotification.metadata.legacyImpact,
        metadata: {
          notificationId: completeNotification.id,
          ventureId: completeNotification.metadata.ventureId,
          pillar: completeNotification.metadata.pillar,
          ethicalScore: completeNotification.metadata.ethicalScore
        }
      });

      return completeNotification.id;

    } catch (error) {
      await logSpiritualEvent({
        type: 'NOTIFICATION_ERROR',
        category: 'system',
        spiritualImpact: -0.3,
        metadata: {
          error: error.message,
          notificationTitle: notification.title,
          category: notification.category
        }
      });
      throw error;
    }
  }

  /**
   * Schedule notification for sacred timing
   */
  public async scheduleSacredNotification(
    notification: Omit<SpiritualNotification, 'id' | 'timing'>,
    triggerDate: Date
  ): Promise<string> {
    const timing = await calculateSacredTiming(notification.category, triggerDate);
    
    const spiritualNotification: SpiritualNotification = {
      ...notification,
      id: this.generateSpiritualId(),
      timing
    };

    const request: NotificationRequest = {
      identifier: spiritualNotification.id,
      title: spiritualNotification.title,
      body: spiritualNotification.body,
      payload: {
        spiritualData: spiritualNotification.metadata,
        category: spiritualNotification.category
      },
      sound: spiritualNotification.sound?.name || 'default',
      trigger: {
        type: 'date',
        date: triggerDate.toISOString()
      }
    };

    if (Platform.OS === 'android') {
      request.android = {
        channelId: this.getChannelForCategory(spiritualNotification.category),
        vibration: this.VIBRATION_PATTERNS[spiritualNotification.category]
      };
    }

    await Notifications.scheduleLocalNotification(request);
    this.scheduledNotifications.set(spiritualNotification.id, spiritualNotification);

    return spiritualNotification.id;
  }

  /**
   * Cancel a spiritual notification
   */
  public async cancelNotification(notificationId: string): Promise<void> {
    try {
      await Notifications.cancelLocalNotification(notificationId);
      this.scheduledNotifications.delete(notificationId);
      
      await logSpiritualEvent({
        type: 'NOTIFICATION_CANCELLED',
        category: 'system',
        spiritualImpact: -0.1,
        metadata: { notificationId }
      });
    } catch (error) {
      console.error('Failed to cancel notification:', error);
    }
  }

  /**
   * Cancel all notifications for a venture
   */
  public async cancelVentureNotifications(ventureId: string): Promise<void> {
    const notificationsToCancel: string[] = [];
    
    this.scheduledNotifications.forEach((notification, id) => {
      if (notification.metadata.ventureId === ventureId) {
        notificationsToCancel.push(id);
      }
    });

    for (const notificationId of notificationsToCancel) {
      await this.cancelNotification(notificationId);
    }

    await logSpiritualEvent({
      type: 'VENTURE_NOTIFICATIONS_CLEARED',
      category: 'system',
      spiritualImpact: 0.2,
      metadata: { ventureId, cancelledCount: notificationsToCancel.length }
    });
  }

  /**
   * Get notification channel based on category
   */
  private getChannelForCategory(category: SpiritualCategory): string {
    switch (category) {
      case SpiritualCategory.ETHICAL_ALERT:
        return NotificationChannel.ETHICAL_ALERTS;
      case SpiritualCategory.LEGACY_UPDATE:
        return NotificationChannel.LEGACY_BUILDING;
      case SpiritualCategory.VENTURE_MILESTONE:
        return NotificationChannel.VENTURE_UPDATES;
      case SpiritualCategory.SPIRITUAL_REMINDER:
        return NotificationChannel.SPIRITUAL_HIGH;
      case SpiritualCategory.COMMUNITY_IMPACT:
        return NotificationChannel.COMMUNITY_LOVE;
      case SpiritualCategory.CULTURAL_EVENT:
        return NotificationChannel.CULTURAL_WISDOM;
      default:
        return NotificationChannel.SPIRITUAL_HIGH;
    }
  }

  /**
   * Handle foreground notification with spiritual consideration
   */
  private async handleForegroundNotification(notification: Notification): Promise<void> {
    const spiritualData = notification.payload?.spiritualData;
    
    if (spiritualData) {
      await logSpiritualEvent({
        type: 'NOTIFICATION_RECEIVED_FOREGROUND',
        category: notification.payload?.category || 'unknown',
        spiritualImpact: spiritualData.legacyImpact || 0,
        metadata: {
          notificationId: notification.identifier,
          ventureId: spiritualData.ventureId,
          pillar: spiritualData.pillar
        }
      });

      // Trigger spiritual listeners
      this.triggerListeners('foreground', {
        notification,
        spiritualData
      });
    }
  }

  /**
   * Handle notification opened with spiritual intent
   */
  private async handleNotificationOpened(notification: Notification, action: any): Promise<void> {
    const spiritualData = notification.payload?.spiritualData;
    
    await logSpiritualEvent({
      type: 'NOTIFICATION_OPENED',
      category: notification.payload?.category || 'unknown',
      spiritualImpact: spiritualData?.legacyImpact || 0,
      metadata: {
        notificationId: notification.identifier,
        action: action?.identifier,
        ventureId: spiritualData?.ventureId
      }
    });

    // Trigger opened listeners
    this.triggerListeners('opened', {
      notification,
      action,
      spiritualData
    });
  }

  /**
   * Handle token registration for remote notifications
   */
  private async handleTokenRegistration(deviceToken: string): Promise<void> {
    await logSpiritualEvent({
      type: 'NOTIFICATION_TOKEN_REGISTERED',
      category: 'system',
      spiritualImpact: 0.5,
      metadata: { deviceToken: deviceToken.substring(0, 10) + '...' }
    });

    // Here you would typically send the token to your spiritual backend
    // await this.registerTokenWithBackend(deviceToken);
  }

  /**
   * Add listener for spiritual notification events
   */
  public addListener(event: string, callback: Function): void {
    if (!this.spiritualListeners.has(event)) {
      this.spiritualListeners.set(event, []);
    }
    this.spiritualListeners.get(event)!.push(callback);
  }

  /**
   * Remove listener
   */
  public removeListener(event: string, callback: Function): void {
    const listeners = this.spiritualListeners.get(event);
    if (listeners) {
      const index = listeners.indexOf(callback);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    }
  }

  /**
   * Trigger spiritual event listeners
   */
  private triggerListeners(event: string, data: any): void {
    const listeners = this.spiritualListeners.get(event);
    if (listeners) {
      listeners.forEach(listener => {
        try {
          listener(data);
        } catch (error) {
          console.error(`Error in spiritual notification listener for ${event}:`, error);
        }
      });
    }
  }

  /**
   * Generate spiritual ID with timestamp and random component
   */
  private generateSpiritualId(): string {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 8);
    return `spiritual_${timestamp}_${random}`;
  }

  /**
   * Get service initialization status
   */
  public getInitializationStatus(): boolean {
    return this.isInitialized;
  }

  /**
   * Get scheduled notifications count
   */
  public getScheduledCount(): number {
    return this.scheduledNotifications.size;
  }

  /**
   * Clear all notifications (use with spiritual consideration)
   */
  public async clearAllNotifications(): Promise<void> {
    try {
      await Notifications.cancelAllLocalNotifications();
      this.scheduledNotifications.clear();
      
      await logSpiritualEvent({
        type: 'ALL_NOTIFICATIONS_CLEARED',
        category: 'system',
        spiritualImpact: 0.1,
        metadata: { clearedCount: this.scheduledNotifications.size }
      });
    } catch (error) {
      console.error('Failed to clear all notifications:', error);
    }
  }

  /**
   * Set spiritual badge count
   */
  public async setSpiritualBadgeCount(count: number): Promise<void> {
    try {
      await Notifications.setBadgeCount(count);
    } catch (error) {
      console.error('Failed to set badge count:', error);
    }
  }

  /**
   * Get current notification settings
   */
  public async getNotificationSettings(): Promise<any> {
    return await Notifications.getPermissions();
  }
}

// Export singleton instance
export const spiritualNotifications = SpiritualNotificationsService.getInstance();

// Pre-built spiritual notification templates
export const SpiritualNotificationTemplates = {
  legacyMilestone: (ventureName: string, milestone: string): Partial<SpiritualNotification> => ({
    title: 'Legacy Milestone Achieved 🎉',
    body: `Your venture "${ventureName}" has reached: ${milestone}`,
    category: SpiritualCategory.LEGACY_UPDATE,
    priority: 'high' as EthicalPriority,
    metadata: {
      pillar: 'faith',
      spiritualIntent: 'celebrate_legacy_progress',
      culturalContext: 'universal',
      legacyImpact: 0.8,
      ethicalScore: 0.9
    }
  }),

  ethicalReminder: (principle: string): Partial<SpiritualNotification> => ({
    title: 'Ethical Reminder ⚖️',
    body: `Remember your commitment to: ${principle}`,
    category: SpiritualCategory.ETHICAL_ALERT,
    priority: 'medium' as EthicalPriority,
    metadata: {
      pillar: 'truth',
      spiritualIntent: 'reinforce_ethical_commitment',
      culturalContext: 'universal',
      legacyImpact: 0.6,
      ethicalScore: 1.0
    }
  }),

  communityImpact: (impact: string): Partial<SpiritualNotification> => ({
    title: 'Community Impact 🌍',
    body: `Your work has created: ${impact}`,
    category: SpiritualCategory.COMMUNITY_IMPACT,
    priority: 'medium' as EthicalPriority,
    metadata: {
      pillar: 'discipline',
      spiritualIntent: 'acknowledge_community_contribution',
      culturalContext: 'universal',
      legacyImpact: 0.7,
      ethicalScore: 0.9
    }
  }),

  spiritualReflection: (question: string): Partial<SpiritualNotification> => ({
    title: 'Time for Reflection 🧘',
    body: `Consider: ${question}`,
    category: SpiritualCategory.SPIRITUAL_REMINDER,
    priority: 'low' as EthicalPriority,
    metadata: {
      pillar: 'faith',
      spiritualIntent: 'promote_spiritual_reflection',
      culturalContext: 'universal',
      legacyImpact: 0.5,
      ethicalScore: 0.9
    }
  })
};

export default spiritualNotifications;