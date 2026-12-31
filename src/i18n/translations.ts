export type Language = 'pt' | 'en';

export interface Translations {
  header: {
    home: string;
    sobre: string;
    projetos: string;
    experiencia: string;
    contato: string;
    menu: string;
    close: string;
  };
  home: {
    title: string;
    highlight: string;
  };
  about: {
    title: string;
    subtitle: string;
    bio: string;
    name: string;
    location: string;
    interests: string;
  };
  skills: {
    title: string;
    specialties: string;
    skillName: Record<string, string>;
    useCase: Record<string, string>;
  };
  projects: {
    title: string;
    desafio: string;
    solucao: string;
    decisoes: string;
    impacto: string;
    verOnline: string;
    github: string;
  };
  certifications: {
    title: string;
  };
  contact: {
    title: string;
    subtitle: string;
    email: string;
  };
  footer: {
    copyright: string;
  };
  languageSwitcher: {
    pt: string;
    en: string;
  };
}

export const translations: Record<Language, Translations> = {
  pt: {
    header: {
      home: 'Home',
      sobre: 'Sobre',
      projetos: 'Projetos',
      experiencia: 'Experiência',
      contato: 'Contato',
      menu: 'Abrir menu',
      close: 'Fechar menu',
    },
    home: {
      title: 'Elson Mauricio',
      subtitle: 'Fornecendo soluções de Full Stack personalizadas que',
      highlight: 'se destacam',
    },
    about: {
      title: 'Sobre Mim',
      subtitle: 'Construindo bases sólidas para o futuro digital',
      bio: `Chamo-me Elson Maurício — desenvolvedor fullstack em uma jornada profissional, com olhar atento à arquitetura e paixão por resolver problemas com código limpo. Natural de Luanda, trago a perseverança e a criatividade da minha terra para cada projeto que construo e cada desafio técnico que abraço.<br/><br/>Acredito que grandes carreiras começam com projetos feitos com alma e dedicação. É essa mentalidade que aplico em cada repositório, cada deploy e cada linha de código — sempre com foco em aprender, construir e evoluir.`,
      name: 'Nome:',
      location: 'Localização:',
      interests: 'Interesses:',
      interestsList: 'Tecnologia, Desenvolvimento, Aprendizado',
    },
    skills: {
      title: 'Habilidades',
      specialties: 'Especialidades',
      skillName: {
        React: 'React',
        Java: 'Java',
        CSS: 'CSS',
        'C++': 'C++',
        HTML: 'HTML',
        Python: 'Python',
        Github: 'GitHub',
        AWS: 'AWS',
        Elixir: 'Elixir',
        Typescript: 'TypeScript',
        JavaScript: 'JavaScript',
        MySQL: 'MySQL',
        Firebase: 'Firebase',
        Supabase: 'Supabase',
        Node: 'Node.js',
        Express: 'Express',
        'Tailwind CSS': 'Tailwind CSS',
        Vite: 'Vite',
      },
      useCase: {
        Frontend: 'Frontend',
        Backend: 'Backend',
        'Estilização': 'Estilização',
        Sistemas: 'Sistemas',
        Estrutura: 'Estrutura',
        'Backend / Data': 'Backend / Data',
        'Controle de Versão': 'Controle de Versão',
        Cloud: 'Cloud',
        Linguagem: 'Linguagem',
        'Banco de Dados': 'Banco de Dados',
        'Cloud / Auth': 'Cloud / Auth',
        'Cloud / DB': 'Cloud / DB',
        Runtime: 'Runtime',
        'Build Tool': 'Build Tool',
      },
    },
    projects: {
      title: 'Meus Projetos',
      desafio: 'O Desafio',
      solucao: 'A Solução',
      decisoes: 'Decisões Técnicas',
      impacto: 'Impacto',
      verOnline: 'Ver Online',
      github: 'GitHub',
    },
  work: {
    title: 'Professional Trajectory',
  },
    contact: {
      title: 'Vamos dar vida à sua ideia juntos?',
      subtitle: 'Estou sempre aberto a novas oportunidades, colaborações e projetos criativos.',
      email: 'maelsonmauricio0@gmail.com',
    },
    footer: {
      copyright: 'Todos os direitos reservados.',
    },
    languageSwitcher: {
      pt: 'PT',
      en: 'EN',
    },
  },
  en: {
    header: {
      home: 'Home',
      sobre: 'About',
      projetos: 'Projects',
      experiencia: 'Experience',
      contato: 'Contact',
      menu: 'Open menu',
      close: 'Close menu',
    },
    home: {
      title: 'Elson Mauricio',
      subtitle: 'Providing customized Full Stack solutions that',
      highlight: 'stand out',
    },
    about: {
      title: 'About Me',
      subtitle: 'Building solid foundations for the digital future',
      bio: `My name is Elson Maurício — fullstack developer on a professional journey, with a keen eye for architecture and a passion for solving problems with clean code. Originally from Luanda, I bring the perseverance and creativity of my land to every project I build and every technical challenge I embrace.<br/><br/>I believe great careers start with projects made with soul and dedication. This is the mindset I apply to every repository, every deploy and every line of code — always focused on learning, building and evolving.`,
      name: 'Name:',
      location: 'Location:',
      interests: 'Interests:',
      interestsList: 'Technology, Development, Learning',
    },
    skills: {
      title: 'Skills',
      specialties: 'Specialties',
      skillName: {
        React: 'React',
        Java: 'Java',
        CSS: 'CSS',
        'C++': 'C++',
        HTML: 'HTML',
        Python: 'Python',
        Github: 'GitHub',
        AWS: 'AWS',
        Elixir: 'Elixir',
        Typescript: 'TypeScript',
        JavaScript: 'JavaScript',
        MySQL: 'MySQL',
        Firebase: 'Firebase',
        Supabase: 'Supabase',
        Node: 'Node.js',
        Express: 'Express',
        'Tailwind CSS': 'Tailwind CSS',
        Vite: 'Vite',
      },
      useCase: {
        Frontend: 'Frontend',
        Backend: 'Backend',
        'Estilização': 'Styling',
        Sistemas: 'Systems',
        Estrutura: 'Structure',
        'Backend / Data': 'Backend / Data',
        'Controle de Versão': 'Version Control',
        Cloud: 'Cloud',
        Linguagem: 'Language',
        'Banco de Dados': 'Database',
        'Cloud / Auth': 'Cloud / Auth',
        'Cloud / DB': 'Cloud / DB',
        Runtime: 'Runtime',
        'Build Tool': 'Build Tool',
      },
    },
    projects: {
      title: 'My Projects',
      desafio: 'The Challenge',
      solucao: 'The Solution',
      decisoes: 'Technical Decisions',
      impacto: 'Impact',
      verOnline: 'View Online',
      github: 'GitHub',
    },
  certifications: {
    title: 'Certifications',
    issuedIn: 'Issued on',
  },
    contact: {
      title: 'Let\'s bring your idea to life together?',
      subtitle: 'I am always open to new opportunities, collaborations and creative projects.',
      email: 'maelsonmauricio0@gmail.com',
    },
    footer: {
      copyright: 'All rights reserved.',
    },
    languageSwitcher: {
      pt: 'PT',
      en: 'EN',
    },
  },
};
