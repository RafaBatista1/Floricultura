import React from 'react';

function ProductDetailModal({ produto, onClose, onAdicionarAoCarrinho }) {
  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div className="overlay-modal" onClick={onClose}>
      <div className="modal-container" onClick={handleModalClick}>
        <button className="btn-fechar-modal" onClick={onClose}>X</button>
        <img src={produto.imagemURL} alt={produto.nome} className="modal-imagem" />
        <div className="modal-conteudo">
          <h2>{produto.nome}</h2>
          <p className="modal-descricao">{produto.descricao}</p>

          {/* SEÇÃO DE DETALHES EXTRAS */}
          <div className="modal-detalhes-extras">
            {produto.nomeCientifico && (
              <p><strong>Nome Científico:</strong> {produto.nomeCientifico}</p>
            )}
            {produto.origem && (
              <p><strong>Origem:</strong> {produto.origem}</p>
            )}
            {produto.cuidados && (
              <p><strong>Cuidados:</strong> {produto.cuidados}</p>
            )}
          </div>
          <p className="modal-preco">R$ {produto.preco.toFixed(2).replace('.', ',')}</p>
          <button
            className="btn-adicionar-modal"
            onClick={() => {
              onAdicionarAoCarrinho(produto);
              onClose();
            }}
          >
            Adicionar ao Carrinho
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailModal;