export type Lang = 'es' | 'en';

export const translations = {
  es: {
    cover: {
      badge: 'Portafolio de Evidencias',
      name: 'Christian Urbina',
      role: 'Cybersecurity Developer · Supply Chain Security & Automation (En la era de la IA)',
      tagline:
        'Seguridad aplicada en múltiples capas de la cadena de suministro de software, automatización e integración de IA como multiplicador técnico.',
      openBtn: 'Abrir portafolio',
      location: 'Ciudad de México, MX',
    },
    tabs: {
      cover: 'Portada',
      profile: 'Perfil',
      evidences: 'Evidencias',
      experience: 'Experiencia',
      credentials: 'Certificaciones',
      contact: 'Contacto',
    },
    profile: {
      title: 'Perfil & Enfoque',
      subtitle: 'Ingeniería en Seguridad · Matemáticas Aplicadas y Computación (UNAM)',
      summary: [
        'Soy Cybersecurity Developer enfocado en proteger las distintas capas de la cadena de suministro de software (Software Supply Chain Security), combinando automatización, análisis sistemático y desarrollo.',
        'Mi formación en Matemáticas Aplicadas y Computación en la UNAM (FES Acatlán) me da una base analítica sólida para abordar problemas complejos con rigor técnico.',
        'Opero bajo un enfoque de ingeniero aumentado por IA: integro herramientas de inteligencia artificial en mi flujo diario para acelerar el triaje de vulnerabilidades, automatizar remediaciones y construir soluciones más precisas y seguras.',
      ],
      pillarsTitle: 'Pilares de trabajo',
      pillars: [
        {
          title: 'Supply Chain Security',
          desc: 'Aseguramiento de dependencias, pipelines, artefactos y controles continuos a lo largo del ciclo de vida del software.',
        },
        {
          title: 'Automatización & Tooling',
          desc: 'Diseño de scripts, integraciones y flujos automatizados para reducir fricción operativa y falsos positivos.',
        },
        {
          title: 'IA como Multiplicador',
          desc: 'Uso práctico de IA para análisis de código, generación de reglas, documentación técnica y respuesta ágil.',
        },
      ],
    },
    evidences: {
      title: 'Portafolio de Evidencias',
      subtitle: 'Fichas técnicas anonimizadas y laboratorios (respetando acuerdos de confidencialidad)',
      allFilter: 'Todas',
      readMore: 'Abrir hoja',
      backToList: 'Volver al índice',
      contextLabel: 'Contexto / Reto',
      approachLabel: 'Enfoque & Herramientas',
      impactLabel: 'Impacto',
    },
    experience: {
      title: 'Experiencia Profesional',
      subtitle: 'Trayectoria en seguridad informática, automatización y desarrollo',
      items: [
        {
          company: 'Mercado Libre',
          role: 'Cybersecurity Developer',
          period: 'Jul 2025 – Presente',
          location: 'Área metropolitana de Ciudad de México',
          highlights: [
            'Desarrollo de soluciones y automatizaciones orientadas a la seguridad de la cadena de suministro de software.',
            'Integración de controles de seguridad escalables en entornos de alto volumen.',
          ],
        },
        {
          company: 'Grupo Smartekh | Ciberseguridad',
          role: 'Ingeniero de Seguridad & Automatización',
          period: 'Dic 2022 – Jun 2025',
          location: 'CDMX, México',
          highlights: [
            'Evolución desde Ingeniero Trainee hasta Ingeniero de Automatización y Seguridad.',
            'Implementación de flujos automatizados, análisis de vulnerabilidades (SAST/SCA) y soporte a operaciones de seguridad.',
          ],
        },
        {
          company: 'Ahorra Seguros',
          role: 'Becario de Seguridad Informática',
          period: 'Feb 2022 – Dic 2022',
          location: 'CDMX, México',
          highlights: [
            'Apoyo en tareas de seguridad informática, monitoreo y fortalecimiento de controles internos.',
          ],
        },
      ],
    },
    credentials: {
      title: 'Certificaciones y Educación',
      subtitle: 'Formación académica y credenciales técnicas',
      certsTitle: 'Certificaciones',
      eduTitle: 'Educación',
      certs: [
        { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services' },
        { name: 'Checkmarx One for Operations', issuer: 'Checkmarx' },
        { name: 'Bitdefender Certified Technical Specialist', issuer: 'Bitdefender' },
        { name: 'Diplomado Técnico en Redes', issuer: 'Formación Técnica' },
        { name: 'Cybersecurity Pathway', issuer: 'Especialización' },
      ],
      education: {
        degree: 'Licenciatura en Matemáticas Aplicadas y Computación',
        school: 'Facultad de Estudios Superiores Acatlán — UNAM',
        period: '2019 – 2022',
      },
    },
    contact: {
      title: 'Contacto',
      subtitle: 'Canales directos para conectar o colaborar',
      note: 'Si buscas un perfil de seguridad enfocado en Supply Chain, automatización y trabajo potenciado con IA, conversemos.',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      email: 'Correo electrónico',
    },
  },
  en: {
    cover: {
      badge: 'Evidence Portfolio',
      name: 'Christian Urbina',
      role: 'Cybersecurity Developer · Supply Chain Security & Automation (In the AI era)',
      tagline:
        'Securing multiple layers of the software supply chain through automation, engineering, and AI as a technical force multiplier.',
      openBtn: 'Open portfolio',
      location: 'Mexico City, MX',
    },
    tabs: {
      cover: 'Cover',
      profile: 'Profile',
      evidences: 'Evidences',
      experience: 'Experience',
      credentials: 'Credentials',
      contact: 'Contact',
    },
    profile: {
      title: 'Profile & Focus',
      subtitle: 'Security Engineering · Applied Mathematics & Computing (UNAM)',
      summary: [
        'I am a Cybersecurity Developer focused on protecting multiple layers of the software supply chain (Software Supply Chain Security), combining automation, systematic analysis, and software engineering.',
        'My background in Applied Mathematics and Computing at UNAM (FES Acatlán) provides a strong analytical foundation to tackle complex security challenges.',
        'I work as an AI-augmented engineer: integrating AI tools into my daily workflow to accelerate vulnerability triage, automate remediation, and build more accurate, resilient solutions.',
      ],
      pillarsTitle: 'Core Pillars',
      pillars: [
        {
          title: 'Supply Chain Security',
          desc: 'Securing dependencies, pipelines, artifacts, and continuous controls across the software lifecycle.',
        },
        {
          title: 'Automation & Tooling',
          desc: 'Building scripts, integrations, and automated workflows to reduce operational friction and false positives.',
        },
        {
          title: 'AI as a Force Multiplier',
          desc: 'Practical use of AI for code analysis, rule authoring, technical documentation, and rapid response.',
        },
      ],
    },
    evidences: {
      title: 'Evidence Portfolio',
      subtitle: 'Anonymized technical case studies & labs (respecting NDA/confidentiality)',
      allFilter: 'All',
      readMore: 'Open sheet',
      backToList: 'Back to index',
      contextLabel: 'Context / Challenge',
      approachLabel: 'Approach & Tooling',
      impactLabel: 'Impact',
    },
    experience: {
      title: 'Professional Experience',
      subtitle: 'Track record in cybersecurity, automation, and software engineering',
      items: [
        {
          company: 'Mercado Libre',
          role: 'Cybersecurity Developer',
          period: 'Jul 2025 – Present',
          location: 'Mexico City Metropolitan Area',
          highlights: [
            'Developing security solutions and automations focused on software supply chain protection.',
            'Integrating scalable security controls in high-volume engineering environments.',
          ],
        },
        {
          company: 'Grupo Smartekh | Ciberseguridad',
          role: 'Security & Automation Engineer',
          period: 'Dec 2022 – Jun 2025',
          location: 'Mexico City, Mexico',
          highlights: [
            'Progressed from Cybersecurity Trainee to Automation & Security Engineer.',
            'Built automated workflows, vulnerability analysis (SAST/SCA), and security operations tooling.',
          ],
        },
        {
          company: 'Ahorra Seguros',
          role: 'Information Security Intern',
          period: 'Feb 2022 – Dec 2022',
          location: 'Mexico City, Mexico',
          highlights: [
            'Supported information security operations, monitoring, and internal control hardening.',
          ],
        },
      ],
    },
    credentials: {
      title: 'Certifications & Education',
      subtitle: 'Academic background and technical credentials',
      certsTitle: 'Certifications',
      eduTitle: 'Education',
      certs: [
        { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services' },
        { name: 'Checkmarx One for Operations', issuer: 'Checkmarx' },
        { name: 'Bitdefender Certified Technical Specialist', issuer: 'Bitdefender' },
        { name: 'Technical Diploma in Networking', issuer: 'Technical Training' },
        { name: 'Cybersecurity Pathway', issuer: 'Specialization' },
      ],
      education: {
        degree: 'B.S. in Applied Mathematics and Computing',
        school: 'Facultad de Estudios Superiores Acatlán — UNAM',
        period: '2019 – 2022',
      },
    },
    contact: {
      title: 'Contact',
      subtitle: 'Direct channels to connect or collaborate',
      note: 'If you are looking for a security engineer focused on Supply Chain Security, automation, and AI-augmented workflows, let’s talk.',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      email: 'Email',
    },
  },
} as const;
