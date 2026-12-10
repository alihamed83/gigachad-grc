import { DynamicModule } from '@nestjs/common';
import { IPrismaService } from './search.service';
export declare const PRISMA_SERVICE = "PRISMA_SERVICE";
export declare class SearchModule {
    /**
     * Register SearchModule with a Prisma service provider
     * @param prismaProvider The Prisma service class to use for database queries
     */
    static forRoot(prismaProvider: any): DynamicModule;
    /**
     * Register SearchModule for async configuration
     */
    static forRootAsync(options: {
        imports?: any[];
        useFactory: (...args: any[]) => IPrismaService | Promise<IPrismaService>;
        inject?: any[];
    }): DynamicModule;
}
//# sourceMappingURL=search.module.d.ts.map