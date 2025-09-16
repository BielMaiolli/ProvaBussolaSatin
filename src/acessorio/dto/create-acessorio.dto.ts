import { IsDefined, IsNotEmpty, IsString } from "class-validator"

export class CreateAcessorioDto {
  @IsString()
  @IsNotEmpty()
  @IsDefined()
  nome: string

  @IsString()
  @IsNotEmpty()
  @IsDefined()
  veiculoId: string
}

