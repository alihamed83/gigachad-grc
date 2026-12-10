import { Readable } from 'stream';
import { StorageProvider, UploadOptions, FileMetadata, StorageConfig } from './storage.interface';
export declare class LocalStorageProvider implements StorageProvider {
    private basePath;
    private baseUrl;
    constructor(config: StorageConfig);
    private getFullPath;
    private ensureDir;
    upload(file: Buffer | Readable, storagePath: string, options?: UploadOptions): Promise<string>;
    download(storagePath: string): Promise<Readable>;
    delete(storagePath: string): Promise<void>;
    exists(storagePath: string): Promise<boolean>;
    getSignedUrl(storagePath: string, expiresIn?: number): Promise<string>;
    getMetadata(storagePath: string): Promise<FileMetadata | null>;
    list(prefix: string): Promise<FileMetadata[]>;
    copy(sourcePath: string, destPath: string): Promise<string>;
}
//# sourceMappingURL=local.storage.d.ts.map