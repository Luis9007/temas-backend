import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { CreateTemaDto } from './dto/create-tema.dto';
import { UpdateTemaDto } from './dto/update-tema.dto';

@Injectable()
export class TemasService {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async create(createTemaDto: CreateTemaDto): Promise<any> {
    const result = await this.dataSource.query(
      `INSERT INTO public.tema (nombre_tema) VALUES ($1) RETURNING *`,
      [createTemaDto.nombre_tema],
    );
    return result[0];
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
}
