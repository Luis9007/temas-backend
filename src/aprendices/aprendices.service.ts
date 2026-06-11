import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { CreateAprendizDto } from './dto/create-aprendiz.dto';
import { UpdateAprendizDto } from './dto/update-aprendiz.dto';

@Injectable()
export class AprendicesService {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async create(dto: CreateAprendizDto): Promise<any> {
    const result = await this.dataSource.query(
      `INSERT INTO public.aprendiz (cedula, nombre_completo, fecha_nacimiento)
       VALUES ($1, $2, $3) RETURNING *`,
      [dto.cedula, dto.nombre_completo, dto.fecha_nacimiento],
    );
    return result[0];
  }

  async findAll(): Promise<any[]> {
    return await this.dataSource.query(
      `SELECT * FROM public.aprendiz ORDER BY id ASC`,
    );
  }

  async findOne(id: number): Promise<any> {
    const result = await this.dataSource.query(
      `SELECT * FROM public.aprendiz WHERE id = $1`,
      [id],
    );
    if (!result.length)
      throw new NotFoundException(`Aprendiz con id ${id} no encontrado.`);
    return result[0];
  }

  async update(id: number, dto: UpdateAprendizDto): Promise<any> {
    await this.findOne(id);
    const result = await this.dataSource.query(
      `UPDATE public.aprendiz
       SET cedula = $1, nombre_completo = $2, fecha_nacimiento = $3
       WHERE id = $4 RETURNING *`,
      [dto.cedula, dto.nombre_completo, dto.fecha_nacimiento, id],
    );
    return result[0];
  }

  async remove(id: number): Promise<{ message: string }> {
    await this.findOne(id);
    await this.dataSource.query(
      `DELETE FROM public.aprendiz WHERE id = $1`, [id],
    );
    return { message: `Aprendiz con id ${id} eliminado correctamente.` };
  }
}
