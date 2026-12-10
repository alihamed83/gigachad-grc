"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Logger = exports.mcpLogger = exports.policiesLogger = exports.integrationsLogger = exports.frameworksLogger = exports.controlsLogger = void 0;
exports.getLogger = getLogger;
exports.createChildLogger = createChildLogger;
exports.logAudit = logAudit;
exports.logRequest = logRequest;
const winston = __importStar(require("winston"));
const { combine, timestamp, printf, colorize, errors } = winston.format;
// Custom log format
const logFormat = printf(({ level, message, timestamp, service, ...metadata }) => {
    let msg = `${timestamp} [${service || 'grc'}] ${level}: ${message}`;
    if (Object.keys(metadata).length > 0 && metadata.stack === undefined) {
        msg += ` ${JSON.stringify(metadata)}`;
    }
    if (metadata.stack) {
        msg += `\n${metadata.stack}`;
    }
    return msg;
});
// Create base logger configuration
function createLoggerConfig(serviceName) {
    const isProduction = process.env.NODE_ENV === 'production';
    return {
        level: process.env.LOG_LEVEL || (isProduction ? 'info' : 'debug'),
        format: combine(errors({ stack: true }), timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), isProduction ? winston.format.json() : combine(colorize(), logFormat)),
        defaultMeta: { service: serviceName },
        transports: [
            new winston.transports.Console(),
        ],
    };
}
// Logger instance cache
const loggers = new Map();
/**
 * Get or create a logger for a specific service
 */
function getLogger(serviceName) {
    if (!loggers.has(serviceName)) {
        loggers.set(serviceName, winston.createLogger(createLoggerConfig(serviceName)));
    }
    return loggers.get(serviceName);
}
/**
 * Create a child logger with additional context
 */
function createChildLogger(parentLogger, context) {
    return parentLogger.child(context);
}
// Pre-configured loggers for each service
exports.controlsLogger = getLogger('controls');
exports.frameworksLogger = getLogger('frameworks');
exports.integrationsLogger = getLogger('integrations');
exports.policiesLogger = getLogger('policies');
exports.mcpLogger = getLogger('mcp');
/**
 * Log an audit event
 */
function logAudit(logger, entry) {
    logger.info(`AUDIT: ${entry.action} on ${entry.entityType}:${entry.entityId}`, {
        audit: true,
        ...entry,
    });
}
/**
 * Log an HTTP request
 */
function logRequest(logger, entry) {
    const level = entry.statusCode >= 500 ? 'error' : entry.statusCode >= 400 ? 'warn' : 'info';
    logger.log(level, `${entry.method} ${entry.path} ${entry.statusCode} ${entry.duration}ms`, {
        request: true,
        ...entry,
    });
}
// Export winston types for consumers
var winston_1 = require("winston");
Object.defineProperty(exports, "Logger", { enumerable: true, get: function () { return winston_1.Logger; } });
//# sourceMappingURL=index.js.map