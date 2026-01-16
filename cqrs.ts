// commands/criarPedido.js
export async function criarPedido({ clienteId, valor }) {
  if (valor <= 0) {
    throw new Error('Valor inválido');
  }

  await db.query(
    'INSERT INTO pedidos (cliente_id, valor, status) VALUES ($1, $2, $3)',
    [clienteId, valor, 'CRIADO']
  );

  // Publicar um evento aqui para atualizar a tabela de write
}


// queries/buscarPedido.js
export async function buscarPedido(id) {
  const result = await db.query(
    'SELECT id, cliente_id, valor, status FROM pedidos WHERE id = $1',
    [id]
  );

  return result.rows[0];
}
