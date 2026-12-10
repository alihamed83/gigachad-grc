/**
 * Encrypt sensitive data
 */
export declare function encrypt(text: string): string;
/**
 * Decrypt sensitive data
 */
export declare function decrypt(encryptedText: string): string;
/**
 * Hash a password using PBKDF2
 */
export declare function hashPassword(password: string): string;
/**
 * Verify a password against a hash
 */
export declare function verifyPassword(password: string, storedHash: string): boolean;
/**
 * Generate a secure random API key
 */
export declare function generateApiKey(): {
    key: string;
    hash: string;
    prefix: string;
};
/**
 * Verify an API key against its hash
 */
export declare function verifyApiKey(key: string, storedHash: string): boolean;
/**
 * Generate a random token (for password reset, email verification, etc.)
 */
export declare function generateToken(length?: number): string;
/**
 * Hash a token for storage
 */
export declare function hashToken(token: string): string;
/**
 * Generate a webhook signing secret
 */
export declare function generateWebhookSecret(): string;
/**
 * Sign a webhook payload
 */
export declare function signWebhookPayload(payload: string, secret: string): string;
/**
 * Verify a webhook signature
 */
export declare function verifyWebhookSignature(payload: string, signature: string, secret: string, toleranceSeconds?: number): boolean;
//# sourceMappingURL=crypto.d.ts.map