//conexão
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const pool = mysql.createPool({
  host: process.env.TIDB_HOST,
  user: process.env.TIDB_USER,
  password: process.env.TIDB_PASSWORD,
  database: process.env.TIDB_DATABASE,
  port: parseInt(process.env.TIDB_PORT) || 4000,
  ssl: {
    rejectUnauthorized: true, // TiDB Cloud requer SSL/TLS
    minVersion: 'TLSv1.2',
  },
  connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT) || 10,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000,
});

// Testa a conexão com o TiDB Cloud
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Conexão com TiDB Cloud estabelecida com sucesso!');
    console.log('📊 Detalhes da conexão:');
    console.log(`   - Host: ${process.env.TIDB_HOST}`);
    console.log(`   - Banco: ${process.env.TIDB_DATABASE}`);
    console.log(`   - Usuário: ${process.env.TIDB_USER}`);
    connection.release();
  } catch (err) {
    console.error('❌ Erro ao conectar ao TiDB Cloud:');
    console.error(`   - Código: ${err.code}`);
    console.error(`   - Mensagem: ${err.message}`);

    if (err.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('   ⚠️  Verifique TIDB_USER e TIDB_PASSWORD');
    } else if (err.code === 'ENOTFOUND') {
      console.error('   ⚠️  Verifique TIDB_HOST');
    } else if (err.code === 'ECONNREFUSED') {
      console.error('   ⚠️  Verifique se o IP está autorizado no TiDB Cloud');
    } else if (err.code === 'ER_BAD_DB_ERROR') {
      console.error(`   ⚠️  Banco "${process.env.TIDB_DATABASE}" não existe`);
    }
  }
}

// Executa o teste de conexão
testConnection();

export default pool;
