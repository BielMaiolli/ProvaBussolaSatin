import React from 'react';

interface TabsProps {
  activeTab: 'veiculos' | 'acessorios';
  setActiveTab: (tab: 'veiculos' | 'acessorios') => void;
}

const Tabs: React.FC<TabsProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div>
      <button onClick={() => setActiveTab('veiculos')}>
        Veículos
      </button>
      <button onClick={() => setActiveTab('acessorios')}>
        Acessórios
      </button>
    </div>
  );
};

export default Tabs;