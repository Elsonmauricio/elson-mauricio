import React from 'react';

interface Experience {
    company: string;
    position: string;
    period: string;
    description: string;
    achievements: string[];
}

const Work: React.FC = () => {
    const experiences: Experience[] = [
        {
            company: "Flyfast Market",
            position: "Full Stack Developer",
            period: "2025 - Presente",
            description: "Responsável pela arquitetura e desenvolvimento da plataforma de logística internacional.",
            achievements: [
                "Redução de 40% no tempo de resposta do rastreamento de encomendas.",
                "Implementação de sistema de checkout resiliente com suporte a múltiplas moedas.",
                "Arquitetura modular permitindo a escalabilidade para novos mercados africanos."
            ]
        }
    ];

    return (
        <section className="work-section" id="experiencia">
            <h2 data-aos="fade-right">Trajetória Profissional</h2>
            <div className="work-container">
                {experiences.map((exp, index) => (
                    <div key={index} className="work-item" data-aos="fade-up">
                        <div className="work-header">
                            <h3>{exp.position} @ {exp.company}</h3>
                            <span>{exp.period}</span>
                        </div>
                        <p>{exp.description}</p>
                        <ul>
                            {exp.achievements.map((achievement, i) => (
                                <li key={i}>{achievement}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Work;