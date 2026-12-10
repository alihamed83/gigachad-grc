import { EventBus, GrcEvent } from './event-bus.interface';
export declare class RedisEventBus implements EventBus {
    private readonly logger;
    private publisher;
    private subscriber;
    private handlers;
    private isConnected;
    private subscribedChannels;
    constructor(redisUrl?: string);
    /**
     * Setup connection event handlers for resilience
     */
    private setupConnectionHandlers;
    /**
     * Setup event handlers for a Redis connection
     */
    private setupRedisEventHandlers;
    /**
     * Setup the subscriber message handler
     */
    private setupSubscriberMessageHandler;
    /**
     * Resubscribe to all channels after reconnection
     */
    private resubscribeAllChannels;
    publish<T>(channel: string, event: T): Promise<void>;
    subscribe<T>(channel: string, handler: (event: T) => void | Promise<void>): Promise<void>;
    unsubscribe(channel: string): Promise<void>;
    close(): Promise<void>;
    /**
     * Publish a typed GRC event
     */
    publishGrcEvent<T>(channel: string, event: GrcEvent<T>): Promise<void>;
    /**
     * Subscribe to typed GRC events
     */
    subscribeToGrcEvents<T>(channel: string, handler: (event: GrcEvent<T>) => void | Promise<void>): Promise<void>;
    /**
     * Check if connected to Redis
     */
    get connected(): boolean;
    /**
     * Health check for Redis connection
     * Returns status and latency information
     */
    healthCheck(): Promise<{
        status: 'healthy' | 'unhealthy' | 'degraded';
        latencyMs: number;
        subscriberConnected: boolean;
        publisherConnected: boolean;
        subscribedChannels: number;
    }>;
    /**
     * Get connection statistics
     */
    getStats(): {
        isConnected: boolean;
        subscribedChannels: number;
        activeHandlers: number;
    };
}
export declare function getEventBus(): RedisEventBus;
export declare function closeEventBus(): Promise<void>;
//# sourceMappingURL=redis-event-bus.d.ts.map