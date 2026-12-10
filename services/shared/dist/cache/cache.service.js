"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var CacheService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CacheService = void 0;
const common_1 = require("@nestjs/common");
const DEFAULT_MAX_MEMORY_MB = 100;
const DEFAULT_MAX_SIZE = 1000;
let CacheService = CacheService_1 = class CacheService {
    logger = new common_1.Logger(CacheService_1.name);
    cache = new Map();
    options;
    currentMemoryBytes = 0;
    hitCount = 0;
    missCount = 0;
    constructor(options) {
        this.options = {
            ...options,
            maxSize: options.maxSize || DEFAULT_MAX_SIZE,
            maxMemoryMB: options.maxMemoryMB || DEFAULT_MAX_MEMORY_MB,
        };
        // Periodically clean expired entries
        setInterval(() => this.cleanup(), 60000); // Every minute
        // Log cache stats every 5 minutes in debug mode
        if (this.options.debug) {
            setInterval(() => this.logStats(), 5 * 60 * 1000);
        }
    }
    /**
     * Estimate the size of a value in bytes
     */
    estimateSizeBytes(value) {
        try {
            const json = JSON.stringify(value);
            // UTF-8 encoding: each character is 1-4 bytes, estimate 2 bytes average
            return json.length * 2;
        }
        catch {
            // If serialization fails, estimate 1KB
            return 1024;
        }
    }
    /**
     * Get a value from cache (LRU: updates last accessed time)
     */
    async get(key) {
        const entry = this.cache.get(key);
        if (!entry) {
            this.missCount++;
            if (this.options.debug) {
                this.logger.debug(`Cache MISS: ${key}`);
            }
            return null;
        }
        if (Date.now() > entry.expiresAt) {
            this.currentMemoryBytes -= entry.sizeBytes;
            this.cache.delete(key);
            this.missCount++;
            if (this.options.debug) {
                this.logger.debug(`Cache EXPIRED: ${key}`);
            }
            return null;
        }
        // LRU: Update last accessed time
        entry.lastAccessedAt = Date.now();
        this.hitCount++;
        if (this.options.debug) {
            this.logger.debug(`Cache HIT: ${key}`);
        }
        return entry.value;
    }
    /**
     * Set a value in cache with LRU eviction
     * @param key Cache key
     * @param value Value to cache
     * @param ttlSeconds Time to live in seconds (default: configured default)
     */
    async set(key, value, ttlSeconds) {
        const ttl = ttlSeconds ?? this.options.defaultTtl;
        const sizeBytes = this.estimateSizeBytes(value);
        const maxMemoryBytes = (this.options.maxMemoryMB || DEFAULT_MAX_MEMORY_MB) * 1024 * 1024;
        // If this single entry exceeds max memory, don't cache it
        if (sizeBytes > maxMemoryBytes) {
            if (this.options.debug) {
                this.logger.warn(`Cache SKIP: ${key} - entry too large (${(sizeBytes / 1024 / 1024).toFixed(2)}MB)`);
            }
            return;
        }
        // If updating existing key, remove old size
        const existing = this.cache.get(key);
        if (existing) {
            this.currentMemoryBytes -= existing.sizeBytes;
        }
        // Evict using LRU if we exceed limits
        while ((this.cache.size >= this.options.maxSize ||
            this.currentMemoryBytes + sizeBytes > maxMemoryBytes) &&
            this.cache.size > 0) {
            this.evictLRU();
        }
        const now = Date.now();
        this.cache.set(key, {
            value,
            expiresAt: now + (ttl * 1000),
            lastAccessedAt: now,
            sizeBytes,
        });
        this.currentMemoryBytes += sizeBytes;
        if (this.options.debug) {
            this.logger.debug(`Cache SET: ${key} (TTL: ${ttl}s, size: ${(sizeBytes / 1024).toFixed(2)}KB)`);
        }
    }
    /**
     * Delete a key from cache
     */
    async del(key) {
        const entry = this.cache.get(key);
        if (entry) {
            this.currentMemoryBytes -= entry.sizeBytes;
        }
        this.cache.delete(key);
        if (this.options.debug) {
            this.logger.debug(`Cache DEL: ${key}`);
        }
    }
    /**
     * Delete all keys matching a pattern (simple prefix matching)
     */
    async delPattern(pattern) {
        let count = 0;
        const prefix = pattern.replace('*', '');
        for (const [key, entry] of this.cache.entries()) {
            if (key.startsWith(prefix)) {
                this.currentMemoryBytes -= entry.sizeBytes;
                this.cache.delete(key);
                count++;
            }
        }
        if (this.options.debug) {
            this.logger.debug(`Cache DEL PATTERN: ${pattern} (${count} keys)`);
        }
        return count;
    }
    /**
     * Get or set - returns cached value or calls factory function
     */
    async getOrSet(key, factory, ttlSeconds) {
        const cached = await this.get(key);
        if (cached !== null) {
            return cached;
        }
        const value = await factory();
        await this.set(key, value, ttlSeconds);
        return value;
    }
    /**
     * Clear all cache entries
     */
    async clear() {
        this.cache.clear();
        this.currentMemoryBytes = 0;
        this.hitCount = 0;
        this.missCount = 0;
        if (this.options.debug) {
            this.logger.debug('Cache CLEARED');
        }
    }
    /**
     * Get cache statistics with memory info
     */
    getStats() {
        const totalRequests = this.hitCount + this.missCount;
        return {
            size: this.cache.size,
            maxSize: this.options.maxSize,
            memoryUsedMB: this.currentMemoryBytes / 1024 / 1024,
            maxMemoryMB: this.options.maxMemoryMB || DEFAULT_MAX_MEMORY_MB,
            hitRate: totalRequests > 0 ? this.hitCount / totalRequests : 0,
            hits: this.hitCount,
            misses: this.missCount,
        };
    }
    /**
     * Log current cache stats
     */
    logStats() {
        const stats = this.getStats();
        this.logger.log(`Cache stats: ${stats.size}/${stats.maxSize} entries, ` +
            `${stats.memoryUsedMB.toFixed(2)}/${stats.maxMemoryMB}MB, ` +
            `hit rate: ${(stats.hitRate * 100).toFixed(1)}%`);
    }
    /**
     * Clean up expired entries
     */
    cleanup() {
        const now = Date.now();
        let cleaned = 0;
        let freedBytes = 0;
        for (const [key, entry] of this.cache.entries()) {
            if (now > entry.expiresAt) {
                freedBytes += entry.sizeBytes;
                this.cache.delete(key);
                cleaned++;
            }
        }
        this.currentMemoryBytes -= freedBytes;
        if (cleaned > 0 && this.options.debug) {
            this.logger.debug(`Cache cleanup: removed ${cleaned} expired entries, freed ${(freedBytes / 1024).toFixed(2)}KB`);
        }
    }
    /**
     * Evict least recently used entry
     */
    evictLRU() {
        let lruKey = null;
        let lruTime = Infinity;
        let lruEntry = null;
        // Find the least recently used entry
        for (const [key, entry] of this.cache.entries()) {
            if (entry.lastAccessedAt < lruTime) {
                lruTime = entry.lastAccessedAt;
                lruKey = key;
                lruEntry = entry;
            }
        }
        if (lruKey && lruEntry) {
            this.currentMemoryBytes -= lruEntry.sizeBytes;
            this.cache.delete(lruKey);
            if (this.options.debug) {
                this.logger.debug(`Cache LRU eviction: ${lruKey}`);
            }
        }
    }
};
exports.CacheService = CacheService;
exports.CacheService = CacheService = CacheService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('CACHE_OPTIONS')),
    __metadata("design:paramtypes", [Object])
], CacheService);
//# sourceMappingURL=cache.service.js.map