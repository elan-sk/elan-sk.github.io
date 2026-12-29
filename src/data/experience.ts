export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  highlights: string[];
  current?: boolean;
}

export const experience: ExperienceItem[] = [
  {
    company: 'Depura Creatividad SAS',
    role: 'Desarrollador web',
    period: 'Nov 2021 – Actualidad',
    location: 'Remoto desde Quibdó',
    current: true,
    highlights: [
      'Lidera el equipo de desarrollo y la gestión de los proyectos, de la planeación a la entrega, sin dejar de programar.',
      'Sitios y aplicaciones para clientes de la agencia en WordPress, Drupal, Next.js y Astro, como el multisitio Drupal de [Palmaco, Palmarote y ESC](#palm-multisite).',
      'Implementó el desarrollo asistido por IA en la empresa: [biblioteca de componentes](#ai-component-library), flujos con agentes y el gestor de proyectos [ProjectManagerSK](#project-manager-sk).',
      '[La Paguer](https://www.lapaguer.com/): empresa filial de Depura Creatividad, dedicada a la comunicación para el desarrollo y el impacto social en Quibdó.',
    ],
  },
  {
    company: 'Nova Transmedia SAS',
    role: 'Profesional en desarrollo de software',
    period: 'Jun 2023 – Jul 2023',
    highlights: ['Frontend del sitio de UNICEF en Drupal, con plantillas Twig.'],
  },
  {
    company: 'Prosperidad Social',
    role: 'Técnico administrativo',
    period: 'Ene 2017 – Nov 2021',
    highlights: [
      'Seguimiento a los programas Familias en Acción e Ingreso Solidario en el Chocó.',
      'Creó [«Ruta del Saber»](#ruta-del-saber), un juego de preguntas en Visual Basic para capacitar a los equipos.',
    ],
  },
  {
    company: 'Serviola SA · en misión en Logytech Mobile (CAV Claro)',
    role: 'Técnico en reparación junior',
    period: 'Ene 2014 – Ene 2015',
    highlights: ['Reparación y mantenimiento de equipos móviles.'],
  },
  {
    company: 'Universidad Cooperativa de Colombia',
    role: 'Asistente de coordinación de sistemas (práctica)',
    period: 'Mar 2013 – Jul 2013',
    highlights: ['Administración de la sala de sistemas y desarrollo de EQUIPRES para el préstamo de equipos.'],
  },
  {
    company: 'Variedades Imperio A&A',
    role: 'Administrador de sala de cómputo',
    period: 'Ene 2011 – Feb 2013',
    highlights: ['Mantenimiento preventivo de equipos y administración de la sala de internet.'],
  },
];
