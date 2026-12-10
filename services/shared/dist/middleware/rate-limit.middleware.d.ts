import { ExecutionContext } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
/**
 * Custom throttler guard that extracts client identifier for rate limiting
 *
 * Rate limiting is applied based on:
 * 1. IP address for unauthenticated requests
 * 2. User ID + IP for authenticated requests
 * 3. API Key for API requests
 */
export declare class CustomThrottlerGuard extends ThrottlerGuard {
    /**
     * Get a unique identifier for the requesting client
     */
    protected getTracker(req: Record<string, any>): Promise<string>;
    /**
     * Override to customize the throttle key per request
     */
    protected generateKey(context: ExecutionContext, tracker: string, throttlerName: string): string;
    /**
     * Handle throttle exceptions with detailed logging
     */
    protected throwThrottlingException(context: ExecutionContext, throttlerLimitDetail: any): Promise<void>;
    /**
     * Skip rate limiting for certain paths (health checks, etc.)
     */
    protected shouldSkip(context: ExecutionContext): Promise<boolean>;
}
/**
 * Rate limit configuration presets
 */
export declare const RateLimitPresets: {
    standard: {
        ttl: number;
        limit: number;
    };
    auth: {
        ttl: number;
        limit: number;
    };
    sensitive: {
        ttl: number;
        limit: number;
    };
    relaxed: {
        ttl: number;
        limit: number;
    };
    export: {
        ttl: number;
        limit: number;
    };
    seed: {
        ttl: number;
        limit: number;
    };
};
/**
 * Decorator for applying custom rate limits to specific endpoints
 */
export declare function RateLimit(preset: keyof typeof RateLimitPresets | {
    ttl: number;
    limit: number;
}): (target: any, propertyKey: string, descriptor: PropertyDescriptor) => PropertyDescriptor;
//# sourceMappingURL=rate-limit.middleware.d.ts.map