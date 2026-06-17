import { IsString, IsEnum, IsOptional } from "class-validator";
import { Priority } from "../enum/prioridade";
import { Status } from "../enum/estado";

export class CreateChamadoDto {
  @IsString()
  titulo: String

  @IsString()
  descricao: string

  @IsEnum(Priority)
  prioridade: Priority

  @IsEnum(Status)
  @IsOptional()
  estado: Status
  
  @IsString()
  @IsOptional()
  atendenteId: string
}
