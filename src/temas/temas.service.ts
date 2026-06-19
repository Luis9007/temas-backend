import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { CreateTemaDto } from './dto/create-tema.dto';
import { UpdateTemaDto } from './dto/update-tema.dto';
import { GoogleGenAI } from '@google/genai';

export interface Tip {
  tips: number;
  detalle: string;
}

@Injectable()
export class TemasService {
  private readonly genai: GoogleGenAI;

  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {
    this.genai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY ?? '' });
  }

  async create(createTemaDto: CreateTemaDto): Promise<any> {
  // 1. Crear el tema
    const result = await this.dataSource.query(
      `INSERT INTO public.tema (nombre_tema) VALUES ($1) RETURNING *`,
      [createTemaDto.nombre_tema],
    );
    const tema = result[0];

    // 2. Intentar generar los tips automáticamente con Gemini
    try {
      const tips = await this.callGemini(tema.nombre_tema);

      const updated = await this.dataSource.query(
        `UPDATE public.tema SET tips = $1 WHERE id = $2 RETURNING *`,
        [JSON.stringify(tips), tema.id],
      );

      return updated[0];
    } catch (error) {
      // Si Gemini falla (cuota, key expirada, alta demanda, etc.),
      // el tema ya quedó creado; solo no tiene tips todavía.
      // Se pueden generar después con GET /temas/:id/tips
      console.error(
        `No se pudieron generar tips automáticamente para el tema ${tema.id}:`,
        error instanceof Error ? error.message : error,
      );
      return tema;
    }
  }

  async findAll(): Promise<any[]> {
    return await this.dataSource.query(
      `SELECT * FROM public.tema ORDER BY id ASC`,
    );
  }

  async findOne(id: number): Promise<any> {
    const result = await this.dataSource.query(
      `SELECT * FROM public.tema WHERE id = $1`,
      [id],
    );
    if (!result.length)
      throw new NotFoundException(`Tema con id ${id} no encontrado.`);
    return result[0];
  }

  async update(id: number, updateTemaDto: UpdateTemaDto): Promise<any> {
    await this.findOne(id);
    const result = await this.dataSource.query(
      `UPDATE public.tema SET nombre_tema = $1 WHERE id = $2 RETURNING *`,
      [updateTemaDto.nombre_tema, id],
    );
    return result[0];
  }

  async remove(id: number): Promise<{ message: string }> {
    await this.findOne(id);
    await this.dataSource.query(`DELETE FROM public.tema WHERE id = $1`, [id]);
    return { message: `Tema con id ${id} eliminado correctamente.` };
  }

  /**
   * Genera (o devuelve cacheados) los tips de Gemini para un tema.
   * Si ya existen en la columna `tips`, los devuelve directamente sin llamar a la IA.
   */
  async generateTips(id: number): Promise<{ tema: any; tips: Tip[] }> {
    const tema = await this.findOne(id);

    // Si ya tiene tips almacenados, los devuelve directamente
    if (tema.tips) {
      const parsed: Tip[] = typeof tema.tips === 'string'
        ? JSON.parse(tema.tips)
        : tema.tips;
      return { tema, tips: parsed };
    }

    // Genera los tips usando Gemini
    const tips = await this.callGemini(tema.nombre_tema);

    // Persiste el resultado en la columna `tips`
    const updated = await this.dataSource.query(
      `UPDATE public.tema SET tips = $1 WHERE id = $2 RETURNING *`,
      [JSON.stringify(tips), id],
    );

    return { tema: updated[0], tips };
  }

  /**
   * Regenera los tips forzosamente (ignora caché) y los guarda.
   */
  async regenerateTips(id: number): Promise<{ tema: any; tips: Tip[] }> {
    const tema = await this.findOne(id);
    const tips = await this.callGemini(tema.nombre_tema);

    const updated = await this.dataSource.query(
      `UPDATE public.tema SET tips = $1 WHERE id = $2 RETURNING *`,
      [JSON.stringify(tips), id],
    );

    return { tema: updated[0], tips };
  }

  // ─── Gemini helper ──────────────────────────────────────────────────────────
  private async callGemini(nombreTema: string): Promise<Tip[]> {
    const prompt =
      `Eres un desarrollador de software y necesito que me des 3 tips para aprender el tema: ${nombreTema}. ` +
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
    // Limpia posibles bloques de código markdown
    const clean = raw.replace(/```json|```/g, '').trim();
    const parsed: Tip[] = JSON.parse(clean);
    return parsed;
  }
}
