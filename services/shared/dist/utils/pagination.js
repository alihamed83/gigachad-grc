"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SortableFields = void 0;
exports.parsePaginationParams = parsePaginationParams;
exports.calculateOffset = calculateOffset;
exports.createPaginatedResponse = createPaginatedResponse;
exports.buildOrderByClause = buildOrderByClause;
exports.getPrismaSkipTake = getPrismaSkipTake;
exports.getPrismaOrderBy = getPrismaOrderBy;
const DEFAULT_OPTIONS = {
    defaultLimit: 20,
    maxLimit: 100,
};
/**
 * Parse and validate pagination parameters
 */
function parsePaginationParams(params, options = {}) {
    const opts = { ...DEFAULT_OPTIONS, ...options };
    let page = params.page ?? 1;
    let limit = params.limit ?? opts.defaultLimit;
    const sortBy = params.sortBy ?? 'createdAt';
    const sortOrder = params.sortOrder ?? 'desc';
    // Validate and clamp values
    page = Math.max(1, Math.floor(page));
    limit = Math.min(opts.maxLimit, Math.max(1, Math.floor(limit)));
    return { page, limit, sortBy, sortOrder };
}
/**
 * Calculate offset from page and limit
 */
function calculateOffset(page, limit) {
    return (page - 1) * limit;
}
/**
 * Create a paginated response
 */
function createPaginatedResponse(data, total, params) {
    const totalPages = Math.ceil(total / params.limit);
    return {
        data,
        meta: {
            total,
            page: params.page,
            limit: params.limit,
            totalPages,
        },
    };
}
/**
 * Build SQL ORDER BY clause
 */
function buildOrderByClause(sortBy, sortOrder, allowedFields) {
    // Validate sortBy against allowed fields to prevent SQL injection
    const field = allowedFields.includes(sortBy) ? sortBy : allowedFields[0];
    const order = sortOrder === 'asc' ? 'ASC' : 'DESC';
    return `"${field}" ${order}`;
}
/**
 * Prisma-specific pagination helper
 */
function getPrismaSkipTake(params) {
    return {
        skip: calculateOffset(params.page, params.limit),
        take: params.limit,
    };
}
/**
 * Prisma-specific ordering helper
 */
function getPrismaOrderBy(params, allowedFields) {
    const field = allowedFields.includes(params.sortBy)
        ? params.sortBy
        : allowedFields[0];
    return { [field]: params.sortOrder };
}
/**
 * Common sortable fields for different entity types
 */
exports.SortableFields = {
    controls: ['createdAt', 'updatedAt', 'controlId', 'title', 'category'],
    evidence: ['createdAt', 'updatedAt', 'title', 'type', 'validFrom', 'validUntil'],
    frameworks: ['createdAt', 'name', 'type'],
    policies: ['createdAt', 'updatedAt', 'title', 'category', 'status'],
    users: ['createdAt', 'email', 'firstName', 'lastName', 'role'],
};
//# sourceMappingURL=pagination.js.map