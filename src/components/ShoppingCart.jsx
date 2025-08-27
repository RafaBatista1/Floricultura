import React from 'react';

function ShoppingCart({
  itensDoCarrinho,
  carrinhoAberto,
  onFecharCarrinho,
  onRemoverItem,
  onAumentarQuantidade,
  onDiminuirQuantidade,
  onFinalizarCompra
}) {
  const classesDoCarrinho = `carrinho-container ${carrinhoAberto ? 'aberto' : ''}`;

  const total = itensDoCarrinho.reduce((soma, item) => {
    return soma + (item.preco * item.quantidade);
  }, 0);

  return (
    <aside id="sidebar-carrinho" className={classesDoCarrinho}>
      <header className="carrinho-header">
        <h3>Meu Carrinho</h3>
        <button id="btn-fechar-carrinho" onClick={onFecharCarrinho}>X</button>
      </header>

      <div id="itens-do-carrinho-container">
        {itensDoCarrinho.length === 0 ? (
          <p>Seu carrinho está vazio.</p>
        ) : (
          itensDoCarrinho.map(item => (
            <div key={item.id} className="item-no-carrinho">
              <div>
                <p>{item.nome}</p>
                <div className="controle-quantidade">
                  {/*BOTÃO DE DIMINUIR*/}
                  <button onClick={() => onDiminuirQuantidade(item.id)}>-</button>
                  <span>{item.quantidade}</span>
                  {/*BOTÃO DE AUMENTAR*/}
                  <button onClick={() => onAumentarQuantidade(item.id)}>+</button>
                </div>
                <p>R$ {item.preco.toFixed(2).replace('.', ',')}</p>
              </div>
              <button
                className="btn-remover-item"
                onClick={() => onRemoverItem(item.id)}
              >
                Remover
              </button>
            </div>
          ))
        )}
      </div>

      <footer className="carrinho-footer">
        <div id="total-carrinho">
          <span>Total:</span>
          <span>R$ {total.toFixed(2).replace('.', ',')}</span>
        </div>
        <button id="btn-finalizar-compra" onClick={onFinalizarCompra}>
          Finalizar Compra
        </button>
      </footer>
    </aside>
  );
}

export default ShoppingCart;