export declare const CACHE_KEY = "cache_key";
export declare const CACHE_TTL = "cache_ttl";
/**
 * Decorator to mark a method for caching
 * @param options.key Cache key prefix (default: method name)
 * @param options.ttl Time to live in seconds (default: service default)
 */
export declare const Cacheable: (options?: {
    key?: string;
    ttl?: number;
}) => (target: any, propertyKey: string, descriptor: PropertyDescriptor) => PropertyDescriptor;
/**
 * Helper to generate cache keys with consistent formatting
 */
export declare function cacheKey(prefix: string, ...parts: (string | number | undefined)[]): string;
/**
 * Cache key generators for common entities
 */
export declare const CacheKeys: {
    control: (id: string) => string;
    controlList: (orgId: string, hash?: string) => string;
    controlCategories: () => string;
    controlTags: (orgId: string) => string;
    framework: (id: string) => string;
    frameworkList: (orgId: string) => string;
    policy: (id: string) => string;
    policyList: (orgId: string) => string;
    risk: (id: string) => string;
    riskList: (orgId: string) => string;
    riskMatrix: (orgId: string) => string;
    vendor: (id: string) => string;
    vendorList: (orgId: string) => string;
    dashboard: (orgId: string) => string;
    dashboardStats: (orgId: string) => string;
    user: (id: string) => string;
    userPermissions: (userId: string, orgId: string) => string;
    organization: (id: string) => string;
    organizationSettings: (id: string) => string;
};
//# sourceMappingURL=cache.decorator.d.ts.map