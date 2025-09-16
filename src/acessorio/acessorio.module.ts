import { Module } from '@nestjs/common';
import { AcessorioController } from './acessorio.controller';
import { AcessorioService } from './acessorio.service';
import { AcessorioRepositoryPrisma } from './repositories/acessorio.repository.prisma';

@Module({
  controllers: [AcessorioController],
  providers: [AcessorioService,
    {
      provide: 'AcessorioRepository',
      useClass: AcessorioRepositoryPrisma,
    }
  ],
  exports: [AcessorioService]
})
export class AcessorioModule {}