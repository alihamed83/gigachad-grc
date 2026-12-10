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
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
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
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CombinedAuthGuard = exports.ApiKeyAuthGuard = exports.JwtAuthGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const jwt = __importStar(require("jsonwebtoken"));
const jwks_rsa_1 = __importDefault(require("jwks-rsa"));
const types_1 = require("../types");
const roles_decorator_1 = require("./roles.decorator");
let JwtAuthGuard = class JwtAuthGuard {
    reflector;
    jwksClient;
    constructor(reflector) {
        this.reflector = reflector;
        const keycloakUrl = process.env.KEYCLOAK_URL || 'http://localhost:8080';
        const realm = process.env.KEYCLOAK_REALM || 'gigachad-grc';
        this.jwksClient = (0, jwks_rsa_1.default)({
            jwksUri: `${keycloakUrl}/realms/${realm}/protocol/openid-connect/certs`,
            cache: true,
            cacheMaxEntries: 5,
            cacheMaxAge: 600000, // 10 minutes
        });
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const token = this.extractToken(request);
        if (!token) {
            throw new common_1.UnauthorizedException('No token provided');
        }
        try {
            const decoded = await this.verifyToken(token);
            const userContext = this.buildUserContext(decoded);
            // Attach user context to request
            request.user = userContext;
            // Check role requirements
            const requiredRoles = this.reflector.getAllAndOverride(roles_decorator_1.ROLES_KEY, [context.getHandler(), context.getClass()]);
            if (requiredRoles && requiredRoles.length > 0) {
                const hasRole = requiredRoles.some((role) => userContext.role === role);
                if (!hasRole) {
                    throw new common_1.ForbiddenException('Insufficient role permissions');
                }
            }
            return true;
        }
        catch (error) {
            if (error instanceof common_1.ForbiddenException) {
                throw error;
            }
            throw new common_1.UnauthorizedException('Invalid token');
        }
    }
    extractToken(request) {
        const authHeader = request.headers.authorization;
        if (!authHeader) {
            return null;
        }
        const [type, token] = authHeader.split(' ');
        if (type !== 'Bearer' || !token) {
            return null;
        }
        return token;
    }
    async verifyToken(token) {
        const decoded = jwt.decode(token, { complete: true });
        if (!decoded || !decoded.header.kid) {
            throw new Error('Invalid token format');
        }
        const key = await this.jwksClient.getSigningKey(decoded.header.kid);
        const signingKey = key.getPublicKey();
        return jwt.verify(token, signingKey, {
            algorithms: ['RS256'],
            issuer: `${process.env.KEYCLOAK_URL || 'http://localhost:8080'}/realms/${process.env.KEYCLOAK_REALM || 'gigachad-grc'}`,
        });
    }
    buildUserContext(payload) {
        // Extract roles from Keycloak token
        const roles = payload.realm_access?.roles || payload.roles || [];
        // Map Keycloak role to our UserRole type
        let role = 'viewer';
        if (roles.includes('admin')) {
            role = 'admin';
        }
        else if (roles.includes('compliance_manager')) {
            role = 'compliance_manager';
        }
        else if (roles.includes('auditor')) {
            role = 'auditor';
        }
        const permissions = types_1.RolePermissions[role];
        return {
            userId: payload.sub,
            keycloakId: payload.sub,
            email: payload.email,
            organizationId: payload.organization_id || 'default',
            role,
            permissions,
        };
    }
};
exports.JwtAuthGuard = JwtAuthGuard;
exports.JwtAuthGuard = JwtAuthGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.Reflector])
], JwtAuthGuard);
// Optional guard for API key authentication
let ApiKeyAuthGuard = class ApiKeyAuthGuard {
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const apiKey = request.headers['x-api-key'];
        if (!apiKey) {
            throw new common_1.UnauthorizedException('No API key provided');
        }
        // API key validation should be done by the service
        // This guard just ensures the header is present
        request.apiKey = apiKey;
        return true;
    }
};
exports.ApiKeyAuthGuard = ApiKeyAuthGuard;
exports.ApiKeyAuthGuard = ApiKeyAuthGuard = __decorate([
    (0, common_1.Injectable)()
], ApiKeyAuthGuard);
// Combined guard that accepts either JWT or API key
let CombinedAuthGuard = class CombinedAuthGuard {
    jwtGuard;
    apiKeyGuard;
    constructor(jwtGuard, apiKeyGuard) {
        this.jwtGuard = jwtGuard;
        this.apiKeyGuard = apiKeyGuard;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        // Check for API key first
        if (request.headers['x-api-key']) {
            return this.apiKeyGuard.canActivate(context);
        }
        // Fall back to JWT
        return this.jwtGuard.canActivate(context);
    }
};
exports.CombinedAuthGuard = CombinedAuthGuard;
exports.CombinedAuthGuard = CombinedAuthGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [JwtAuthGuard,
        ApiKeyAuthGuard])
], CombinedAuthGuard);
//# sourceMappingURL=jwt.guard.js.map