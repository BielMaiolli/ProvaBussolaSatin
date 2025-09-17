import React, { useState, useEffect } from 'react';
import { veiculoApi, acessorioApi } from './services/api';
import Tabs from './components/Tabs';
import VeiculoFormComponent from './components/VeiculoForm';
import VeiculoList from './components/VeiculoList';
import AcessorioFormComponent from './components/AcessorioForm';
import AcessorioList from './components/AcessorioList';
import type { Acessorio, AcessorioForm, Veiculo, VeiculoForm } from './types/interface';

const App: React.FC = () => {
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  const [acessorios, setAcessorios] = useState<Acessorio[]>([]);
  const [activeTab, setActiveTab] = useState<'veiculos' | 'acessorios'>('veiculos');

  const [veiculoForm, setVeiculoForm] = useState<VeiculoForm>({
    modelo: '',
    anoFabricacao: '',
    placa: ''
  });

  const [acessorioForm, setAcessorioForm] = useState<AcessorioForm>({
    nome: '',
    veiculoId: ''
  });

  const [editingVeiculo, setEditingVeiculo] = useState<Veiculo | null>(null);
  const [editingAcessorio, setEditingAcessorio] = useState<Acessorio | null>(null);

  useEffect(() => {
    fetchVeiculos();
    fetchAcessorios();
  }, []);

  const fetchVeiculos = async (): Promise<void> => {
    try {
      const data = await veiculoApi.getAll();
      setVeiculos(data);
    } catch (error) {
      console.error('Erro ao buscar veículos:', error);
    }
  };

  const handleCreateVeiculo = async (): Promise<void> => {
    try {
      await veiculoApi.create(veiculoForm);
      setVeiculoForm({ modelo: '', anoFabricacao: '', placa: '' });
      fetchVeiculos();
    } catch (error) {
      console.error('Erro ao criar veículo:', error);
    }
  };

  const handleUpdateVeiculo = async (): Promise<void> => {
    if (!editingVeiculo) {
      console.error('Nenhum veículo sendo editado');
      return;
    }

    try {
      await veiculoApi.update(editingVeiculo.id, veiculoForm);
      setEditingVeiculo(null);
      setVeiculoForm({ modelo: '', anoFabricacao: '', placa: '' });
      fetchVeiculos();
    } catch (error) {
      console.error('Erro ao atualizar veículo:', error);
    }
  };

  const handleDeleteVeiculo = async (id: string): Promise<void> => {
    if (window.confirm('Tem certeza que deseja excluir este veículo?')) {
      try {
        await veiculoApi.delete(id);
        fetchVeiculos();
        fetchAcessorios()
      } catch (error) {
        console.error('Erro ao deletar veículo:', error);
      }
    }
  };

  const handleEditVeiculo = (veiculo: Veiculo): void => {
    setEditingVeiculo(veiculo);
    setVeiculoForm({
      modelo: veiculo.modelo,
      anoFabricacao: veiculo.anoFabricacao.toString(),
      placa: veiculo.placa
    });
  };

  const fetchAcessorios = async (): Promise<void> => {
    try {
      const data = await acessorioApi.getAll();
      setAcessorios(data);
    } catch (error) {
      console.error('Erro ao buscar acessórios:', error);
    }
  };

  const handleCreateAcessorio = async (): Promise<void> => {
    try {
      await acessorioApi.create(acessorioForm);
      setAcessorioForm({ nome: '', veiculoId: '' });
      fetchAcessorios();
      fetchVeiculos();
    } catch (error) {
      console.error('Erro ao criar acessório:', error);
    }
  };

  const handleUpdateAcessorio = async (): Promise<void> => {
    if (!editingAcessorio) {
      console.error('Nenhum acessório sendo editado');
      return;
    }

    try {
      await acessorioApi.update(editingAcessorio.id, acessorioForm);
      setEditingAcessorio(null);
      setAcessorioForm({ nome: '', veiculoId: '' });
      fetchAcessorios();
      fetchVeiculos();
    } catch (error) {
      console.error('Erro ao atualizar acessório:', error);
    }
  };

  const handleDeleteAcessorio = async (id: string): Promise<void> => {
    if (window.confirm('Tem certeza que deseja excluir este acessório?')) {
      try {
        await acessorioApi.delete(id);
        fetchAcessorios();
        fetchVeiculos();
      } catch (error) {
        console.error('Erro ao deletar acessório:', error);
      }
    }
  };

  const handleEditAcessorio = (acessorio: Acessorio): void => {
    setEditingAcessorio(acessorio);
    setAcessorioForm({
      nome: acessorio.nome,
      veiculoId: acessorio.veiculoId
    });
  };

  const handleCancelEdit = (): void => {
    setEditingVeiculo(null);
    setEditingAcessorio(null);
    setVeiculoForm({ modelo: '', anoFabricacao: '', placa: '' });
    setAcessorioForm({ nome: '', veiculoId: '' });
  };

  return (
    <div>
      <h1>Sistema de Veículos e Acessórios</h1>
      
      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === 'veiculos' && (
        <div>
          <VeiculoFormComponent
            form={veiculoForm}
            setForm={setVeiculoForm}
            onSubmit={editingVeiculo ? handleUpdateVeiculo : handleCreateVeiculo}
            onCancel={handleCancelEdit}
            editingVeiculo={editingVeiculo}
          />
          
          <VeiculoList
            veiculos={veiculos}
            onEdit={handleEditVeiculo}
            onDelete={handleDeleteVeiculo}
          />
        </div>
      )}

      {activeTab === 'acessorios' && (
        <div>
          <AcessorioFormComponent
            form={acessorioForm}
            setForm={setAcessorioForm}
            onSubmit={editingAcessorio ? handleUpdateAcessorio : handleCreateAcessorio}
            onCancel={handleCancelEdit}
            editingAcessorio={editingAcessorio}
            veiculos={veiculos}
          />
          
          <AcessorioList
            acessorios={acessorios}
            onEdit={handleEditAcessorio}
            onDelete={handleDeleteAcessorio}
          />
        </div>
      )}
    </div>
  );
};

export default App;