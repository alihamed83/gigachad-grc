"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventsModule = exports.EVENT_BUS = void 0;
const common_1 = require("@nestjs/common");
const redis_event_bus_1 = require("./redis-event-bus");
exports.EVENT_BUS = 'EVENT_BUS';
let EventsModule = class EventsModule {
    async onModuleDestroy() {
        await (0, redis_event_bus_1.closeEventBus)();
    }
};
exports.EventsModule = EventsModule;
exports.EventsModule = EventsModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        providers: [
            {
                provide: exports.EVENT_BUS,
                useFactory: () => {
                    const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';
                    return new redis_event_bus_1.RedisEventBus(redisUrl);
                },
            },
        ],
        exports: [exports.EVENT_BUS],
    })
], EventsModule);
//# sourceMappingURL=events.module.js.map