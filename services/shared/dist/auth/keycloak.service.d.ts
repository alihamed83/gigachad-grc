export interface KeycloakUser {
    id: string;
    username: string;
    email: string;
    firstName?: string;
    lastName?: string;
    enabled: boolean;
    emailVerified: boolean;
    attributes?: Record<string, string[]>;
    realmRoles?: string[];
}
export interface CreateKeycloakUserDto {
    username: string;
    email: string;
    firstName?: string;
    lastName?: string;
    password?: string;
    temporary?: boolean;
    realmRoles?: string[];
    attributes?: Record<string, string[]>;
}
export declare class KeycloakAdminService {
    private baseUrl;
    private realm;
    private clientId;
    private clientSecret;
    private accessToken;
    private tokenExpiry;
    constructor();
    private getAccessToken;
    private request;
    getUser(userId: string): Promise<KeycloakUser | null>;
    getUserByEmail(email: string): Promise<KeycloakUser | null>;
    createUser(dto: CreateKeycloakUserDto): Promise<string>;
    updateUser(userId: string, updates: Partial<CreateKeycloakUserDto>): Promise<void>;
    deleteUser(userId: string): Promise<void>;
    assignRealmRoles(userId: string, roleNames: string[]): Promise<void>;
    removeRealmRoles(userId: string, roleNames: string[]): Promise<void>;
    getUserRoles(userId: string): Promise<string[]>;
    setUserAttribute(userId: string, key: string, value: string): Promise<void>;
    resetPassword(userId: string, password: string, temporary?: boolean): Promise<void>;
}
//# sourceMappingURL=keycloak.service.d.ts.map