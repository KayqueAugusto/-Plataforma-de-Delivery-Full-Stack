import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './Pages/Dashboard';
import Pedidos from './Pages/Pedidos';
import Produtos from './Pages/Produtos';
import './styles/App.css';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/pedidos" element={<Pedidos />} />
        <Route path="/produtos" element={<Produtos />} />
      </Routes>
    </Layout>
  );
}

export default App;
