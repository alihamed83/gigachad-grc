"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizeInput = sanitizeInput;
exports.sanitizeObject = sanitizeObject;
exports.escapeHtml = escapeHtml;
exports.sanitizeFilenameStrict = sanitizeFilenameStrict;
exports.sanitizeUrl = sanitizeUrl;
exports.sanitizeSqlInput = sanitizeSqlInput;
exports.sanitizeTransform = sanitizeTransform;
const sanitize_html_1 = __importDefault(require("sanitize-html"));
/**
 * Configuration for different sanitization levels
 */
const SANITIZE_CONFIGS = {
    /**
     * Strict - remove all HTML tags
     * Use for: usernames, titles, identifiers
     */
    strict: {
        allowedTags: [],
        allowedAttributes: {},
        disallowedTagsMode: 'discard',
    },
    /**
     * Basic - allow minimal formatting
     * Use for: comments, descriptions
     */
    basic: {
        allowedTags: ['b', 'i', 'em', 'strong', 'br'],
        allowedAttributes: {},
        disallowedTagsMode: 'discard',
    },
    /**
     * Rich - allow rich text formatting
     * Use for: policy content, knowledge base articles
     */
    rich: {
        allowedTags: [
            'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
            'p', 'br', 'hr',
            'b', 'i', 'em', 'strong', 'u', 's', 'strike',
            'ul', 'ol', 'li',
            'blockquote', 'code', 'pre',
            'a', 'img',
            'table', 'thead', 'tbody', 'tr', 'th', 'td',
            'div', 'span',
        ],
        allowedAttributes: {
            a: ['href', 'title', 'target', 'rel'],
            img: ['src', 'alt', 'title', 'width', 'height'],
            '*': ['class', 'id'],
        },
        allowedSchemes: ['http', 'https', 'mailto'],
        allowedSchemesByTag: {
            img: ['http', 'https', 'data'],
        },
        disallowedTagsMode: 'discard',
        // Transform links to add security attributes
        transformTags: {
            a: (tagName, attribs) => ({
                tagName,
                attribs: {
                    ...attribs,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                },
            }),
        },
    },
};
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
function sanitizeInput(input, level = 'strict') {
    if (!input || typeof input !== 'string') {
        return '';
    }
    const config = SANITIZE_CONFIGS[level];
    return (0, sanitize_html_1.default)(input, config);
}
/**
 * Sanitize an object's string properties recursively
 *
 * @param obj - Object to sanitize
 * @param level - Sanitization level
 * @param skipFields - Fields to skip sanitization (e.g., passwords, tokens)
 * @returns New object with sanitized string values
 */
function sanitizeObject(obj, level = 'strict', skipFields = ['password', 'token', 'secret', 'key', 'hash']) {
    if (!obj || typeof obj !== 'object') {
        return obj;
    }
    const sanitized = Array.isArray(obj) ? [] : {};
    for (const [key, value] of Object.entries(obj)) {
        // Skip certain fields
        if (skipFields.some(field => key.toLowerCase().includes(field.toLowerCase()))) {
            sanitized[key] = value;
            continue;
        }
        if (typeof value === 'string') {
            sanitized[key] = sanitizeInput(value, level);
        }
        else if (Array.isArray(value)) {
            sanitized[key] = value.map(item => typeof item === 'string'
                ? sanitizeInput(item, level)
                : typeof item === 'object'
                    ? sanitizeObject(item, level, skipFields)
                    : item);
        }
        else if (value && typeof value === 'object') {
            sanitized[key] = sanitizeObject(value, level, skipFields);
        }
        else {
            sanitized[key] = value;
        }
    }
    return sanitized;
}
/**
 * Escape HTML entities in a string (for display in HTML contexts)
 * Does not remove tags, just escapes them
 */
function escapeHtml(input) {
    if (!input || typeof input !== 'string') {
        return '';
    }
    const escapeMap = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#x27;',
        '/': '&#x2F;',
        '`': '&#x60;',
        '=': '&#x3D;',
    };
    return input.replace(/[&<>"'`=\/]/g, char => escapeMap[char] || char);
}
/**
 * Sanitize a filename to prevent path traversal attacks (extended version)
 * For basic sanitization, use sanitizeFilename from './validation'
 */
function sanitizeFilenameStrict(filename) {
    if (!filename || typeof filename !== 'string') {
        return 'unnamed';
    }
    return filename
        // Remove path separators
        .replace(/[\\\/]/g, '')
        // Remove null bytes
        .replace(/\x00/g, '')
        // Remove control characters
        .replace(/[\x00-\x1f\x80-\x9f]/g, '')
        // Replace other special characters
        .replace(/[<>:"|?*]/g, '_')
        // Limit length
        .slice(0, 255)
        // Trim whitespace
        .trim()
        // Default if empty
        || 'unnamed';
}
/**
 * Sanitize a URL to prevent javascript: and data: injection
 */
function sanitizeUrl(url) {
    if (!url || typeof url !== 'string') {
        return '';
    }
    // Trim and lowercase for protocol check
    const trimmed = url.trim();
    const lower = trimmed.toLowerCase();
    // Block dangerous protocols
    const dangerousProtocols = [
        'javascript:',
        'data:',
        'vbscript:',
        'file:',
    ];
    for (const protocol of dangerousProtocols) {
        if (lower.startsWith(protocol)) {
            return '';
        }
    }
    // Allow relative URLs, http, https, mailto
    const allowedProtocols = ['http://', 'https://', 'mailto:', '/', '#', '?'];
    const isAllowed = allowedProtocols.some(p => lower.startsWith(p)) ||
        !lower.includes(':'); // Relative URLs without protocol
    return isAllowed ? trimmed : '';
}
/**
 * Sanitize SQL-like input (basic protection, not a replacement for parameterized queries)
 * This is a defense-in-depth measure, NOT primary SQL injection protection
 */
function sanitizeSqlInput(input) {
    if (!input || typeof input !== 'string') {
        return '';
    }
    // Remove SQL comment sequences
    let sanitized = input
        .replace(/--/g, '')
        .replace(/\/\*/g, '')
        .replace(/\*\//g, '');
    // Remove common SQL keywords that shouldn't appear in user input
    const sqlKeywords = [
        'DROP', 'DELETE', 'INSERT', 'UPDATE', 'TRUNCATE',
        'ALTER', 'CREATE', 'EXEC', 'EXECUTE', 'UNION',
        'GRANT', 'REVOKE',
    ];
    for (const keyword of sqlKeywords) {
        const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
        sanitized = sanitized.replace(regex, '');
    }
    return sanitized;
}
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
function sanitizeTransform(level = 'strict') {
    return ({ value }) => {
        if (typeof value === 'string') {
            return sanitizeInput(value, level);
        }
        return value;
    };
}
//# sourceMappingURL=sanitize.js.map