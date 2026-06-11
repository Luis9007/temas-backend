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
exports.AprendicesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
let AprendicesService = class AprendicesService {
    constructor(dataSource) {
        this.dataSource = dataSource;
    }
    async create(dto) {
        const result = await this.dataSource.query(`INSERT INTO public.aprendiz (cedula, nombre_completo, fecha_nacimiento)
       VALUES ($1, $2, $3) RETURNING *`, [dto.cedula, dto.nombre_completo, dto.fecha_nacimiento]);
        return result[0];
    }
    async findAll() {
        return await this.dataSource.query(`SELECT * FROM public.aprendiz ORDER BY id ASC`);
    }
    async findOne(id) {
        const result = await this.dataSource.query(`SELECT * FROM public.aprendiz WHERE id = $1`, [id]);
        if (!result.length)
            throw new common_1.NotFoundException(`Aprendiz con id ${id} no encontrado.`);
        return result[0];
    }
    async update(id, dto) {
        await this.findOne(id);
        const result = await this.dataSource.query(`UPDATE public.aprendiz
       SET cedula = $1, nombre_completo = $2, fecha_nacimiento = $3
       WHERE id = $4 RETURNING *`, [dto.cedula, dto.nombre_completo, dto.fecha_nacimiento, id]);
        return result[0];
    }
    async remove(id) {
        await this.findOne(id);
        await this.dataSource.query(`DELETE FROM public.aprendiz WHERE id = $1`, [id]);
        return { message: `Aprendiz con id ${id} eliminado correctamente.` };
    }
};
exports.AprendicesService = AprendicesService;
exports.AprendicesService = AprendicesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectDataSource)()),
    __metadata("design:paramtypes", [typeorm_2.DataSource])
], AprendicesService);
//# sourceMappingURL=aprendices.service.js.map