import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { AcessorioRepository } from './acessorio.repository.interface';
import { Acessorio } from '../entities/acessorio.entity';
import { CreateAcessorioDto } from '../dto/create-acessorio.dto';
import { UpdateAcessorioDto } from '../dto/update-acessorio.dto';

@Injectable()
export class AcessorioRepositoryPrisma implements AcessorioRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Acessorio[]> {
    return this.prisma.acessorio.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string): Promise<Acessorio | null> {
    return this.prisma.acessorio.findUnique({
      where: { id },
    });
  }

  async create(createAcessorioDto: CreateAcessorioDto): Promise<Acessorio> {
    return this.prisma.acessorio.create({
      data: createAcessorioDto,
    });
  }

  async update(id: string, updateAcessorioDto: UpdateAcessorioDto): Promise<Acessorio | null> {
    try {
      return await this.prisma.acessorio.update({
        where: { id },
        data: updateAcessorioDto,
      });
    } catch (error) {
      return null;
    }
  }

  async remove(id: string): Promise<Acessorio | null> {
    try {
      return await this.prisma.acessorio.delete({
        where: { id },
      });
    } catch (error) {
      return null;
    }
  }
}