import { IsEmail, IsString } from "class-validator";

export class CreateAtendenteDto {
  @IsString()
  nome: string

  @IsEmail()
  email: string
}
