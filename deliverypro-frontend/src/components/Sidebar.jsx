import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Sidebar.css';

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>DeliveryPro</h2>
      <nav>
        <ul>
          <li><Link to="/">Painel de Controle</Link></li>
          <li><Link to="/pedidos">Pedidos</Link></li>
          <li><Link to="/produtos">Produtos</Link></li>
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar;
