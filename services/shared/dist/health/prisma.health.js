"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaHealthIndicator = void 0;
const common_1 = require("@nestjs/common");
let PrismaHealthIndicator = class PrismaHealthIndicator {
    prisma = null;
    /**
     * Set the Prisma client to use for health checks
     * This should be called during module initialization
     */
    setPrismaClient(prisma) {
        this.prisma = prisma;
    }
    /**
     * Get status helper
     */
    getStatus(key, isHealthy, data) {
        return {
            [key]: {
                status: isHealthy ? 'up' : 'down',
                ...data,
            },
        };
    }
    async isHealthy(key) {
        if (!this.prisma) {
            // If no prisma client is set, assume healthy (for services without DB)
            return this.getStatus(key, true, { message: 'No database configured' });
        }
        try {
            // Execute a simple query to check database connectivity
            await this.prisma.$queryRaw `SELECT 1`;
            return this.getStatus(key, true);
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            return this.getStatus(key, false, { message: errorMessage });
        }
    }
};
exports.PrismaHealthIndicator = PrismaHealthIndicator;
exports.PrismaHealthIndicator = PrismaHealthIndicator = __decorate([
    (0, common_1.Injectable)()
], PrismaHealthIndicator);
//# sourceMappingURL=prisma.health.js.map