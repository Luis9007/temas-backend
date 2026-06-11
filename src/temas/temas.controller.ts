import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { TemasService } from './temas.service';
import { CreateTemaDto } from './dto/create-tema.dto';
import { UpdateTemaDto } from './dto/update-tema.dto';

@Controller('temas')
export class TemasController {
  constructor(private readonly temasService: TemasService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createTemaDto: CreateTemaDto) {
    return this.temasService.create(createTemaDto);
  }

  @Get()
  findAll() {
    return this.temasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.temasService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTemaDto: UpdateTemaDto,
  ) {
    return this.temasService.update(id, updateTemaDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.temasService.remove(id);
  }
}
