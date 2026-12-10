import { PaginationParams, PaginatedResponse } from '../types';
export interface PaginationOptions {
    defaultLimit?: number;
    maxLimit?: number;
}
/**
 * Parse and validate pagination parameters
 */
export declare function parsePaginationParams(params: Partial<PaginationParams>, options?: PaginationOptions): Required<PaginationParams>;
/**
 * Calculate offset from page and limit
 */
export declare function calculateOffset(page: number, limit: number): number;
/**
 * Create a paginated response
 */
export declare function createPaginatedResponse<T>(data: T[], total: number, params: Required<PaginationParams>): PaginatedResponse<T>;
/**
 * Build SQL ORDER BY clause
 */
export declare function buildOrderByClause(sortBy: string, sortOrder: 'asc' | 'desc', allowedFields: string[]): string;
/**
 * Prisma-specific pagination helper
 */
export declare function getPrismaSkipTake(params: Required<PaginationParams>): {
    skip: number;
    take: number;
};
/**
 * Prisma-specific ordering helper
 */
export declare function getPrismaOrderBy(params: Required<PaginationParams>, allowedFields: string[]): Record<string, 'asc' | 'desc'>;
/**
 * Common sortable fields for different entity types
 */
export declare const SortableFields: {
    controls: string[];
    evidence: string[];
    frameworks: string[];
    policies: string[];
    users: string[];
};
//# sourceMappingURL=pagination.d.ts.map