import { Type } from "class-transformer"
import { IsArray, IsDefined, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from "class-validator"
import { CreateAcessorioDto } from "src/acessorio/dto/create-acessorio.dto"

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

    @IsArray()
    @IsOptional()
    @ValidateNested({ each: true })
    @Type(() => CreateAcessorioDto)
    acessorio: CreateAcessorioDto[]
}