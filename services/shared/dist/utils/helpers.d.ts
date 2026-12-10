/**
 * Generate a UUID
 */
export declare function generateId(): string;
/**
 * Generate a slug from a string
 */
export declare function slugify(text: string): string;
/**
 * Sleep for a specified number of milliseconds
 */
export declare function sleep(ms: number): Promise<void>;
/**
 * Retry a function with exponential backoff
 */
export declare function retry<T>(fn: () => Promise<T>, options?: {
    maxRetries?: number;
    baseDelay?: number;
    maxDelay?: number;
}): Promise<T>;
/**
 * Pick specific keys from an object
 */
export declare function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K>;
/**
 * Omit specific keys from an object
 */
export declare function omit<T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K>;
/**
 * Deep clone an object
 */
export declare function deepClone<T>(obj: T): T;
/**
 * Check if a value is empty (null, undefined, empty string, empty array, empty object)
 */
export declare function isEmpty(value: unknown): boolean;
/**
 * Format a date as ISO string without milliseconds
 */
export declare function formatDate(date: Date): string;
/**
 * Calculate days between two dates
 */
export declare function daysBetween(date1: Date, date2: Date): number;
/**
 * Check if a date is in the past
 */
export declare function isPast(date: Date): boolean;
/**
 * Check if a date is within N days from now
 */
export declare function isWithinDays(date: Date, days: number): boolean;
/**
 * Chunk an array into smaller arrays
 */
export declare function chunk<T>(array: T[], size: number): T[][];
/**
 * Group an array by a key
 */
export declare function groupBy<T>(array: T[], key: keyof T): Record<string, T[]>;
/**
 * Create a map from an array by key
 */
export declare function keyBy<T>(array: T[], key: keyof T): Record<string, T>;
/**
 * Remove duplicates from an array
 */
export declare function unique<T>(array: T[]): T[];
/**
 * Remove duplicates from an array by a key
 */
export declare function uniqueBy<T>(array: T[], key: keyof T): T[];
//# sourceMappingURL=helpers.d.ts.map