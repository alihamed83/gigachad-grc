/**
 * Validate an email address
 */
export declare function isValidEmail(email: string): boolean;
/**
 * Validate a UUID
 */
export declare function isValidUuid(uuid: string): boolean;
/**
 * Validate a URL
 */
export declare function isValidUrl(url: string): boolean;
/**
 * Validate a control ID format (e.g., "AC-001", "CC1.1")
 */
export declare function isValidControlId(controlId: string): boolean;
/**
 * Sanitize a string for safe display
 */
export declare function sanitizeString(str: string): string;
/**
 * Validate and sanitize a filename
 */
export declare function sanitizeFilename(filename: string): string;
/**
 * Validate file extension against allowed list
 */
export declare function isAllowedFileExtension(filename: string, allowedExtensions: string[]): boolean;
/**
 * Default allowed extensions for evidence files
 */
export declare const ALLOWED_EVIDENCE_EXTENSIONS: string[];
/**
 * Default allowed extensions for policy files
 */
export declare const ALLOWED_POLICY_EXTENSIONS: string[];
/**
 * Validate file size
 */
export declare function isValidFileSize(size: number, maxSizeMB: number): boolean;
/**
 * Default max file sizes (in MB)
 */
export declare const MAX_FILE_SIZES: {
    evidence: number;
    policy: number;
    avatar: number;
};
/**
 * Assert that a value is not null or undefined
 */
export declare function assertDefined<T>(value: T | null | undefined, message?: string): asserts value is T;
/**
 * Type guard for checking if a value is a non-empty string
 */
export declare function isNonEmptyString(value: unknown): value is string;
/**
 * Type guard for checking if a value is a positive number
 */
export declare function isPositiveNumber(value: unknown): value is number;
/**
 * Validate date range
 */
export declare function isValidDateRange(startDate: Date, endDate: Date): boolean;
/**
 * Validate that a date is in the future
 */
export declare function isFutureDate(date: Date): boolean;
//# sourceMappingURL=validation.d.ts.map