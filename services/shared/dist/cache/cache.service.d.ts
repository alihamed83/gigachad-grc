interface CacheOptions {
    defaultTtl: number;
    maxSize: number;
    maxMemoryMB?: number;
    debug: boolean;
}
export declare class CacheService {
    private readonly logger;
    private cache;
    private readonly options;
    private currentMemoryBytes;
    private hitCount;
    private missCount;
    constructor(options: CacheOptions);
    /**
     * Estimate the size of a value in bytes
     */
    private estimateSizeBytes;
    /**
     * Get a value from cache (LRU: updates last accessed time)
     */
    get<T>(key: string): Promise<T | null>;
    /**
     * Set a value in cache with LRU eviction
     * @param key Cache key
     * @param value Value to cache
     * @param ttlSeconds Time to live in seconds (default: configured default)
     */
    set<T>(key: string, value: T, ttlSeconds?: number): Promise<void>;
    /**
     * Delete a key from cache
     */
    del(key: string): Promise<void>;
    /**
     * Delete all keys matching a pattern (simple prefix matching)
     */
    delPattern(pattern: string): Promise<number>;
    /**
     * Get or set - returns cached value or calls factory function
     */
    getOrSet<T>(key: string, factory: () => Promise<T>, ttlSeconds?: number): Promise<T>;
    /**
     * Clear all cache entries
     */
    clear(): Promise<void>;
    /**
     * Get cache statistics with memory info
     */
    getStats(): {
        size: number;
        maxSize: number;
        memoryUsedMB: number;
        maxMemoryMB: number;
        hitRate: number;
        hits: number;
        misses: number;
    };
    /**
     * Log current cache stats
     */
    private logStats;
    /**
     * Clean up expired entries
     */
    private cleanup;
    /**
     * Evict least recently used entry
     */
    private evictLRU;
}
export {};
//# sourceMappingURL=cache.service.d.ts.map