import pool from '../config/db.js';

const UsuarioModel = {
  async buscarTodos() {
    try {
      const [rows] = await pool.query('SELECT id, nome, email FROM usuarios');
      return rows;
    } catch (error) {
      console.error('Erro ao buscar usuários:', error.message);
      throw error;
    }
  }
};

// Exporte o objeto completo
export default UsuarioModel;