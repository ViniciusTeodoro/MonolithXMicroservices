async function criarPedidoSaga(dados) {
  try {
    const pedidoId = await criarPedido(dados);
    await reservarEstoque(pedidoId);
    await processarPagamento(pedidoId);

    console.log('Saga concluída com sucesso');
  } catch (error) {
    console.error('Erro na saga, iniciando compensação');

    await cancelarPagamento(dados.pedidoId);
    await liberarEstoque(dados.pedidoId);
    await cancelarPedido(dados.pedidoId);
  }
}
