import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ChamadoService } from './chamado.service';
import { CreateChamadoDto } from './dto/create-chamado.dto';
import { UpdateChamadoDto } from './dto/update-chamado.dto';

@Controller('chamado')
export class ChamadoController {
  constructor(private readonly chamadoService: ChamadoService) {}

  @Post()
  async create(@Body() createChamadoDto: CreateChamadoDto) {
    return await this.chamadoService.create(createChamadoDto);
  }

  @Get()
  async findAll(
    @Query('atendenteId') atendenteId?: string,
    @Query('prioridade') prioridade?: string,
    @Query('busca') busca?: string,
    @Query('estado') estado?: string
  ) {
    return await this.chamadoService.findAll(atendenteId, prioridade, busca, estado);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.chamadoService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateChamadoDto: UpdateChamadoDto) {
    return await this.chamadoService.update(id, updateChamadoDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.chamadoService.remove(id);
  }
}
