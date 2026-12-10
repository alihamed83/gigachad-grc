/**
 * Circuit Breaker States
 */
export declare enum CircuitState {
    CLOSED = "CLOSED",// Normal operation - requests pass through
    OPEN = "OPEN",// Circuit tripped - requests fail fast
    HALF_OPEN = "HALF_OPEN"
}
/**
 * Circuit Breaker Configuration Options
 */
export interface CircuitBreakerOptions {
    /** Name for logging and metrics */
    name: string;
    /** Request timeout in milliseconds (default: 10000) */
    timeout?: number;
    /** Error threshold percentage to trip circuit (default: 50) */
    errorThresholdPercentage?: number;
    /** Time in ms before attempting reset (default: 30000) */
    resetTimeout?: number;
    /** Minimum requests before calculating error percentage (default: 5) */
    volumeThreshold?: number;
    /** Custom function to determine if error should count (default: all errors) */
    isFailure?: (error: Error) => boolean;
    /** Callback when circuit opens */
    onOpen?: () => void;
    /** Callback when circuit closes */
    onClose?: () => void;
    /** Callback when circuit half-opens */
    onHalfOpen?: () => void;
}
/**
 * Circuit Breaker Statistics
 */
export interface CircuitBreakerStats {
    state: CircuitState;
    failures: number;
    successes: number;
    totalRequests: number;
    lastFailureTime?: Date;
    lastSuccessTime?: Date;
}
/**
 * Circuit Breaker Error - thrown when circuit is open
 */
export declare class CircuitBreakerOpenError extends Error {
    constructor(name: string);
}
/**
 * Circuit Breaker Error - thrown when request times out
 */
export declare class CircuitBreakerTimeoutError extends Error {
    constructor(name: string, timeout: number);
}
/**
 * Circuit Breaker implementation for protecting external service calls.
 *
 * The circuit breaker pattern prevents cascade failures by:
 * - Monitoring failure rates of external calls
 * - Opening the circuit (failing fast) when error threshold is exceeded
 * - Periodically testing if the service has recovered
 * - Closing the circuit when service is healthy again
 *
 * @example
 * ```typescript
 * const breaker = new CircuitBreaker({
 *   name: 'external-api',
 *   timeout: 5000,
 *   errorThresholdPercentage: 50,
 *   resetTimeout: 30000,
 * });
 *
 * const result = await breaker.fire(() => fetch('https://api.example.com/data'));
 * ```
 */
export declare class CircuitBreaker<T = unknown> {
    private readonly logger;
    private state;
    private failures;
    private successes;
    private lastFailureTime?;
    private lastSuccessTime?;
    private resetTimer?;
    private readonly name;
    private readonly timeout;
    private readonly errorThresholdPercentage;
    private readonly resetTimeout;
    private readonly volumeThreshold;
    private readonly isFailure;
    private readonly onOpen?;
    private readonly onClose?;
    private readonly onHalfOpen?;
    constructor(options: CircuitBreakerOptions);
    /**
     * Execute a function through the circuit breaker
     */
    fire(fn: () => Promise<T>): Promise<T>;
    /**
     * Execute function with timeout protection
     */
    private executeWithTimeout;
    /**
     * Handle successful request
     */
    private onSuccess;
    /**
     * Handle failed request
     */
    private onFailure;
    /**
     * Check if circuit should trip open
     */
    private shouldTrip;
    /**
     * Open the circuit (fail fast mode)
     */
    private open;
    /**
     * Half-open the circuit (testing mode)
     */
    private halfOpen;
    /**
     * Close the circuit (normal operation)
     */
    private close;
    /**
     * Get current circuit breaker statistics
     */
    getStats(): CircuitBreakerStats;
    /**
     * Get current circuit state
     */
    getState(): CircuitState;
    /**
     * Check if circuit is allowing requests
     */
    isAllowingRequests(): boolean;
    /**
     * Force reset the circuit breaker (for testing/admin)
     */
    reset(): void;
}
/**
 * Factory function to create a circuit breaker with sensible defaults
 */
export declare function createCircuitBreaker<T = unknown>(name: string, options?: Partial<Omit<CircuitBreakerOptions, 'name'>>): CircuitBreaker<T>;
/**
 * Registry to manage multiple circuit breakers
 */
export declare class CircuitBreakerRegistry {
    private readonly breakers;
    /**
     * Get or create a circuit breaker by name
     */
    getOrCreate<T = unknown>(name: string, options?: Partial<Omit<CircuitBreakerOptions, 'name'>>): CircuitBreaker<T>;
    /**
     * Get all circuit breaker statistics
     */
    getAllStats(): Record<string, CircuitBreakerStats>;
    /**
     * Reset all circuit breakers
     */
    resetAll(): void;
}
export declare const circuitBreakerRegistry: CircuitBreakerRegistry;
//# sourceMappingURL=circuit-breaker.d.ts.map