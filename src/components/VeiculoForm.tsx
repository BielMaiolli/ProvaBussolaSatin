import React from 'react';
import type { Veiculo, VeiculoForm } from '../types/interface';

interface VeiculoFormProps {
  form: VeiculoForm;
  setForm: (form: VeiculoForm) => void;
  onSubmit: () => void;
  onCancel: () => void;
  editingVeiculo: Veiculo | null;
}

const VeiculoFormComponent: React.FC<VeiculoFormProps> = ({
  form,
  setForm,
  onSubmit,
  onCancel,
  editingVeiculo
}) => {
  return (
    <div>
      <h2>{editingVeiculo ? 'Editar Veículo' : 'Cadastrar Veículo'}</h2>
      <div>
        <div>
          <input
            type="text"
            placeholder="Modelo"
            value={form.modelo}
            onChange={(e) => setForm({ ...form, modelo: e.target.value })}
          />
          <input
            type="number"
            placeholder="Ano de Fabricação"
            value={form.anoFabricacao}
            onChange={(e) => setForm({ ...form, anoFabricacao: e.target.value })}
          />
          <input
            type="text"
            placeholder="Placa"
            value={form.placa}
            onChange={(e) => setForm({ ...form, placa: e.target.value })}
          />
        </div>
        <button onClick={onSubmit}>
          {editingVeiculo ? 'Atualizar' : 'Cadastrar'}
        </button>
        {editingVeiculo && (
          <button onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </div>
  );
};

export default VeiculoFormComponent;
