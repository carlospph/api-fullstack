import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import UsuarioModel from './models/usuarioModel.js';
import AgendamentoModel from './models/agendamentoModel.js';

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
    res.status(400).json({ mensagem: 'Erro na busca', erro: error.message });
  }
});


//criar agendamento
app.post('/agendamento', async (req, res) => {
  try {
    const { usuarioId, servico, data_agenda, valor, status, descricao } = req.body;
    const novoAgendamento = await AgendamentoModel.criarAgendamento(usuarioId, servico, data_agenda, valor, status, descricao);
    res.status(201).json(novoAgendamento);
  } catch (error) {
    res.status(400).json({ mensagem: 'Erro ao criar agendamento', erro: error.message });
  }
});


//excluir agendamento
app.delete("/agendamento/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const sucessoDel = await AgendamentoModel.excluirAgendamento(id);

    if (sucessoDel) {
      res.json({ mensagem: "Agendamento excluído com sucesso" });
    } else {
      res.status(404).json({ erro: "Agendamento não encontrado" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao excluir agendamento" });
  }
});

// Buscar todos os agendamentos
app.get("/agendamentos", async (req, res) => {
  const agendamentos = await AgendamentoModel.buscarTodosAgendamentos();
  res.json(agendamentos);
});

// Rota para buscar agendamentos por CPF
app.get('/usuarios/:cpf/agendamentos', async (req, res) => {
  try {
    const { cpf } = req.params;
    const agendamentos = await AgendamentoModel.buscarAgendamentosPorCpf(cpf);
    res.status(200).json(agendamentos);
  } catch (error) {
    res.status(400).json({ mensagem: 'Erro na busca', erro: error.message });
  }
});

//Rota para buscar o total por CPF
app.get('/usuarios/:cpf/totalConsumido', async (req, res) => {
  try {
    const { cpf } = req.params;
    const total = await AgendamentoModel.buscarTotalPorCpf(cpf);
    res.status(200).json(total);
  } catch (error) {
    res.status(400).json({ mensagem: 'Erro na busca', erro: error.message });
  }
});


//Rota para buscar por status
app.get('/agendamentos/status/:status', async (req, res) => {
  try {
    const { status } = req.params;
    const agendamentos = await AgendamentoModel.buscarAgendamentosPorStatus(status);
    res.status(200).json(agendamentos);
  } catch (error) {
    res.status(400).json({ mensagem: 'Erro na busca', erro: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
