async function criarPedido(dados) {
  await dbPedido.query(
    'INSERT INTO pedidos (id, status) VALUES ($1, $2)',
    [dados.id, 'CRIADO']
  );
  return dados.id;
}

async function cancelarPedido(id) {
  await dbPedido.query(
    'UPDATE pedidos SET status = $1 WHERE id = $2',
    ['CANCELADO', id]
  );
}
