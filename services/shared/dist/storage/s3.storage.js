"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.S3StorageProvider = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
class S3StorageProvider {
    client;
    bucket;
    constructor(config) {
        this.bucket = config.bucket || 'grc-storage';
        const clientConfig = {
            region: config.region || 'us-east-1',
        };
        // MinIO or custom S3-compatible endpoint
        if (config.endpoint) {
            clientConfig.endpoint = config.useSSL
                ? `https://${config.endpoint}:${config.port || 443}`
                : `http://${config.endpoint}:${config.port || 9000}`;
            clientConfig.forcePathStyle = true; // Required for MinIO
        }
        // Credentials
        if (config.accessKey && config.secretKey) {
            clientConfig.credentials = {
                accessKeyId: config.accessKey,
                secretAccessKey: config.secretKey,
            };
        }
        this.client = new client_s3_1.S3Client(clientConfig);
    }
    async upload(file, path, options) {
        let body;
        if (Buffer.isBuffer(file)) {
            body = file;
        }
        else {
            // Convert stream to buffer
            const chunks = [];
            for await (const chunk of file) {
                chunks.push(Buffer.from(chunk));
            }
            body = Buffer.concat(chunks);
        }
        const command = new client_s3_1.PutObjectCommand({
            Bucket: this.bucket,
            Key: path,
            Body: body,
            ContentType: options?.contentType,
            Metadata: options?.metadata,
            ACL: options?.acl,
        });
        await this.client.send(command);
        return path;
    }
    async download(path) {
        const command = new client_s3_1.GetObjectCommand({
            Bucket: this.bucket,
            Key: path,
        });
        const response = await this.client.send(command);
        if (!response.Body) {
            throw new Error(`File not found: ${path}`);
        }
        return response.Body;
    }
    async delete(path) {
        const command = new client_s3_1.DeleteObjectCommand({
            Bucket: this.bucket,
            Key: path,
        });
        await this.client.send(command);
    }
    async exists(path) {
        try {
            const command = new client_s3_1.HeadObjectCommand({
                Bucket: this.bucket,
                Key: path,
            });
            await this.client.send(command);
            return true;
        }
        catch (error) {
            if (error.name === 'NotFound' || error.$metadata?.httpStatusCode === 404) {
                return false;
            }
            throw error;
        }
    }
    async getSignedUrl(path, expiresIn = 3600) {
        const command = new client_s3_1.GetObjectCommand({
            Bucket: this.bucket,
            Key: path,
        });
        return (0, s3_request_presigner_1.getSignedUrl)(this.client, command, { expiresIn });
    }
    async getMetadata(path) {
        try {
            const command = new client_s3_1.HeadObjectCommand({
                Bucket: this.bucket,
                Key: path,
            });
            const response = await this.client.send(command);
            return {
                path,
                size: response.ContentLength || 0,
                contentType: response.ContentType,
                lastModified: response.LastModified || new Date(),
                etag: response.ETag,
                metadata: response.Metadata,
            };
        }
        catch (error) {
            if (error.name === 'NotFound' || error.$metadata?.httpStatusCode === 404) {
                return null;
            }
            throw error;
        }
    }
    async list(prefix) {
        const results = [];
        let continuationToken;
        do {
            const command = new client_s3_1.ListObjectsV2Command({
                Bucket: this.bucket,
                Prefix: prefix,
                ContinuationToken: continuationToken,
            });
            const response = await this.client.send(command);
            if (response.Contents) {
                for (const item of response.Contents) {
                    if (item.Key) {
                        results.push({
                            path: item.Key,
                            size: item.Size || 0,
                            lastModified: item.LastModified || new Date(),
                            etag: item.ETag,
                        });
                    }
                }
            }
            continuationToken = response.NextContinuationToken;
        } while (continuationToken);
        return results;
    }
    async copy(sourcePath, destPath) {
        const command = new client_s3_1.CopyObjectCommand({
            Bucket: this.bucket,
            CopySource: `${this.bucket}/${sourcePath}`,
            Key: destPath,
        });
        await this.client.send(command);
        return destPath;
    }
    /**
     * Get a pre-signed URL for uploading
     */
    async getUploadUrl(path, contentType, expiresIn = 3600) {
        const command = new client_s3_1.PutObjectCommand({
            Bucket: this.bucket,
            Key: path,
            ContentType: contentType,
        });
        return (0, s3_request_presigner_1.getSignedUrl)(this.client, command, { expiresIn });
    }
}
exports.S3StorageProvider = S3StorageProvider;
//# sourceMappingURL=s3.storage.js.map