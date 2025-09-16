import { Acessorio } from "src/acessorio/entities/acessorio.entity"

export class Veiculo {
    id: string
    modelo: string
    anoFabricacao: number
    placa: string
    acessorio: Acessorio[]
}