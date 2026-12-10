"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RolePermissions = exports.Permissions = void 0;
// Permission constants
exports.Permissions = {
    // Controls
    CONTROLS_VIEW: 'controls:view',
    CONTROLS_CREATE: 'controls:create',
    CONTROLS_UPDATE: 'controls:update',
    CONTROLS_DELETE: 'controls:delete',
    // Evidence
    EVIDENCE_VIEW: 'evidence:view',
    EVIDENCE_UPLOAD: 'evidence:upload',
    EVIDENCE_DELETE: 'evidence:delete',
    EVIDENCE_APPROVE: 'evidence:approve',
    // Frameworks
    FRAMEWORKS_VIEW: 'frameworks:view',
    FRAMEWORKS_MANAGE: 'frameworks:manage',
    // Policies
    POLICIES_VIEW: 'policies:view',
    POLICIES_CREATE: 'policies:create',
    POLICIES_UPDATE: 'policies:update',
    POLICIES_APPROVE: 'policies:approve',
    POLICIES_DELETE: 'policies:delete',
    // Integrations
    INTEGRATIONS_VIEW: 'integrations:view',
    INTEGRATIONS_MANAGE: 'integrations:manage',
    // Admin
    ADMIN_USERS: 'admin:users',
    ADMIN_SETTINGS: 'admin:settings',
    ADMIN_AUDIT_LOGS: 'admin:audit_logs',
};
exports.RolePermissions = {
    admin: Object.values(exports.Permissions),
    compliance_manager: [
        exports.Permissions.CONTROLS_VIEW,
        exports.Permissions.CONTROLS_CREATE,
        exports.Permissions.CONTROLS_UPDATE,
        exports.Permissions.EVIDENCE_VIEW,
        exports.Permissions.EVIDENCE_UPLOAD,
        exports.Permissions.EVIDENCE_APPROVE,
        exports.Permissions.FRAMEWORKS_VIEW,
        exports.Permissions.FRAMEWORKS_MANAGE,
        exports.Permissions.POLICIES_VIEW,
        exports.Permissions.POLICIES_CREATE,
        exports.Permissions.POLICIES_UPDATE,
        exports.Permissions.POLICIES_APPROVE,
        exports.Permissions.INTEGRATIONS_VIEW,
        exports.Permissions.INTEGRATIONS_MANAGE,
    ],
    auditor: [
        exports.Permissions.CONTROLS_VIEW,
        exports.Permissions.EVIDENCE_VIEW,
        exports.Permissions.FRAMEWORKS_VIEW,
        exports.Permissions.POLICIES_VIEW,
        exports.Permissions.ADMIN_AUDIT_LOGS,
    ],
    viewer: [
        exports.Permissions.CONTROLS_VIEW,
        exports.Permissions.EVIDENCE_VIEW,
        exports.Permissions.FRAMEWORKS_VIEW,
        exports.Permissions.POLICIES_VIEW,
    ],
};
//# sourceMappingURL=user.js.map