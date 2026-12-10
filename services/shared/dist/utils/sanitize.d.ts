/**
 * Configuration for different sanitization levels
 */
declare const SANITIZE_CONFIGS: {
    /**
     * Strict - remove all HTML tags
     * Use for: usernames, titles, identifiers
     */
    strict: {
        allowedTags: never[];
        allowedAttributes: {};
        disallowedTagsMode: "discard";
    };
    /**
     * Basic - allow minimal formatting
     * Use for: comments, descriptions
     */
    basic: {
        allowedTags: string[];
        allowedAttributes: {};
        disallowedTagsMode: "discard";
    };
    /**
     * Rich - allow rich text formatting
     * Use for: policy content, knowledge base articles
     */
    rich: {
        allowedTags: string[];
        allowedAttributes: {
            a: string[];
            img: string[];
            '*': string[];
        };
        allowedSchemes: string[];
        allowedSchemesByTag: {
            img: string[];
        };
        disallowedTagsMode: "discard";
        transformTags: {
            a: (tagName: string, attribs: Record<string, string>) => {
                tagName: string;
                attribs: {
                    target: string;
                    rel: string;
                };
            };
        };
    };
};
export type SanitizeLevel = keyof typeof SANITIZE_CONFIGS;
/**
 * Sanitize user input to prevent XSS attacks
 *
 * @param input - The string to sanitize
 * @param level - Sanitization level: 'strict', 'basic', or 'rich'
 * @returns Sanitized string
 *
 * @example
 * // Remove all HTML
 * sanitizeInput('<script>alert("xss")</script>Hello', 'strict')
 * // Returns: 'Hello'
 *
 * // Allow basic formatting
 * sanitizeInput('<b>Bold</b> <script>bad</script>', 'basic')
 * // Returns: '<b>Bold</b> '
 */
export declare function sanitizeInput(input: string, level?: SanitizeLevel): string;
/**
 * Sanitize an object's string properties recursively
 *
 * @param obj - Object to sanitize
 * @param level - Sanitization level
 * @param skipFields - Fields to skip sanitization (e.g., passwords, tokens)
 * @returns New object with sanitized string values
 */
export declare function sanitizeObject<T extends Record<string, any>>(obj: T, level?: SanitizeLevel, skipFields?: string[]): T;
/**
 * Escape HTML entities in a string (for display in HTML contexts)
 * Does not remove tags, just escapes them
 */
export declare function escapeHtml(input: string): string;
/**
 * Sanitize a filename to prevent path traversal attacks (extended version)
 * For basic sanitization, use sanitizeFilename from './validation'
 */
export declare function sanitizeFilenameStrict(filename: string): string;
/**
 * Sanitize a URL to prevent javascript: and data: injection
 */
export declare function sanitizeUrl(url: string): string;
/**
 * Sanitize SQL-like input (basic protection, not a replacement for parameterized queries)
 * This is a defense-in-depth measure, NOT primary SQL injection protection
 */
export declare function sanitizeSqlInput(input: string): string;
/**
 * Create a sanitizing pipe for NestJS validation
 * Use with @Transform decorator in DTOs
 *
 * @example
 * class CreateCommentDto {
 *   @Transform(sanitizeTransform('basic'))
 *   @IsString()
 *   content: string;
 * }
 */
export declare function sanitizeTransform(level?: SanitizeLevel): ({ value }: {
    value: any;
}) => any;
export {};
//# sourceMappingURL=sanitize.d.ts.map