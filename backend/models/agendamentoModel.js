import pool from "../config/db.js";

async function criarAgendamento(usuarioId, servico, data_agenda, valor, status, descricao) {
    const [result] = await pool.execute(`
    INSERT INTO agendamentos (usuario_id, servico, data_agenda, valor, status, descricao)
    VALUES (?, ?, ?, ?, ?, ?)
  `, [usuarioId, servico, data_agenda, valor, status, descricao]);

    return { id: result.insertId, usuarioId, servico, data_agenda, valor, status, descricao };
}

async function excluirAgendamento(id) {
    const [result] = await pool.execute(`DELETE FROM agendamentos WHERE id = ?`, [id]);
    return result.affectedRows > 0;
}








export async function buscarAgendamentosPorCpf(cpf) {
    const [rows] = await pool.execute(`
    SELECT u.nome, u.cpf, a.servico, a.data_agenda, a.valor, a.status, a.descricao
    FROM agendamentos a
    JOIN usuarios u ON a.usuario_id = u.id
    WHERE u.cpf = ?
    ORDER BY a.data_agenda
  `, [cpf]);
    return rows;
}

export async function buscarTotalPorCpf(cpf) {
    const [rows] = await pool.execute(`
    SELECT u.nome, u.cpf, SUM(a.valor) AS total_consumido
    FROM agendamentos a
    JOIN usuarios u ON a.usuario_id = u.id
    WHERE u.cpf = ?
    GROUP BY u.nome, u.cpf
  `, [cpf]);
    return rows[0];
}

export async function buscarAgendamentosPorStatus(status) {
    const [rows] = await pool.execute(`
    SELECT u.nome, u.cpf, a.servico, a.data_agenda, a.valor, a.status
    FROM agendamentos a
    JOIN usuarios u ON a.usuario_id = u.id
    WHERE a.status = ?
    ORDER BY a.data_agenda
  `, [status]);
    return rows;
}

// Buscar todos os agendamentos
async function buscarTodosAgendamentos() {
    const [rows] = await pool.execute(`
    SELECT u.nome, u.cpf, a.servico, a.data_agenda, a.valor, a.status, a.descricao
    FROM agendamentos a
    JOIN usuarios u ON a.usuario_id = u.id
    ORDER BY a.data_agenda
  `);
    return rows;
}

const AgendamentoModel = {
    criarAgendamento,
    excluirAgendamento,
    buscarAgendamentosPorCpf,
    buscarTotalPorCpf,
    buscarAgendamentosPorStatus,
    buscarTodosAgendamentos
};

export default AgendamentoModel;
