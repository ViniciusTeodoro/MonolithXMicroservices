async function reservarEstoque(pedidoId) {
  await dbEstoque.query(
    'UPDATE produtos SET reservado = true WHERE pedido_id = $1',
    [pedidoId]
  );
}

async function liberarEstoque(pedidoId) {
  await dbEstoque.query(
    'UPDATE produtos SET reservado = false WHERE pedido_id = $1',
    [pedidoId]
  );
}
