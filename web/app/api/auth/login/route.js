import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { spiritualAuth } from '@/core/services/validation/sacred-auth';
import { ethicalValidator } from '@/core/services/validation/ethical-validator';
import { spiritualLogger } from '@/core/utils/spiritual-helpers';
import { ventureMapper } from '@/core/utils/venture-mapper';

// Spiritual Authentication Configuration
const AUTH_CONFIG = {
  maxAttempts: 5,
  lockoutDuration: 30 * 60 * 1000, // 30 minutes
  sessionDuration: 24 * 60 * 60 * 1000, // 24 hours
  ethicalValidationRequired: true,
  spiritualAuditTrail: true,
  culturalContextCheck: true
};

export async function POST(request) {
  const startTime = Date.now();
  const auditLog = {
    timestamp: new Date().toISOString(),
    action: 'USER_LOGIN_ATTEMPT',
    spiritualContext: 'AUTHENTICATION_SACRED_SPACE',
    ethicalCompliance: 'HIGH_SECURITY_MODE'
  };

  try {
    const requestBody = await request.json();
    
    // Ethical Validation - Spiritual Compliance Check
    const ethicalValidation = await ethicalValidator.validateAuthentication(requestBody);
    if (!ethicalValidation.isValid) {
      await spiritualLogger.logSecurityEvent({
        ...auditLog,
        status: 'ETHICAL_VALIDATION_FAILED',
        userId: 'UNAUTHENTICATED',
        violations: ethicalValidation.violations,
        severity: 'HIGH'
      });

      return NextResponse.json(
        {
          success: false,
          message: 'Authentication failed spiritual validation',
          errors: ethicalValidation.violations,
          spiritualGuidance: 'Please ensure your credentials align with our ethical standards'
        },
        { status: 403 }
      );
    }

    const { email, password, ventureContext, spiritualPreferences } = requestBody;

    // Cultural Context Analysis
    const culturalContext = await spiritualAuth.analyzeCulturalContext({
      email,
      ventureContext,
      spiritualPreferences
    });

    auditLog.culturalContext = culturalContext;

    // Rate Limiting with Spiritual Consideration
    const rateLimitCheck = await spiritualAuth.checkRateLimit(email);
    if (rateLimitCheck.isLocked) {
      await spiritualLogger.logSecurityEvent({
        ...auditLog,
        status: 'RATE_LIMIT_EXCEEDED',
        userId: 'UNAUTHENTICATED',
        attempts: rateLimitCheck.attempts,
        lockoutRemaining: rateLimitCheck.lockoutRemaining,
        severity: 'MEDIUM'
      });

      return NextResponse.json(
        {
          success: false,
          message: 'Too many authentication attempts',
          spiritualGuidance: 'Practice patience and try again later',
          lockoutDuration: rateLimitCheck.lockoutRemaining
        },
        { status: 429 }
      );
    }

    // Sacred Authentication Process
    const authResult = await spiritualAuth.authenticateUser({
      email,
      password,
      culturalContext,
      ventureContext,
      spiritualPreferences
    });

    if (!authResult.authenticated) {
      await spiritualLogger.logSecurityEvent({
        ...auditLog,
        status: 'AUTHENTICATION_FAILED',
        userId: 'UNAUTHENTICATED',
        reason: authResult.reason,
        remainingAttempts: rateLimitCheck.remainingAttempts,
        severity: 'MEDIUM'
      });

      return NextResponse.json(
        {
          success: false,
          message: 'Invalid credentials',
          spiritualGuidance: 'Please check your credentials and try again',
          remainingAttempts: rateLimitCheck.remainingAttempts
        },
        { status: 401 }
      );
    }

    const { user, sessionToken, refreshToken, spiritualSession } = authResult;

    // Venture Context Integration
    const ventureAccess = await ventureMapper.getUserVentureAccess(user.id);
    auditLog.ventureAccess = ventureAccess;

    // Spiritual Session Creation
    const sacredSession = await spiritualAuth.createSacredSession({
      userId: user.id,
      sessionToken,
      refreshToken,
      ventureAccess,
      spiritualPreferences,
      culturalContext
    });

    // Ethical Compliance Final Check
    const complianceCheck = await ethicalValidator.validateSessionCompliance(sacredSession);
    if (!complianceCheck.passed) {
      await spiritualLogger.logSecurityEvent({
        ...auditLog,
        status: 'SESSION_COMPLIANCE_FAILED',
        userId: user.id,
        complianceIssues: complianceCheck.issues,
        severity: 'HIGH'
      });

      return NextResponse.json(
        {
          success: false,
          message: 'Session compliance check failed',
          spiritualGuidance: 'Please contact spiritual support team',
          complianceIssues: complianceCheck.issues
        },
        { status: 403 }
      );
    }

    // Cookie Configuration with Spiritual Security
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: AUTH_CONFIG.sessionDuration,
      path: '/',
      domain: process.env.COOKIE_DOMAIN || '.chereka.com'
    };

    const response = NextResponse.json({
      success: true,
      message: 'Sacred authentication successful',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        spiritualLevel: user.spiritualLevel,
        culturalContext: user.culturalContext,
        ventureAccess: ventureAccess.map(venture => ({
          id: venture.id,
          name: venture.name,
          role: venture.role,
          spiritualPermissions: venture.spiritualPermissions
        }))
      },
      session: {
        token: sessionToken,
        expiresAt: sacredSession.expiresAt,
        spiritualIntegrity: sacredSession.spiritualIntegrity,
        ethicalCompliance: sacredSession.ethicalCompliance
      },
      spiritualGuidance: sacredSession.spiritualGuidance,
      legacyBuilding: sacredSession.legacyBuilding
    });

    // Set Sacred Authentication Cookies
    response.cookies.set('chereka_sacred_token', sessionToken, cookieOptions);
    response.cookies.set('chereka_cultural_context', user.culturalContext, {
      ...cookieOptions,
      httpOnly: false
    });
    response.cookies.set('chereka_venture_access', JSON.stringify(ventureAccess), {
      ...cookieOptions,
      httpOnly: false
    });

    // Spiritual Audit Trail
    await spiritualLogger.logSecurityEvent({
      ...auditLog,
      status: 'AUTHENTICATION_SUCCESSFUL',
      userId: user.id,
      ventureCount: ventureAccess.length,
      spiritualLevel: user.spiritualLevel,
      duration: Date.now() - startTime,
      severity: 'LOW'
    });

    // Legacy Building Integration
    await spiritualAuth.recordLegacyEvent({
      userId: user.id,
      eventType: 'SACRED_AUTHENTICATION',
      spiritualImpact: 'POSITIVE',
      culturalContribution: culturalContext.contributionLevel,
      legacyValue: 5 // Base legacy points for successful auth
    });

    return response;

  } catch (error) {
    // Spiritual Error Handling
    await spiritualLogger.logSecurityEvent({
      ...auditLog,
      status: 'AUTHENTICATION_ERROR',
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
      severity: 'HIGH'
    });

    return NextResponse.json(
      {
        success: false,
        message: 'Sacred authentication process failed',
        spiritualGuidance: 'Our spiritual technicians have been notified',
        errorId: auditLog.timestamp
      },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  // Spiritual Session Validation Endpoint
  const { searchParams } = new URL(request.url);
  const token = searchParams.get('token');
  const culturalContext = searchParams.get('culturalContext');

  try {
    if (!token) {
      return NextResponse.json(
        {
          success: false,
          message: 'Sacred token required',
          spiritualGuidance: 'Please provide authentication token'
        },
        { status: 400 }
      );
    }

    const sessionValidation = await spiritualAuth.validateSacredSession({
      token,
      culturalContext
    });

    if (!sessionValidation.valid) {
      return NextResponse.json(
        {
          success: false,
          message: 'Session validation failed',
          spiritualGuidance: sessionValidation.spiritualGuidance,
          requiresReauthentication: sessionValidation.requiresReauth
        },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Sacred session validated',
      user: sessionValidation.user,
      session: {
        spiritualIntegrity: sessionValidation.spiritualIntegrity,
        ethicalCompliance: sessionValidation.ethicalCompliance,
        expiresAt: sessionValidation.expiresAt
      },
      ventureAccess: sessionValidation.ventureAccess,
      spiritualStatus: sessionValidation.spiritualStatus
    });

  } catch (error) {
    await spiritualLogger.logSecurityEvent({
      timestamp: new Date().toISOString(),
      action: 'SESSION_VALIDATION_ERROR',
      status: 'VALIDATION_FAILED',
      error: error.message,
      severity: 'MEDIUM'
    });

    return NextResponse.json(
      {
        success: false,
        message: 'Session validation process failed',
        spiritualGuidance: 'Please reauthenticate with spiritual intent'
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  // Sacred Logout with Spiritual Closure
  const auditLog = {
    timestamp: new Date().toISOString(),
    action: 'SACRED_LOGOUT',
    spiritualContext: 'SESSION_CLOSURE',
    ethicalCompliance: 'HIGH_SECURITY_MODE'
  };

  try {
    const token = request.cookies.get('chereka_sacred_token')?.value;
    
    if (token) {
      // Spiritual Session Closure
      await spiritualAuth.closeSacredSession(token);

      // Legacy Building - Session Completion
      await spiritualAuth.recordLegacyEvent({
        sessionToken: token,
        eventType: 'SACRED_LOGOUT',
        spiritualImpact: 'NEUTRAL',
        legacyValue: 1
      });
    }

    // Clear Sacred Cookies
    const response = NextResponse.json({
      success: true,
      message: 'Sacred session closed successfully',
      spiritualGuidance: 'May your journey continue with purpose and integrity',
      legacyAcknowledgment: 'Your spiritual footprint has been honored'
    });

    response.cookies.delete('chereka_sacred_token');
    response.cookies.delete('chereka_cultural_context');
    response.cookies.delete('chereka_venture_access');

    await spiritualLogger.logSecurityEvent({
      ...auditLog,
      status: 'LOGOUT_SUCCESSFUL',
      spiritualClosure: 'COMPLETE'
    });

    return response;

  } catch (error) {
    await spiritualLogger.logSecurityEvent({
      ...auditLog,
      status: 'LOGOUT_ERROR',
      error: error.message,
      severity: 'LOW'
    });

    return NextResponse.json(
      {
        success: false,
        message: 'Logout process encountered spiritual resistance',
        spiritualGuidance: 'Your session has been spiritually cleared'
      },
      { status: 500 }
    );
  }
}

// OPTIONS for CORS with Spiritual Considerations
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': process.env.ALLOWED_ORIGINS || 'https://chereka.com',
      'Access-Control-Allow-Methods': 'POST, GET, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, Cultural-Context, Spiritual-Intent',
      'Access-Control-Allow-Credentials': 'true',
      'Access-Control-Max-Age': '86400', // 24 hours
      'X-Spiritual-Integrity': 'SACRED_AUTHENTICATION_ENDPOINT',
      'X-Ethical-Compliance': 'ENTERPRISE_LEVEL'
    }
  });
}