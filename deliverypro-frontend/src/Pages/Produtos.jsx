import React, { useState, useEffect } from 'react';
import ProdutoForm from '../components/ProdutoForm';
import api from '../services/api';
import '../styles/Produtos.css';

function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [produtoEditando, setProdutoEditando] = useState(null);

  useEffect(() => {
    buscarProdutos();
  }, []);

  const buscarProdutos = async () => {
    try {
      const response = await api.get('/produtos');
      setProdutos(response.data);
    } catch (error) {
      console.error('Erro ao buscar produtos:', error);
    }
  };

  const adicionarProduto = async (novoProduto) => {
    try {
      await api.post('/produtos', novoProduto);
      buscarProdutos();
      fecharFormulario();
    } catch (error) {
      console.error('Erro ao adicionar produto:', error);
    }
  };

  const atualizarProduto = async (produtoAtualizado) => {
    try {
      const index = produtos.findIndex(p => p === produtoEditando);
      await api.put(`/produtos/${index}`, produtoAtualizado);
      buscarProdutos();
      fecharFormulario();
    } catch (error) {
      console.error('Erro ao atualizar produto:', error);
    }
  };

  const excluirProduto = async (produto) => {
    try {
      const index = produtos.findIndex(p => p === produto);
      await api.delete(`/produtos/${index}`);
      buscarProdutos();
    } catch (error) {
      console.error('Erro ao excluir produto:', error);
    }
  };

  const salvarProduto = (produto) => {
    if (produtoEditando) {
      atualizarProduto(produto);
    } else {
      adicionarProduto(produto);
    }
  };

  const abrirFormulario = () => {
    setProdutoEditando(null);
    setMostrarFormulario(true);
  };

  const editarProduto = (produto) => {
    setProdutoEditando(produto);
    setMostrarFormulario(true);
  };

  const fecharFormulario = () => {
    setMostrarFormulario(false);
    setProdutoEditando(null);
  };

  return (
    <div className="produtos">
      <h1>Produtos</h1>

      <div className="produtos-header">
        <input type="text" placeholder="Buscar produto..." />
        <button onClick={abrirFormulario}>Adicionar Produto</button>
      </div>

      {mostrarFormulario && (
        <ProdutoForm 
          onClose={fecharFormulario} 
          onSalvar={salvarProduto} 
          produtoParaEditar={produtoEditando}
        />
      )}

      <table className="produtos-tabela">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Preço</th>
            <th>Categoria</th>
            <th>Estoque</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {produtos.length === 0 ? (
            <tr><td colSpan="5">Nenhum produto cadastrado.</td></tr>
          ) : (
            produtos.map((prod, index) => (
              <tr key={index}>
                <td>{prod.nome}</td>
                <td>R$ {prod.preco},00</td>
                <td>{prod.categoria}</td>
                <td>{prod.estoque}</td>
                <td>
                  <button onClick={() => editarProduto(prod)}>Editar</button>
                  <button onClick={() => excluirProduto(prod)}>Excluir</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Produtos;
