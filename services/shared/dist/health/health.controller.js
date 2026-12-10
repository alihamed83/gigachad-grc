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
Object.defineProperty(exports, "__esModule", { value: true });
exports.HealthController = void 0;
const common_1 = require("@nestjs/common");
const prisma_health_1 = require("./prisma.health");
const redis_health_1 = require("./redis.health");
let HealthController = class HealthController {
    prisma;
    redis;
    constructor(prisma, redis) {
        this.prisma = prisma;
        this.redis = redis;
    }
    /**
     * Get memory usage stats
     */
    getMemoryStats() {
        const used = process.memoryUsage();
        return {
            heapUsed: used.heapUsed,
            heapTotal: used.heapTotal,
            rss: used.rss,
            external: used.external,
        };
    }
    /**
     * Check if memory is within limits
     */
    checkMemory(heapLimit, rssLimit) {
        const memory = this.getMemoryStats();
        const heapOk = memory.heapUsed < heapLimit;
        const rssOk = memory.rss < rssLimit;
        return {
            memory_heap: {
                status: heapOk ? 'up' : 'down',
                used: memory.heapUsed,
                limit: heapLimit,
            },
            memory_rss: {
                status: rssOk ? 'up' : 'down',
                used: memory.rss,
                limit: rssLimit,
            },
        };
    }
    /**
     * Liveness probe - indicates the service is running
     * Used by container orchestrators to restart unhealthy containers
     */
    async checkLive() {
        const memoryCheck = this.checkMemory(500 * 1024 * 1024, // 500MB heap
        1024 * 1024 * 1024 // 1GB RSS
        );
        const isHealthy = memoryCheck.memory_heap.status === 'up';
        return {
            status: isHealthy ? 'ok' : 'error',
            info: isHealthy ? { memory_heap: memoryCheck.memory_heap } : undefined,
            error: !isHealthy ? { memory_heap: memoryCheck.memory_heap } : undefined,
            details: memoryCheck,
        };
    }
    /**
     * Readiness probe - indicates the service is ready to accept traffic
     * Checks database connectivity, Redis, and other dependencies
     */
    async checkReady() {
        const dbCheck = await this.prisma.isHealthy('database');
        const redisCheck = this.redis
            ? await this.redis.isHealthy('redis')
            : { redis: { status: 'up', message: 'Redis not configured' } };
        const memoryCheck = this.checkMemory(500 * 1024 * 1024, // 500MB heap
        1024 * 1024 * 1024 // 1GB RSS
        );
        const dbHealthy = dbCheck.database?.status === 'up';
        // Redis is considered healthy if status is 'up' (includes degraded state)
        const redisHealthy = redisCheck.redis?.status === 'up';
        const memoryHealthy = memoryCheck.memory_heap.status === 'up' &&
            memoryCheck.memory_rss.status === 'up';
        const isHealthy = dbHealthy && redisHealthy && memoryHealthy;
        const info = {};
        const error = {};
        if (dbHealthy) {
            info.database = dbCheck.database;
        }
        else {
            error.database = dbCheck.database;
        }
        if (redisHealthy) {
            info.redis = redisCheck.redis;
        }
        else {
            error.redis = redisCheck.redis;
        }
        if (memoryCheck.memory_heap.status === 'up') {
            info.memory_heap = memoryCheck.memory_heap;
        }
        else {
            error.memory_heap = memoryCheck.memory_heap;
        }
        if (memoryCheck.memory_rss.status === 'up') {
            info.memory_rss = memoryCheck.memory_rss;
        }
        else {
            error.memory_rss = memoryCheck.memory_rss;
        }
        return {
            status: isHealthy ? 'ok' : 'error',
            info: Object.keys(info).length > 0 ? info : undefined,
            error: Object.keys(error).length > 0 ? error : undefined,
            details: { ...dbCheck, ...redisCheck, ...memoryCheck },
        };
    }
    /**
     * Full health check - comprehensive status including all dependencies
     */
    async check() {
        return this.checkReady();
    }
};
exports.HealthController = HealthController;
__decorate([
    (0, common_1.Get)('live'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HealthController.prototype, "checkLive", null);
__decorate([
    (0, common_1.Get)('ready'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HealthController.prototype, "checkReady", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HealthController.prototype, "check", null);
exports.HealthController = HealthController = __decorate([
    (0, common_1.Controller)('health'),
    __param(1, (0, common_1.Optional)()),
    __param(1, (0, common_1.Inject)(redis_health_1.RedisHealthIndicator)),
    __metadata("design:paramtypes", [prisma_health_1.PrismaHealthIndicator,
        redis_health_1.RedisHealthIndicator])
], HealthController);
//# sourceMappingURL=health.controller.js.map