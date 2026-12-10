"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KeycloakAdminService = void 0;
const common_1 = require("@nestjs/common");
let KeycloakAdminService = class KeycloakAdminService {
    baseUrl;
    realm;
    clientId;
    clientSecret;
    accessToken = null;
    tokenExpiry = 0;
    constructor() {
        this.baseUrl = process.env.KEYCLOAK_URL || 'http://localhost:8080';
        this.realm = process.env.KEYCLOAK_REALM || 'gigachad-grc';
        this.clientId = process.env.KEYCLOAK_ADMIN_CLIENT_ID || 'grc-services';
        this.clientSecret = process.env.KEYCLOAK_ADMIN_CLIENT_SECRET || 'grc-services-secret-change-me';
    }
    async getAccessToken() {
        if (this.accessToken && Date.now() < this.tokenExpiry - 30000) {
            return this.accessToken;
        }
        const response = await fetch(`${this.baseUrl}/realms/${this.realm}/protocol/openid-connect/token`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
                grant_type: 'client_credentials',
                client_id: this.clientId,
                client_secret: this.clientSecret,
            }),
        });
        if (!response.ok) {
            throw new Error(`Failed to get Keycloak access token: ${response.statusText}`);
        }
        const data = await response.json();
        this.accessToken = data.access_token;
        this.tokenExpiry = Date.now() + (data.expires_in * 1000);
        return this.accessToken;
    }
    async request(method, path, body) {
        const token = await this.getAccessToken();
        const response = await fetch(`${this.baseUrl}/admin/realms/${this.realm}${path}`, {
            method,
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: body ? JSON.stringify(body) : undefined,
        });
        if (!response.ok) {
            const error = await response.text();
            throw new Error(`Keycloak API error: ${response.status} - ${error}`);
        }
        if (response.status === 204) {
            return {};
        }
        return response.json();
    }
    async getUser(userId) {
        try {
            return await this.request('GET', `/users/${userId}`);
        }
        catch {
            return null;
        }
    }
    async getUserByEmail(email) {
        const users = await this.request('GET', `/users?email=${encodeURIComponent(email)}&exact=true`);
        return users[0] || null;
    }
    async createUser(dto) {
        const userData = {
            username: dto.username,
            email: dto.email,
            firstName: dto.firstName,
            lastName: dto.lastName,
            enabled: true,
            emailVerified: true,
            attributes: dto.attributes,
            credentials: dto.password
                ? [
                    {
                        type: 'password',
                        value: dto.password,
                        temporary: dto.temporary ?? true,
                    },
                ]
                : undefined,
        };
        const response = await fetch(`${this.baseUrl}/admin/realms/${this.realm}/users`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${await this.getAccessToken()}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });
        if (!response.ok) {
            const error = await response.text();
            throw new Error(`Failed to create user: ${error}`);
        }
        // Get user ID from Location header
        const location = response.headers.get('Location');
        const userId = location?.split('/').pop();
        if (!userId) {
            throw new Error('Failed to get user ID from response');
        }
        // Assign realm roles if specified
        if (dto.realmRoles && dto.realmRoles.length > 0) {
            await this.assignRealmRoles(userId, dto.realmRoles);
        }
        return userId;
    }
    async updateUser(userId, updates) {
        await this.request('PUT', `/users/${userId}`, updates);
    }
    async deleteUser(userId) {
        await this.request('DELETE', `/users/${userId}`);
    }
    async assignRealmRoles(userId, roleNames) {
        // Get all realm roles
        const allRoles = await this.request('GET', '/roles');
        // Filter to requested roles
        const rolesToAssign = allRoles.filter(r => roleNames.includes(r.name));
        if (rolesToAssign.length > 0) {
            await this.request('POST', `/users/${userId}/role-mappings/realm`, rolesToAssign);
        }
    }
    async removeRealmRoles(userId, roleNames) {
        const allRoles = await this.request('GET', '/roles');
        const rolesToRemove = allRoles.filter(r => roleNames.includes(r.name));
        if (rolesToRemove.length > 0) {
            await this.request('DELETE', `/users/${userId}/role-mappings/realm`, rolesToRemove);
        }
    }
    async getUserRoles(userId) {
        const roles = await this.request('GET', `/users/${userId}/role-mappings/realm`);
        return roles.map(r => r.name);
    }
    async setUserAttribute(userId, key, value) {
        const user = await this.getUser(userId);
        if (!user) {
            throw new Error('User not found');
        }
        const attributes = user.attributes || {};
        attributes[key] = [value];
        await this.updateUser(userId, { attributes });
    }
    async resetPassword(userId, password, temporary = true) {
        await this.request('PUT', `/users/${userId}/reset-password`, {
            type: 'password',
            value: password,
            temporary,
        });
    }
};
exports.KeycloakAdminService = KeycloakAdminService;
exports.KeycloakAdminService = KeycloakAdminService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], KeycloakAdminService);
//# sourceMappingURL=keycloak.service.js.map