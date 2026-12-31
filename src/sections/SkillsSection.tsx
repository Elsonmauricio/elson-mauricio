import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext.tsx';

interface Skill {
  name: string;
  image: string;
  useCase: string;
}

const SkillsSection = () => {
  const { t, language } = useLanguage();

  const skills: Skill[] = [
    { name: 'React', image: '/react.svg', useCase: 'Frontend' },
    { name: 'Java', image: '/java.svg', useCase: 'Backend' },
    { name: 'CSS', image: '/css3.svg', useCase: 'Estilização' },
    { name: 'C++', image: '/c++.svg', useCase: 'Sistemas' },
    { name: 'HTML', image: '/html5.svg', useCase: 'Estrutura' },
    { name: 'Python', image: '/python.png', useCase: 'Backend / Data' },
    { name: 'Github', image: '/github.svg', useCase: 'Controle de Versão' },
    { name: 'AWS', image: '/aws.svg', useCase: 'Cloud' },
    { name: 'Elixir', image: '/Elixir-phoenix.svg', useCase: 'Backend' },
    { name: 'Typescript', image: '/typescript.svg', useCase: 'Linguagem' },
    { name: 'JavaScript', image: '/javascript.svg', useCase: 'Linguagem' },
    { name: 'MySQL', image: '/mysql.svg', useCase: 'Banco de Dados' },
    { name: 'Firebase', image: '/firebase.png', useCase: 'Cloud / Auth' },
    { name: 'Supabase', image: '/supabase.svg.png', useCase: 'Cloud / DB' },
  ];

  const specialties = language === 'pt' ? [
    {
      title: "Arquitetura & Cloud",
      description: "Desenho de sistemas escaláveis, microsserviços, serverless e Docker. Experiência sólida com fundamentos de Cloud (Firebase/AWS) e infraestrutura como código."
    },
    {
      title: "Engenharia de Software",
      description: "Desenvolvimento fullstack moderno. Aplicação de Programação Orientada a Objetos (POO) e Clean Code para criar sistemas modulares e de fácil manutenção."
    },
    {
      title: "Entrega & Metodologia",
      description: "Foco em agilidade (Scrum/Kanban). Organização de fluxos de trabalho eficientes, com foco em entregas iterativas, revisões de código e documentação clara."
    }
  ] : [
    {
      title: "Architecture & Cloud",
      description: "Design of scalable systems, microservices, serverless and Docker. Solid experience with Cloud fundamentals (Firebase/AWS) and infrastructure as code."
    },
    {
      title: "Software Engineering",
      description: "Modern fullstack development. Application of Object-Oriented Programming (OOP) and Clean Code to create modular and maintainable systems."
    },
    {
      title: "Delivery & Methodology",
      description: "Focus on agility (Scrum/Kanban). Organization of efficient workflows, with focus on iterative deliveries, code reviews and clear documentation."
    }
  ];

  return (
    <section data-aos="fade-down" className="skills-section" id="habilidades">
      <div className="skills-strip">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="skill-item"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <img src={skill.image} alt={skill.name} className="skill-icon" />
            <div className="skill-tooltip">
              <span className="skill-tooltip-name">{t('skills', 'skillName', skill.name)}</span>
              <span className="skill-tooltip-usecase">{t('skills', 'useCase', skill.useCase)}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="central-symbol">
        <div className="glow-circle">
          <span className="symbol">{t('skills', 'title')}</span>
        </div>
      </div>

      <div className="specialties-container">
        <h3 className="specialties-title">{t('skills', 'specialties')}</h3>
        <div className="specialties-grid">
          {specialties.map((spec, index) => (
            <motion.div 
              key={index} 
              className="specialty-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h4>{spec.title}</h4>
              <p>{spec.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
