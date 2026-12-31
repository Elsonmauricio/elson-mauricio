import React, { useEffect } from 'react';
import './main.css';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext.tsx';
import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import CertificationCard from './components/CertificationCard.tsx';
import AboutSection from './sections/AboutSection.tsx';
import Home from './sections/Home.tsx'
import SkillsSection from './sections/SkillsSection.tsx';
import AnimationWrapper from './components/AnimationWrapper.tsx';
import { certifications } from './data/Certifications.tsx';
import AOS from 'aos';
import 'aos/dist/aos.css'; 
import ProjectsSection from './sections/ProjectsSection.tsx';
import ContactSection from './sections/ContactSection.tsx';

function AppContent() {
  const { t } = useLanguage();

  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  return (
    <div className="App">
      <Header />
      
      <main className="portfolio-container">
        <AnimationWrapper delay={0.4}>
          <Home />
        </AnimationWrapper>

        <AnimationWrapper delay={0.4}>
          <AboutSection />
        </AnimationWrapper>

        <AnimationWrapper delay={0.3}>
          <SkillsSection />
        </AnimationWrapper>

        <AnimationWrapper delay={0.4}>
          <ProjectsSection />
        </AnimationWrapper>

        <AnimationWrapper delay={0.4}>
          <section id="certificacoes">
            <h2>{t('certifications', 'title')}</h2>
            <div className="certifications-grid">
              {certifications.map((certification) => (
                <CertificationCard 
                  key={certification.id}
                  certification={certification}
                />
              ))}
            </div>
          </section>
        </AnimationWrapper>
        
        <AnimationWrapper delay={0.4}>
          <ContactSection />
        </AnimationWrapper>

      </main>
      
      <Footer />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
