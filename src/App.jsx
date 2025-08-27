import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ShoppingCart from './components/ShoppingCart';
import CardItem from './components/CardItem';
import ContactForm from './components/ContactForm';
import ProductDetailModal from './components/ProductDetailModal';
import CheckoutModal from './components/CheckoutModal';
import { supabase } from './assets/supabaseClient';
import './index.css';
import { catalogoCompleto } from './data/itensLoja';

const carregarCarrinhoDoLocalStorage = () => {
  const carrinhoSalvo = localStorage.getItem('carrinho');
  return carrinhoSalvo ? JSON.parse(carrinhoSalvo) : [];
};


function App() {
  const [itensDoCarrinho, setItensDoCarrinho] = useState(carregarCarrinhoDoLocalStorage);
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);
  const [formularioAberto, setFormularioAberto] = useState(false);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [checkoutAberto, setCheckoutAberto] = useState(false);

  useEffect(() => {
    localStorage.setItem('carrinho', JSON.stringify(itensDoCarrinho));
  }, [itensDoCarrinho]);

  const handleAdicionarAoCarrinho = (produtoParaAdicionar) => {
    setItensDoCarrinho(itensAtuais => {
      const itemJaExiste = itensAtuais.find(item => item.id === produtoParaAdicionar.id);
      if (itemJaExiste) {
        return itensAtuais.map(item =>
          item.id === produtoParaAdicionar.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }
      return [...itensAtuais, { ...produtoParaAdicionar, quantidade: 1 }];
    });
  };

  const handleAumentarQuantidade = (idDoProduto) => {
    setItensDoCarrinho(itensAtuais =>
      itensAtuais.map(item =>
        item.id === idDoProduto ? { ...item, quantidade: item.quantidade + 1 } : item
      )
    );
  };

  const handleDiminuirQuantidade = (idDoProduto) => {
    setItensDoCarrinho(itensAtuais =>
      itensAtuais.map(item =>
        item.id === idDoProduto ? { ...item, quantidade: Math.max(item.quantidade - 1, 1) } : item
      )
    );
  };

  const handleRemoverDoCarrinho = (idDoProduto) => {
    setItensDoCarrinho(itensAtuais =>
      itensAtuais.filter(item => item.id !== idDoProduto)
    );
  };

  const handleFinalizarCompra = () => {
    if (itensDoCarrinho.length === 0) {
      alert("Seu carrinho está vazio!");
      return;
    }
    setCheckoutAberto(true);
    setCarrinhoAberto(false);
  };

  const handleFecharCheckout = () => setCheckoutAberto(false);

  const handleCompraFinalizadaComSucesso = () => {
    setItensDoCarrinho([]);
    setCheckoutAberto(false);
  };

  const handleAbrirCarrinho = () => setCarrinhoAberto(true);
  const handleFecharCarrinho = () => setCarrinhoAberto(false);
  const handleAbrirFormulario = () => setFormularioAberto(true);
  const handleFecharFormulario = () => setFormularioAberto(false);
  const handleVerDetalhes = (produto) => setProdutoSelecionado(produto);
  const handleFecharDetalhes = () => setProdutoSelecionado(null);

  const flores = catalogoCompleto.filter(produto => produto.categoria === 'Flores');
  const cestas = catalogoCompleto.filter(produto => produto.categoria === 'Cestas de Presente');
  const buques = catalogoCompleto.filter(produto => produto.categoria === 'Buquês');
  const totalDeItens = itensDoCarrinho.reduce((soma, item) => soma + item.quantidade, 0);
  const totalDoCarrinho = itensDoCarrinho.reduce((soma, item) => soma + (item.preco * item.quantidade), 0);
  return (
    <>
      <Header
        quantidadeItens={totalDeItens}
        onAbrirCarrinho={handleAbrirCarrinho}
        onAbrirFormulario={handleAbrirFormulario}
      />

      <ShoppingCart
        itensDoCarrinho={itensDoCarrinho}
        carrinhoAberto={carrinhoAberto}
        onFecharCarrinho={handleFecharCarrinho}
        onRemoverItem={handleRemoverDoCarrinho}
        onAumentarQuantidade={handleAumentarQuantidade}
        onDiminuirQuantidade={handleDiminuirQuantidade}
        onFinalizarCompra={handleFinalizarCompra}
      />

      <main>
        <div className="container">
          {/* Seção de Flores */}
          <section className="titulo-pagina">
            <h2>Nossas Flores</h2>
            <p>Descubra a beleza e a variedade das flores que selecionamos especialmente para você.</p>
          </section>
          <section className="lista-itens">
            {flores.map(produto => (
              <CardItem
                key={produto.id}
                produto={produto}
                onAdicionarAoCarrinho={handleAdicionarAoCarrinho}
                onVerDetalhes={handleVerDetalhes}
              />
            ))}
          </section>

          {/* Seção de Cestas */}
          <section id="cestas" className="titulo-pagina">
            <h2>Nossas Cestas de Presente</h2>
            <p>Opções variadas para surpreender em qualquer ocasião.</p>
          </section>
          <section className="lista-itens">
            {cestas.map(produto => (
              <CardItem
                key={produto.id}
                produto={produto}
                onAdicionarAoCarrinho={handleAdicionarAoCarrinho}
                onVerDetalhes={handleVerDetalhes}
              />
            ))}
          </section>

          {/* Seção de Buquês */}
          <section id="buques" className="titulo-pagina">
            <h2>Nossos Buquês</h2>
            <p>Arranjos cuidadosamente elaborados para emocionar.</p>
          </section>
          <section className="lista-itens">
            {buques.map(produto => (
              <CardItem
                key={produto.id}
                produto={produto}
                onAdicionarAoCarrinho={handleAdicionarAoCarrinho}
                onVerDetalhes={handleVerDetalhes}
              />
            ))}
          </section>
        </div>
      </main>

      <footer id="footer">
        <div className="container">
          <p>&copy; 2025 Floricultura Flor de Mandacaru. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* --- MODAIS (RENDERIZAÇÃO CONDICIONAL) --- */}
      {formularioAberto && <ContactForm onClose={handleFecharFormulario} />}
      {produtoSelecionado &&
        <ProductDetailModal
          produto={produtoSelecionado}
          onClose={handleFecharDetalhes}
          onAdicionarAoCarrinho={handleAdicionarAoCarrinho}
        />
      }

      {checkoutAberto &&
        <CheckoutModal
          itensDoCarrinho={itensDoCarrinho}
          total={totalDoCarrinho}
          onClose={handleFecharCheckout}
          onCompraFinalizada={handleCompraFinalizadaComSucesso}
        />
      }
    </>
  );
}

export default App;
