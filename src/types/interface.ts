export interface Veiculo {
  id: string;
  modelo: string;
  anoFabricacao: number;
  placa: string;
  acessorio?: Acessorio[];
  createdAt?: string;
  updatedAt?: string;
}

export interface Acessorio {
  id: string;
  nome: string;
  veiculoId: string;
  veiculo?: Veiculo;
  createdAt?: string;
  updatedAt?: string;
}

export interface VeiculoForm {
  modelo: string;
  anoFabricacao: string;
  placa: string;
}

export interface AcessorioForm {
  nome: string;
  veiculoId: string;
}