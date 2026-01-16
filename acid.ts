import { Pool } from 'pg';

const pool = new Pool();

async function transferir(valor, contaOrigem, contaDestino) {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    await client.query(
      'UPDATE contas SET saldo = saldo - $1 WHERE id = $2',
      [valor, contaOrigem]
    );

    await client.query(
      'UPDATE contas SET saldo = saldo + $1 WHERE id = $2',
      [valor, contaDestino]
    );

    await client.query('COMMIT');
    console.log('Transferência realizada');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Erro, rollback executado', error);
  } finally {
    client.release();
  }
}

