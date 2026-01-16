async function processarPagamento(pedidoId) {
  // chama API externa
  throw new Error('Falha no pagamento'); // simula erro
}

async function cancelarPagamento(pedidoId) {
  console.log(`Estornando pagamento do pedido ${pedidoId}`);
}
