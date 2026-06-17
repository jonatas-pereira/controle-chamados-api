import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Chamado } from '../chamado/entities/chamado.entity';
import { Atendente } from '../atendente/entities/atendente.entity';

@Injectable()
export class SeederService implements OnModuleInit {
  constructor(
    @InjectRepository(Atendente)
    private atendenteRepository: Repository<Atendente>,
    @InjectRepository(Chamado) 
    private chamadoRepository: Repository<Chamado>
  ) {}

  async onModuleInit() {
    const count = await this.atendenteRepository.count();
    
    if(count === 0) {
      console.log("Populando banco de dados...")
      const atendente1 = this.atendenteRepository.create({ 
        nome: 'Carlos Silva', 
        email: 'carlos@email.com'
      });
      const atendente2 = this.atendenteRepository.create({ 
        nome: 'Ana Oliveira', 
        email: 'ana@email.com' 
      });
      const atendente3 = this.atendenteRepository.create({ 
        nome: 'Roberto Santos', 
        email: 'roberto@email.com'
      });

      await this.atendenteRepository.save([atendente1, atendente2, atendente3]);

      const chamado1 = this.chamadoRepository.create({
        titulo: 'Problema no sistema de login',
        descricao: 'Usuários estão relatando erro 500 ao tentar fazer login no sistema',
        prioridade: 'Baixa',
        estado: "Aberto",
        atendente: atendente1
      });

      const chamado2 = this.chamadoRepository.create({
        titulo: 'Dúvida sobre cadastro de produtos',
        descricao: 'Cliente não consegue cadastrar produtos novos no sistema',
        prioridade: 'Média',
        estado: "Aberto",
        atendente: atendente2
      });

      const chamado3 = this.chamadoRepository.create({
        titulo: 'Solicitação de relatório mensal',
        descricao: 'Gerar relatório com todos os chamados do mês',
        prioridade: 'Alta',
        estado: "Aberto",
        atendente: atendente3
      });

      await this.chamadoRepository.save([chamado1, chamado2, chamado3]);

      console.log("Banco de dados populado com sucesso!");
    }
  }
}