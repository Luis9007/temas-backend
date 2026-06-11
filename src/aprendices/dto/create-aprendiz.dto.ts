import { IsString, IsNotEmpty, MaxLength, IsDateString } from 'class-validator';

export class CreateAprendizDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  cedula: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  nombre_completo: string;

  @IsDateString()
  @IsNotEmpty()
  fecha_nacimiento: string;
}
