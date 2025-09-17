import React from 'react';
import type { Acessorio, Veiculo } from '../types/interface';

interface VeiculoListProps {
  veiculos: Veiculo[];
  onEdit: (veiculo: Veiculo) => void;
  onDelete: (id: string) => void;
}

const VeiculoList: React.FC<VeiculoListProps> = ({
  veiculos,
  onEdit,
  onDelete
}) => {

  return (
    <div>
      <h3>Lista de Veículos</h3>
      <table>
        <thead>
          <tr>
            <th>Modelo</th>
            <th>Ano</th>
            <th>Placa</th>
            <th>Acessórios</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {veiculos.map((veiculo: Veiculo) => (
            <tr key={veiculo.id}>
              <td>{veiculo.modelo}</td>
              <td>{veiculo.anoFabricacao}</td>
              <td>{veiculo.placa}</td>
              <td>
                {veiculo.acessorio?.map((acc: Acessorio) => acc.nome).join(', ') || 'Nenhum'}
              </td>
              <td>
                <button onClick={() => onEdit(veiculo)}>
                  Editar
                </button>
                <button onClick={() => onDelete(veiculo.id)}>
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default VeiculoList;