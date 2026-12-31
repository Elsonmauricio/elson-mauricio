import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.tsx';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="portfolio-header">
      <div className="logo-container">
        <p>EM.</p>
      </div>

      <button className="nav-toggle" onClick={toggleMenu} aria-label={t('header', 'menu')}>
        {isMenuOpen ? '✕' : '☰'}
      </button>

      <div className="language-switcher" onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}>
        {language === 'pt' ? t('languageSwitcher', 'en') : t('languageSwitcher', 'pt')}
      </div>

      <nav className={`main-nav ${isMenuOpen ? 'active' : ''}`}>
        <a href="#home" onClick={closeMenu}>{t('header', 'home')}</a>
        <a href="#sobre" onClick={closeMenu}>{t('header', 'sobre')}</a>
        <a href="#projetos" onClick={closeMenu}>{t('header', 'projetos')}</a>
        <a href="#experiencia" onClick={closeMenu}>{t('header', 'experiencia')}</a>
        <a href="#contato" onClick={closeMenu}>{t('header', 'contato')}</a>
      </nav>
    </header>
  );
};

export default Header;
