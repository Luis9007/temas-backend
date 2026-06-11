"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemaAprendizModule = void 0;
const common_1 = require("@nestjs/common");
const tema_aprendiz_controller_1 = require("./tema-aprendiz.controller");
const tema_aprendiz_service_1 = require("./tema-aprendiz.service");
let TemaAprendizModule = class TemaAprendizModule {
};
exports.TemaAprendizModule = TemaAprendizModule;
exports.TemaAprendizModule = TemaAprendizModule = __decorate([
    (0, common_1.Module)({
        controllers: [tema_aprendiz_controller_1.TemaAprendizController],
        providers: [tema_aprendiz_service_1.TemaAprendizService],
    })
], TemaAprendizModule);
//# sourceMappingURL=tema-aprendiz.module.js.map