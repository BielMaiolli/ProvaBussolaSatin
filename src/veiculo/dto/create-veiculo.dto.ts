import { IsDefined, IsNotEmpty, IsNumber, IsString } from "class-validator"

export class CreateVeiculoDto {
    
    @IsString()
    @IsNotEmpty()
    @IsDefined()
    modelo: string

    @IsNumber()
    @IsNotEmpty()
    @IsDefined()
    anoFabricacao: number

    @IsString()
    @IsNotEmpty()
    @IsDefined()
    placa: string
}