import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { VeiculoRepository } from "./repositories/veiculo.repository.interface";
import { CreateVeiculoDto } from "./dto/create-veiculo.dto";
import { Veiculo } from "./entities/veiculo.entity";
import { UpdateVeiculoDto } from "./dto/update-veiculo.dto";

@Injectable()
export class VeiculoService {

    constructor(
        @Inject('VeiculoRepository')
        private readonly veiculoRepository: VeiculoRepository) {}

    async create(createVeiculoDto: CreateVeiculoDto): Promise<Veiculo> {
        return this.veiculoRepository.create(createVeiculoDto);
    }

    async findAll(): Promise<Veiculo[]> {
        return this.veiculoRepository.findAll();
    }

    async findOne(id: string): Promise<Veiculo> {
        const veiculo = await this.veiculoRepository.findById(id);
        
        if (!veiculo) {
            throw new NotFoundException(`O veiculo com o Id ${id} não foi encontrado`);
        }
        
        return veiculo;
    }

    async update(id: string, updateVeiculoDto: UpdateVeiculoDto): Promise<Veiculo> {
        const veiculo = await this.veiculoRepository.update(id, updateVeiculoDto);

        if (!veiculo) {
            throw new NotFoundException(`O veiculo com Id ${id} não foi encontrado.`);
        }

        return veiculo;
    }

    async remove(id: string): Promise<Veiculo> {
        const veiculo = await this.veiculoRepository.remove(id);

        if (!veiculo) {
            throw new NotFoundException(`O veiculo com Id ${id} não foi encontrado.`);
        }

        return veiculo;
    }
}
