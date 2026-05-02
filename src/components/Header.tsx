import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="portfolio-header">
      <div className="logo-container">
        <p>EM.</p>
      </div>

      <button className="nav-toggle" onClick={toggleMenu} aria-label="Abrir menu">
        {isMenuOpen ? '✕' : '☰'}
      </button>

      <nav className={`main-nav ${isMenuOpen ? 'active' : ''}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#sobre" onClick={closeMenu}>Sobre</a>
        <a href="#projetos" onClick={closeMenu}>Projetos</a>
        <a href="#experiencia" onClick={closeMenu}>Experiência</a>
        <a href="#contato" onClick={closeMenu}>Contato</a>
      </nav>
    </header>
  );
};

export default Header;