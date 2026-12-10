import { ExceptionFilter, ArgumentsHost } from '@nestjs/common';
/**
 * Global exception filter that sanitizes error messages in production
 *
 * Features:
 * - Removes sensitive information (paths, connection strings, tokens)
 * - Uses generic messages in production
 * - Includes detailed debugging info in development
 * - Logs errors with request context
 */
export declare class GlobalExceptionFilter implements ExceptionFilter {
    private readonly logger;
    private readonly isProduction;
    constructor();
    catch(exception: unknown, host: ArgumentsHost): void;
    /**
     * Extract status code, message, and error name from exception
     */
    private extractErrorDetails;
    /**
     * Handle Prisma-specific errors
     */
    private handlePrismaError;
    /**
     * Sanitize error message for production
     */
    private sanitizeMessage;
    /**
     * Get detailed message for development
     */
    private getDetailedMessage;
    /**
     * Log the error with context
     */
    private logError;
}
/**
 * Export alias for backward compatibility
 */
export { GlobalExceptionFilter as HttpExceptionFilter };
//# sourceMappingURL=http-exception.filter.d.ts.map