import { HttpException } from "@nestjs/common";

export class MyAppException extends HttpException {
  constructor(mensagem: string, statusCode: number) {
    super(mensagem, statusCode)
  }
}