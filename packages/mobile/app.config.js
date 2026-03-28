const SpiritualConfig = {
  // DIMENSIONAL EXPERIENCE CONFIG
  dimensionalScroll: {
    enabled: true,
    parallaxDepth: 4,
    temporalLayers: 3,
    performanceMode: 'adaptive'
  },

  // SPIRITUAL ARCHITECTURE
  spiritualCore: {
    ethicalValidation: true,
    culturalContext: true,
    legacyBuilding: true,
    faithRespect: 'ALL_FAITHS'
  },

  // VENTURE ECOSYSTEM
  ventureManagement: {
    maxVentures: 10,
    portfolioSync: true,
    crossVentureAnalytics: true,
    sharedResources: true
  },

  // AI BRANDING STUDIO
  brandingStudio: {
    logoGenerator: true,
    colorHarmony: true,
    mockupGenerator: true,
    brandStrategy: true,
    ethicalAI: true
  },

  // PAYMENT SYSTEMS
  paymentGateways: {
    telebirr: true,
    cbeBirr: true,
    chapa: true,
    stripe: true,
    paypal: true
  },

  // SECURITY & COMPLIANCE
  security: {
    spiritualAuth: true,
    biometricSupport: true,
    ethicalDataProtection: true,
    culturalCompliance: true
  }
};

export default {
  expo: {
    name: process.env.APP_NAME || 'Chereka Platform',
    slug: 'chereka-mobile',
    version: '2.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    scheme: 'chereka',
    userInterfaceStyle: 'automatic',
    newArchEnabled: true,
    
    splash: {
      image: './assets/splash/sacred-splash.png',
      resizeMode: 'contain',
      backgroundColor: '#0A0A0A'
    },

    assetBundlePatterns: ['**/*'],
    
    ios: {
      supportsTablet: true,
      bundleIdentifier: process.env.IOS_BUNDLE_ID || 'com.chereka.platform',
      buildNumber: '2.0.0',
      config: {
        usesNonExemptEncryption: false
      },
      infoPlist: {
        NSCameraUsageDescription: 'Chereka uses camera for AR venture visualization and sacred geometry capture',
        NSLocationWhenInUseUsageDescription: 'Used for cultural context awareness and location-based spiritual content',
        NSFaceIDUsageDescription: 'Secure authentication using biometric spiritual verification',
        NSPhotoLibraryUsageDescription: 'Access photos for mockup generation and portfolio showcase'
      }
    },

    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#0A0A0A'
      },
      package: process.env.ANDROID_PACKAGE || 'com.chereka.platform',
      versionCode: 200,
      permissions: [
        'CAMERA',
        'RECORD_AUDIO',
        'READ_EXTERNAL_STORAGE',
        'WRITE_EXTERNAL_STORAGE',
        'ACCESS_FINE_LOCATION',
        'ACCESS_COARSE_LOCATION',
        'VIBRATE'
      ],
      config: {
        googleMaps: {
          apiKey: process.env.GOOGLE_MAPS_API_KEY
        }
      }
    },

    web: {
      favicon: './assets/favicon.png',
      bundler: 'metro'
    },

    plugins: [
      ['expo-camera', {
        cameraPermission: 'Allow Chereka to access your camera for AR venture visualization.'
      }],
      ['expo-location', {
        locationAlwaysAndWhenInUsePermission: 'Allow Chereka to access your location for cultural context-aware experiences.'
      }],
      ['expo-notifications', {
        icon: './assets/notification-icon.png',
        color: '#8B5CF6',
        defaultChannel: 'spiritual-alerts'
      }],
      ['expo-build-properties', {
        ios: {
          useFrameworks: 'static',
          deploymentTarget: '15.1'
        },
        android: {
          compileSdkVersion: 34,
          targetSdkVersion: 34,
          buildToolsVersion: '34.0.0',
          enableProguardInReleaseBuilds: true,
          enableShrinkResourcesInReleaseBuilds: true
        }
      }],
      'expo-router',
      'expo-secure-store',
      'expo-font'
    ],

    experiments: {
      tsconfigPaths: true,
      typedRoutes: true,
      reactNativeGestureHandler: true,
      reactNativeScreens: true,
      fabric: true
    },

    extra: {
      eas: {
        projectId: process.env.EAS_PROJECT_ID
      },
      spiritualConfig: SpiritualConfig,
      SPIRITUAL_AI_API_KEY: process.env.SPIRITUAL_AI_API_KEY,
      ETHICAL_VALIDATION_ENDPOINT: process.env.ETHICAL_VALIDATION_ENDPOINT,
      SACRED_GEOMETRY_ENGINE: process.env.SACRED_GEOMETRY_ENGINE,
      DIMENSIONAL_SCROLL_CONFIG: process.env.DIMENSIONAL_SCROLL_CONFIG,
      VENTURE_ECOSYSTEM_DB: process.env.VENTURE_ECOSYSTEM_DB,
      BRAND_STUDIO_AI_MODEL: process.env.BRAND_STUDIO_AI_MODEL,
      MOCKUP_GENERATION_ENGINE: process.env.MOCKUP_GENERATION_ENGINE,
      PAYMENT_GATEWAY_CONFIG: process.env.PAYMENT_GATEWAY_CONFIG,
      CULTURAL_CONTEXT_API: process.env.CULTURAL_CONTEXT_API,
      LEGACY_BUILDING_MODE: process.env.LEGACY_BUILDING_MODE
    },

    runtimeVersion: {
      policy: 'appVersion'
    },

    updates: {
      url: `https://u.expo.dev/${process.env.EAS_PROJECT_ID}`,
      fallbackToCacheTimeout: 3000,
      enabled: true,
      checkAutomatically: 'ON_LOAD'
    },

    notification: {
      icon: './assets/notification-icon.png',
      color: '#8B5CF6',
      iosDisplayInForeground: true
    },

    androidNavigationBar: {
      backgroundColor: '#0A0A0A',
      barStyle: 'light-content'
    },

    androidStatusBar: {
      backgroundColor: '#0A0A0A',
      barStyle: 'light-content'
    },

    primaryColor: '#8B5CF6'
  }
};