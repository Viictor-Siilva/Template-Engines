const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Listar produtos
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM produtos ORDER BY id DESC');
    res.render('produtos', { produtos: rows });
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao acessar o banco de dados.');
  }
});

// Formulário novo
router.get('/novo', (req, res) => {
  res.render('novo-produto');
});

// Adicionar produto
router.post('/add', async (req, res) => {
  const { nome, preco } = req.body;
  try {
    await db.query('INSERT INTO produtos (nome, preco) VALUES (?, ?)', [nome, preco]);
    res.redirect('/produtos');
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao inserir produto.');
  }
});

// Formulário editar
router.get('/editar/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await db.query('SELECT * FROM produtos WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).send('Produto não encontrado.');
    res.render('editar-produto', { produto: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao buscar produto.');
  }
});

// Atualizar produto
router.post('/update/:id', async (req, res) => {
  const { id } = req.params;
  const { nome, preco } = req.body;
  try {
    await db.query('UPDATE produtos SET nome = ?, preco = ? WHERE id = ?', [nome, preco, id]);
    res.redirect('/produtos');
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao atualizar produto.');
  }
});

// Deletar produto
router.get('/delete/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM produtos WHERE id = ?', [id]);
    res.redirect('/produtos');
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao deletar produto.');
  }
});

module.exports = router;
