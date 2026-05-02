import React from 'react';
import { motion } from 'framer-motion';

interface Project {
  title: string;
  role: string;
  problem: string;
  solution: string;
  technicalDecisions: string;
  impact: string;
  image: string;
  liveLink?: string;
  repoLink?: string;
  tags: string[];
}

const ProjectsSection = () => {
  const projects: Project[] = [
    {
      title: "Flyfast",
      role: "Lead Full Stack Developer",
      problem: "Pequenos empreendedores entre Luanda e Lisboa enfrentavam uma 'caixa preta' logística: sem rastreio confiável, custos imprevisíveis e burocracia alfandegária que inviabilizava o comércio transfronteiriço.",
      solution: "Uma arquitetura resiliente que unifica marketplace e logística. Implementei um motor de cálculo de tarifas dinâmico e um dashboard de rastreio granular que reduziu a ansiedade do cliente e aumentou a conversão em 35%.",
      technicalDecisions: "Escolhi Firebase para o Realtime Database devido à necessidade de atualizações de status de encomendas em milissegundos. O uso de TypeScript garantiu a integridade dos dados financeiros entre as moedas (KZ/EUR).",
      impact: "Viabilizou o comércio internacional para mais de 50 micro-empreendedores no primeiro mês, reduzindo o tempo de entrega médio em 4 dias.",
      image: "/project1/Home.png",
      liveLink: "https://www.flyfast-market.com",
      repoLink: "https://github.com/Elsonmauricio/FLYFAST",
      tags: ["React", "Node.js", "Firebase", "typescript", "Tailwind CSS", "React Router DOM 6"]
    },
    {
      title: "Solve Edu",
      role: "Lead Full Stack Developer",
      problem: "O distanciamento entre o ensino académico e as exigências do mercado. Estudantes careciam de portfólio prático, enquanto empresas tinham dificuldade em identificar talentos prontos para desafios reais.",
      solution: "Um ecossistema digital que conecta Estudantes, Empresas e Escolas. Através de desafios tecnológicos reais com recompensas financeiras, a plataforma permite que estudantes construam portfólio enquanto as escolas validam os trabalhos como Prova de Aptidão Profissional (PAP).",
      technicalDecisions: "Arquitetura Monorepo em 3 camadas (Three-Tier) com separação clara entre lógica e persistência. Implementei State Machines para o ciclo de vida dos desafios, autenticação via Auth0 (OAuth 2.0/OIDC) com JIT Provisioning e integração de pagamentos automatizados via PayPal Payouts SDK com confirmação assíncrona por Webhooks.",
      impact: "Criação de uma solução escalável que beneficia simultaneamente a formação profissional, o recrutamento especializado e a monitorização pedagógica oficial através de dashboards em tempo real.",
      image: "/solve-edu-screenshot.png", // Imagem representativa do projeto Solve Edu em funcionamento
      liveLink: "https://solve-edu.vercel.app/",
      repoLink: "https://github.com/Elsonmauricio/Solve-Edu",
      tags: ["React 18", "Node.js", "TypeScript", "Tailwind CSS", "Supabase", "Prisma ORM", "Auth0", "PayPal SDK", "PostgreSQL", "JWT", "API REST"]
    },
    // Adicione mais objetos aqui para mais projetos
  ];

  return (
    <section className="projects-section" id="projetos">
      <h2 data-aos="fade-down">Meus Projetos</h2>
      <div className="projects-container">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            className="project-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
          >
            <div className={project.liveLink ? "project-mockup-container" : "project-image-container"}>
              {project.liveLink ? (
                <div className="phone-mockup">
                  <div className="phone-screen">
                    <div className="phone-reflection"></div>
                    <iframe
                      src={project.liveLink}
                      title={project.title}
                      className="project-live-preview"
                      loading="lazy"
                      sandbox="allow-scripts allow-same-origin"
                    />
                  </div>
                </div>
              ) : (
                <img src={project.image} alt={project.title} className="project-image" />
              )}
            </div>
            <div className="project-info">
              <span className="project-role">{project.role}</span>
              <h3>{project.title}</h3>
              
              <div className="project-details">
                <h4>O Desafio</h4>
                <p>{project.problem}</p>
                
                <h4>A Solução</h4>
                <p>{project.solution}</p>
                
                <h4>Decisões Técnicas</h4>
                <p>{project.technicalDecisions}</p>

                <h4>Impacto</h4>
                <p>{project.impact}</p>
              </div>

              <div className="tags-container">
                {project.tags.map((tag, i) => (
                  <span key={i} className="tech-tag">{tag}</span>
                ))}
              </div>
              <div className="links-container">
                {project.liveLink && (
                  <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="project-link live">
                    Ver Online
                  </a>
                )}
                {project.repoLink && (
                  <a href={project.repoLink} target="_blank" rel="noopener noreferrer" className="project-link repo">
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;