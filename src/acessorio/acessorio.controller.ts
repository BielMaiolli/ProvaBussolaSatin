import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { AcessorioService } from "./acessorio.service";
import { Acessorio } from "./entities/acessorio.entity";
import { CreateAcessorioDto } from "./dto/create-acessorio.dto";
import { UpdateAcessorioDto } from "./dto/update-acessorio.dto";


@Controller('acessorio')
export class AcessorioController {
  constructor(private readonly acessorioService: AcessorioService) {}

  @Post()
  async create(@Body() createAcessorioDto: CreateAcessorioDto): Promise<Acessorio> {
    return this.acessorioService.create(createAcessorioDto);
  }

  @Get()
  async findAll(): Promise<Acessorio[]> {
    return this.acessorioService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Acessorio> {
    return this.acessorioService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateAcessorioDto: UpdateAcessorioDto): Promise<Acessorio> {
    return this.acessorioService.update(id, updateAcessorioDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    await this.acessorioService.remove(id);
  }
}
