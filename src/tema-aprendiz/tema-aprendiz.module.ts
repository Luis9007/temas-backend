import { Module } from '@nestjs/common';
import { TemaAprendizController } from './tema-aprendiz.controller';
import { TemaAprendizService } from './tema-aprendiz.service';

@Module({
  controllers: [TemaAprendizController],
  providers: [TemaAprendizService],
})
export class TemaAprendizModule {}
