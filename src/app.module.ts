import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ChamadoModule } from './chamado/chamado.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AtendenteModule } from './atendente/atendente.module';
import { Chamado } from './chamado/entities/chamado.entity';
import { Atendente } from './atendente/entities/atendente.entity';
import { SeederService } from './database/seeder.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'database.sqlite',
      autoLoadEntities: true,
      synchronize: true,
      entities: [Chamado, Atendente],
      dropSchema: true
    }),
    TypeOrmModule.forFeature([Atendente, Chamado]),
    ChamadoModule,
    AtendenteModule
  ],
  controllers: [AppController],
  providers: [AppService, SeederService],
})
export class AppModule {}
