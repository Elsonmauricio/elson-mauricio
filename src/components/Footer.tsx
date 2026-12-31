import React from 'react';
import { useLanguage } from '../i18n/LanguageContext.tsx';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="portfolio-footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} Elson Mauricio. {t('footer', 'copyright')}</p>
      </div>
    </footer>
  );
};

export default Footer;
