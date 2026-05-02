import React from "react";

const AboutSection = () => {
  return (
    <section className="about-section" id="sobre">
      <div data-aos="zoom-out-right" data-aos-delay={300} className="about-left-column">
        <div className="about-header">
          <h2>Sobre Mim</h2>
          <p className="about-subtitle">Construindo bases sólidas para o futuro digital</p>
        </div>
        <div className="profile">
          <div className="image-box">
            <img src="./perfil.jpeg" alt="profile" />
          </div>
        </div>
      </div>

      <div className="about-content">
        <p>
          Chamo-me Elson Maurício — desenvolvedor fullstack em uma jornada profissional, com olhar atento à arquitetura e paixão por resolver problemas com código limpo. Natural de Luanda, trago a perseverança e a criatividade da minha terra para cada projeto que construo e cada desafio técnico que abraço.
          <br /><br />
          Acredito que grandes carreiras começam com projetos feitos com alma e dedicação. É essa mentalidade que aplico em cada repositório, cada deploy e cada linha de código — sempre com foco em aprender, construir e evoluir.
        </p>
        <div className="personal-info">
          <p>
            <strong>Nome:</strong> Elson Domingos Leitão Mauricio
          </p>
          <p>
            <strong>Localização:</strong> Castelo branco, Fundão
          </p>
          <p>
            <strong>Interesses:</strong> Tecnologia, Desenvolvimento,
            Aprendizado
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
