import {
  Controller, Get, Post, Delete,
  Param, Body, ParseIntPipe, HttpCode, HttpStatus,
} from '@nestjs/common';
import { TemaAprendizService } from './tema-aprendiz.service';
import { CreateTemaAprendizDto } from './dto/create-tema-aprendiz.dto';

@Controller('tema-aprendiz')
export class TemaAprendizController {
  constructor(private readonly temaAprendizService: TemaAprendizService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateTemaAprendizDto) {
    return this.temaAprendizService.create(dto);
  }

  @Get()
  findAll() {
    return this.temaAprendizService.findAll();
  }

  @Get('aprendiz/:id_aprendiz')
  findByAprendiz(@Param('id_aprendiz', ParseIntPipe) id: number) {
    return this.temaAprendizService.findByAprendiz(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.temaAprendizService.remove(id);
  }
}
