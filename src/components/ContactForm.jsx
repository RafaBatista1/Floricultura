import React, { useState } from 'react';
import { supabase } from '../assets/supabaseClient';

function ContactForm({ onClose }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState(false);

  const handleFormClick = (e) => {
    e.stopPropagation();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErro('');
    setSucesso(false);

    // REGEXP
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      setErro('Por favor, insira um endereço de e-mail válido.');
      return;
    }

    const { data, error } = await supabase
      .from('mensagens')
      .insert([
        { nome: nome, email: email, mensagem: mensagem },
      ]);

    if (error) {
      setErro('Ocorreu um erro ao enviar sua mensagem. Tente novamente.');
      console.error('Erro do Supabase:', error);
    } else {
      setSucesso(true);
      setNome('');
      setEmail('');
      setMensagem('');
    }
  };

  return (
    <div className="overlay-formulario" onClick={onClose}>
      <section className="container-formulario-contato" onClick={handleFormClick}>
        <header className="formulario-header">
          <h2>Fale Conosco!</h2>
          <button onClick={onClose} className="btn-fechar-formulario">X</button>
        </header>
        <form onSubmit={handleSubmit} className="formulario-contato">
          <div className="grupo-formulario">
            <label htmlFor="name">Nome Completo:</label>
            <input
              type="text" id="name" name="name" required
              value={nome} onChange={(e) => setNome(e.target.value)}
            />
          </div>
          <div className="grupo-formulario">
            <label htmlFor="email">Seu E-mail:</label>
            <input
              type="email" id="email" name="email" required
              value={email} onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="grupo-formulario">
            <label htmlFor="message">Sua Mensagem:</label>
            <textarea
              id="message" name="message" required
              value={mensagem} onChange={(e) => setMensagem(e.target.value)}
            ></textarea>
          </div>

          {erro && <p className="mensagem-erro">{erro}</p>}
          {sucesso && <p className="mensagem-sucesso">Mensagem enviada com sucesso!</p>}

          <div className="grupo-formulario">
            <button type="submit">Enviar Mensagem</button>
          </div>
        </form>
        <div className="social-links">
          <p>Siga-nos nas redes sociais</p>
          <div className="icones-sociais">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactForm;