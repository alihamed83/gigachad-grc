import { SearchService } from './search.service';
export declare class SearchController {
    private readonly searchService;
    constructor(searchService: SearchService);
    globalSearch(query: string): Promise<{
        data: import("./search.service").SearchResult[];
    }>;
}
//# sourceMappingURL=search.controller.d.ts.map