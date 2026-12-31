import React from "react";
import { useLanguage } from "../i18n/LanguageContext.tsx";

const AboutSection = () => {
  const { t } = useLanguage();

  return (
    <section className="about-section" id="sobre">
      <div data-aos="zoom-out-right" data-aos-delay={300} className="about-left-column">
        <div className="about-header">
          <h2>{t('about', 'title')}</h2>
          <p className="about-subtitle">{t('about', 'subtitle')}</p>
        </div>
        <div className="profile">
          <div className="image-box">
            <img src="./perfil.jpeg" alt="profile" />
          </div>
        </div>
      </div>

      <div className="about-content">
        <p dangerouslySetInnerHTML={{ __html: t('about', 'bio') }} />
        <div className="personal-info">
          <p>
            <strong>{t('about', 'name')}</strong> Elson Domingos Leitão Mauricio
          </p>
          <p>
            <strong>{t('about', 'location')}</strong> Castelo branco, Fundão
          </p>
          <p>
            <strong>{t('about', 'interests')}</strong> Tecnologia, Desenvolvimento,
            Aprendizado
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
