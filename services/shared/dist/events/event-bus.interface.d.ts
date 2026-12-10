export interface EventBus {
    /**
     * Publish an event to a channel
     */
    publish<T>(channel: string, event: T): Promise<void>;
    /**
     * Subscribe to events on a channel
     */
    subscribe<T>(channel: string, handler: (event: T) => void | Promise<void>): Promise<void>;
    /**
     * Unsubscribe from a channel
     */
    unsubscribe(channel: string): Promise<void>;
    /**
     * Close the connection
     */
    close(): Promise<void>;
}
export type GrcEventType = 'control.created' | 'control.updated' | 'control.status_changed' | 'control.evidence_added' | 'control.test_completed' | 'evidence.uploaded' | 'evidence.approved' | 'evidence.rejected' | 'evidence.expired' | 'evidence.expiring_soon' | 'assessment.created' | 'assessment.completed' | 'gap.identified' | 'gap.resolved' | 'readiness.changed' | 'policy.created' | 'policy.submitted_for_approval' | 'policy.approved' | 'policy.rejected' | 'policy.review_due' | 'integration.synced' | 'integration.error' | 'compliance_check.completed' | 'alert.created' | 'alert.acknowledged' | 'alert.resolved';
export interface GrcEvent<T = unknown> {
    type: GrcEventType;
    timestamp: Date;
    organizationId: string;
    userId?: string;
    entityId?: string;
    entityType?: string;
    data: T;
    metadata?: Record<string, unknown>;
}
export declare const EventChannels: {
    readonly CONTROLS: "grc:controls";
    readonly EVIDENCE: "grc:evidence";
    readonly FRAMEWORKS: "grc:frameworks";
    readonly POLICIES: "grc:policies";
    readonly INTEGRATIONS: "grc:integrations";
    readonly ALERTS: "grc:alerts";
    readonly NOTIFICATIONS: "grc:notifications";
};
export declare function createEvent<T>(type: GrcEventType, organizationId: string, data: T, options?: {
    userId?: string;
    entityId?: string;
    entityType?: string;
    metadata?: Record<string, unknown>;
}): GrcEvent<T>;
//# sourceMappingURL=event-bus.interface.d.ts.map