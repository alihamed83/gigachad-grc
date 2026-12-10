import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
export interface JwtPayload {
    sub: string;
    email: string;
    preferred_username?: string;
    given_name?: string;
    family_name?: string;
    name?: string;
    roles?: string[];
    realm_access?: {
        roles: string[];
    };
    organization_id?: string;
    exp: number;
    iat: number;
    iss: string;
}
export declare class JwtAuthGuard implements CanActivate {
    private reflector;
    private jwksClient;
    constructor(reflector: Reflector);
    canActivate(context: ExecutionContext): Promise<boolean>;
    private extractToken;
    private verifyToken;
    private buildUserContext;
}
export declare class ApiKeyAuthGuard implements CanActivate {
    canActivate(context: ExecutionContext): Promise<boolean>;
}
export declare class CombinedAuthGuard implements CanActivate {
    private jwtGuard;
    private apiKeyGuard;
    constructor(jwtGuard: JwtAuthGuard, apiKeyGuard: ApiKeyAuthGuard);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
//# sourceMappingURL=jwt.guard.d.ts.map