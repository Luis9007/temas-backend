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
exports.TemaAprendizController = void 0;
const common_1 = require("@nestjs/common");
const tema_aprendiz_service_1 = require("./tema-aprendiz.service");
const create_tema_aprendiz_dto_1 = require("./dto/create-tema-aprendiz.dto");
let TemaAprendizController = class TemaAprendizController {
    constructor(temaAprendizService) {
        this.temaAprendizService = temaAprendizService;
    }
    create(dto) {
        return this.temaAprendizService.create(dto);
    }
    findAll() {
        return this.temaAprendizService.findAll();
    }
    findByAprendiz(id) {
        return this.temaAprendizService.findByAprendiz(id);
    }
    remove(id) {
        return this.temaAprendizService.remove(id);
    }
};
exports.TemaAprendizController = TemaAprendizController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_tema_aprendiz_dto_1.CreateTemaAprendizDto]),
    __metadata("design:returntype", void 0)
], TemaAprendizController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TemaAprendizController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('aprendiz/:id_aprendiz'),
    __param(0, (0, common_1.Param)('id_aprendiz', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], TemaAprendizController.prototype, "findByAprendiz", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], TemaAprendizController.prototype, "remove", null);
exports.TemaAprendizController = TemaAprendizController = __decorate([
    (0, common_1.Controller)('tema-aprendiz'),
    __metadata("design:paramtypes", [tema_aprendiz_service_1.TemaAprendizService])
], TemaAprendizController);
//# sourceMappingURL=tema-aprendiz.controller.js.map