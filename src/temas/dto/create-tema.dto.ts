import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class CreateTemaDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre del tema no puede estar vacío.' })
  @MaxLength(100)
  nombre_tema: string;
}
