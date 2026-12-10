export interface SearchResult {
    type: 'control' | 'framework' | 'policy' | 'evidence' | 'integration' | 'risk' | 'vendor' | 'audit' | 'user' | 'asset';
    id: string;
    title: string;
    subtitle?: string;
    path: string;
}
export interface IPrismaService {
    control?: any;
    framework?: any;
    policy?: any;
    evidence?: any;
    integration?: any;
    risk?: any;
    vendor?: any;
    audit?: any;
    user?: any;
    asset?: any;
}
export declare class SearchService {
    private prisma;
    private readonly logger;
    constructor(prisma: IPrismaService);
    searchAll(query: string): Promise<SearchResult[]>;
}
//# sourceMappingURL=search.service.d.ts.map