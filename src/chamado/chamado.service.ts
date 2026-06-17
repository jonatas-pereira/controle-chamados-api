import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateChamadoDto } from './dto/create-chamado.dto';
import { UpdateChamadoDto } from './dto/update-chamado.dto';
import { Repository } from 'typeorm';
import { Chamado } from './entities/chamado.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Atendente } from '../atendente/entities/atendente.entity';
import { Like } from 'typeorm';

@Injectable()
export class ChamadoService {
  constructor(
    @InjectRepository(Chamado)
    private readonly chamadoRepository: Repository<Chamado>,
    @InjectRepository(Atendente)
    private readonly atendenteRepository: Repository<Atendente>
  ) {}

  async create(createChamadoDto: CreateChamadoDto) {
    const { atendenteId } = createChamadoDto;
    if(atendenteId) {
      const buscarAtendente = await this.atendenteRepository.findOne({
        where: {
          id: atendenteId
        }
      })
      if(!buscarAtendente) {
        throw new NotFoundException("Atendente não encontrado.")
      }
      const chamado = this.chamadoRepository.create(createChamadoDto)
      chamado.atendente = buscarAtendente
      return await this.chamadoRepository.save(chamado)
    }

    const numAtendChamados = await this.chamadoRepository
      .createQueryBuilder('chamado')
      .select('chamado.atendenteId', 'atendenteId')
      .addSelect('COUNT(chamado.id)', 'total')
      .groupBy('chamado.atendenteId')
      .orderBy('total', 'ASC')
      .getRawMany() as { atendenteId: string; total: number;}[]


    const menorNum = numAtendChamados.reduce((min, item) => {
      return item.total < min.total ? item : min
    })

    const buscarAtendente = await this.atendenteRepository.findOne({
      where: {
        id: menorNum.atendenteId
      }
    })

    if(!buscarAtendente) {
      throw new NotFoundException("Atendente não encontrado.")
    }

    const criarChamado = this.chamadoRepository.create(createChamadoDto)
    criarChamado.atendente = buscarAtendente
    return this.chamadoRepository.save(criarChamado)
  }

  async findAll(atendenteId?: string, prioridade?: string, busca?: string, estado?: string) {
    if(busca) {
      const chamados = await this.chamadoRepository.find({
        where: {
          titulo: Like(`%${busca.trim()}%`),
          estado: estado ? estado : 'Aberto'
        },
        relations: {
          atendente: true
        },
        select: {
          id: true,
          titulo: true,
          prioridade: true,
          estado: true,

          atendente: {
            id: true,
            nome: true
          }
        }
      })

      return chamados
    }

    if(atendenteId && prioridade) {
      const atendente = await this.atendenteRepository.findOne({
        where: {
          id: atendenteId
        }
      })

      if(!atendente) throw new NotFoundException("Atendente não encontrado")

      
      const chamados = await this.chamadoRepository.find({
        where: {
          atendente: {
            id: atendenteId
          },
          prioridade: prioridade,
          estado: estado ? estado : 'Aberto'
        },
        order: {
          created_at: 'ASC'
        },
        relations: {
          atendente: true
        },
        select: {
          id: true,
          titulo: true,
          prioridade: true,
          estado: true,

          atendente: {
            id: true,
            nome: true
          }
        }
      })

      console.log(chamados)

      return chamados
    }

    if(atendenteId) {
      const atendente = await this.atendenteRepository.findOne({
        where: {
          id: atendenteId
        }
      })

      if(!atendente) throw new NotFoundException("Atendente não encontrado")

      const chamados = await this.chamadoRepository.find({
        where: {
          atendente: {
            id: atendenteId
          }, 
          estado: estado ? estado : 'Aberto'
        },
        order: {
          created_at: 'ASC'
        },
        relations: {
          atendente: true
        },
        select: {
          id: true,
          titulo: true,
          prioridade: true,
          estado: true,

          atendente: {
            id: true,
            nome: true
          }
        }
      })

      return chamados
    }

    if(prioridade) {
      const chamados = await this.chamadoRepository.find({
        where: {
          prioridade,
          estado: estado ? estado : 'Aberto'
        },
        order: {
          created_at: 'ASC'
        },
        relations: {
          atendente: true
        },
        select: {
          id: true,
          titulo: true,
          prioridade: true,
          estado: true,

          atendente: {
            id: true,
            nome: true
          }
        }
      })

      return chamados
    }

    const data = await this.chamadoRepository.find({
      order: {
        created_at: 'DESC',
      },
      where: {
        estado: estado ? estado : 'Aberto'
      },
      relations: {
        atendente: true
      },
      select: {
        id: true,
        titulo: true,
        prioridade: true,
        estado: true,

        atendente: {
          id: true,
          nome: true
        }
      },
    });

    return data
  }

  async findOne(id: string) {
    const chamado = await this.chamadoRepository.findOne({
      where: {
        id
      }, 
      relations: {
        atendente: true,
      },
      select: {
        atendente: {
          id: true,
          nome: true
        }
      }
    })

    if(!chamado) throw new NotFoundException("Chamado não encontrado")
    
    return chamado;
  }

  async update(id: string, updateChamadoDto: UpdateChamadoDto) {
    const buscarChamado = await this.chamadoRepository.findOne({
      where: {
        id
      }
    });
    
    if(!buscarChamado) {
      throw new NotFoundException("Chamado não encontrado.");
    }

    const atualizarChamado = this.chamadoRepository.create(updateChamadoDto)

    if(updateChamadoDto.atendenteId) {
      const buscarAtendente = await this.atendenteRepository.findOne({
        where: {
          id: updateChamadoDto.atendenteId
        }
      })

      if(!buscarAtendente) {
        throw new NotFoundException("Atendente não encontrado.")
      }

      atualizarChamado.atendente = buscarAtendente
      return this.chamadoRepository.update(id, atualizarChamado);
    }

    return this.chamadoRepository.update(id, atualizarChamado);
  }

  async remove(id: string) {
    const chamado = await this.chamadoRepository.findOne({
      where: {
        id
      }
    });

    if(!chamado) throw new NotFoundException("Chamado não encontrado");

    this.chamadoRepository.delete({
      id
    });
  }
}
