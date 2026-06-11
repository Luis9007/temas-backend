import { DataSource } from 'typeorm';
import { CreateTemaDto } from './dto/create-tema.dto';
import { UpdateTemaDto } from './dto/update-tema.dto';
export declare class TemasService {
    private readonly dataSource;
    constructor(dataSource: DataSource);
    create(createTemaDto: CreateTemaDto): Promise<any>;
    findAll(): Promise<any[]>;
    findOne(id: number): Promise<any>;
    update(id: number, updateTemaDto: UpdateTemaDto): Promise<any>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
