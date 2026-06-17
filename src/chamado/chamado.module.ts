import { Module } from '@nestjs/common';
import { ChamadoService } from './chamado.service';
import { ChamadoController } from './chamado.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Chamado } from './entities/chamado.entity';
import { Atendente } from '../atendente/entities/atendente.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Chamado, Atendente])
  ],
  controllers: [ChamadoController],
  providers: [ChamadoService],
})
export class ChamadoModule {}
