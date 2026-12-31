import React from 'react';
import { useLanguage } from '../i18n/LanguageContext.tsx';

const ContactSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="contact-section" id="contato">
      <div className="contact-content">
        <h2 data-aos="fade-up">{t('contact', 'title')}</h2>
        <p data-aos="fade-up" data-aos-delay="100">
          {t('contact', 'subtitle')}
        </p>
        <a 
          href={`mailto:${t('contact', 'email')}`} 
          className="contact-email-link" 
          data-aos="fade-up" data-aos-delay="200"
        >
          {t('contact', 'email')}
        </a>
      </div>
    </section>
  );
};

export default ContactSection;
