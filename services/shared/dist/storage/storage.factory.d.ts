import { StorageProvider, StorageConfig } from './storage.interface';
export declare function createStorageProvider(config: StorageConfig): StorageProvider;
export declare function getStorageConfigFromEnv(): StorageConfig;
import { DynamicModule } from '@nestjs/common';
export declare const STORAGE_PROVIDER = "STORAGE_PROVIDER";
export declare class StorageModule {
    static forRoot(config?: StorageConfig): DynamicModule;
}
//# sourceMappingURL=storage.factory.d.ts.map