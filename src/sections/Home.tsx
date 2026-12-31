import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Home.css';
import { useLanguage } from '../i18n/LanguageContext.tsx';

function Home() {
  const { t } = useLanguage();

  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <section className="home" id="home">
      <div className="container">
        <div className="content">
          <svg viewBox="0 0 1500 500" data-aos="fade-down">
            <text x="50%" y="50%" textAnchor="middle">
              {t('home', 'title')}
            </text>
          </svg>
          <h1 data-aos="zoom-in-up">
            Fornecendo soluções de Full Stack personalizadas que <span>{t('home', 'highlight')}</span>
          </h1>
        </div>
      </div>
    </section>
  );
}

export default Home;
