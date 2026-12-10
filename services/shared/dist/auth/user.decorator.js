"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationId = exports.CurrentUser = void 0;
const common_1 = require("@nestjs/common");
exports.CurrentUser = (0, common_1.createParamDecorator)((data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;
    if (!user) {
        return null;
    }
    return data ? user[data] : user;
});
// Decorator to get organization ID from current user
exports.OrganizationId = (0, common_1.createParamDecorator)((_data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user?.organizationId;
});
//# sourceMappingURL=user.decorator.js.map