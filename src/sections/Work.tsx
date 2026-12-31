import React from 'react';
import { useLanguage } from '../i18n/LanguageContext.tsx';

interface Experience {
    company: string;
    position: string;
    period: string;
    description: string;
    achievements: string[];
}

const Work: React.FC = () => {
    const { t, language } = useLanguage();

    const experiences: Experience[] = [
        {
            company: "Flyfast Market",
            position: "Full Stack Developer",
            period: language === 'pt' ? "2025 - Presente" : "2025 - Present",
            description: language === 'pt' 
                ? "Responsável pela arquitetura e desenvolvimento da plataforma de logística internacional."
                : "Responsible for the architecture and development of the international logistics platform.",
            achievements: language === 'pt' ? [
                "Redução de 40% no tempo de resposta do rastreamento de encomendas.",
                "Implementação de sistema de checkout resiliente com suporte a múltiplas moedas.",
                "Arquitetura modular permitindo a escalabilidade para novos mercados africanos."
            ] : [
                "40% reduction in shipment tracking response time.",
                "Implementation of a resilient checkout system with multi-currency support.",
                "Modular architecture enabling scalability to new African markets."
            ]
        }
    ];

    return (
        <section className="work-section" id="experiencia">
            <h2 data-aos="fade-right">{t('work', 'title')}</h2>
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
