import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import UsuarioModel from './models/usuarioModel.js';

dotenv.config({ path: '../.env' });

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/usuarios', async (req, res) => {
  try {
    const buscarAll = await UsuarioModel.buscarTodos();
    res.status(200).json(buscarAll);
  } catch (error) {
    // O .json() aceita apenas um argumento (geralmente um objeto)
    res.status(400).json({ mensagem: 'Erro na busca', erro: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
