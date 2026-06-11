import { Module } from '@nestjs/common';
import { TemasController } from './temas.controller';
import { TemasService } from './temas.service';

@Module({
  controllers: [TemasController],
  providers: [TemasService],
})
export class TemasModule {}
