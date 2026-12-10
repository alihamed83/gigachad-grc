"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisHealthIndicator = void 0;
const common_1 = require("@nestjs/common");
/**
 * Redis Health Indicator
 *
 * Provides health check functionality for Redis connections.
 * Can check both raw Redis clients and RedisEventBus instances.
 */
let RedisHealthIndicator = class RedisHealthIndicator {
    redisClient = null;
    redisEventBus = null;
    /**
     * Set the Redis client to use for health checks
     */
    setRedisClient(client) {
        this.redisClient = client;
    }
    /**
     * Set the Redis Event Bus to use for health checks
     */
    setRedisEventBus(eventBus) {
        this.redisEventBus = eventBus;
    }
    /**
     * Get status helper
     */
    getStatus(key, isHealthy, data) {
        return {
            [key]: {
                status: isHealthy ? 'up' : 'down',
                ...data,
            },
        };
    }
    /**
     * Check if Redis is healthy
     */
    async isHealthy(key) {
        // If using RedisEventBus, use its health check
        if (this.redisEventBus) {
            return this.checkEventBusHealth(key);
        }
        // If using raw Redis client
        if (this.redisClient) {
            return this.checkRedisClientHealth(key);
        }
        // No Redis configured - assume healthy (for services without Redis)
        return this.getStatus(key, true, { message: 'No Redis configured' });
    }
    /**
     * Check Redis Event Bus health
     */
    async checkEventBusHealth(key) {
        try {
            const health = await this.redisEventBus.healthCheck();
            const isHealthy = health.status === 'healthy';
            const isDegraded = health.status === 'degraded';
            // Treat degraded as healthy for readiness (at least partial connectivity)
            return this.getStatus(key, isHealthy || isDegraded, {
                // Use 'detailedStatus' to avoid conflict with the standard status field
                detailedStatus: health.status,
                latencyMs: health.latencyMs,
                subscriberConnected: health.subscriberConnected,
                publisherConnected: health.publisherConnected,
                subscribedChannels: health.subscribedChannels,
            });
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            return this.getStatus(key, false, { message: errorMessage });
        }
    }
    /**
     * Check raw Redis client health
     */
    async checkRedisClientHealth(key) {
        try {
            const startTime = Date.now();
            const result = await this.redisClient.ping();
            const latencyMs = Date.now() - startTime;
            const isHealthy = result === 'PONG';
            return this.getStatus(key, isHealthy, {
                latencyMs,
                clientStatus: this.redisClient.status,
            });
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            return this.getStatus(key, false, { message: errorMessage });
        }
    }
};
exports.RedisHealthIndicator = RedisHealthIndicator;
exports.RedisHealthIndicator = RedisHealthIndicator = __decorate([
    (0, common_1.Injectable)()
], RedisHealthIndicator);
//# sourceMappingURL=redis.health.js.map