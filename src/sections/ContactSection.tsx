import React from 'react';

const ContactSection: React.FC = () => {
  return (
    <section className="contact-section" id="contato">
      <div className="contact-content">
        <h2 data-aos="fade-up">Vamos dar vida à sua ideia juntos?</h2>
        <p data-aos="fade-up" data-aos-delay="100">
          Estou sempre aberto a novas oportunidades, colaborações e projetos criativos.
        </p>
        <a 
          href="mailto:maelsonmauricio0@gmail.com" 
          className="contact-email-link" 
          data-aos="fade-up" data-aos-delay="200"
        >
          maelsonmauricio0@gmail.com
        </a>
      </div>
    </section>
  );
};

export default ContactSection;