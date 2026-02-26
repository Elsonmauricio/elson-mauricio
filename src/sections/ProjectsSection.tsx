import React from 'react';
import { motion } from 'framer-motion';
import './ProjectsSection.css';

interface Project {
  title: string;
  description: string;
  image: string;
  liveLink?: string;
  repoLink?: string;
  tags: string[];
}

const ProjectsSection = () => {
  // Substitua os dados abaixo pelos seus projetos reais
  const projects: Project[] = [
    {
      title: "Flyfast",
      description: "Plataforma de e-commerce e logística desenvolvida para facilitar o comércio entre Luanda e Lisboa. O site oferece uma loja online integrada, rastreamento de encomendas em tempo real e visualização de rotas e tarifas de envio. O design prioriza simplicidade, velocidade e usabilidade, conectando clientes e fornecedores de forma rápida e eficiente.  Principais destaques: Marketplace responsivo e otimizado, Sistema de rastreio e gestão de envios, Integração de rotas internacionais e Experiência de usuário intuitiva",
      image: "/project1/Home.png",
      liveLink: "https://www.flyfast-market.com",
      repoLink: "https://github.com/Elsonmauricio/FLYFAST",
      tags: ["React", "Node.js", "Firebase", "typescript", "Tailwind CSS", "React Router DOM 6"]
    },
    // {
    //   title: "Nome do Projeto 2",
    //   description: "Descrição do segundo projeto. Destaque o uso de tecnologias específicas ou desafios técnicos superados.",
    //   image: "https://via.placeholder.com/400x250",
    //   liveLink: "https://seusite2.com",
    //   repoLink: "https://github.com/seuusuario/projeto2",
    //   tags: ["TypeScript", "CSS", "API"]
    // },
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
            <div className="project-image-container">
              <img src={project.image} alt={project.title} className="project-image" />
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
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