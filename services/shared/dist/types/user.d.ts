import { BaseEntity, Status } from './common';
export type UserRole = 'admin' | 'compliance_manager' | 'auditor' | 'viewer';
export interface User extends BaseEntity {
    keycloakId: string;
    email: string;
    firstName: string;
    lastName: string;
    displayName: string;
    organizationId: string;
    role: UserRole;
    status: Status;
    lastLoginAt?: Date;
    preferences: UserPreferences;
}
export interface UserPreferences {
    theme: 'light' | 'dark' | 'system';
    dashboardLayout?: DashboardLayoutConfig;
    emailDigest: 'daily' | 'weekly' | 'never';
    notifications: {
        taskAssignments: boolean;
        evidenceReminders: boolean;
        complianceAlerts: boolean;
        policyReviews: boolean;
    };
}
export interface DashboardLayoutConfig {
    widgets: DashboardWidget[];
}
export interface DashboardWidget {
    id: string;
    type: string;
    position: {
        x: number;
        y: number;
    };
    size: {
        width: number;
        height: number;
    };
    config?: Record<string, unknown>;
}
export interface UserContext {
    userId: string;
    keycloakId: string;
    email: string;
    organizationId: string;
    role: UserRole;
    permissions: string[];
    displayName?: string;
    name?: string;
}
export interface CreateUserDto {
    email: string;
    firstName: string;
    lastName: string;
    organizationId: string;
    role: UserRole;
}
export interface UpdateUserDto {
    firstName?: string;
    lastName?: string;
    role?: UserRole;
    status?: Status;
    preferences?: Partial<UserPreferences>;
}
export declare const Permissions: {
    readonly CONTROLS_VIEW: "controls:view";
    readonly CONTROLS_CREATE: "controls:create";
    readonly CONTROLS_UPDATE: "controls:update";
    readonly CONTROLS_DELETE: "controls:delete";
    readonly EVIDENCE_VIEW: "evidence:view";
    readonly EVIDENCE_UPLOAD: "evidence:upload";
    readonly EVIDENCE_DELETE: "evidence:delete";
    readonly EVIDENCE_APPROVE: "evidence:approve";
    readonly FRAMEWORKS_VIEW: "frameworks:view";
    readonly FRAMEWORKS_MANAGE: "frameworks:manage";
    readonly POLICIES_VIEW: "policies:view";
    readonly POLICIES_CREATE: "policies:create";
    readonly POLICIES_UPDATE: "policies:update";
    readonly POLICIES_APPROVE: "policies:approve";
    readonly POLICIES_DELETE: "policies:delete";
    readonly INTEGRATIONS_VIEW: "integrations:view";
    readonly INTEGRATIONS_MANAGE: "integrations:manage";
    readonly ADMIN_USERS: "admin:users";
    readonly ADMIN_SETTINGS: "admin:settings";
    readonly ADMIN_AUDIT_LOGS: "admin:audit_logs";
};
export declare const RolePermissions: Record<UserRole, string[]>;
//# sourceMappingURL=user.d.ts.map