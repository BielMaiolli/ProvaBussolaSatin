import React from 'react';
import type { Acessorio } from '../types/interface';

interface AcessorioListProps {
  acessorios: Acessorio[];
  onEdit: (acessorio: Acessorio) => void;
  onDelete: (id: string) => void;
}

const AcessorioList: React.FC<AcessorioListProps> = ({
  acessorios,
  onEdit,
  onDelete
}) => {

  return (
    <div>
      <h3>Lista de Acessórios</h3>
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Veículo</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {acessorios.map((acessorio: Acessorio) => (
            <tr key={acessorio.id}>
              <td>{acessorio.nome}</td>
              <td>
                {acessorio.veiculo ? `${acessorio.veiculo.modelo} - ${acessorio.veiculo.placa}` : 'N/A'}
              </td>
              <td>
                <button onClick={() => onEdit(acessorio)}>
                  Editar
                </button>
                <button onClick={() => onDelete(acessorio.id)}>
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

export default AcessorioList;
