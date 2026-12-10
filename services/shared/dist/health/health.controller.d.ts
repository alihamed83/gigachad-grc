import { PrismaHealthIndicator } from './prisma.health';
import { RedisHealthIndicator } from './redis.health';
interface HealthCheckResponse {
    status: 'ok' | 'error';
    info?: Record<string, any>;
    error?: Record<string, any>;
    details?: Record<string, any>;
}
export declare class HealthController {
    private prisma;
    private redis?;
    constructor(prisma: PrismaHealthIndicator, redis?: RedisHealthIndicator | undefined);
    /**
     * Get memory usage stats
     */
    private getMemoryStats;
    /**
     * Check if memory is within limits
     */
    private checkMemory;
    /**
     * Liveness probe - indicates the service is running
     * Used by container orchestrators to restart unhealthy containers
     */
    checkLive(): Promise<HealthCheckResponse>;
    /**
     * Readiness probe - indicates the service is ready to accept traffic
     * Checks database connectivity, Redis, and other dependencies
     */
    checkReady(): Promise<HealthCheckResponse>;
    /**
     * Full health check - comprehensive status including all dependencies
     */
    check(): Promise<HealthCheckResponse>;
}
export {};
//# sourceMappingURL=health.controller.d.ts.map