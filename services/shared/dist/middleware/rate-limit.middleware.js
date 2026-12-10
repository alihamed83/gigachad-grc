"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.RateLimitPresets = exports.CustomThrottlerGuard = void 0;
exports.RateLimit = RateLimit;
const common_1 = require("@nestjs/common");
const throttler_1 = require("@nestjs/throttler");
/**
 * Custom throttler guard that extracts client identifier for rate limiting
 *
 * Rate limiting is applied based on:
 * 1. IP address for unauthenticated requests
 * 2. User ID + IP for authenticated requests
 * 3. API Key for API requests
 */
let CustomThrottlerGuard = class CustomThrottlerGuard extends throttler_1.ThrottlerGuard {
    /**
     * Get a unique identifier for the requesting client
     */
    async getTracker(req) {
        // Extract IP address
        const ip = req.ip ||
            req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
            req.headers['x-real-ip'] ||
            req.connection?.remoteAddress ||
            'unknown';
        // If authenticated, include user ID for per-user limiting
        const userId = req.user?.userId || req.headers['x-user-id'];
        // If API key, use API key hash
        const apiKey = req.headers['x-api-key'];
        if (apiKey) {
            // Hash the API key for the tracker (don't store raw key)
            const crypto = await Promise.resolve().then(() => __importStar(require('crypto')));
            const keyHash = crypto.createHash('sha256').update(apiKey).digest('hex').substring(0, 16);
            return `api:${keyHash}`;
        }
        if (userId) {
            return `user:${userId}:${ip}`;
        }
        return `ip:${ip}`;
    }
    /**
     * Override to customize the throttle key per request
     */
    generateKey(context, tracker, throttlerName) {
        const req = context.switchToHttp().getRequest();
        const path = req.route?.path || req.url;
        // Create a key that includes the path for endpoint-specific limiting
        return `${throttlerName}:${tracker}:${path}`;
    }
    /**
     * Handle throttle exceptions with detailed logging
     */
    async throwThrottlingException(context, throttlerLimitDetail) {
        const req = context.switchToHttp().getRequest();
        const tracker = await this.getTracker(req);
        // Log rate limit hit for monitoring
        console.warn(`[RateLimit] Limit exceeded for ${tracker} on ${req.url}`);
        throw new throttler_1.ThrottlerException(`Too many requests. Please try again later.`);
    }
    /**
     * Skip rate limiting for certain paths (health checks, etc.)
     */
    async shouldSkip(context) {
        const req = context.switchToHttp().getRequest();
        const path = req.url;
        // Skip rate limiting for health checks and metrics
        const skipPaths = ['/health', '/api/health', '/metrics', '/api/docs'];
        return skipPaths.some(skip => path.startsWith(skip));
    }
};
exports.CustomThrottlerGuard = CustomThrottlerGuard;
exports.CustomThrottlerGuard = CustomThrottlerGuard = __decorate([
    (0, common_1.Injectable)()
], CustomThrottlerGuard);
/**
 * Rate limit configuration presets
 */
exports.RateLimitPresets = {
    // Standard API endpoints
    standard: {
        ttl: 60000, // 1 minute window
        limit: 100, // 100 requests per minute
    },
    // Strict limit for auth endpoints
    auth: {
        ttl: 60000, // 1 minute window
        limit: 5, // 5 requests per minute
    },
    // Very strict for sensitive operations
    sensitive: {
        ttl: 60000, // 1 minute window
        limit: 3, // 3 requests per minute
    },
    // Relaxed for read-heavy endpoints
    relaxed: {
        ttl: 60000, // 1 minute window
        limit: 200, // 200 requests per minute
    },
    // Export operations (resource intensive)
    export: {
        ttl: 60000, // 1 minute window
        limit: 10, // 10 requests per minute
    },
    // Seed/demo data operations
    seed: {
        ttl: 60000, // 1 minute window
        limit: 1, // 1 request per minute
    },
};
/**
 * Decorator for applying custom rate limits to specific endpoints
 */
function RateLimit(preset) {
    const config = typeof preset === 'string' ? exports.RateLimitPresets[preset] : preset;
    return function (target, propertyKey, descriptor) {
        // Store rate limit config as metadata
        Reflect.defineMetadata('rateLimit', config, target, propertyKey);
        return descriptor;
    };
}
//# sourceMappingURL=rate-limit.middleware.js.map