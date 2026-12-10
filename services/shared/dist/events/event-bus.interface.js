"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventChannels = void 0;
exports.createEvent = createEvent;
// Event channels
exports.EventChannels = {
    CONTROLS: 'grc:controls',
    EVIDENCE: 'grc:evidence',
    FRAMEWORKS: 'grc:frameworks',
    POLICIES: 'grc:policies',
    INTEGRATIONS: 'grc:integrations',
    ALERTS: 'grc:alerts',
    NOTIFICATIONS: 'grc:notifications',
};
// Helper function to create events
function createEvent(type, organizationId, data, options) {
    return {
        type,
        timestamp: new Date(),
        organizationId,
        userId: options?.userId,
        entityId: options?.entityId,
        entityType: options?.entityType,
        data,
        metadata: options?.metadata,
    };
}
//# sourceMappingURL=event-bus.interface.js.map