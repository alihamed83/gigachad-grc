"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.circuitBreakerRegistry = exports.CircuitBreakerRegistry = exports.CircuitBreaker = exports.CircuitBreakerTimeoutError = exports.CircuitBreakerOpenError = exports.CircuitState = void 0;
exports.createCircuitBreaker = createCircuitBreaker;
const common_1 = require("@nestjs/common");
/**
 * Circuit Breaker States
 */
var CircuitState;
(function (CircuitState) {
    CircuitState["CLOSED"] = "CLOSED";
    CircuitState["OPEN"] = "OPEN";
    CircuitState["HALF_OPEN"] = "HALF_OPEN"; // Testing if service recovered
})(CircuitState || (exports.CircuitState = CircuitState = {}));
/**
 * Circuit Breaker Error - thrown when circuit is open
 */
class CircuitBreakerOpenError extends Error {
    constructor(name) {
        super(`Circuit breaker '${name}' is OPEN - failing fast`);
        this.name = 'CircuitBreakerOpenError';
    }
}
exports.CircuitBreakerOpenError = CircuitBreakerOpenError;
/**
 * Circuit Breaker Error - thrown when request times out
 */
class CircuitBreakerTimeoutError extends Error {
    constructor(name, timeout) {
        super(`Circuit breaker '${name}' request timed out after ${timeout}ms`);
        this.name = 'CircuitBreakerTimeoutError';
    }
}
exports.CircuitBreakerTimeoutError = CircuitBreakerTimeoutError;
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
class CircuitBreaker {
    logger = new common_1.Logger('CircuitBreaker');
    state = CircuitState.CLOSED;
    failures = 0;
    successes = 0;
    lastFailureTime;
    lastSuccessTime;
    resetTimer;
    name;
    timeout;
    errorThresholdPercentage;
    resetTimeout;
    volumeThreshold;
    isFailure;
    onOpen;
    onClose;
    onHalfOpen;
    constructor(options) {
        this.name = options.name;
        this.timeout = options.timeout ?? 10000;
        this.errorThresholdPercentage = options.errorThresholdPercentage ?? 50;
        this.resetTimeout = options.resetTimeout ?? 30000;
        this.volumeThreshold = options.volumeThreshold ?? 5;
        this.isFailure = options.isFailure ?? (() => true);
        this.onOpen = options.onOpen;
        this.onClose = options.onClose;
        this.onHalfOpen = options.onHalfOpen;
    }
    /**
     * Execute a function through the circuit breaker
     */
    async fire(fn) {
        if (this.state === CircuitState.OPEN) {
            throw new CircuitBreakerOpenError(this.name);
        }
        try {
            const result = await this.executeWithTimeout(fn);
            this.onSuccess();
            return result;
        }
        catch (error) {
            if (this.isFailure(error)) {
                this.onFailure();
            }
            throw error;
        }
    }
    /**
     * Execute function with timeout protection
     */
    async executeWithTimeout(fn) {
        return new Promise((resolve, reject) => {
            const timeoutId = setTimeout(() => {
                reject(new CircuitBreakerTimeoutError(this.name, this.timeout));
            }, this.timeout);
            fn()
                .then((result) => {
                clearTimeout(timeoutId);
                resolve(result);
            })
                .catch((error) => {
                clearTimeout(timeoutId);
                reject(error);
            });
        });
    }
    /**
     * Handle successful request
     */
    onSuccess() {
        this.successes++;
        this.lastSuccessTime = new Date();
        if (this.state === CircuitState.HALF_OPEN) {
            this.close();
        }
    }
    /**
     * Handle failed request
     */
    onFailure() {
        this.failures++;
        this.lastFailureTime = new Date();
        if (this.state === CircuitState.HALF_OPEN) {
            this.open();
            return;
        }
        if (this.shouldTrip()) {
            this.open();
        }
    }
    /**
     * Check if circuit should trip open
     */
    shouldTrip() {
        const total = this.failures + this.successes;
        if (total < this.volumeThreshold) {
            return false;
        }
        const errorPercentage = (this.failures / total) * 100;
        return errorPercentage >= this.errorThresholdPercentage;
    }
    /**
     * Open the circuit (fail fast mode)
     */
    open() {
        if (this.state === CircuitState.OPEN)
            return;
        this.state = CircuitState.OPEN;
        this.logger.warn(`Circuit breaker '${this.name}' OPENED - failing fast`);
        this.onOpen?.();
        // Schedule half-open transition
        this.resetTimer = setTimeout(() => {
            this.halfOpen();
        }, this.resetTimeout);
    }
    /**
     * Half-open the circuit (testing mode)
     */
    halfOpen() {
        this.state = CircuitState.HALF_OPEN;
        this.logger.log(`Circuit breaker '${this.name}' HALF-OPEN - testing recovery`);
        this.onHalfOpen?.();
    }
    /**
     * Close the circuit (normal operation)
     */
    close() {
        if (this.resetTimer) {
            clearTimeout(this.resetTimer);
            this.resetTimer = undefined;
        }
        this.state = CircuitState.CLOSED;
        this.failures = 0;
        this.successes = 0;
        this.logger.log(`Circuit breaker '${this.name}' CLOSED - normal operation`);
        this.onClose?.();
    }
    /**
     * Get current circuit breaker statistics
     */
    getStats() {
        return {
            state: this.state,
            failures: this.failures,
            successes: this.successes,
            totalRequests: this.failures + this.successes,
            lastFailureTime: this.lastFailureTime,
            lastSuccessTime: this.lastSuccessTime,
        };
    }
    /**
     * Get current circuit state
     */
    getState() {
        return this.state;
    }
    /**
     * Check if circuit is allowing requests
     */
    isAllowingRequests() {
        return this.state !== CircuitState.OPEN;
    }
    /**
     * Force reset the circuit breaker (for testing/admin)
     */
    reset() {
        if (this.resetTimer) {
            clearTimeout(this.resetTimer);
            this.resetTimer = undefined;
        }
        this.state = CircuitState.CLOSED;
        this.failures = 0;
        this.successes = 0;
        this.lastFailureTime = undefined;
        this.lastSuccessTime = undefined;
        this.logger.log(`Circuit breaker '${this.name}' manually reset`);
    }
}
exports.CircuitBreaker = CircuitBreaker;
/**
 * Factory function to create a circuit breaker with sensible defaults
 */
function createCircuitBreaker(name, options) {
    return new CircuitBreaker({
        name,
        ...options,
    });
}
/**
 * Registry to manage multiple circuit breakers
 */
class CircuitBreakerRegistry {
    breakers = new Map();
    /**
     * Get or create a circuit breaker by name
     */
    getOrCreate(name, options) {
        if (!this.breakers.has(name)) {
            this.breakers.set(name, createCircuitBreaker(name, options));
        }
        return this.breakers.get(name);
    }
    /**
     * Get all circuit breaker statistics
     */
    getAllStats() {
        const stats = {};
        for (const [name, breaker] of this.breakers) {
            stats[name] = breaker.getStats();
        }
        return stats;
    }
    /**
     * Reset all circuit breakers
     */
    resetAll() {
        for (const breaker of this.breakers.values()) {
            breaker.reset();
        }
    }
}
exports.CircuitBreakerRegistry = CircuitBreakerRegistry;
// Global registry instance
exports.circuitBreakerRegistry = new CircuitBreakerRegistry();
//# sourceMappingURL=circuit-breaker.js.map