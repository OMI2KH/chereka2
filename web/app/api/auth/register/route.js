import { NextResponse } from 'next/server';
import { sacredAuth } from '@/core/services/validation/sacred-auth';
import { ethicalValidator } from '@/core/services/validation/ethical-validator';
import { spiritualGuard } from '@/core/services/validation/spiritual-guard';
import { ventureService } from '@/core/services/api/venture-service';

// Spiritual rate limiting configuration
const RATE_LIMIT = {
  maxAttempts: 5,
  windowMs: 15 * 60 * 1000, // 15 minutes
  blockDuration: 30 * 60 * 1000, // 30 minutes
};

// In-memory store for rate limiting (replace with Redis in production)
const rateLimitStore = new Map();

/**
 * Enterprise-level user registration with spiritual validation
 * Implements Sacred Authentication System with ethical guardrails
 */
export async function POST(request) {
  const startTime = Date.now();
  const clientIP = request.headers.get('x-forwarded-for') || 'unknown';
  const userAgent = request.headers.get('user-agent') || 'unknown';

  try {
    // 1. Rate Limiting & Spiritual Protection
    const rateLimitKey = `register:${clientIP}`;
    const currentAttempts = rateLimitStore.get(rateLimitKey) || { count: 0, firstAttempt: Date.now() };
    
    if (currentAttempts.count >= RATE_LIMIT.maxAttempts) {
      const timeSinceFirstAttempt = Date.now() - currentAttempts.firstAttempt;
      
      if (timeSinceFirstAttempt < RATE_LIMIT.windowMs) {
        await spiritualGuard.logSuspiciousActivity({
          type: 'RATE_LIMIT_EXCEEDED',
          ip: clientIP,
          userAgent,
          timestamp: new Date().toISOString(),
          details: 'Too many registration attempts'
        });

        return NextResponse.json(
          {
            success: false,
            error: 'REGISTRATION_LIMIT_EXCEEDED',
            message: 'Too many registration attempts. Please try again later.',
            spiritualGuidance: 'Practice patience and discipline in your journey',
            retryAfter: Math.ceil((RATE_LIMIT.windowMs - timeSinceFirstAttempt) / 1000 / 60)
          },
          { status: 429 }
        );
      } else {
        // Reset counter if window has passed
        rateLimitStore.delete(rateLimitKey);
      }
    }

    // 2. Validate request body structure
    let requestBody;
    try {
      requestBody = await request.json();
    } catch (parseError) {
      return NextResponse.json(
        {
          success: false,
          error: 'INVALID_JSON',
          message: 'Invalid JSON in request body',
          spiritualGuidance: 'Truth begins with proper structure and form'
        },
        { status: 400 }
      );
    }

    // 3. Sacred Field Validation
    const requiredFields = ['email', 'password', 'firstName', 'lastName'];
    const missingFields = requiredFields.filter(field => !requestBody[field]);
    
    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'MISSING_REQUIRED_FIELDS',
          message: `Missing required fields: ${missingFields.join(', ')}`,
          missingFields,
          spiritualGuidance: 'Complete information reflects complete commitment'
        },
        { status: 400 }
      );
    }

    const { email, password, firstName, lastName, venturePreferences, spiritualBackground } = requestBody;

    // 4. Ethical Email Validation
    const emailValidation = await ethicalValidator.validateEmail(email);
    if (!emailValidation.isValid) {
      return NextResponse.json(
        {
          success: false,
          error: 'INVALID_EMAIL',
          message: emailValidation.message,
          spiritualGuidance: 'Authentic communication requires valid channels'
        },
        { status: 400 }
      );
    }

    // 5. Sacred Password Strength Validation
    const passwordValidation = sacredAuth.validatePasswordStrength(password);
    if (!passwordValidation.isValid) {
      return NextResponse.json(
        {
          success: false,
          error: 'WEAK_PASSWORD',
          message: passwordValidation.message,
          requirements: passwordValidation.requirements,
          spiritualGuidance: 'Strength in protection reflects strength in purpose'
        },
        { status: 400 }
      );
    }

    // 6. Spiritual Content Validation
    const spiritualValidation = await spiritualGuard.validateUserContent({
      firstName,
      lastName,
      email,
      spiritualBackground: spiritualBackground || '',
      userAgent,
      ip: clientIP
    });

    if (!spiritualValidation.approved) {
      await spiritualGuard.logSuspiciousActivity({
        type: 'SPIRITUAL_VALIDATION_FAILED',
        ip: clientIP,
        userAgent,
        timestamp: new Date().toISOString(),
        details: spiritualValidation.reason,
        flaggedContent: spiritualValidation.flaggedContent
      });

      return NextResponse.json(
        {
          success: false,
          error: 'SPIRITUAL_VALIDATION_FAILED',
          message: 'Content does not align with platform spiritual guidelines',
          reason: spiritualValidation.reason,
          spiritualGuidance: spiritualValidation.guidance || 'Align your intentions with truth and integrity'
        },
        { status: 403 }
      );
    }

    // 7. Check if user already exists
    const existingUser = await sacredAuth.findUserByEmail(email);
    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          error: 'USER_ALREADY_EXISTS',
          message: 'An account with this email already exists',
          spiritualGuidance: 'Each soul has its unique path - yours awaits discovery'
        },
        { status: 409 }
      );
    }

    // 8. Venture Ecosystem Integration
    let ventureAccess = [];
    if (venturePreferences && venturePreferences.length > 0) {
      ventureAccess = await ventureService.validateVentureAccess(venturePreferences);
    }

    // 9. Create Sacred User Account
    const userCreationResult = await sacredAuth.createUser({
      email,
      password,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      spiritualBackground: spiritualBackground?.trim(),
      ventureAccess,
      registrationData: {
        ip: clientIP,
        userAgent,
        timestamp: new Date().toISOString(),
        spiritualScore: spiritualValidation.spiritualScore || 0
      }
    });

    if (!userCreationResult.success) {
      throw new Error(`User creation failed: ${userCreationResult.error}`);
    }

    // 10. Generate Sacred Authentication Tokens
    const authTokens = await sacredAuth.generateAuthTokens({
      userId: userCreationResult.user.id,
      email: userCreationResult.user.email,
      ventures: ventureAccess,
      spiritualLevel: userCreationResult.user.spiritualLevel
    });

    // 11. Log Spiritual Registration Success
    await spiritualGuard.logSpiritualEvent({
      type: 'USER_REGISTRATION_SUCCESS',
      userId: userCreationResult.user.id,
      ip: clientIP,
      timestamp: new Date().toISOString(),
      spiritualScore: spiritualValidation.spiritualScore,
      ventureAccess: ventureAccess.length,
      message: 'New soul joined the spiritual technology journey'
    });

    // 12. Prepare Sacred Response
    const responseTime = Date.now() - startTime;
    const responseData = {
      success: true,
      message: 'Sacred account created successfully',
      data: {
        user: {
          id: userCreationResult.user.id,
          email: userCreationResult.user.email,
          firstName: userCreationResult.user.firstName,
          lastName: userCreationResult.user.lastName,
          spiritualLevel: userCreationResult.user.spiritualLevel,
          ventureAccess,
          isVerified: false
        },
        auth: {
          accessToken: authTokens.accessToken,
          refreshToken: authTokens.refreshToken,
          expiresIn: authTokens.expiresIn
        },
        spiritual: {
          guidance: 'Welcome to your spiritual technology journey. May your path be filled with truth, discipline, and faith.',
          initialScore: spiritualValidation.spiritualScore,
          nextLevelThreshold: 100
        }
      },
      meta: {
        responseTime: `${responseTime}ms`,
        timestamp: new Date().toISOString(),
        spiritualBlessing: 'May your digital journey reflect your highest spiritual aspirations'
      }
    };

    const response = NextResponse.json(responseData, { status: 201 });

    // 13. Set Sacred HTTP-only Cookies
    response.cookies.set('chereka_access_token', authTokens.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: authTokens.expiresIn,
      path: '/'
    });

    response.cookies.set('chereka_refresh_token', authTokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: '/'
    });

    // 14. Update rate limiting
    rateLimitStore.set(rateLimitKey, {
      count: currentAttempts.count + 1,
      firstAttempt: currentAttempts.firstAttempt || Date.now()
    });

    return response;

  } catch (error) {
    // 15. Enterprise Error Handling with Spiritual Context
    console.error('Sacred Registration Error:', {
      error: error.message,
      stack: error.stack,
      ip: clientIP,
      timestamp: new Date().toISOString()
    });

    await spiritualGuard.logSpiritualEvent({
      type: 'REGISTRATION_ERROR',
      ip: clientIP,
      userAgent,
      timestamp: new Date().toISOString(),
      error: error.message,
      severity: 'HIGH'
    });

    const responseTime = Date.now() - startTime;

    return NextResponse.json(
      {
        success: false,
        error: 'INTERNAL_SERVER_ERROR',
        message: 'Sacred registration process encountered an issue',
        spiritualGuidance: 'Even in technical challenges, find the spiritual lesson. Try again with renewed focus.',
        meta: {
          responseTime: `${responseTime}ms`,
          timestamp: new Date().toISOString(),
          requestId: generateRequestId()
        }
      },
      { status: 500 }
    );
  }
}

/**
 * Generate unique request ID for tracking
 */
function generateRequestId() {
  return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * OPTIONS handler for CORS preflight
 */
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': process.env.ALLOWED_ORIGINS || 'https://chereka.com',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Spiritual-Token',
      'Access-Control-Max-Age': '86400', // 24 hours
    },
  });
}