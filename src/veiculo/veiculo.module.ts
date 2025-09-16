import { Module } from '@nestjs/common';
import { VeiculoController } from './veiculo.controller';
import { VeiculoService } from './veiculo.service';
import { VeiculoRepositoryPrisma } from './repositories/veiculo.repository.prisma';

@Module({
  controllers: [VeiculoController],
  providers: [VeiculoService,
    {
      provide: 'VeiculoRepository',
      useClass: VeiculoRepositoryPrisma,
    }
  ],
  exports: [VeiculoService]
})
export class VeiculoModule {}
