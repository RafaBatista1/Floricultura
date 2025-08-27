import React from 'react';

function CardItem({ produto, onAdicionarAoCarrinho, onVerDetalhes }) {
  return (
    <div className="card-item">
      <img src={produto.imagemURL} alt={produto.nome} />
      <h3>{produto.nome}</h3>
      <p className="descricao-item">{produto.descricao}</p>
      <p className="preco-item">R$ {produto.preco.toFixed(2).replace('.', ',')}</p>
      <div className="botoes-card">
        <button 
          className="btn-adicionar" 
          onClick={() => onAdicionarAoCarrinho(produto)}
        >
          Adicionar ao Carrinho
        </button>
        <button 
          className="btn-detalhes"
          onClick={() => onVerDetalhes(produto)}
        >
          Ver Detalhes
        </button>
      </div>
    </div>
  );
}

export default CardItem;