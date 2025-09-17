import React from 'react';
import type { Acessorio, AcessorioForm, Veiculo } from '../types/interface';

interface AcessorioFormProps {
  form: AcessorioForm;
  setForm: (form: AcessorioForm) => void;
  onSubmit: () => void;
  onCancel: () => void;
  editingAcessorio: Acessorio | null;
  veiculos: Veiculo[];
}

const AcessorioFormComponent: React.FC<AcessorioFormProps> = ({
  form,
  setForm,
  onSubmit,
  onCancel,
  editingAcessorio,
  veiculos
}) => {
  return (
    <div>
      <h2>{editingAcessorio ? 'Editar Acessório' : 'Cadastrar Acessório'}</h2>
      <div>
        <div>
          <input
            type="text"
            placeholder="Nome do Acessório"
            value={form.nome}
            onChange={(e) => setForm({ ...form, nome: e.target.value })}
          />
          <select
            value={form.veiculoId}
            onChange={(e) => setForm({ ...form, veiculoId: e.target.value })}
          >
            <option value="">Selecione um veículo</option>
            {veiculos.map((veiculo: Veiculo) => (
              <option key={veiculo.id} value={veiculo.id}>
                {veiculo.modelo} - {veiculo.placa}
              </option>
            ))}
          </select>
        </div>
        <button onClick={onSubmit}>
          {editingAcessorio ? 'Atualizar' : 'Cadastrar'}
        </button>
        {editingAcessorio && (
          <button onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </div>
  );
};

export default AcessorioFormComponent;