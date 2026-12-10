"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AzureBlobStorage = void 0;
const stream_1 = require("stream");
const storage_blob_1 = require("@azure/storage-blob");
/**
 * Azure Blob Storage Provider
 *
 * Supports multiple authentication methods:
 * 1. Connection string (recommended for development)
 * 2. Account name + account key
 * 3. Account name + SAS token
 */
class AzureBlobStorage {
    blobServiceClient;
    containerClient;
    containerName;
    accountName;
    accountKey;
    constructor(config) {
        this.containerName = config.azureContainerName || 'gigachad-grc';
        // Initialize based on available credentials
        if (config.azureConnectionString) {
            // Connection string authentication
            this.blobServiceClient = storage_blob_1.BlobServiceClient.fromConnectionString(config.azureConnectionString);
        }
        else if (config.azureAccountName && config.azureAccountKey) {
            // Account key authentication
            const credential = new storage_blob_1.StorageSharedKeyCredential(config.azureAccountName, config.azureAccountKey);
            const url = `https://${config.azureAccountName}.blob.core.windows.net`;
            this.blobServiceClient = new storage_blob_1.BlobServiceClient(url, credential);
            this.accountName = config.azureAccountName;
            this.accountKey = config.azureAccountKey;
        }
        else if (config.azureAccountName && config.azureSasToken) {
            // SAS token authentication
            const url = `https://${config.azureAccountName}.blob.core.windows.net?${config.azureSasToken}`;
            this.blobServiceClient = new storage_blob_1.BlobServiceClient(url);
            this.accountName = config.azureAccountName;
        }
        else {
            throw new Error('Azure Blob Storage requires either azureConnectionString, ' +
                'or azureAccountName with azureAccountKey, ' +
                'or azureAccountName with azureSasToken');
        }
        this.containerClient = this.blobServiceClient.getContainerClient(this.containerName);
    }
    /**
     * Ensure the container exists, creating it if necessary
     */
    async ensureContainer() {
        const exists = await this.containerClient.exists();
        if (!exists) {
            await this.containerClient.create({
                access: 'blob', // Allow public read access to blobs (not container listing)
            });
        }
    }
    async upload(file, path, options) {
        await this.ensureContainer();
        const blockBlobClient = this.containerClient.getBlockBlobClient(path);
        const uploadOptions = {
            blobHTTPHeaders: {
                blobContentType: options?.contentType || 'application/octet-stream',
            },
            metadata: options?.metadata,
        };
        if (Buffer.isBuffer(file)) {
            await blockBlobClient.uploadData(file, uploadOptions);
        }
        else {
            // Convert readable stream to buffer for upload
            const chunks = [];
            for await (const chunk of file) {
                chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
            }
            const buffer = Buffer.concat(chunks);
            await blockBlobClient.uploadData(buffer, uploadOptions);
        }
        return path;
    }
    async download(path) {
        const blobClient = this.containerClient.getBlobClient(path);
        const exists = await blobClient.exists();
        if (!exists) {
            throw new Error(`File not found: ${path}`);
        }
        const downloadResponse = await blobClient.download();
        if (!downloadResponse.readableStreamBody) {
            throw new Error(`Failed to download file: ${path}`);
        }
        // Convert Node.js web stream to Readable
        return stream_1.Readable.from(downloadResponse.readableStreamBody);
    }
    async delete(path) {
        const blobClient = this.containerClient.getBlobClient(path);
        await blobClient.deleteIfExists({
            deleteSnapshots: 'include',
        });
    }
    async exists(path) {
        const blobClient = this.containerClient.getBlobClient(path);
        return blobClient.exists();
    }
    async getSignedUrl(path, expiresIn = 3600) {
        const blobClient = this.containerClient.getBlobClient(path);
        // If we have account credentials, generate a SAS URL
        if (this.accountName && this.accountKey) {
            const credential = new storage_blob_1.StorageSharedKeyCredential(this.accountName, this.accountKey);
            const startsOn = new Date();
            const expiresOn = new Date(startsOn.getTime() + expiresIn * 1000);
            const sasToken = (0, storage_blob_1.generateBlobSASQueryParameters)({
                containerName: this.containerName,
                blobName: path,
                permissions: storage_blob_1.BlobSASPermissions.parse('r'), // Read only
                startsOn,
                expiresOn,
                protocol: storage_blob_1.SASProtocol.Https,
            }, credential).toString();
            return `${blobClient.url}?${sasToken}`;
        }
        // If using connection string or SAS token, try to get URL directly
        // Note: This may fail if the SAS doesn't have appropriate permissions
        return blobClient.url;
    }
    async getMetadata(path) {
        const blobClient = this.containerClient.getBlobClient(path);
        try {
            const properties = await blobClient.getProperties();
            return {
                path,
                size: properties.contentLength || 0,
                contentType: properties.contentType,
                lastModified: properties.lastModified || new Date(),
                etag: properties.etag,
                metadata: properties.metadata,
            };
        }
        catch (error) {
            if (error.statusCode === 404) {
                return null;
            }
            throw error;
        }
    }
    async list(prefix) {
        const files = [];
        // List blobs with the given prefix
        const iter = this.containerClient.listBlobsFlat({
            prefix,
        });
        for await (const blob of iter) {
            files.push({
                path: blob.name,
                size: blob.properties.contentLength || 0,
                contentType: blob.properties.contentType,
                lastModified: blob.properties.lastModified || new Date(),
                etag: blob.properties.etag,
                metadata: blob.metadata,
            });
        }
        return files;
    }
    async copy(sourcePath, destPath) {
        const sourceBlob = this.containerClient.getBlobClient(sourcePath);
        const destBlob = this.containerClient.getBlobClient(destPath);
        // Get a URL with SAS for the source (required for cross-container copies)
        const sourceUrl = await this.getSignedUrl(sourcePath, 3600);
        // Start the copy operation
        const copyPoller = await destBlob.beginCopyFromURL(sourceUrl);
        await copyPoller.pollUntilDone();
        return destPath;
    }
    /**
     * Get the public URL for a blob (if container allows public access)
     */
    getPublicUrl(path) {
        const blobClient = this.containerClient.getBlobClient(path);
        return blobClient.url;
    }
    /**
     * Get container properties
     */
    async getContainerProperties() {
        try {
            const exists = await this.containerClient.exists();
            if (!exists) {
                return { exists: false };
            }
            const properties = await this.containerClient.getProperties();
            return {
                exists: true,
                lastModified: properties.lastModified,
                leaseState: properties.leaseState,
                metadata: properties.metadata,
            };
        }
        catch (error) {
            return { exists: false };
        }
    }
    /**
     * Delete all blobs with a given prefix
     */
    async deletePrefix(prefix) {
        let deleted = 0;
        const iter = this.containerClient.listBlobsFlat({ prefix });
        for await (const blob of iter) {
            await this.containerClient.deleteBlob(blob.name);
            deleted++;
        }
        return deleted;
    }
}
exports.AzureBlobStorage = AzureBlobStorage;
//# sourceMappingURL=azure-blob.storage.js.map