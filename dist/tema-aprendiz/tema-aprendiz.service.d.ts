import { DataSource } from 'typeorm';
import { CreateTemaAprendizDto } from './dto/create-tema-aprendiz.dto';
export declare class TemaAprendizService {
    private readonly dataSource;
    constructor(dataSource: DataSource);
    create(dto: CreateTemaAprendizDto): Promise<any>;
    findAll(): Promise<any[]>;
    findByAprendiz(id_aprendiz: number): Promise<any[]>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
