import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAtendenteDto } from './dto/create-atendente.dto';
import { UpdateAtendenteDto } from './dto/update-atendente.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Atendente } from './entities/atendente.entity';
import { Repository } from 'typeorm';
import { QueryFailedError } from 'typeorm';

@Injectable()
export class AtendenteService {
  constructor(
    @InjectRepository(Atendente)
    private readonly atendenteRepository: Repository<Atendente>
  ) {}
  
  async create(createAtendenteDto: CreateAtendenteDto) {
    try {
      const atendente = this.atendenteRepository.create(createAtendenteDto);
      return await this.atendenteRepository.save(atendente)
    } catch(error) {
      if(error instanceof QueryFailedError) {
        throw new ConflictException("Email já cadastrado.")
      }
    }
  }

  findAll() {
    return this.atendenteRepository.find({
      select: {
        id: true,
        nome: true
      }
    }
    );
  }

  async findOne(id: string) {
    const atendente = await this.atendenteRepository.findOne({
      where: {
        id
      }
    })

    if(!atendente) throw new NotFoundException("Atendente não encontrado.");

    return atendente;
  }

  async update(id: string, updateAtendenteDto: UpdateAtendenteDto) {
    const atendente = await this.atendenteRepository.findOne({
      where: {
        id
      }
    })

    if(!atendente) {
      throw new NotFoundException("Atendente não encontrado.")
    }

    return await this.atendenteRepository.update(id, updateAtendenteDto)
  }

  async remove(id: string) {
    const atendente = await this.atendenteRepository.findOne({
      where: {
        id
      }
    });

    if(!atendente) {
      throw new NotFoundException("Atendente não encontrado.");
    }

    return await this.atendenteRepository.remove(atendente);
  }
}
