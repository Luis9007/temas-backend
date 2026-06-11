import { DataSource } from 'typeorm';
import { CreateAprendizDto } from './dto/create-aprendiz.dto';
import { UpdateAprendizDto } from './dto/update-aprendiz.dto';
export declare class AprendicesService {
    private readonly dataSource;
    constructor(dataSource: DataSource);
    create(dto: CreateAprendizDto): Promise<any>;
    findAll(): Promise<any[]>;
    findOne(id: number): Promise<any>;
    update(id: number, dto: UpdateAprendizDto): Promise<any>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
