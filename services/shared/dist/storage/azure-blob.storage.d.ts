import { Readable } from 'stream';
import { StorageProvider, UploadOptions, FileMetadata, StorageConfig } from './storage.interface';
/**
 * Azure Blob Storage Provider
 *
 * Supports multiple authentication methods:
 * 1. Connection string (recommended for development)
 * 2. Account name + account key
 * 3. Account name + SAS token
 */
export declare class AzureBlobStorage implements StorageProvider {
    private blobServiceClient;
    private containerClient;
    private containerName;
    private accountName?;
    private accountKey?;
    constructor(config: StorageConfig);
    /**
     * Ensure the container exists, creating it if necessary
     */
    ensureContainer(): Promise<void>;
    upload(file: Buffer | Readable, path: string, options?: UploadOptions): Promise<string>;
    download(path: string): Promise<Readable>;
    delete(path: string): Promise<void>;
    exists(path: string): Promise<boolean>;
    getSignedUrl(path: string, expiresIn?: number): Promise<string>;
    getMetadata(path: string): Promise<FileMetadata | null>;
    list(prefix: string): Promise<FileMetadata[]>;
    copy(sourcePath: string, destPath: string): Promise<string>;
    /**
     * Get the public URL for a blob (if container allows public access)
     */
    getPublicUrl(path: string): string;
    /**
     * Get container properties
     */
    getContainerProperties(): Promise<{
        exists: boolean;
        lastModified?: Date;
        leaseState?: string;
        metadata?: Record<string, string>;
    }>;
    /**
     * Delete all blobs with a given prefix
     */
    deletePrefix(prefix: string): Promise<number>;
}
//# sourceMappingURL=azure-blob.storage.d.ts.map