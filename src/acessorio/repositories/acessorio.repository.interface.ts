import { CreateAcessorioDto } from "../dto/create-acessorio.dto";
import { UpdateAcessorioDto } from "../dto/update-acessorio.dto";
import { Acessorio } from "../entities/acessorio.entity";


export abstract class AcessorioRepository {

    abstract findAll(): Promise<Acessorio[]>;
    abstract findById(id: string): Promise<Acessorio | null>;
    abstract create(createAcessorioDto: CreateAcessorioDto): Promise<Acessorio>;
    abstract update(id: string, updateAcessorioDto: UpdateAcessorioDto): Promise<Acessorio | null>;
    abstract remove(id: string): Promise<Acessorio | null>;
}