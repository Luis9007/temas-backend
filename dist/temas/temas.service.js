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
exports.TemasService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const genai_1 = require("@google/genai");
let TemasService = class TemasService {
    constructor(dataSource) {
        this.dataSource = dataSource;
        this.genai = new genai_1.GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY ?? '' });
    }
    async create(createTemaDto) {
        const result = await this.dataSource.query(`INSERT INTO public.tema (nombre_tema) VALUES ($1) RETURNING *`, [createTemaDto.nombre_tema]);
        const tema = result[0];
        try {
            const tips = await this.callGemini(tema.nombre_tema);
            const updated = await this.dataSource.query(`UPDATE public.tema SET tips = $1 WHERE id = $2 RETURNING *`, [JSON.stringify(tips), tema.id]);
            return updated[0];
        }
        catch (error) {
            console.error(`No se pudieron generar tips automáticamente para el tema ${tema.id}:`, error instanceof Error ? error.message : error);
            return tema;
        }
    }
    async findAll() {
        return await this.dataSource.query(`SELECT * FROM public.tema ORDER BY id ASC`);
    }
    async findOne(id) {
        const result = await this.dataSource.query(`SELECT * FROM public.tema WHERE id = $1`, [id]);
        if (!result.length)
            throw new common_1.NotFoundException(`Tema con id ${id} no encontrado.`);
        return result[0];
    }
    async update(id, updateTemaDto) {
        await this.findOne(id);
        const result = await this.dataSource.query(`UPDATE public.tema SET nombre_tema = $1 WHERE id = $2 RETURNING *`, [updateTemaDto.nombre_tema, id]);
        return result[0];
    }
    async remove(id) {
        await this.findOne(id);
        await this.dataSource.query(`DELETE FROM public.tema WHERE id = $1`, [id]);
        return { message: `Tema con id ${id} eliminado correctamente.` };
    }
    async generateTips(id) {
        const tema = await this.findOne(id);
        if (tema.tips) {
            const parsed = typeof tema.tips === 'string'
                ? JSON.parse(tema.tips)
                : tema.tips;
            return { tema, tips: parsed };
        }
        const tips = await this.callGemini(tema.nombre_tema);
        const updated = await this.dataSource.query(`UPDATE public.tema SET tips = $1 WHERE id = $2 RETURNING *`, [JSON.stringify(tips), id]);
        return { tema: updated[0], tips };
    }
    async regenerateTips(id) {
        const tema = await this.findOne(id);
        const tips = await this.callGemini(tema.nombre_tema);
        const updated = await this.dataSource.query(`UPDATE public.tema SET tips = $1 WHERE id = $2 RETURNING *`, [JSON.stringify(tips), id]);
        return { tema: updated[0], tips };
    }
    async callGemini(nombreTema) {
        const prompt = `Eres un desarrollador de software y necesito que me des 3 tips para aprender el tema: ${nombreTema}. ` +
            `Responde ÚNICAMENTE con un array JSON con exactamente 3 objetos. Cada objeto debe tener: ` +
            `"tips" (número del tip, del 1 al 3) y "detalle" (explicación del tip, máximo 120 caracteres). ` +
            `No incluyas texto adicional, solo el JSON.`;
        const response = await this.genai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                temperature: 0.2,
            },
        });
        const raw = response.text ?? '[]';
        const clean = raw.replace(/```json|```/g, '').trim();
        const parsed = JSON.parse(clean);
        return parsed;
    }
};
exports.TemasService = TemasService;
exports.TemasService = TemasService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectDataSource)()),
    __metadata("design:paramtypes", [typeorm_2.DataSource])
], TemasService);
//# sourceMappingURL=temas.service.js.map