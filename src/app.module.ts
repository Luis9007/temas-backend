import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TemasModule } from './temas/temas.module';
import { AprendicesModule } from './aprendices/aprendices.module';
import { TemaAprendizModule } from './tema-aprendiz/tema-aprendiz.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host:     config.get('DB_HOST'),
        port:     config.get<number>('DB_PORT', 6543),
        username: config.get('DB_USER'),
        password: config.get('DB_PASS'),
        database: config.get('DB_NAME'),
        synchronize: false,
        ssl: { rejectUnauthorized: false },
      }),
    }),
    TemasModule,
    AprendicesModule,
    TemaAprendizModule,
  ],
})
export class AppModule {}
