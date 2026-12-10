/**
 * Retry Configuration Options
 */
export interface RetryOptions {
    /** Maximum number of retry attempts (default: 3) */
    maxRetries?: number;
    /** Base delay in milliseconds for exponential backoff (default: 1000) */
    baseDelayMs?: number;
    /** Maximum delay in milliseconds (default: 30000) */
    maxDelayMs?: number;
    /** Jitter factor 0-1 to add randomness to delays (default: 0.1) */
    jitter?: number;
    /** Custom function to determine if error is retryable */
    isRetryable?: (error: Error, attempt: number) => boolean;
    /** Callback called before each retry attempt */
    onRetry?: (error: Error, attempt: number, delay: number) => void;
    /** Operation name for logging */
    operationName?: string;
}
/**
 * Retry Result with metadata
 */
export interface RetryResult<T> {
    success: boolean;
    result?: T;
    error?: Error;
    attempts: number;
    totalTimeMs: number;
}
/**
 * Execute a function with retry logic and exponential backoff.
 *
 * @example
 * ```typescript
 * // Simple usage
 * const result = await withRetry(() => fetchExternalAPI());
 *
 * // With options
 * const result = await withRetry(
 *   () => fetchExternalAPI(),
 *   {
 *     maxRetries: 5,
 *     baseDelayMs: 2000,
 *     operationName: 'fetch-external-api',
 *     onRetry: (err, attempt) => console.log(`Retry ${attempt}...`),
 *   }
 * );
 * ```
 */
export declare function withRetry<T>(fn: () => Promise<T>, options?: RetryOptions): Promise<T>;
/**
 * Execute a function with retry logic and return detailed result.
 * Unlike withRetry, this doesn't throw on failure.
 *
 * @example
 * ```typescript
 * const result = await withRetryResult(() => fetchExternalAPI());
 * if (result.success) {
 *   console.log('Data:', result.result);
 * } else {
 *   console.log('Failed after', result.attempts, 'attempts:', result.error);
 * }
 * ```
 */
export declare function withRetryResult<T>(fn: () => Promise<T>, options?: RetryOptions): Promise<RetryResult<T>>;
/**
 * Create a retryable version of a function.
 * Useful for wrapping functions that should always have retry logic.
 *
 * @example
 * ```typescript
 * const retryableFetch = createRetryable(
 *   (url: string) => fetch(url).then(r => r.json()),
 *   { maxRetries: 3, operationName: 'http-fetch' }
 * );
 *
 * const data = await retryableFetch('https://api.example.com/data');
 * ```
 */
export declare function createRetryable<TArgs extends unknown[], TResult>(fn: (...args: TArgs) => Promise<TResult>, options?: RetryOptions): (...args: TArgs) => Promise<TResult>;
/**
 * Decorator factory for adding retry logic to async methods.
 *
 * @example
 * ```typescript
 * class ApiService {
 *   @Retryable({ maxRetries: 3, operationName: 'fetch-users' })
 *   async fetchUsers(): Promise<User[]> {
 *     return this.httpClient.get('/users');
 *   }
 * }
 * ```
 */
export declare function Retryable(options?: RetryOptions): MethodDecorator;
/**
 * Retry policies for common scenarios
 */
export declare const RetryPolicies: {
    /** Quick retry for local services (3 retries, 500ms base delay) */
    fast: RetryOptions;
    /** Standard retry for external APIs (3 retries, 1s base delay) */
    standard: RetryOptions;
    /** Aggressive retry for critical operations (5 retries, 2s base delay) */
    aggressive: RetryOptions;
    /** Database connection retry (10 retries, 1s base delay) */
    database: RetryOptions;
    /** No retry - just wraps for consistency */
    none: RetryOptions;
};
//# sourceMappingURL=retry.d.ts.map