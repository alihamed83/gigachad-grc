"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MAX_FILE_SIZES = exports.ALLOWED_POLICY_EXTENSIONS = exports.ALLOWED_EVIDENCE_EXTENSIONS = void 0;
exports.isValidEmail = isValidEmail;
exports.isValidUuid = isValidUuid;
exports.isValidUrl = isValidUrl;
exports.isValidControlId = isValidControlId;
exports.sanitizeString = sanitizeString;
exports.sanitizeFilename = sanitizeFilename;
exports.isAllowedFileExtension = isAllowedFileExtension;
exports.isValidFileSize = isValidFileSize;
exports.assertDefined = assertDefined;
exports.isNonEmptyString = isNonEmptyString;
exports.isPositiveNumber = isPositiveNumber;
exports.isValidDateRange = isValidDateRange;
exports.isFutureDate = isFutureDate;
/**
 * Validate an email address
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}
/**
 * Validate a UUID
 */
function isValidUuid(uuid) {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidRegex.test(uuid);
}
/**
 * Validate a URL
 */
function isValidUrl(url) {
    try {
        new URL(url);
        return true;
    }
    catch {
        return false;
    }
}
/**
 * Validate a control ID format (e.g., "AC-001", "CC1.1")
 */
function isValidControlId(controlId) {
    // Supports formats like: AC-001, CC1.1, A.5.1.1
    const controlIdRegex = /^[A-Z]{1,3}[-.]?\d+(\.\d+)*$/i;
    return controlIdRegex.test(controlId);
}
/**
 * Sanitize a string for safe display
 */
function sanitizeString(str) {
    return str
        .replace(/[<>]/g, '')
        .trim();
}
/**
 * Validate and sanitize a filename
 */
function sanitizeFilename(filename) {
    return filename
        .replace(/[^a-zA-Z0-9._-]/g, '_')
        .replace(/_{2,}/g, '_')
        .substring(0, 255);
}
/**
 * Validate file extension against allowed list
 */
function isAllowedFileExtension(filename, allowedExtensions) {
    const ext = filename.split('.').pop()?.toLowerCase();
    return ext ? allowedExtensions.includes(ext) : false;
}
/**
 * Default allowed extensions for evidence files
 */
exports.ALLOWED_EVIDENCE_EXTENSIONS = [
    'pdf',
    'doc',
    'docx',
    'xls',
    'xlsx',
    'csv',
    'txt',
    'png',
    'jpg',
    'jpeg',
    'gif',
    'json',
    'xml',
    'zip',
];
/**
 * Default allowed extensions for policy files
 */
exports.ALLOWED_POLICY_EXTENSIONS = [
    'pdf',
    'doc',
    'docx',
];
/**
 * Validate file size
 */
function isValidFileSize(size, maxSizeMB) {
    return size <= maxSizeMB * 1024 * 1024;
}
/**
 * Default max file sizes (in MB)
 */
exports.MAX_FILE_SIZES = {
    evidence: 50,
    policy: 25,
    avatar: 5,
};
/**
 * Assert that a value is not null or undefined
 */
function assertDefined(value, message = 'Value is null or undefined') {
    if (value === null || value === undefined) {
        throw new Error(message);
    }
}
/**
 * Type guard for checking if a value is a non-empty string
 */
function isNonEmptyString(value) {
    return typeof value === 'string' && value.trim().length > 0;
}
/**
 * Type guard for checking if a value is a positive number
 */
function isPositiveNumber(value) {
    return typeof value === 'number' && value > 0 && !isNaN(value);
}
/**
 * Validate date range
 */
function isValidDateRange(startDate, endDate) {
    return startDate.getTime() <= endDate.getTime();
}
/**
 * Validate that a date is in the future
 */
function isFutureDate(date) {
    return date.getTime() > Date.now();
}
//# sourceMappingURL=validation.js.map