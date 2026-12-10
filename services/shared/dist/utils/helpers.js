"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateId = generateId;
exports.slugify = slugify;
exports.sleep = sleep;
exports.retry = retry;
exports.pick = pick;
exports.omit = omit;
exports.deepClone = deepClone;
exports.isEmpty = isEmpty;
exports.formatDate = formatDate;
exports.daysBetween = daysBetween;
exports.isPast = isPast;
exports.isWithinDays = isWithinDays;
exports.chunk = chunk;
exports.groupBy = groupBy;
exports.keyBy = keyBy;
exports.unique = unique;
exports.uniqueBy = uniqueBy;
const uuid_1 = require("uuid");
/**
 * Generate a UUID
 */
function generateId() {
    return (0, uuid_1.v4)();
}
/**
 * Generate a slug from a string
 */
function slugify(text) {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}
/**
 * Sleep for a specified number of milliseconds
 */
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
/**
 * Retry a function with exponential backoff
 */
async function retry(fn, options = {}) {
    const { maxRetries = 3, baseDelay = 1000, maxDelay = 30000 } = options;
    let lastError;
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            return await fn();
        }
        catch (error) {
            lastError = error;
            if (attempt < maxRetries) {
                const delay = Math.min(baseDelay * Math.pow(2, attempt), maxDelay);
                await sleep(delay);
            }
        }
    }
    throw lastError;
}
/**
 * Pick specific keys from an object
 */
function pick(obj, keys) {
    const result = {};
    for (const key of keys) {
        if (key in obj) {
            result[key] = obj[key];
        }
    }
    return result;
}
/**
 * Omit specific keys from an object
 */
function omit(obj, keys) {
    const result = { ...obj };
    for (const key of keys) {
        delete result[key];
    }
    return result;
}
/**
 * Deep clone an object
 */
function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}
/**
 * Check if a value is empty (null, undefined, empty string, empty array, empty object)
 */
function isEmpty(value) {
    if (value === null || value === undefined)
        return true;
    if (typeof value === 'string')
        return value.trim() === '';
    if (Array.isArray(value))
        return value.length === 0;
    if (typeof value === 'object')
        return Object.keys(value).length === 0;
    return false;
}
/**
 * Format a date as ISO string without milliseconds
 */
function formatDate(date) {
    return date.toISOString().replace(/\.\d{3}Z$/, 'Z');
}
/**
 * Calculate days between two dates
 */
function daysBetween(date1, date2) {
    const oneDay = 24 * 60 * 60 * 1000;
    return Math.round(Math.abs((date1.getTime() - date2.getTime()) / oneDay));
}
/**
 * Check if a date is in the past
 */
function isPast(date) {
    return date.getTime() < Date.now();
}
/**
 * Check if a date is within N days from now
 */
function isWithinDays(date, days) {
    const now = new Date();
    const futureDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    return date.getTime() <= futureDate.getTime() && date.getTime() >= now.getTime();
}
/**
 * Chunk an array into smaller arrays
 */
function chunk(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
        chunks.push(array.slice(i, i + size));
    }
    return chunks;
}
/**
 * Group an array by a key
 */
function groupBy(array, key) {
    return array.reduce((result, item) => {
        const groupKey = String(item[key]);
        if (!result[groupKey]) {
            result[groupKey] = [];
        }
        result[groupKey].push(item);
        return result;
    }, {});
}
/**
 * Create a map from an array by key
 */
function keyBy(array, key) {
    return array.reduce((result, item) => {
        result[String(item[key])] = item;
        return result;
    }, {});
}
/**
 * Remove duplicates from an array
 */
function unique(array) {
    return [...new Set(array)];
}
/**
 * Remove duplicates from an array by a key
 */
function uniqueBy(array, key) {
    const seen = new Set();
    return array.filter(item => {
        const value = item[key];
        if (seen.has(value))
            return false;
        seen.add(value);
        return true;
    });
}
//# sourceMappingURL=helpers.js.map