import { AprendicesService } from './aprendices.service';
import { CreateAprendizDto } from './dto/create-aprendiz.dto';
import { UpdateAprendizDto } from './dto/update-aprendiz.dto';
export declare class AprendicesController {
    private readonly aprendicesService;
    constructor(aprendicesService: AprendicesService);
    create(dto: CreateAprendizDto): Promise<any>;
    findAll(): Promise<any[]>;
    findOne(id: number): Promise<any>;
    update(id: number, dto: UpdateAprendizDto): Promise<any>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
