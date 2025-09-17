import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { VeiculoRepository } from './veiculo.repository.interface';
import { CreateVeiculoDto } from '../dto/create-veiculo.dto';
import { UpdateVeiculoDto } from '../dto/update-veiculo.dto';
import { Veiculo } from '@prisma/client';

@Injectable()
export class VeiculoRepositoryPrisma implements VeiculoRepository  {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Veiculo[]> {
    return this.prisma.veiculo.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        acessorio: true,
      }
    });
  }

  async findById(id: string): Promise<Veiculo | null> {
    return this.prisma.veiculo.findUnique({
      where: { id },
      include: {
        acessorio: true,
      }
    });
  }

  async create(createVeiculoDto: CreateVeiculoDto): Promise<Veiculo> {
    return this.prisma.veiculo.create({
      data: createVeiculoDto,
    });
  }

  async update(id: string, updateVeiculoDto: UpdateVeiculoDto): Promise<Veiculo | null> {
    try {
      return await this.prisma.veiculo.update({
        where: { id },
        data: updateVeiculoDto,
      });
    } catch (error) {
      return null;
    }
  }

  async remove(id: string): Promise<Veiculo | null> {
    try {
      return await this.prisma.veiculo.delete({
        where: { id },
      });
    } catch (error) {
      return null;
    }
  }
}