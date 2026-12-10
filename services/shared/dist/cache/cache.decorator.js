"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CacheKeys = exports.Cacheable = exports.CACHE_TTL = exports.CACHE_KEY = void 0;
exports.cacheKey = cacheKey;
const common_1 = require("@nestjs/common");
exports.CACHE_KEY = 'cache_key';
exports.CACHE_TTL = 'cache_ttl';
/**
 * Decorator to mark a method for caching
 * @param options.key Cache key prefix (default: method name)
 * @param options.ttl Time to live in seconds (default: service default)
 */
const Cacheable = (options) => (target, propertyKey, descriptor) => {
    (0, common_1.SetMetadata)(exports.CACHE_KEY, options?.key || propertyKey)(target, propertyKey, descriptor);
    if (options?.ttl) {
        (0, common_1.SetMetadata)(exports.CACHE_TTL, options.ttl)(target, propertyKey, descriptor);
    }
    return descriptor;
};
exports.Cacheable = Cacheable;
/**
 * Helper to generate cache keys with consistent formatting
 */
function cacheKey(prefix, ...parts) {
    const validParts = parts.filter(p => p !== undefined && p !== null);
    return `${prefix}:${validParts.join(':')}`;
}
/**
 * Cache key generators for common entities
 */
exports.CacheKeys = {
    // Control cache keys
    control: (id) => cacheKey('control', id),
    controlList: (orgId, hash) => cacheKey('controls', orgId, hash),
    controlCategories: () => 'control:categories',
    controlTags: (orgId) => cacheKey('control:tags', orgId),
    // Framework cache keys
    framework: (id) => cacheKey('framework', id),
    frameworkList: (orgId) => cacheKey('frameworks', orgId),
    // Policy cache keys
    policy: (id) => cacheKey('policy', id),
    policyList: (orgId) => cacheKey('policies', orgId),
    // Risk cache keys
    risk: (id) => cacheKey('risk', id),
    riskList: (orgId) => cacheKey('risks', orgId),
    riskMatrix: (orgId) => cacheKey('risk:matrix', orgId),
    // Vendor cache keys
    vendor: (id) => cacheKey('vendor', id),
    vendorList: (orgId) => cacheKey('vendors', orgId),
    // Dashboard cache keys
    dashboard: (orgId) => cacheKey('dashboard', orgId),
    dashboardStats: (orgId) => cacheKey('dashboard:stats', orgId),
    // User cache keys
    user: (id) => cacheKey('user', id),
    userPermissions: (userId, orgId) => cacheKey('user:permissions', userId, orgId),
    // Organization cache keys
    organization: (id) => cacheKey('org', id),
    organizationSettings: (id) => cacheKey('org:settings', id),
};
//# sourceMappingURL=cache.decorator.js.map