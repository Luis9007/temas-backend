import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { CreateTemaAprendizDto } from './dto/create-tema-aprendiz.dto';

@Injectable()
export class TemaAprendizService {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async create(dto: CreateTemaAprendizDto): Promise<any> {
    // Verifica que no exista la asignación
    const existe = await this.dataSource.query(
      `SELECT id FROM public.tema_aprendiz
       WHERE id_aprendiz = $1 AND id_tema = $2`,
      [dto.id_aprendiz, dto.id_tema],
    );
    if (existe.length)
      throw new ConflictException('Este tema ya está asignado al aprendiz.');

    const result = await this.dataSource.query(
      `INSERT INTO public.tema_aprendiz (id_aprendiz, id_tema)
       VALUES ($1, $2) RETURNING *`,
      [dto.id_aprendiz, dto.id_tema],
    );
    return result[0];
  }

  async findAll(): Promise<any[]> {
    return await this.dataSource.query(
      `SELECT ta.id, ta.id_aprendiz, ta.id_tema,
              a.nombre_completo, a.cedula,
              t.nombre_tema
       FROM public.tema_aprendiz ta
       JOIN public.aprendiz a ON a.id = ta.id_aprendiz
       JOIN public.tema t ON t.id = ta.id_tema
       ORDER BY ta.id ASC`,
    );
  }

  async findByAprendiz(id_aprendiz: number): Promise<any[]> {
    return await this.dataSource.query(
      `SELECT ta.id, ta.id_tema, t.nombre_tema
       FROM public.tema_aprendiz ta
       JOIN public.tema t ON t.id = ta.id_tema
       WHERE ta.id_aprendiz = $1
       ORDER BY t.nombre_tema ASC`,
      [id_aprendiz],
    );
  }

  async remove(id: number): Promise<{ message: string }> {
    const result = await this.dataSource.query(
      `SELECT id FROM public.tema_aprendiz WHERE id = $1`, [id],
    );
    if (!result.length)
      throw new NotFoundException(`Asignación con id ${id} no encontrada.`);

    await this.dataSource.query(
      `DELETE FROM public.tema_aprendiz WHERE id = $1`, [id],
    );
    return { message: `Asignación con id ${id} eliminada correctamente.` };
  }
}
