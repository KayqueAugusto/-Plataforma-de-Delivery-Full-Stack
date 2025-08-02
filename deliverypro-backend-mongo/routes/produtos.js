const express = require('express');
const router = express.Router();
const Produto = require('../models/Produto');

// Rota para cadastrar um novo produto
router.post('/', async (req, res) => {
  try {
    const novoProduto = new Produto(req.body);
    const produtoSalvo = await novoProduto.save();
    res.status(201).json(produtoSalvo);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao salvar o produto' });
  }
});

// Rota para listar todos os produtos
router.get('/', async (req, res) => {
  try {
    const produtos = await Produto.find();
    res.json(produtos);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar os produtos' });
  }
});

// Rota para atualizar um produto (PUT)
router.put('/:id', async (req, res) => {
  try {
    const produtoAtualizado = await Produto.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(produtoAtualizado);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao atualizar o produto' });
  }
});

// Rota para deletar um produto (DELETE)
router.delete('/:id', async (req, res) => {
  try {
    await Produto.findByIdAndDelete(req.params.id);
    res.json({ mensagem: 'Produto deletado com sucesso' });
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao deletar o produto' });
  }
});


module.exports = router;
