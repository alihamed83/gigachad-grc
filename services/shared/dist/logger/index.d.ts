import * as winston from 'winston';
/**
 * Get or create a logger for a specific service
 */
export declare function getLogger(serviceName: string): winston.Logger;
/**
 * Create a child logger with additional context
 */
export declare function createChildLogger(parentLogger: winston.Logger, context: Record<string, unknown>): winston.Logger;
export declare const controlsLogger: winston.Logger;
export declare const frameworksLogger: winston.Logger;
export declare const integrationsLogger: winston.Logger;
export declare const policiesLogger: winston.Logger;
export declare const mcpLogger: winston.Logger;
export interface AuditLogEntry {
    action: string;
    entityType: string;
    entityId: string;
    userId?: string;
    organizationId: string;
    changes?: Record<string, unknown>;
    metadata?: Record<string, unknown>;
}
/**
 * Log an audit event
 */
export declare function logAudit(logger: winston.Logger, entry: AuditLogEntry): void;
export interface RequestLogEntry {
    method: string;
    path: string;
    statusCode: number;
    duration: number;
    userId?: string;
    organizationId?: string;
    error?: string;
}
/**
 * Log an HTTP request
 */
export declare function logRequest(logger: winston.Logger, entry: RequestLogEntry): void;
export { Logger } from 'winston';
//# sourceMappingURL=index.d.ts.map