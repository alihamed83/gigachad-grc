import { DynamicModule } from '@nestjs/common';
export interface CacheModuleOptions {
    /** Default TTL in seconds (default: 300 = 5 minutes) */
    defaultTtl?: number;
    /** Maximum number of items in cache (default: 1000) */
    maxSize?: number;
    /** Enable debug logging (default: false) */
    debug?: boolean;
}
export declare class CacheModule {
    static forRoot(options?: CacheModuleOptions): DynamicModule;
}
//# sourceMappingURL=cache.module.d.ts.map