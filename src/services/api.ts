import type { Acessorio, AcessorioForm, Veiculo, VeiculoForm } from "../types/interface";

const API_BASE_URL = 'http://localhost:3000';

export const veiculoApi = {
  async getAll(): Promise<Veiculo[]> {
    const response = await fetch(`${API_BASE_URL}/veiculo`);
    return response.json();
  },

  async create(veiculo: VeiculoForm): Promise<Veiculo> {
    const response = await fetch(`${API_BASE_URL}/veiculo`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...veiculo,
        anoFabricacao: parseInt(veiculo.anoFabricacao)
      }),
    });
    return response.json();
  },

  async update(id: string, veiculo: VeiculoForm): Promise<Veiculo> {
    const response = await fetch(`${API_BASE_URL}/veiculo/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...veiculo,
        anoFabricacao: parseInt(veiculo.anoFabricacao)
      }),
    });
    return response.json();
  },

  async delete(id: string): Promise<void> {
    await fetch(`${API_BASE_URL}/veiculo/${id}`, {
      method: 'DELETE',
    });
  }
};

export const acessorioApi = {
  async getAll(): Promise<Acessorio[]> {
    const response = await fetch(`${API_BASE_URL}/acessorio`);
    return response.json();
  },

  async create(acessorio: AcessorioForm): Promise<Acessorio> {
    const response = await fetch(`${API_BASE_URL}/acessorio`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(acessorio),
    });
    return response.json();
  },

  async update(id: string, acessorio: AcessorioForm): Promise<Acessorio> {
    const response = await fetch(`${API_BASE_URL}/acessorio/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(acessorio),
    });
    return response.json();
  },

  async delete(id: string): Promise<void> {
    await fetch(`${API_BASE_URL}/acessorio/${id}`, {
      method: 'DELETE',
    });
  }
};
