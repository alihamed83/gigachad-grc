"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var StorageModule_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.StorageModule = exports.STORAGE_PROVIDER = void 0;
exports.createStorageProvider = createStorageProvider;
exports.getStorageConfigFromEnv = getStorageConfigFromEnv;
const local_storage_1 = require("./local.storage");
const s3_storage_1 = require("./s3.storage");
const azure_blob_storage_1 = require("./azure-blob.storage");
function createStorageProvider(config) {
    switch (config.type) {
        case 'local':
            return new local_storage_1.LocalStorageProvider(config);
        case 'minio':
        case 's3':
            return new s3_storage_1.S3StorageProvider(config);
        case 'azure':
            return new azure_blob_storage_1.AzureBlobStorage(config);
        default:
            throw new Error(`Unsupported storage type: ${config.type}`);
    }
}
function getStorageConfigFromEnv() {
    const type = (process.env.STORAGE_TYPE || 'local');
    if (type === 'local') {
        return {
            type: 'local',
            localPath: process.env.LOCAL_STORAGE_PATH || './storage',
            localBaseUrl: process.env.LOCAL_STORAGE_BASE_URL || '/files',
        };
    }
    if (type === 'azure') {
        return {
            type: 'azure',
            azureConnectionString: process.env.AZURE_STORAGE_CONNECTION_STRING,
            azureAccountName: process.env.AZURE_STORAGE_ACCOUNT_NAME,
            azureAccountKey: process.env.AZURE_STORAGE_ACCOUNT_KEY,
            azureSasToken: process.env.AZURE_STORAGE_SAS_TOKEN,
            azureContainerName: process.env.AZURE_STORAGE_CONTAINER || 'gigachad-grc',
        };
    }
    // S3 or MinIO
    return {
        type,
        endpoint: process.env.MINIO_ENDPOINT || process.env.S3_ENDPOINT,
        port: parseInt(process.env.MINIO_PORT || process.env.S3_PORT || '9000', 10),
        useSSL: process.env.MINIO_USE_SSL === 'true' || process.env.S3_USE_SSL === 'true',
        accessKey: process.env.MINIO_ACCESS_KEY || process.env.AWS_ACCESS_KEY_ID,
        secretKey: process.env.MINIO_SECRET_KEY || process.env.AWS_SECRET_ACCESS_KEY,
        bucket: process.env.MINIO_BUCKET || process.env.S3_BUCKET || 'grc-storage',
        region: process.env.AWS_REGION || 'us-east-1',
    };
}
// NestJS module for dependency injection
const common_1 = require("@nestjs/common");
exports.STORAGE_PROVIDER = 'STORAGE_PROVIDER';
let StorageModule = StorageModule_1 = class StorageModule {
    static forRoot(config) {
        const storageConfig = config || getStorageConfigFromEnv();
        return {
            module: StorageModule_1,
            providers: [
                {
                    provide: exports.STORAGE_PROVIDER,
                    useFactory: () => createStorageProvider(storageConfig),
                },
            ],
            exports: [exports.STORAGE_PROVIDER],
        };
    }
};
exports.StorageModule = StorageModule;
exports.StorageModule = StorageModule = StorageModule_1 = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({})
], StorageModule);
//# sourceMappingURL=storage.factory.js.map