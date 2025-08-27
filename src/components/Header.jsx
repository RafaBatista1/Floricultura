import React from 'react';
import logoFlor from '../assets/img/logo-flor.png';

function Header({ quantidadeItens, onAbrirCarrinho, onAbrirFormulario }) {

  const handleScrollToSection = (event, sectionId) => {
    event.preventDefault();
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header>
      <div className="container">
        <div className="logo">
          <img src={logoFlor} alt="Flor" />
          <h1>Flor de Mandacaru</h1>
        </div>

        <nav>
          <ul>
            <li><a href="#">Início</a></li>
            <li><a href="#cestas" onClick={(e) => handleScrollToSection(e, 'cestas')}>Cestas</a></li>
            <li><a href="#buques" onClick={(e) => handleScrollToSection(e, 'buques')}>Monte seu buquê</a></li>
            <li>
              <a href="#" onClick={onAbrirFormulario}>Contato</a>
            </li>
          </ul>
        </nav>

        <div className="header-carrinho">
          <button id="btn-abrir-carrinho" onClick={onAbrirCarrinho}>
            <svg className="icone-carrinho" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M19 7h-3V6a4 4 0 0 0-8 0v1H5a1 1 0 0 0-1 1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8a1 1 0 0 0-1-1Zm-9-1a2 2 0 0 1 4 0v1h-4Z" />
            </svg>
            <span id="contador-carrinho">{quantidadeItens}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;