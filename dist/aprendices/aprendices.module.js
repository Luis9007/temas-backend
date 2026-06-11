"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AprendicesModule = void 0;
const common_1 = require("@nestjs/common");
const aprendices_controller_1 = require("./aprendices.controller");
const aprendices_service_1 = require("./aprendices.service");
let AprendicesModule = class AprendicesModule {
};
exports.AprendicesModule = AprendicesModule;
exports.AprendicesModule = AprendicesModule = __decorate([
    (0, common_1.Module)({
        controllers: [aprendices_controller_1.AprendicesController],
        providers: [aprendices_service_1.AprendicesService],
    })
], AprendicesModule);
//# sourceMappingURL=aprendices.module.js.map