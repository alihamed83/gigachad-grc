"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var SearchModule_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchModule = exports.PRISMA_SERVICE = void 0;
const common_1 = require("@nestjs/common");
const search_controller_1 = require("./search.controller");
const search_service_1 = require("./search.service");
exports.PRISMA_SERVICE = 'PRISMA_SERVICE';
let SearchModule = SearchModule_1 = class SearchModule {
    /**
     * Register SearchModule with a Prisma service provider
     * @param prismaProvider The Prisma service class to use for database queries
     */
    static forRoot(prismaProvider) {
        return {
            module: SearchModule_1,
            controllers: [search_controller_1.SearchController],
            providers: [
                {
                    provide: exports.PRISMA_SERVICE,
                    useExisting: prismaProvider,
                },
                search_service_1.SearchService,
            ],
            exports: [search_service_1.SearchService],
        };
    }
    /**
     * Register SearchModule for async configuration
     */
    static forRootAsync(options) {
        return {
            module: SearchModule_1,
            imports: options.imports || [],
            controllers: [search_controller_1.SearchController],
            providers: [
                {
                    provide: exports.PRISMA_SERVICE,
                    useFactory: options.useFactory,
                    inject: options.inject || [],
                },
                search_service_1.SearchService,
            ],
            exports: [search_service_1.SearchService],
        };
    }
};
exports.SearchModule = SearchModule;
exports.SearchModule = SearchModule = SearchModule_1 = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({})
], SearchModule);
//# sourceMappingURL=search.module.js.map