import { Readable } from 'stream';
import { StorageProvider, UploadOptions, FileMetadata, StorageConfig } from './storage.interface';
export declare class S3StorageProvider implements StorageProvider {
    private client;
    private bucket;
    constructor(config: StorageConfig);
    upload(file: Buffer | Readable, path: string, options?: UploadOptions): Promise<string>;
    download(path: string): Promise<Readable>;
    delete(path: string): Promise<void>;
    exists(path: string): Promise<boolean>;
    getSignedUrl(path: string, expiresIn?: number): Promise<string>;
    getMetadata(path: string): Promise<FileMetadata | null>;
    list(prefix: string): Promise<FileMetadata[]>;
    copy(sourcePath: string, destPath: string): Promise<string>;
    /**
     * Get a pre-signed URL for uploading
     */
    getUploadUrl(path: string, contentType: string, expiresIn?: number): Promise<string>;
}
//# sourceMappingURL=s3.storage.d.ts.map