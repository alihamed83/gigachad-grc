import { HealthIndicatorResult } from './prisma.health';
/**
 * Interface for Redis client health check
 */
interface IRedisClient {
    ping: () => Promise<string>;
    status?: string;
}
/**
 * Interface for Redis Event Bus health check
 */
interface IRedisEventBus {
    healthCheck: () => Promise<{
        status: 'healthy' | 'unhealthy' | 'degraded';
        latencyMs: number;
        subscriberConnected: boolean;
        publisherConnected: boolean;
        subscribedChannels: number;
    }>;
    connected: boolean;
}
/**
 * Redis Health Indicator
 *
 * Provides health check functionality for Redis connections.
 * Can check both raw Redis clients and RedisEventBus instances.
 */
export declare class RedisHealthIndicator {
    private redisClient;
    private redisEventBus;
    /**
     * Set the Redis client to use for health checks
     */
    setRedisClient(client: IRedisClient): void;
    /**
     * Set the Redis Event Bus to use for health checks
     */
    setRedisEventBus(eventBus: IRedisEventBus): void;
    /**
     * Get status helper
     */
    protected getStatus(key: string, isHealthy: boolean, data?: Record<string, unknown>): HealthIndicatorResult;
    /**
     * Check if Redis is healthy
     */
    isHealthy(key: string): Promise<HealthIndicatorResult>;
    /**
     * Check Redis Event Bus health
     */
    private checkEventBusHealth;
    /**
     * Check raw Redis client health
     */
    private checkRedisClientHealth;
}
export {};
//# sourceMappingURL=redis.health.d.ts.map