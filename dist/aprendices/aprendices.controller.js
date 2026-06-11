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
exports.AprendicesController = void 0;
const common_1 = require("@nestjs/common");
const aprendices_service_1 = require("./aprendices.service");
const create_aprendiz_dto_1 = require("./dto/create-aprendiz.dto");
const update_aprendiz_dto_1 = require("./dto/update-aprendiz.dto");
let AprendicesController = class AprendicesController {
    constructor(aprendicesService) {
        this.aprendicesService = aprendicesService;
    }
    create(dto) {
        return this.aprendicesService.create(dto);
    }
    findAll() {
        return this.aprendicesService.findAll();
    }
    findOne(id) {
        return this.aprendicesService.findOne(id);
    }
    update(id, dto) {
        return this.aprendicesService.update(id, dto);
    }
    remove(id) {
        return this.aprendicesService.remove(id);
    }
};
exports.AprendicesController = AprendicesController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_aprendiz_dto_1.CreateAprendizDto]),
    __metadata("design:returntype", void 0)
], AprendicesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AprendicesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AprendicesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_aprendiz_dto_1.UpdateAprendizDto]),
    __metadata("design:returntype", void 0)
], AprendicesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AprendicesController.prototype, "remove", null);
exports.AprendicesController = AprendicesController = __decorate([
    (0, common_1.Controller)('aprendices'),
    __metadata("design:paramtypes", [aprendices_service_1.AprendicesService])
], AprendicesController);
//# sourceMappingURL=aprendices.controller.js.map