import React from 'react';
import '../styles/Dashboard.css';
import Card from '../components/Card';

function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Painel de Controle</h1>

      <div className="cards-container">
        <Card titulo="Vendas do Mês" valor="R$ 50.000" corFundo="#27ae60" />
        <Card titulo="Vendas de Hoje" valor="R$ 1.500" corFundo="#f39c12" />
        <Card titulo="Pedidos Ativos" valor="78" corFundo="#c0392b" />
        <Card titulo="Clientes" valor="120" corFundo="#2980b9" />
      </div>
    </div>
  );
}

export default Dashboard;
