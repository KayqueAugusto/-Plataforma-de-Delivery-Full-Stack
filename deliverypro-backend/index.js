// Importa os pacotes principais
const express = require('express');
const cors = require('cors');
const conectaBanco = require('./db');
const Produto = require('./models/Produto'); // importa o model

// Inicializa o servidor Express
const app = express();
const PORT = 5000;

// Chama a conexão com o MongoDB
conectaBanco();

// Configura os middlewares
app.use(cors());
app.use(express.json());

// Rota de teste principal
app.get('/', (req, res) => {
  res.send('DeliveryPro Backend funcionando 🚀');
});

// Rota GET: buscar todos os produtos
app.get('/produtos', async (req, res) => {
  try {
    const produtos = await Produto.find();
    res.json(produtos);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Rota POST: adicionar novo produto
app.post('/produtos', async (req, res) => {
  try {
    const novoProduto = new Produto(req.body);
    const produtoSalvo = await novoProduto.save();
    res.status(201).json(produtoSalvo);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
});

// Rota PUT: editar produto por ID
app.put('/produtos/:id', async (req, res) => {
  try {
    const produtoAtualizado = await Produto.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!produtoAtualizado) {
      return res.status(404).json({ mensagem: 'Produto não encontrado.' });
    }
    res.json(produtoAtualizado);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
});

// Rota DELETE: excluir produto pelo ID
app.delete('/produtos/:id', async (req, res) => {
  try {
    const produtoRemovido = await Produto.findByIdAndDelete(req.params.id);
    if (!produtoRemovido) {
      return res.status(404).json({ mensagem: 'Produto não encontrado.' });
    }
    res.json(produtoRemovido);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
