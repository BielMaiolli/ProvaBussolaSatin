import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { AcessorioRepository } from "./repositories/acessorio.repository.interface";
import { CreateAcessorioDto } from "./dto/create-acessorio.dto";
import { UpdateAcessorioDto } from "./dto/update-acessorio.dto";
import { Acessorio } from "./entities/acessorio.entity";


@Injectable()
export class AcessorioService {

    constructor(
        @Inject('AcessorioRepository')
        private readonly acessorioRepository: AcessorioRepository) {}

    async create(createAcessorioDto: CreateAcessorioDto): Promise<Acessorio> {
        return this.acessorioRepository.create(createAcessorioDto);
    }

    async findAll(): Promise<Acessorio[]> {
        return this.acessorioRepository.findAll();
    }

    async findOne(id: string): Promise<Acessorio> {
        const acessorio = await this.acessorioRepository.findById(id);
        
        if (!acessorio) {
            throw new NotFoundException(`O acessorio com o Id ${id} não foi encontrado`);
        }
        
        return acessorio;
    }

    async update(id: string, updateAcessorioDto: UpdateAcessorioDto): Promise<Acessorio> {
        const acessorio = await this.acessorioRepository.update(id, updateAcessorioDto);

        if (!acessorio) {
            throw new NotFoundException(`O acessorio com Id ${id} não foi encontrado.`);
        }

        return acessorio;
    }

    async remove(id: string): Promise<Acessorio> {
        const acessorio = await this.acessorioRepository.remove(id);

        if (!acessorio) {
            throw new NotFoundException(`O acessorio com Id ${id} não foi encontrado.`);
        }

        return acessorio;
    }
}
