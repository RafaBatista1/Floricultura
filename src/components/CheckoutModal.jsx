import React, { useState } from 'react';
import { supabase } from '../assets/supabaseClient';

function CheckoutModal({ itensDoCarrinho, total, onClose, onCompraFinalizada }) {

    const [nome, setNome] = useState('');
    const [telefone, setTelefone] = useState('');
    const [endereco, setEndereco] = useState('');
    const [formaPagamento, setFormaPagamento] = useState('Cartão de Crédito');
    const [erro, setErro] = useState('');

    const handleModalClick = (e) => e.stopPropagation();

    const handleSubmit = async (event) => {
        event.preventDefault();
        setErro('');

        const itensParaSalvar = itensDoCarrinho.map(item => ({
            nome: item.nome,
            quantidade: item.quantidade
        }));

        const { error } = await supabase
            .from('pedidos')
            .insert([{
                itens: itensParaSalvar,
                total: total,
                nome_cliente: nome,
                telefone: telefone,
                endereco: endereco,
                forma_pagamento: formaPagamento
            }]);

        if (error) {
            setErro('Ocorreu um erro ao registrar seu pedido. Tente novamente.');
            console.error('Erro do Supabase:', error);
        } else {
            alert('Compra finalizada com sucesso!');
            onCompraFinalizada();
        }
    };

    return (
        <div className="overlay-formulario" onClick={onClose}>
            <section className="container-formulario-contato" onClick={handleModalClick}>
                <header className="formulario-header">
                    <h2>Finalizar Pedido</h2>
                    <button onClick={onClose} className="btn-fechar-formulario">X</button>
                </header>

                <form onSubmit={handleSubmit} className="formulario-contato">
                    <div className="grupo-formulario">
                        <label htmlFor="nome-cliente">Nome Completo:</label>
                        <input type="text" id="nome-cliente" value={nome} onChange={e => setNome(e.target.value)} required />
                    </div>
                    <div className="grupo-formulario">
                        <label htmlFor="telefone">Telefone:</label>
                        <input type="tel" id="telefone" value={telefone} onChange={e => setTelefone(e.target.value)} required />
                    </div>
                    <div className="grupo-formulario">
                        <label htmlFor="endereco">Endereço de Entrega:</label>
                        <textarea id="endereco" value={endereco} onChange={e => setEndereco(e.target.value)} required></textarea>
                    </div>
                    <div className="grupo-formulario">
                        <label htmlFor="pagamento">Forma de Pagamento:</label>
                        <select id="pagamento" value={formaPagamento} onChange={e => setFormaPagamento(e.target.value)}>
                            <option>Cartão de Crédito</option>
                            <option>Cartão de Débito</option>
                            <option>Pix</option>
                        </select>
                    </div>

                    {erro && <p className="mensagem-erro">{erro}</p>}

                    <div className="grupo-formulario">
                        <button type="submit">Finalizar Compra e Pagar R$ {total.toFixed(2).replace('.', ',')}</button>
                    </div>
                </form>
            </section>
        </div>
    );
}

export default CheckoutModal;