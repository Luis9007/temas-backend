import { TemaAprendizService } from './tema-aprendiz.service';
import { CreateTemaAprendizDto } from './dto/create-tema-aprendiz.dto';
export declare class TemaAprendizController {
    private readonly temaAprendizService;
    constructor(temaAprendizService: TemaAprendizService);
    create(dto: CreateTemaAprendizDto): Promise<any>;
    findAll(): Promise<any[]>;
    findByAprendiz(id: number): Promise<any[]>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
