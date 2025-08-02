import React, { useState, useEffect } from 'react';
import '../styles/ProdutoForm.css';

function ProdutoForm({ onClose, onSalvar, produtoParaEditar }) {
  // Os campos do formulário
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [categoria, setCategoria] = useState('');
  const [estoque, setEstoque] = useState('');

  // Quando abrir o formulário em modo de edição, preenche os campos
  useEffect(() => {
    if (produtoParaEditar) {
      setNome(produtoParaEditar.nome);
      setPreco(produtoParaEditar.preco);
      setCategoria(produtoParaEditar.categoria);
      setEstoque(produtoParaEditar.estoque);
    }
  }, [produtoParaEditar]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const produto = {
      nome,
      preco,
      categoria,
      estoque
    };

    onSalvar(produto);
  };

  return (
    <div className="form-container">
      <h2>{produtoParaEditar ? 'Editar Produto' : 'Novo Produto'}</h2>

      <form onSubmit={handleSubmit}>
        <label>Nome:</label>
        <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} />

        <label>Preço:</label>
        <input type="number" value={preco} onChange={(e) => setPreco(e.target.value)} />

        <label>Categoria:</label>
        <input type="text" value={categoria} onChange={(e) => setCategoria(e.target.value)} />

        <label>Estoque:</label>
        <input type="number" value={estoque} onChange={(e) => setEstoque(e.target.value)} />

        <div className="form-buttons">
          <button type="submit">Salvar</button>
          <button type="button" onClick={onClose}>Cancelar</button>
        </div>
      </form>
    </div>
  );
}

export default ProdutoForm;
