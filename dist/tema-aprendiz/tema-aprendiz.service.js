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
exports.TemaAprendizService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
let TemaAprendizService = class TemaAprendizService {
    constructor(dataSource) {
        this.dataSource = dataSource;
    }
    async create(dto) {
        const existe = await this.dataSource.query(`SELECT id FROM public.tema_aprendiz
       WHERE id_aprendiz = $1 AND id_tema = $2`, [dto.id_aprendiz, dto.id_tema]);
        if (existe.length)
            throw new common_1.ConflictException('Este tema ya está asignado al aprendiz.');
        const result = await this.dataSource.query(`INSERT INTO public.tema_aprendiz (id_aprendiz, id_tema)
       VALUES ($1, $2) RETURNING *`, [dto.id_aprendiz, dto.id_tema]);
        return result[0];
    }
    async findAll() {
        return await this.dataSource.query(`SELECT ta.id, ta.id_aprendiz, ta.id_tema,
              a.nombre_completo, a.cedula,
              t.nombre_tema
       FROM public.tema_aprendiz ta
       JOIN public.aprendiz a ON a.id = ta.id_aprendiz
       JOIN public.tema t ON t.id = ta.id_tema
       ORDER BY ta.id ASC`);
    }
    async findByAprendiz(id_aprendiz) {
        return await this.dataSource.query(`SELECT ta.id, ta.id_tema, t.nombre_tema
       FROM public.tema_aprendiz ta
       JOIN public.tema t ON t.id = ta.id_tema
       WHERE ta.id_aprendiz = $1
       ORDER BY t.nombre_tema ASC`, [id_aprendiz]);
    }
    async remove(id) {
        const result = await this.dataSource.query(`SELECT id FROM public.tema_aprendiz WHERE id = $1`, [id]);
        if (!result.length)
            throw new common_1.NotFoundException(`Asignación con id ${id} no encontrada.`);
        await this.dataSource.query(`DELETE FROM public.tema_aprendiz WHERE id = $1`, [id]);
        return { message: `Asignación con id ${id} eliminada correctamente.` };
    }
};
exports.TemaAprendizService = TemaAprendizService;
exports.TemaAprendizService = TemaAprendizService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectDataSource)()),
    __metadata("design:paramtypes", [typeorm_2.DataSource])
], TemaAprendizService);
//# sourceMappingURL=tema-aprendiz.service.js.map