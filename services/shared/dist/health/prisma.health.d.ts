interface IPrismaClient {
    $queryRaw: (query: any) => Promise<any>;
}
export interface HealthIndicatorResult {
    [key: string]: {
        status: 'up' | 'down';
        message?: string;
        [key: string]: any;
    };
}
export declare class PrismaHealthIndicator {
    private prisma;
    /**
     * Set the Prisma client to use for health checks
     * This should be called during module initialization
     */
    setPrismaClient(prisma: IPrismaClient): void;
    /**
     * Get status helper
     */
    protected getStatus(key: string, isHealthy: boolean, data?: {
        [key: string]: any;
    }): HealthIndicatorResult;
    isHealthy(key: string): Promise<HealthIndicatorResult>;
}
export {};
//# sourceMappingURL=prisma.health.d.ts.map