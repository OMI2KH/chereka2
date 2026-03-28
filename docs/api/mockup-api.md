# Mockup API - Enterprise Documentation
*Spiritual Technology Compliant Mockup Generation System*

> **API Version:** 3.0.0 | **Status:** Production Ready  
> **Base URL:** `https://api.chereka.platform/v3/mockups`  
> **Authentication:** Sacred Auth Bearer Token  
> **Compliance:** Ethical AI Guidelines v2.0

---

## 🎯 QUICK START

### Generate Your First Ethical Mockup
```javascript
// Sacred-compliant mockup generation
const response = await fetch('https://api.chereka.platform/v3/mockups/generate', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer sacred_token_xyz',
    'Content-Type': 'application/json',
    'X-Spiritual-Context': 'african_heritage'
  },
  body: JSON.stringify({
    template: "business-card",
    brand: {
      name: "Legacy Ventures",
      colors: ["#1A5276", "#F1C40F"],
      logo: "base64_encoded_logo"
    },
    ethicalConstraints: {
      culturalAppropriateness: "strict",
      spiritualSymbolism: "contextual",
      accessibility: "wcag_aaa"
    }
  })
});

🔐 AUTHENTICATION & SECURITY
Sacred Authentication System
yaml

authentication:
  required_headers:
    Authorization: "Bearer {sacred_token}"
    X-Spiritual-Context: "{cultural_context}"
    X-Ethical-Mode: "{compliance_level}"
  token_types:
    user_token: "Standard user access"
    ai_token: "AI branding studio"
    venture_token: "Portfolio management"
    legacy_token: "Generational projects"

Spiritual Context Headers
javascript

// Required for ethical compliance
const spiritualHeaders = {
  'X-Spiritual-Context': 'african_heritage|global_universal|specific_culture',
  'X-Ethical-Mode': 'strict|moderate|minimal',
  'X-Cultural-Sensitivity': 'high|medium|low',
  'X-Legacy-Building': 'true|false'
};

🎨 MOCKUP GENERATION ENDPOINTS
POST /v3/mockups/generate

Sacred-Compliant Mockup Creation
Request Body
json

{
  "template": {
    "id": "business-card-ethiopian",
    "category": "stationery",
    "industry": "spiritual_technology",
    "culturalContext": "east_african"
  },
  "brand": {
    "name": "Sacred Ventures",
    "colors": {
      "primary": "#1A5276",
      "secondary": "#F1C40F", 
      "accent": "#922B21",
      "neutral": "#F8F9F9"
    },
    "logo": {
      "data": "base64_encoded_image",
      "format": "svg|png|jpg",
      "spiritualSymbolism": "ankh|cross|crescent|universal"
    },
    "typography": {
      "primary": "Ge'ez Inspired",
      "secondary": "Modern Sans"
    }
  },
  "content": {
    "headline": "Building Legacy Through Technology",
    "body": "Ethical AI solutions with spiritual integrity",
    "contact": {
      "phone": "+251911234567",
      "email": "sacred@ventures.et",
      "website": "https://sacred.ventures"
    }
  },
  "ethicalConstraints": {
    "culturalAppropriateness": "strict",
    "spiritualSymbolism": "contextual",
    "accessibility": "wcag_aaa",
    "generationalAppeal": "true",
    "legacyCompliance": "high"
  },
  "output": {
    "format": "png|jpg|pdf|svg",
    "quality": "print|web|mobile",
    "dimensions": {
      "width": 1200,
      "height": 800,
      "dpi": 300
    },
    "variants": ["light", "dark", "accessible"]
  }
}

Response
json

{
  "status": "success",
  "data": {
    "mockupId": "mock_sacred_xyz123",
    "previewUrl": "https://cdn.chereka.platform/mockups/xyz123.jpg",
    "downloads": {
      "web": "https://cdn.chereka.platform/mockups/xyz123-web.jpg",
      "print": "https://cdn.chereka.platform/mockups/xyz123-print.pdf",
      "mobile": "https://cdn.chereka.platform/mockups/xyz123-mobile.jpg"
    },
    "ethicalValidation": {
      "culturalAppropriateness": "approved",
      "spiritualCompliance": "verified",
      "accessibilityScore": 98,
      "legacyAlignment": "high"
    },
    "analytics": {
      "generationTime": "2.3s",
      "templateUsed": "business-card-ethiopian",
      "aiModel": "sacred-mockup-v3"
    }
  },
  "meta": {
    "spiritualAuditId": "audit_xyz789",
    "culturalContext": "east_african_verified",
    "legacyImpact": "positive"
  }
}

GET /v3/mockups/templates

Access Sacred Template Library
Query Parameters
javascript

const params = {
  category: 'stationery|digital|print|environmental',
  industry: 'spiritual_technology|education|healthcare|commerce',
  culturalContext: 'african|global|specific_region',
  accessibility: 'wcag_aa|wcag_aaa',
  spiritualLevel: 'high|medium|low'
};

Response
json

{
  "templates": [
    {
      "id": "business-card-ethiopian",
      "name": "Ethiopian Heritage Business Card",
      "category": "stationery",
      "culturalContext": "east_african",
      "preview": "https://cdn.chereka.platform/templates/business-card-ethiopian-preview.jpg",
      "ethicalRatings": {
        "culturalAppropriateness": 95,
        "spiritualAlignment": 92,
        "accessibility": 98,
        "generationalAppeal": 90
      },
      "dimensions": {
        "print": "3.5x2in",
        "digital": "1200x800px"
      },
      "tags": ["heritage", "professional", "sacred"]
    }
  ],
  "pagination": {
    "total": 150,
    "page": 1,
    "pages": 15
  }
}

🏢 VENTURE PORTFOLIO INTEGRATION
POST /v3/mockups/venture-batch

Generate Mockups for 10-Venture Portfolio
Request
json

{
  "venturePortfolio": [
    {
      "ventureId": "venture_1",
      "ventureName": "Sacred AI Labs",
      "brandIdentity": {
        "colors": ["#1A5276", "#F1C40F"],
        "logo": "base64_logo_1",
        "industry": "spiritual_technology"
      },
      "templates": ["business-card", "letterhead", "social-media"]
    },
    {
      "ventureId": "venture_2", 
      "ventureName": "Legacy Education",
      "brandIdentity": {
        "colors": ["#196F3D", "#F4D03F"],
        "logo": "base64_logo_2",
        "industry": "education"
      },
      "templates": ["brochure", "presentation", "web-banner"]
    }
  ],
  "consistency": {
    "maintainBrandFamily": true,
    "sharedDesignElements": ["sacred_geometry", "cultural_patterns"],
    "unifiedEthicalStandards": true
  },
  "output": {
    "format": "zip_package",
    "includeStyleGuide": true,
    "ventureRelationships": "cross_reference"
  }
}

Response
json

{
  "batchId": "batch_xyz789",
  "ventureMockups": {
    "venture_1": {
      "business-card": "https://cdn.chereka.platform/mockups/venture_1_business.jpg",
      "letterhead": "https://cdn.chereka.platform/mockups/venture_1_letterhead.pdf",
      "social-media": "https://cdn.chereka.platform/mockups/venture_1_social.jpg"
    },
    "venture_2": {
      "brochure": "https://cdn.chereka.platform/mockups/venture_2_brochure.pdf",
      "presentation": "https://cdn.chereka.platform/mockups/venture_2_presentation.pptx",
      "web-banner": "https://cdn.chereka.platform/mockups/venture_2_banner.jpg"
    }
  },
  "portfolioAssets": {
    "styleGuide": "https://cdn.chereka.platform/mockups/portfolio_style_guide.pdf",
    "brandRelationships": "https://cdn.chereka.platform/mockups/venture_relationships.json",
    "ethicalComplianceReport": "https://cdn.chereka.platform/mockups/ethical_report.pdf"
  }
}

🌐 DIMENSIONAL EXPERIENCE ENDPOINTS
POST /v3/mockups/dimensional

4D Scroll-Optimized Mockups
Request
json

{
  "dimensionalSettings": {
    "scrollType": "4d_parallax",
    "depthLayers": 5,
    "motionEffects": "sacred_geometry",
    "performance": "optimized_60fps"
  },
  "interactiveElements": {
    "hoverEffects": "spiritual_reveal",
    "clickAnimations": "ethical_engagement",
    "scrollTriggers": "dimensional_progression"
  },
  "output": {
    "format": "interactive_html",
    "compatibility": ["web", "mobile", "tablet"],
    "accessibility": "motion_safe"
  }
}

Response
json

{
  "dimensionalMockup": {
    "htmlBundle": "https://cdn.chereka.platform/mockups/dimensional_bundle.zip",
    "previewUrl": "https://preview.chereka.platform/dimensional/xyz123",
    "performanceMetrics": {
      "loadTime": "1.2s",
      "scrollPerformance": "60fps",
      "accessibilityScore": 96,
      "spiritualEngagement": "high"
    }
  }
}

🔍 VALIDATION & COMPLIANCE ENDPOINTS
POST /v3/mockups/validate-ethical

Pre-Generation Ethical Validation
Request
json

{
  "designElements": {
    "colors": ["#1A5276", "#F1C40F"],
    "symbols": ["ankh", "modern_abstract"],
    "typography": "Ge'ez Inspired Font",
    "imagery": "cultural_patterns"
  },
  "culturalContext": "east_african",
  "spiritualSensitivity": "high",
  "validationLevel": "comprehensive"
}

Response
json

{
  "validationResult": {
    "overallScore": 92,
    "culturalAppropriateness": {
      "score": 95,
      "issues": [],
      "recommendations": ["Consider adding more traditional patterns"]
    },
    "spiritualCompliance": {
      "score": 90,
      "issues": ["Symbol usage needs cultural context"],
      "recommendations": ["Add explanatory text for sacred symbols"]
    },
    "accessibility": {
      "score": 98,
      "issues": [],
      "recommendations": []
    }
  },
  "approvalStatus": "approved_with_recommendations"
}

GET /v3/mockups/compliance-report/{mockupId}

Generate Ethical Compliance Report
Response
json

{
  "complianceReport": {
    "mockupId": "mock_sacred_xyz123",
    "generatedAt": "2024-01-15T10:30:00Z",
    "ethicalScores": {
      "culturalAppropriateness": 95,
      "spiritualAlignment": 92,
      "accessibility": 98,
      "generationalAppeal": 90,
      "legacyBuilding": 88
    },
    "detailedAnalysis": {
      "colorHarmony": "culturally_appropriate",
      "symbolUsage": "spiritually_respectful", 
      "typography": "accessible_and_cultural",
      "layout": "ethically_optimized"
    },
    "recommendations": [
      "Consider adding alt-text for spiritual symbols",
      "Include cultural context in style guide"
    ]
  }
}

📊 ANALYTICS & REPORTING ENDPOINTS
GET /v3/mockups/analytics/usage

Mockup Generation Analytics
Query Parameters
javascript

const params = {
  period: '7d|30d|90d|1y',
  ventureId: 'optional_venture_filter',
  templateCategory: 'optional_category_filter'
};

Response
json

{
  "usageAnalytics": {
    "totalGenerations": 1250,
    "successRate": 98.2,
    "averageGenerationTime": "2.1s",
    "popularTemplates": [
      {
        "templateId": "business-card-ethiopian",
        "usageCount": 450,
        "successRate": 99.1
      }
    ],
    "ventureUsage": {
      "venture_1": 320,
      "venture_2": 280,
      "venture_3": 210
    }
  },
  "ethicalMetrics": {
    "averageCulturalScore": 93.5,
    "averageSpiritualScore": 91.8,
    "complianceRate": 97.8
  }
}

GET /v3/mockups/analytics/impact

Legacy Impact Analytics
Response
json

{
  "impactMetrics": {
    "generationalAppeal": {
      "score": 89,
      "trend": "improving",
      "factors": ["cultural_preservation", "ethical_design"]
    },
    "culturalContribution": {
      "score": 92,
      "trend": "stable", 
      "factors": ["heritage_designs", "local_adaptation"]
    },
    "spiritualAlignment": {
      "score": 91,
      "trend": "improving",
      "factors": ["symbol_respect", "contextual_usage"]
    }
  },
  "legacyProjection": {
    "fiveYearImpact": "high",
    "culturalPreservation": "significant",
    "generationalValue": "growing"
  }
}

🛠️ ADMINISTRATION ENDPOINTS
POST /v3/admin/mockups/templates

Add Sacred Template (Admin Only)
Request
json

{
  "template": {
    "id": "custom-sacred-template",
    "name": "Sacred Geometry Presentation",
    "category": "digital",
    "culturalContext": "universal_spiritual",
    "designFile": "base64_encoded_template",
    "ethicalSettings": {
      "allowedSymbols": ["sacred_geometry", "universal_patterns"],
      "prohibitedElements": ["religious_appropriation", "cultural_stereotypes"],
      "accessibilityRequirements": ["wcag_aaa", "reduced_motion"]
    }
  },
  "validation": {
    "culturalExpertReview": true,
    "spiritualComplianceCheck": true,
    "accessibilityAudit": true
  }
}

PUT /v3/admin/mockups/templates/{templateId}

Update Template with Ethical Review
Request
json

{
  "updates": {
    "ethicalSettings": {
      "culturalContext": "enhanced_african",
      "accessibility": "improved_contrast"
    }
  },
  "reviewNotes": {
    "culturalExpert": "Enhanced East African patterns",
    "spiritualAdvisor": "Improved sacred geometry usage",
    "accessibilityAuditor": "Better color contrast ratios"
  }
}

⚡ RATE LIMITS & QUOTAS
Enterprise Rate Limiting
yaml

rate_limits:
  standard_user:
    requests_per_minute: 60
    burst_capacity: 100
    daily_quota: 1000
  ai_studio:
    requests_per_minute: 200
    burst_capacity: 500
    daily_quota: 10000
  venture_portfolio:
    requests_per_minute: 300
    burst_capacity: 1000
    daily_quota: 50000
  admin:
    requests_per_minute: 1000
    burst_capacity: 5000
    daily_quota: 100000

Spiritual Quota Management
javascript

const spiritualQuotas = {
  culturalContexts: {
    african_heritage: "unlimited",
    global_universal: "unlimited", 
    specific_culture: "review_required"
  },
  sacredSymbols: {
    universal: "unlimited",
    cultural_specific: "moderate_limits",
    highly_sacred: "strict_controls"
  }
};

🚨 ERROR HANDLING
Common Error Responses
json

{
  "error": {
    "code": "ETHICAL_VIOLATION",
    "message": "Design elements violate cultural appropriateness guidelines",
    "details": {
      "violation": "Inappropriate use of sacred symbol: Ankh",
      "guideline": "Cultural Appropriateness Rule 4.2",
      "recommendation": "Use in proper cultural context with explanation"
    },
    "resolution": {
      "action": "Modify design elements",
      "resources": ["/docs/cultural-guidelines", "/api/validation"]
    }
  }
}

Spiritual Compliance Errors
yaml

error_codes:
  SPIRITUAL_VIOLATION:
    description: "Content violates spiritual guidelines"
    resolution: "Review sacred symbolism rules"
  CULTURAL_APPROPRIATION:
    description: "Design elements culturally inappropriate" 
    resolution: "Use cultural context validation endpoint"
  ACCESSIBILITY_FAILURE:
    description: "Mockup fails accessibility standards"
    resolution: "Run accessibility validation pre-check"

🔄 WEBHOOKS & REAL-TIME UPDATES
Mockup Generation Webhooks
json

{
  "webhook_url": "https://your-app.com/mockup-updates",
  "events": [
    "mockup.generation.completed",
    "mockup.ethical.validation.failed",
    "mockup.legacy.impact.calculated"
  ],
  "payload": {
    "event": "mockup.generation.completed",
    "data": {
      "mockupId": "mock_sacred_xyz123",
      "status": "completed",
      "previewUrl": "https://cdn.chereka.platform/mockups/xyz123.jpg",
      "ethicalScore": 92
    }
  }
}

📈 PERFORMANCE & SCALABILITY
Enterprise-Grade Performance
yaml

performance_metrics:
  average_response_time: "2.1s"
  p95_response_time: "3.8s" 
  availability: "99.95%"
  concurrent_users: "10,000+"
  daily_throughput: "100,000+ mockups"

Spiritual Optimization
javascript

const optimizationSettings = {
  caching: {
    ethicalValidations: "24h_cache",
    culturalContexts: "7d_cache", 
    templatePreviews: "30d_cache"
  },
  cdn: {
    globalDistribution: "6_continents",
    spiritualCompliance: "regional_adaptation",
    performance: "edge_optimized"
  }
};

🎯 INTEGRATION EXAMPLES
React Component Integration
jsx

import { useSacredMockup } from '@chereka/mockup-hooks';

const SacredMockupGenerator = ({ brand, venture }) => {
  const { generateMockup, isLoading, ethicalScore } = useSacredMockup();
  
  const handleGenerate = async () => {
    const result = await generateMockup({
      template: 'business-card-ethiopian',
      brand: brand.identity,
      ethicalConstraints: {
        culturalAppropriateness: 'strict',
        spiritualSymbolism: 'contextual'
      }
    });
    
    if (result.ethicalScore > 90) {
      // Proceed with high-quality mockup
    }
  };
  
  return (
    <div className="sacred-mockup-generator">
      <button onClick={handleGenerate} disabled={isLoading}>
        Generate Ethical Mockup
      </button>
      {ethicalScore && <EthicalBadge score={ethicalScore} />}
    </div>
  );
};

Node.js Server Integration
javascript

const { SacredMockupAPI } = require('@chereka/mockup-sdk');

const mockupAPI = new SacredMockupAPI({
  apiKey: process.env.SACRED_API_KEY,
  spiritualContext: 'african_heritage',
  ethicalMode: 'strict'
});

// Generate venture portfolio mockups
const portfolioMockups = await mockupAPI.generateVentureBatch({
  ventures: venturePortfolio,
  consistency: {
    maintainBrandFamily: true,
    unifiedEthicalStandards: true
  }
});

🛡️ COMPLIANCE & CERTIFICATION
Ethical Compliance Endpoints
javascript

// Verify API compliance status
const compliance = await fetch('/v3/mockups/compliance-status', {
  headers: { 'Authorization': 'Bearer sacred_token' }
});

// Response includes spiritual certification
{
  "compliance": {
    "ethicalGuidelines": "fully_compliant",
    "culturalStandards": "certified",
    "spiritualIntegrity": "verified",
    "accessibility": "wcag_aaa_certified"
  },
  "certifications": [
    "Sacred Technology Seal",
    "Cultural Appropriateness Certification", 
    "Universal Accessibility Badge"
  ]
}

API Version: 3.0.0 | Last Updated: 2024
Maintainer: Chereka Spiritual Technology Board
Compliance: Enterprise Ethical Standards v2.0
Support: api-support@chereka.platform

    "Building sacred technology that honors heritage while embracing innovation"
