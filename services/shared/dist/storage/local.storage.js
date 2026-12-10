"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalStorageProvider = void 0;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const util_1 = require("util");
const mkdir = (0, util_1.promisify)(fs.mkdir);
const stat = (0, util_1.promisify)(fs.stat);
const unlink = (0, util_1.promisify)(fs.unlink);
const readdir = (0, util_1.promisify)(fs.readdir);
const copyFile = (0, util_1.promisify)(fs.copyFile);
const access = (0, util_1.promisify)(fs.access);
class LocalStorageProvider {
    basePath;
    baseUrl;
    constructor(config) {
        this.basePath = config.localPath || './storage';
        this.baseUrl = config.localBaseUrl || '/files';
    }
    getFullPath(relativePath) {
        return path.join(this.basePath, relativePath);
    }
    async ensureDir(filePath) {
        const dir = path.dirname(filePath);
        await mkdir(dir, { recursive: true });
    }
    async upload(file, storagePath, options) {
        const fullPath = this.getFullPath(storagePath);
        await this.ensureDir(fullPath);
        return new Promise((resolve, reject) => {
            const writeStream = fs.createWriteStream(fullPath);
            writeStream.on('finish', () => resolve(storagePath));
            writeStream.on('error', reject);
            if (Buffer.isBuffer(file)) {
                writeStream.write(file);
                writeStream.end();
            }
            else {
                file.pipe(writeStream);
            }
        });
    }
    async download(storagePath) {
        const fullPath = this.getFullPath(storagePath);
        if (!await this.exists(storagePath)) {
            throw new Error(`File not found: ${storagePath}`);
        }
        return fs.createReadStream(fullPath);
    }
    async delete(storagePath) {
        const fullPath = this.getFullPath(storagePath);
        try {
            await unlink(fullPath);
        }
        catch (error) {
            if (error.code !== 'ENOENT') {
                throw error;
            }
        }
    }
    async exists(storagePath) {
        const fullPath = this.getFullPath(storagePath);
        try {
            await access(fullPath, fs.constants.F_OK);
            return true;
        }
        catch {
            return false;
        }
    }
    async getSignedUrl(storagePath, expiresIn) {
        // Local storage doesn't support signed URLs
        // Return a simple URL path instead
        return `${this.baseUrl}/${storagePath}`;
    }
    async getMetadata(storagePath) {
        const fullPath = this.getFullPath(storagePath);
        try {
            const stats = await stat(fullPath);
            return {
                path: storagePath,
                size: stats.size,
                lastModified: stats.mtime,
            };
        }
        catch (error) {
            if (error.code === 'ENOENT') {
                return null;
            }
            throw error;
        }
    }
    async list(prefix) {
        const fullPath = this.getFullPath(prefix);
        const results = [];
        try {
            const entries = await readdir(fullPath, { withFileTypes: true });
            for (const entry of entries) {
                const entryPath = path.join(prefix, entry.name);
                if (entry.isFile()) {
                    const metadata = await this.getMetadata(entryPath);
                    if (metadata) {
                        results.push(metadata);
                    }
                }
                else if (entry.isDirectory()) {
                    // Recursively list subdirectories
                    const subResults = await this.list(entryPath);
                    results.push(...subResults);
                }
            }
        }
        catch (error) {
            if (error.code !== 'ENOENT') {
                throw error;
            }
        }
        return results;
    }
    async copy(sourcePath, destPath) {
        const sourceFullPath = this.getFullPath(sourcePath);
        const destFullPath = this.getFullPath(destPath);
        await this.ensureDir(destFullPath);
        await copyFile(sourceFullPath, destFullPath);
        return destPath;
    }
}
exports.LocalStorageProvider = LocalStorageProvider;
//# sourceMappingURL=local.storage.js.map