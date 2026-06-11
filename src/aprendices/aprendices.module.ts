import { Module } from '@nestjs/common';
import { AprendicesController } from './aprendices.controller';
import { AprendicesService } from './aprendices.service';

@Module({
  controllers: [AprendicesController],
  providers: [AprendicesService],
})
export class AprendicesModule {}
