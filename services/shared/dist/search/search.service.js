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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var SearchService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchService = void 0;
const common_1 = require("@nestjs/common");
const search_module_1 = require("./search.module");
let SearchService = SearchService_1 = class SearchService {
    prisma;
    logger = new common_1.Logger(SearchService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
        if (!prisma) {
            this.logger.warn('SearchService initialized without PrismaService - search functionality will be limited');
        }
    }
    async searchAll(query) {
        if (!this.prisma) {
            this.logger.warn('Search called without PrismaService - returning empty results');
            return [];
        }
        const results = [];
        try {
            // Search Controls
            if (this.prisma.control) {
                const controls = await this.prisma.control.findMany({
                    where: {
                        deletedAt: null,
                        OR: [
                            { controlId: { contains: query, mode: 'insensitive' } },
                            { title: { contains: query, mode: 'insensitive' } },
                            { description: { contains: query, mode: 'insensitive' } },
                        ],
                    },
                    take: 5,
                    select: { id: true, controlId: true, title: true, description: true },
                });
                results.push(...controls.map((c) => ({
                    type: 'control',
                    id: c.id,
                    title: `${c.controlId}: ${c.title}`,
                    subtitle: c.description?.substring(0, 100),
                    path: `/controls/${c.id}`,
                })));
            }
            // Search Frameworks
            if (this.prisma.framework) {
                const frameworks = await this.prisma.framework.findMany({
                    where: {
                        OR: [
                            { name: { contains: query, mode: 'insensitive' } },
                            { description: { contains: query, mode: 'insensitive' } },
                        ],
                    },
                    take: 5,
                    select: { id: true, name: true, description: true, version: true },
                });
                results.push(...frameworks.map((f) => ({
                    type: 'framework',
                    id: f.id,
                    title: f.name,
                    subtitle: f.version ? `Version ${f.version}` : f.description?.substring(0, 100),
                    path: `/frameworks/${f.id}`,
                })));
            }
            // Search Policies
            if (this.prisma.policy) {
                const policies = await this.prisma.policy.findMany({
                    where: {
                        deletedAt: null,
                        OR: [
                            { title: { contains: query, mode: 'insensitive' } },
                            { description: { contains: query, mode: 'insensitive' } },
                        ],
                    },
                    take: 5,
                    select: { id: true, title: true, description: true, status: true },
                });
                results.push(...policies.map((p) => ({
                    type: 'policy',
                    id: p.id,
                    title: p.title,
                    subtitle: p.status,
                    path: `/policies`,
                })));
            }
            // Search Evidence
            if (this.prisma.evidence) {
                const evidence = await this.prisma.evidence.findMany({
                    where: {
                        deletedAt: null,
                        OR: [
                            { name: { contains: query, mode: 'insensitive' } },
                            { description: { contains: query, mode: 'insensitive' } },
                        ],
                    },
                    take: 5,
                    select: { id: true, name: true, description: true, fileType: true },
                });
                results.push(...evidence.map((e) => ({
                    type: 'evidence',
                    id: e.id,
                    title: e.name,
                    subtitle: e.fileType || e.description?.substring(0, 100),
                    path: `/evidence`,
                })));
            }
            // Search Integrations
            if (this.prisma.integration) {
                const integrations = await this.prisma.integration.findMany({
                    where: {
                        OR: [
                            { name: { contains: query, mode: 'insensitive' } },
                            { type: { contains: query, mode: 'insensitive' } },
                        ],
                    },
                    take: 5,
                    select: { id: true, name: true, type: true, status: true },
                });
                results.push(...integrations.map((i) => ({
                    type: 'integration',
                    id: i.id,
                    title: i.name,
                    subtitle: `${i.type} - ${i.status}`,
                    path: `/integrations`,
                })));
            }
            // Search Risks
            if (this.prisma.risk) {
                const risks = await this.prisma.risk.findMany({
                    where: {
                        deletedAt: null,
                        OR: [
                            { title: { contains: query, mode: 'insensitive' } },
                            { description: { contains: query, mode: 'insensitive' } },
                        ],
                    },
                    take: 5,
                    select: { id: true, title: true, description: true, riskLevel: true },
                });
                results.push(...risks.map((r) => ({
                    type: 'risk',
                    id: r.id,
                    title: r.title,
                    subtitle: `${r.riskLevel} risk`,
                    path: `/risks/${r.id}`,
                })));
            }
            // Search Vendors
            if (this.prisma.vendor) {
                const vendors = await this.prisma.vendor.findMany({
                    where: {
                        deletedAt: null,
                        OR: [
                            { name: { contains: query, mode: 'insensitive' } },
                            { description: { contains: query, mode: 'insensitive' } },
                        ],
                    },
                    take: 5,
                    select: { id: true, name: true, description: true, tier: true },
                });
                results.push(...vendors.map((v) => ({
                    type: 'vendor',
                    id: v.id,
                    title: v.name,
                    subtitle: v.tier ? `Tier ${v.tier}` : v.description?.substring(0, 100),
                    path: `/vendors/${v.id}`,
                })));
            }
            // Search Audits
            if (this.prisma.audit) {
                const audits = await this.prisma.audit.findMany({
                    where: {
                        OR: [
                            { title: { contains: query, mode: 'insensitive' } },
                            { description: { contains: query, mode: 'insensitive' } },
                        ],
                    },
                    take: 5,
                    select: { id: true, title: true, description: true, status: true },
                });
                results.push(...audits.map((a) => ({
                    type: 'audit',
                    id: a.id,
                    title: a.title,
                    subtitle: a.status,
                    path: `/audits/${a.id}`,
                })));
            }
            // Search Users
            if (this.prisma.user) {
                const users = await this.prisma.user.findMany({
                    where: {
                        OR: [
                            { name: { contains: query, mode: 'insensitive' } },
                            { email: { contains: query, mode: 'insensitive' } },
                        ],
                    },
                    take: 5,
                    select: { id: true, name: true, email: true, role: true },
                });
                results.push(...users.map((u) => ({
                    type: 'user',
                    id: u.id,
                    title: u.name,
                    subtitle: u.email,
                    path: `/users`,
                })));
            }
            // Search Assets
            if (this.prisma.asset) {
                const assets = await this.prisma.asset.findMany({
                    where: {
                        OR: [
                            { name: { contains: query, mode: 'insensitive' } },
                            { description: { contains: query, mode: 'insensitive' } },
                        ],
                    },
                    take: 5,
                    select: { id: true, name: true, description: true, type: true },
                });
                results.push(...assets.map((a) => ({
                    type: 'asset',
                    id: a.id,
                    title: a.name,
                    subtitle: a.type || a.description?.substring(0, 100),
                    path: `/assets`,
                })));
            }
            // Sort by relevance (exact matches first, then partial matches)
            return results.sort((a, b) => {
                const aExact = a.title.toLowerCase() === query.toLowerCase();
                const bExact = b.title.toLowerCase() === query.toLowerCase();
                if (aExact && !bExact)
                    return -1;
                if (!aExact && bExact)
                    return 1;
                return 0;
            });
        }
        catch (error) {
            this.logger.error('Search error:', error);
            return [];
        }
    }
};
exports.SearchService = SearchService;
exports.SearchService = SearchService = SearchService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Optional)()),
    __param(0, (0, common_1.Inject)(search_module_1.PRISMA_SERVICE)),
    __metadata("design:paramtypes", [Object])
], SearchService);
//# sourceMappingURL=search.service.js.map