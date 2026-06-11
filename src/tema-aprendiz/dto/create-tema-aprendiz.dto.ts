import { IsNumber, IsPositive } from 'class-validator';

export class CreateTemaAprendizDto {
  @IsNumber()
  @IsPositive()
  id_aprendiz: number;

  @IsNumber()
  @IsPositive()
  id_tema: number;
}
