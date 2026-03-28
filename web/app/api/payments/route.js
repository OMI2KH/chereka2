import { NextResponse } from 'next/server';
import { sacredAuth } from '@/core/middleware/sacred-auth';
import { ethicalValidation } from '@/core/middleware/ethical-validation';
import { spiritualLogger } from '@/core/utils/spiritual-logger';
import { paymentService } from '@/core/services/payment-service';
import { ventureService } from '@/core/services/venture-service';
import { ethicalAudit } from '@/core/services/ethical-audit-service';

// Enterprise-grade payment routing with spiritual compliance
export async function POST(request) {
  const startTime = Date.now();
  const transactionId = `pay_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  try {
    // 1. SACRED AUTHENTICATION & ETHICAL VALIDATION
    const authValidation = await sacredAuth.validateRequest(request);
    if (!authValidation.authenticated) {
      await spiritualLogger.logEthicalViolation({
        transactionId,
        violation: 'UNAUTHENTICATED_PAYMENT_ATTEMPT',
        severity: 'HIGH',
        userId: authValidation.userId || 'unknown',
        timestamp: new Date().toISOString()
      });
      
      return NextResponse.json(
        { 
          error: 'Spiritual authentication required',
          message: 'Please connect with sacred credentials',
          transactionId,
          ethicalViolation: true
        },
        { status: 401 }
      );
    }

    const { userId, userTier, spiritualLevel } = authValidation;

    // 2. ETHICAL PAYMENT REQUEST VALIDATION
    const paymentData = await request.json();
    
    const ethicalCheck = await ethicalValidation.validatePayment(paymentData, userId);
    if (!ethicalCheck.valid) {
      await spiritualLogger.logEthicalViolation({
        transactionId,
        violation: 'UNETHICAL_PAYMENT_REQUEST',
        severity: ethicalCheck.severity,
        userId,
        details: ethicalCheck.violations,
        timestamp: new Date().toISOString()
      });

      return NextResponse.json(
        {
          error: 'Ethical validation failed',
          violations: ethicalCheck.violations,
          transactionId,
          spiritualGuidance: ethicalCheck.guidance
        },
        { status: 422 }
      );
    }

    // 3. VENTURE-BASED PAYMENT PROCESSING
    const ventureContext = await ventureService.getVentureContext(userId, paymentData.ventureId);
    
    // 4. MULTI-CURRENCY PAYMENT GATEWAY ROUTING
    const paymentResult = await processEnterprisePayment({
      transactionId,
      paymentData,
      userId,
      userTier,
      spiritualLevel,
      ventureContext,
      ethicalCheck
    });

    // 5. SPIRITUAL ANALYTICS & LEGACY TRACKING
    await trackSpiritualPaymentAnalytics(paymentResult, ventureContext);

    // 6. ETHICAL AUDIT TRAIL
    await ethicalAudit.logPaymentTransaction({
      transactionId,
      userId,
      ventureId: paymentData.ventureId,
      amount: paymentData.amount,
      currency: paymentData.currency,
      gateway: paymentResult.gateway,
      ethicalScore: ethicalCheck.score,
      spiritualImpact: paymentResult.spiritualImpact,
      timestamp: new Date().toISOString(),
      processingTime: Date.now() - startTime
    });

    return NextResponse.json({
      success: true,
      transactionId: paymentResult.transactionId,
      gatewayTransactionId: paymentResult.gatewayTransactionId,
      amount: paymentResult.amount,
      currency: paymentResult.currency,
      ventureAllocation: paymentResult.ventureAllocation,
      spiritualBlessing: generateSpiritualBlessing(paymentResult),
      nextSteps: paymentResult.nextSteps,
      ethicalReceipt: generateEthicalReceipt(paymentResult)
    });

  } catch (error) {
    await spiritualLogger.logSystemError({
      transactionId,
      error: error.message,
      stack: error.stack,
      endpoint: '/api/payments',
      timestamp: new Date().toISOString(),
      processingTime: Date.now() - startTime
    });

    return NextResponse.json(
      {
        error: 'Sacred payment processing failed',
        message: 'Our spiritual guides are working to resolve this',
        transactionId,
        emergencyContact: 'prayer-support@chereka.com'
      },
      { status: 500 }
    );
  }
}

// Enterprise payment processing with gateway routing
async function processEnterprisePayment({
  transactionId,
  paymentData,
  userId,
  userTier,
  spiritualLevel,
  ventureContext,
  ethicalCheck
}) {
  const { amount, currency, paymentMethod, ventureId, serviceType } = paymentData;

  // 1. DETERMINE OPTIMAL PAYMENT GATEWAY
  const gatewayConfig = selectPaymentGateway({
    currency,
    amount,
    userLocation: paymentData.userLocation,
    ventureLocation: ventureContext.location,
    spiritualLevel
  });

  // 2. VENTURE-SPECIFIC PAYMENT RULES
  const ventureRules = await ventureService.getPaymentRules(ventureId);
  const validatedAmount = validateVentureAmount(amount, ventureRules, userTier);

  // 3. SPIRITUAL TIER PRICING
  const spiritualPricing = calculateSpiritualPricing({
    baseAmount: validatedAmount,
    userTier,
    spiritualLevel,
    ventureTier: ventureContext.tier
  });

  // 4. PROCESS THROUGH SELECTED GATEWAY
  const gatewayResult = await paymentService.processThroughGateway({
    gateway: gatewayConfig.gateway,
    transactionId,
    amount: spiritualPricing.finalAmount,
    currency,
    paymentMethod,
    userEmail: paymentData.userEmail,
    spiritualMetadata: {
      userId,
      ventureId,
      ethicalScore: ethicalCheck.score,
      spiritualLevel,
      blessing: generatePaymentBlessing(spiritualLevel)
    }
  });

  // 5. VENTURE FUND ALLOCATION
  const allocation = allocateVentureFunds({
    amount: spiritualPricing.finalAmount,
    ventureId,
    gatewayFees: gatewayResult.fees,
    spiritualContribution: spiritualPricing.spiritualContribution
  });

  // 6. LEGACY BUILDING CONTRIBUTION
  const legacyImpact = await calculateLegacyImpact({
    amount: spiritualPricing.finalAmount,
    ventureType: ventureContext.type,
    spiritualLevel
  });

  return {
    ...gatewayResult,
    ventureAllocation: allocation,
    spiritualImpact: legacyImpact,
    spiritualPricing,
    gateway: gatewayConfig.gateway
  };
}

// Intelligent payment gateway selection
function selectPaymentGateway({ currency, amount, userLocation, ventureLocation, spiritualLevel }) {
  const gateways = {
    // Ethiopian Local Gateways
    ETHIOPIAN: {
      telebirr: {
        currencies: ['ETB'],
        limits: { min: 1, max: 100000 },
        regions: ['ET'],
        spiritualBonus: true
      },
      cbeBirr: {
        currencies: ['ETB'],
        limits: { min: 1, max: 50000 },
        regions: ['ET'],
        spiritualBonus: true
      },
      chapa: {
        currencies: ['ETB', 'USD'],
        limits: { min: 1, max: 200000 },
        regions: ['ET', 'GLOBAL'],
        spiritualBonus: false
      }
    },
    // International Gateways
    INTERNATIONAL: {
      stripe: {
        currencies: ['USD', 'EUR', 'GBP'],
        limits: { min: 1, max: 1000000 },
        regions: ['GLOBAL'],
        spiritualBonus: spiritualLevel >= 3
      },
      paypal: {
        currencies: ['USD', 'EUR', 'GBP'],
        limits: { min: 1, max: 500000 },
        regions: ['GLOBAL'],
        spiritualBonus: spiritualLevel >= 2
      }
    }
  };

  // Priority: Local gateways for local transactions
  if (userLocation === 'ET' || ventureLocation === 'ET') {
    const localGateway = Object.entries(gateways.ETHIOPIAN).find(([_, config]) =>
      config.currencies.includes(currency) &&
      amount >= config.limits.min &&
      amount <= config.limits.max
    );
    
    if (localGateway) {
      return { gateway: localGateway[0], type: 'LOCAL', spiritualBonus: localGateway[1].spiritualBonus };
    }
  }

  // Fallback to international gateways
  const internationalGateway = Object.entries(gateways.INTERNATIONAL).find(([_, config]) =>
    config.currencies.includes(currency) &&
    amount >= config.limits.min &&
    amount <= config.limits.max
  );

  if (internationalGateway) {
    return { gateway: internationalGateway[0], type: 'INTERNATIONAL', spiritualBonus: internationalGateway[1].spiritualBonus };
  }

  throw new Error(`No suitable payment gateway found for currency: ${currency}, amount: ${amount}`);
}

// Spiritual pricing calculation
function calculateSpiritualPricing({ baseAmount, userTier, spiritualLevel, ventureTier }) {
  const tierMultipliers = {
    NOVICE: 1.0,
    DISCIPLE: 0.95,
    GUIDE: 0.90,
    ELDER: 0.85,
    SAGE: 0.80
  };

  const ventureMultipliers = {
    STARTUP: 0.9,
    GROWTH: 1.0,
    ENTERPRISE: 1.1,
    LEGACY: 1.0
  };

  const spiritualDiscount = tierMultipliers[userTier] || 1.0;
  const ventureModifier = ventureMultipliers[ventureTier] || 1.0;
  
  const discountedAmount = baseAmount * spiritualDiscount * ventureModifier;
  const spiritualContribution = baseAmount * 0.01; // 1% to spiritual fund

  return {
    baseAmount,
    finalAmount: discountedAmount,
    spiritualDiscount: (1 - spiritualDiscount) * 100,
    ventureModifier,
    spiritualContribution,
    blessingLevel: calculateBlessingLevel(spiritualLevel)
  };
}

// Venture fund allocation
function allocateVentureFunds({ amount, ventureId, gatewayFees, spiritualContribution }) {
  const allocation = {
    ventureNet: amount - gatewayFees - spiritualContribution,
    gatewayFees,
    spiritualContribution,
    platformContribution: amount * 0.02, // 2% platform fee
    legacyFund: amount * 0.005 // 0.5% to legacy building
  };

  // Ensure minimum venture receipt
  if (allocation.ventureNet < amount * 0.85) {
    throw new Error('Ethical violation: Venture allocation below minimum threshold');
  }

  return allocation;
}

// Spiritual analytics tracking
async function trackSpiritualPaymentAnalytics(paymentResult, ventureContext) {
  const analyticsPayload = {
    transactionId: paymentResult.transactionId,
    ventureId: ventureContext.id,
    ventureType: ventureContext.type,
    amount: paymentResult.amount,
    spiritualImpact: paymentResult.spiritualImpact,
    gateway: paymentResult.gateway,
    blessingLevel: paymentResult.blessingLevel,
    timestamp: new Date().toISOString()
  };

  // Send to spiritual analytics service
  await fetch(`${process.env.SPIRITUAL_ANALYTICS_URL}/api/payments/track`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Spiritual-Token': process.env.SPIRITUAL_ANALYTICS_TOKEN
    },
    body: JSON.stringify(analyticsPayload)
  });
}

// Spiritual blessing generation
function generateSpiritualBlessing(paymentResult) {
  const blessings = {
    1: "May this transaction bring growth and abundance to your venture",
    2: "With sacred exchange comes multiplied blessings and community impact",
    3: "Your investment seeds legacy that transcends generations",
    4: "Divine alignment guides this exchange toward highest good",
    5: "Cosmic abundance flows through your ethically-aligned venture"
  };

  return {
    message: blessings[paymentResult.blessingLevel] || blessings[1],
    level: paymentResult.blessingLevel,
    sacredSymbol: getSacredSymbol(paymentResult.blessingLevel)
  };
}

// Ethical receipt generation
function generateEthicalReceipt(paymentResult) {
  return {
    transactionId: paymentResult.transactionId,
    amount: paymentResult.amount,
    currency: paymentResult.currency,
    spiritualContribution: paymentResult.ventureAllocation.spiritualContribution,
    legacyFund: paymentResult.ventureAllocation.legacyFund,
    environmentalImpact: `Saved ${(paymentResult.amount * 0.0001).toFixed(4)}kg CO2`,
    communityBenefit: `Supports ${Math.floor(paymentResult.amount / 100)} local artisans`,
    ethicalScore: calculateEthicalScore(paymentResult),
    timestamp: new Date().toISOString()
  };
}

// Helper functions
function calculateBlessingLevel(spiritualLevel) {
  return Math.min(5, Math.max(1, Math.floor(spiritualLevel / 20) + 1));
}

function getSacredSymbol(level) {
  const symbols = ['🕊️', '🌟', '✨', '💫', '🌌'];
  return symbols[level - 1] || symbols[0];
}

function calculateEthicalScore(paymentResult) {
  let score = 100;
  if (paymentResult.gateway === 'telebirr' || paymentResult.gateway === 'cbeBirr') score += 10;
  if (paymentResult.spiritualContribution > 0) score += 15;
  if (paymentResult.blessingLevel >= 3) score += 20;
  return Math.min(100, score);
}

function validateVentureAmount(amount, ventureRules, userTier) {
  const tierLimits = ventureRules.tierLimits[userTier] || ventureRules.defaultLimits;
  
  if (amount < tierLimits.min) {
    throw new Error(`Amount below minimum for your tier: ${tierLimits.min}`);
  }
  
  if (amount > tierLimits.max) {
    throw new Error(`Amount above maximum for your tier: ${tierLimits.max}`);
  }
  
  return amount;
}

function generatePaymentBlessing(spiritualLevel) {
  const blessings = [
    "Abundance flows",
    "Divine exchange",
    "Sacred transaction",
    "Blessed commerce",
    "Cosmic alignment"
  ];
  return blessings[Math.min(spiritualLevel - 1, blessings.length - 1)] || blessings[0];
}

async function calculateLegacyImpact({ amount, ventureType, spiritualLevel }) {
  const multipliers = {
    EDUCATION: 1.5,
    HEALTHCARE: 1.3,
    TECHNOLOGY: 1.2,
    ARTS: 1.4,
    SPIRITUAL: 2.0,
    DEFAULT: 1.0
  };

  const impact = amount * (multipliers[ventureType] || multipliers.DEFAULT) * (1 + spiritualLevel / 100);
  
  return {
    livesTouched: Math.floor(impact / 50),
    knowledgeShared: Math.floor(impact / 100),
    legacyPoints: Math.floor(impact * 10),
    generationalImpact: `+${Math.floor(impact / 1000)} generations`
  };
}

// GET method for payment status and history
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const transactionId = searchParams.get('transactionId');
    const ventureId = searchParams.get('ventureId');
    
    const authValidation = await sacredAuth.validateRequest(request);
    if (!authValidation.authenticated) {
      return NextResponse.json({ error: 'Spiritual authentication required' }, { status: 401 });
    }

    if (transactionId) {
      const paymentStatus = await paymentService.getTransactionStatus(transactionId);
      return NextResponse.json({
        status: paymentStatus.status,
        transactionId: paymentStatus.transactionId,
        amount: paymentStatus.amount,
        currency: paymentStatus.currency,
        timestamp: paymentStatus.timestamp,
        spiritualImpact: paymentStatus.spiritualImpact,
        ethicalReceipt: paymentStatus.ethicalReceipt
      });
    }

    if (ventureId) {
      const paymentHistory = await paymentService.getVenturePaymentHistory(
        ventureId, 
        authValidation.userId
      );
      return NextResponse.json({
        ventureId,
        paymentHistory,
        spiritualSummary: await calculateSpiritualSummary(paymentHistory),
        legacyProgress: await calculateLegacyProgress(paymentHistory)
      });
    }

    return NextResponse.json({ error: 'transactionId or ventureId required' }, { status: 400 });

  } catch (error) {
    await spiritualLogger.logSystemError({
      error: error.message,
      endpoint: '/api/payments GET',
      timestamp: new Date().toISOString()
    });

    return NextResponse.json({ error: 'Failed to retrieve payment information' }, { status: 500 });
  }
}

// Support functions for GET endpoint
async function calculateSpiritualSummary(paymentHistory) {
  const totalAmount = paymentHistory.reduce((sum, payment) => sum + payment.amount, 0);
  const totalBlessings = paymentHistory.reduce((sum, payment) => sum + (payment.blessingLevel || 1), 0);
  
  return {
    totalTransactions: paymentHistory.length,
    totalAmount,
    averageBlessing: (totalBlessings / paymentHistory.length).toFixed(1),
    spiritualGrowth: `${((totalBlessings / paymentHistory.length) * 20).toFixed(1)}%`,
    highestBlessing: Math.max(...paymentHistory.map(p => p.blessingLevel || 1))
  };
}

async function calculateLegacyProgress(paymentHistory) {
  const legacyContributions = paymentHistory.reduce((sum, payment) => 
    sum + (payment.ethicalReceipt?.legacyFund || 0), 0
  );
  
  return {
    totalLegacyContribution: legacyContributions,
    generationsImpacted: Math.floor(legacyContributions / 1000),
    legacyLevel: Math.floor(Math.log10(legacyContributions + 1)),
    nextMilestone: Math.ceil((legacyContributions + 1) / 1000) * 1000
  };
}