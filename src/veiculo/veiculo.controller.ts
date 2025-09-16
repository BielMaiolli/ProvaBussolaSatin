import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { VeiculoService } from "./veiculo.service";
import { Veiculo } from "./entities/veiculo.entity";
import { CreateVeiculoDto } from "./dto/create-veiculo.dto";
import { UpdateVeiculoDto } from "./dto/update-veiculo.dto";


@Controller('veiculo')
export class VeiculoController {
  constructor(private readonly veiculoService: VeiculoService) {}

  @Post()
  async create(@Body() createVeiculoDto: CreateVeiculoDto): Promise<Veiculo> {
    return this.veiculoService.create(createVeiculoDto);
  }

  @Get()
  async findAll(): Promise<Veiculo[]> {
    return this.veiculoService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Veiculo> {
    return this.veiculoService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateVeiculoDto: UpdateVeiculoDto): Promise<Veiculo> {
    return this.veiculoService.update(id, updateVeiculoDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    await this.veiculoService.remove(id);
  }
}
