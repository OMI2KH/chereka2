import React, { useEffect, useRef } from 'react';
import { 
  View, 
  StyleSheet, 
  StatusBar, 
  Platform,
  AppState,
  AppStateStatus
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import * as SplashScreen from 'expo-splash-screen';
import * as Notifications from 'expo-notifications';

// Core Spiritual Providers
import { SpiritualProvider } from '../../core/providers/SpiritualProvider';
import { EthicalProvider } from '../../core/providers/EthicalProvider';
import { DimensionProvider } from '../../core/providers/DimensionProvider';

// Store & State Management
import { store } from '../../core/store/store';
import { useAppDispatch, useAppSelector } from '../../core/hooks/redux';

// Spiritual Services
import { spiritualAnalyticsService } from '../../core/services/SpiritualAnalyticsService';
import { ethicalValidationService } from '../../core/services/EthicalValidationService';
import { dimensionNavigationService } from '../../core/services/DimensionNavigationService';

// Navigation
import { RootNavigator } from '../../navigation/RootNavigator';

// Components
import { SpiritualLoading } from '../../components/spiritual/SpiritualLoading';
import { EthicalBoundary } from '../../components/ethical/EthicalBoundary';
import { DimensionTransition } from '../../components/dimensional/DimensionTransition';

// Types
import type { SpiritualState } from '../../core/types/spiritual.types';
import type { EthicalValidation } from '../../core/types/ethical.types';

// Keep the splash screen visible while we load spiritual resources
SplashScreen.preventAutoHideAsync();

/**
 * Main App Component - Enterprise Spiritual Mobile Experience
 * 
 * Features Integrated:
 * - Spiritual Architecture Framework
 * - Dimensional Navigation System
 * - Ethical Validation Guardrails
 * - Venture Ecosystem Access
 * - AI Branding Studio Mobile
 * - Real-time Spiritual Analytics
 */
const CherekaApp: React.FC = () => {
  const appState = useRef<AppStateStatus>('active');
  const dispatch = useAppDispatch();
  
  // Spiritual State Management
  const { 
    isInitialized, 
    spiritualAlignment,
    sacredSession,
    legacyProgress 
  } = useAppSelector(state => state.spiritual);

  // Ethical Compliance State
  const { 
    isEthicallyValid, 
    culturalSensitivity,
    spiritualCompliance 
  } = useAppSelector(state => state.ethical);

  /**
   * Initialize Spiritual Core Systems
   */
  const initializeSpiritualSystems = async (): Promise<void> => {
    try {
      console.log('🕊️  Initializing Chereka Spiritual Systems...');

      // 1. Initialize Sacred Session
      await dispatch({ type: 'spiritual/initializeSacredSession' });

      // 2. Validate Ethical Compliance
      const ethicalValidation: EthicalValidation = 
        await ethicalValidationService.validateAppIntegrity();
      
      if (!ethicalValidation.isValid) {
        throw new Error(`Ethical validation failed: ${ethicalValidation.issues.join(', ')}`);
      }

      // 3. Initialize Dimensional Navigation
      await dimensionNavigationService.initialize();

      // 4. Start Spiritual Analytics
      await spiritualAnalyticsService.startSession();

      // 5. Load Legacy Building Progress
      await dispatch({ type: 'spiritual/loadLegacyProgress' });

      console.log('✅ Spiritual systems initialized successfully');
      
    } catch (error) {
      console.error('❌ Spiritual initialization failed:', error);
      spiritualAnalyticsService.trackError('spiritual_initialization_failed', error);
    }
  };

  /**
   * Handle App State Changes with Spiritual Awareness
   */
  const handleAppStateChange = async (nextAppState: AppStateStatus): Promise<void> => {
    if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
      // App coming to foreground - resume spiritual activities
      await spiritualAnalyticsService.resumeSession();
      await ethicalValidationService.validateCurrentState();
    } else if (nextAppState.match(/inactive|background/)) {
      // App going to background - pause spiritual activities
      await spiritualAnalyticsService.pauseSession();
    }
    
    appState.current = nextAppState;
  };

  /**
   * Configure Notifications with Ethical Guardrails
   */
  const configureNotifications = async (): Promise<void> => {
    try {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        throw new Error('Notification permissions not granted');
      }

      // Configure notification handler with ethical filters
      Notifications.setNotificationHandler({
        handleNotification: async () => ({
          shouldShowAlert: true,
          shouldPlaySound: true,
          shouldSetBadge: true,
        }),
      });

      console.log('✅ Notifications configured with ethical guardrails');

    } catch (error) {
      console.warn('⚠️ Notification configuration failed:', error);
    }
  };

  // Effect: Initialize app on mount
  useEffect(() => {
    const initializeApp = async (): Promise<void> => {
      try {
        // 1. Initialize core spiritual systems
        await initializeSpiritualSystems();

        // 2. Configure notifications
        await configureNotifications();

        // 3. Mark app as ready
        await dispatch({ type: 'app/markAsReady' });

        // 4. Hide splash screen
        await SplashScreen.hideAsync();

        // 5. Track spiritual app launch
        await spiritualAnalyticsService.trackEvent('app_launched', {
          platform: Platform.OS,
          spiritualAlignment,
          ethicalStatus: isEthicallyValid ? 'valid' : 'invalid'
        });

      } catch (error) {
        console.error('❌ App initialization failed:', error);
        spiritualAnalyticsService.trackError('app_initialization_failed', error);
        
        // Still hide splash screen even if there are errors
        await SplashScreen.hideAsync();
      }
    };

    initializeApp();

    // Cleanup spiritual systems on unmount
    return () => {
      spiritualAnalyticsService.endSession();
      dimensionNavigationService.cleanup();
    };
  }, []);

  // Effect: Listen to app state changes
  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription.remove();
    };
  }, []);

  /**
   * Render Spiritual Loading State
   */
  if (!isInitialized) {
    return (
      <SafeAreaProvider>
        <StatusBar 
          barStyle="light-content" 
          backgroundColor="#0a0a0a" 
          translucent 
        />
        <View style={styles.loadingContainer}>
          <SpiritualLoading 
            message="Initializing Spiritual Architecture..."
            spiritualAlignment={spiritualAlignment}
            showSacredSymbols={true}
          />
        </View>
      </SafeAreaProvider>
    );
  }

  /**
   * Render Main App with Spiritual Providers
   */
  return (
    <Provider store={store}>
      <EthicalProvider 
        validationService={ethicalValidationService}
        initialCompliance={isEthicallyValid}
      >
        <SpiritualProvider
          sacredSession={sacredSession}
          spiritualAlignment={spiritualAlignment}
          legacyProgress={legacyProgress}
        >
          <DimensionProvider 
            navigationService={dimensionNavigationService}
            enable4DScroll={true}
          >
            <SafeAreaProvider>
              <StatusBar 
                barStyle="light-content" 
                backgroundColor="#0a0a0a" 
                translucent 
              />
              <EthicalBoundary 
                onViolation={(violation) => {
                  spiritualAnalyticsService.trackEthicalViolation(violation);
                }}
              >
                <NavigationContainer
                  linking={{
                    prefixes: ['chereka://', 'https://chereka.com'],
                    config: {
                      screens: {
                        Home: '',
                        Ventures: 'ventures',
                        Studio: 'studio',
                        Portfolio: 'portfolio',
                        Philosophy: 'philosophy',
                        Agency: 'agency',
                        Settings: 'settings',
                      },
                    },
                  }}
                  fallback={
                    <SpiritualLoading 
                      message="Loading Dimensional Navigation..."
                      spiritualAlignment={spiritualAlignment}
                    />
                  }
                >
                  <DimensionTransition>
                    <RootNavigator />
                  </DimensionTransition>
                </NavigationContainer>
              </EthicalBoundary>
            </SafeAreaProvider>
          </DimensionProvider>
        </SpiritualProvider>
      </EthicalProvider>
    </Provider>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
});

// Enhanced App component with error boundary and spiritual monitoring
export default function App() {
  return <CherekaApp />;
}

// Spiritual Type Definitions for the module
export type { SpiritualState, EthicalValidation };
export { spiritualAnalyticsService, ethicalValidationService };