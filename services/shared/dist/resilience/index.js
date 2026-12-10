"use strict";
/**
 * Resilience Module
 *
 * Provides patterns and utilities for building resilient services:
 * - Circuit Breaker: Prevents cascade failures when external services are down
 * - Retry with Backoff: Handles transient failures gracefully
 *
 * @module resilience
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.RetryPolicies = exports.Retryable = exports.createRetryable = exports.withRetryResult = exports.withRetry = exports.circuitBreakerRegistry = exports.createCircuitBreaker = exports.CircuitBreakerTimeoutError = exports.CircuitBreakerOpenError = exports.CircuitState = exports.CircuitBreakerRegistry = exports.CircuitBreaker = void 0;
var circuit_breaker_1 = require("./circuit-breaker");
// Circuit Breaker
Object.defineProperty(exports, "CircuitBreaker", { enumerable: true, get: function () { return circuit_breaker_1.CircuitBreaker; } });
Object.defineProperty(exports, "CircuitBreakerRegistry", { enumerable: true, get: function () { return circuit_breaker_1.CircuitBreakerRegistry; } });
Object.defineProperty(exports, "CircuitState", { enumerable: true, get: function () { return circuit_breaker_1.CircuitState; } });
Object.defineProperty(exports, "CircuitBreakerOpenError", { enumerable: true, get: function () { return circuit_breaker_1.CircuitBreakerOpenError; } });
Object.defineProperty(exports, "CircuitBreakerTimeoutError", { enumerable: true, get: function () { return circuit_breaker_1.CircuitBreakerTimeoutError; } });
Object.defineProperty(exports, "createCircuitBreaker", { enumerable: true, get: function () { return circuit_breaker_1.createCircuitBreaker; } });
Object.defineProperty(exports, "circuitBreakerRegistry", { enumerable: true, get: function () { return circuit_breaker_1.circuitBreakerRegistry; } });
var retry_1 = require("./retry");
// Retry
Object.defineProperty(exports, "withRetry", { enumerable: true, get: function () { return retry_1.withRetry; } });
Object.defineProperty(exports, "withRetryResult", { enumerable: true, get: function () { return retry_1.withRetryResult; } });
Object.defineProperty(exports, "createRetryable", { enumerable: true, get: function () { return retry_1.createRetryable; } });
Object.defineProperty(exports, "Retryable", { enumerable: true, get: function () { return retry_1.Retryable; } });
Object.defineProperty(exports, "RetryPolicies", { enumerable: true, get: function () { return retry_1.RetryPolicies; } });
//# sourceMappingURL=index.js.map