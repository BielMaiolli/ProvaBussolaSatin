import { Veiculo } from "@prisma/client";
import { CreateVeiculoDto } from "../dto/create-veiculo.dto";
import { UpdateVeiculoDto } from "../dto/update-veiculo.dto";

export abstract class VeiculoRepository {

    abstract findAll(): Promise<Veiculo[]>;
    abstract findById(id: string): Promise<Veiculo | null>;
    abstract create(createVeiculoDto: CreateVeiculoDto): Promise<Veiculo>;
    abstract update(id: string, updateVeiculoDto: UpdateVeiculoDto): Promise<Veiculo | null>;
    abstract remove(id: string): Promise<Veiculo | null>;
}