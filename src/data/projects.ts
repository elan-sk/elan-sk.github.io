import type { ImageMetadata } from 'astro';
import type { TechnologyId } from './technologies';

export interface Project {
  id: string;
  title: string;
  context: string;
  description: string;
  technologies: TechnologyId[];
  screenshot: string;
  screenshotAlt: string;
  privateCode?: boolean;
}

const screenshots = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/*.{png,jpg,webp}', { eager: true });

export const getScreenshot = (fileName: string): ImageMetadata | undefined =>
  screenshots[`../assets/projects/${fileName}`]?.default;

export const projects: Project[] = [
  {
    id: 'project-manager-sk',
    title: 'ProjectManagerSK',
    context: 'Proyecto propio · en producción',
    description: 'Gestor de proyectos con tablero Kanban, cronograma Gantt, QA por rondas, festivos, avisos por WhatsApp y una API para trabajar con agentes de IA.',
    technologies: ['nextjs', 'typescript', 'prisma', 'mariadb', 'docker', 'claude'],
    screenshot: 'project-manager-sk.png',
    screenshotAlt: 'Tablero de tareas de ProjectManagerSK',
    privateCode: true,
  },
  {
    id: 'impulso-sk',
    title: 'Impulso-SK',
    context: 'Proyecto propio · en desarrollo',
    description: 'Plataforma SaaS multiempresa para negocios: inventario, punto de venta, facturación electrónica DIAN y pagos.',
    technologies: ['react', 'vite', 'tailwind', 'fastify', 'prisma', 'postgresql', 'docker'],
    screenshot: 'impulso-sk.png',
    screenshotAlt: 'Panel de Impulso-SK',
    privateCode: true,
  },
  {
    id: 'precio-justo',
    title: 'PrecioJusto',
    context: 'Proyecto propio · app de escritorio',
    description: 'Aplicación de escritorio para calcular el precio de venta de los productos de un negocio a partir de sus costos.',
    technologies: ['tauri', 'react', 'typescript', 'sqlite', 'zod'],
    screenshot: 'precio-justo.png',
    screenshotAlt: 'Pantalla principal de PrecioJusto',
    privateCode: true,
  },
  {
    id: 'palm-multisite',
    title: 'Multisitio Palmaco · Palmarote · ESC',
    context: 'Depura Creatividad',
    description: 'Tres sitios corporativos en un solo multisitio Drupal: una estructura de contenidos compleja con un acabado sobrio y elegante.',
    technologies: ['drupal', 'php', 'javascript', 'css'],
    screenshot: 'palm-multisite.png',
    screenshotAlt: 'Páginas de inicio de Palmaco, Palmarote y ESC',
  },
  {
    id: 'cafexport-localpartners',
    title: 'Cafexport y LocalPartners',
    context: 'Depura Creatividad',
    description: 'Sitios WordPress recientes y los primeros en los que la IA se aplicó en serio a todo el proceso de desarrollo.',
    technologies: ['wordpress', 'php', 'javascript', 'claude'],
    screenshot: 'cafexport-localpartners.png',
    screenshotAlt: 'Páginas de inicio de Cafexport y LocalPartners',
  },
  {
    id: 'robotica-choco',
    title: 'Escuela de Robótica del Chocó',
    context: 'Depura Creatividad',
    description: 'Sitio institucional en Drupal, destacado por su diseño agradable y fácil de recorrer.',
    technologies: ['drupal', 'php', 'javascript', 'css'],
    screenshot: 'robotica-choco.png',
    screenshotAlt: 'Página de inicio de roboticachoco.co',
  },
  {
    id: 'negro-70',
    title: 'Negro 70',
    context: 'Proyecto social de Depura',
    description: 'Landing para una empresa chocoana de bebidas tradicionales a base de viche: historia, portafolio, video y verificación de edad.',
    technologies: ['astro', 'javascript', 'css'],
    screenshot: 'negro-70.png',
    screenshotAlt: 'Página de inicio de Negro 70',
  },
  {
    id: 'tailwind-core',
    title: 'Core Tailwind CSS y calculadora clamp()',
    context: 'Herramienta propia',
    description: 'Base de estilos sobre Tailwind v4 con colores semánticos, tamaños fluidos y contenedores, más una calculadora para generar valores clamp().',
    technologies: ['tailwind', 'css', 'javascript'],
    screenshot: 'tailwind-core.png',
    screenshotAlt: 'Calculadora de clamp() para CSS',
  },
  {
    id: 'lens-sk',
    title: 'Lens-SK',
    context: 'Herramienta propia',
    description: 'Barra flotante de depuración visual que conecta el navegador con la IA para inspeccionar elementos y pedir cambios sobre la página.',
    technologies: ['javascript', 'react', 'claude'],
    screenshot: 'lens-sk.png',
    screenshotAlt: 'Barra de Lens-SK sobre una página web',
  },
  {
    id: 'ai-component-library',
    title: 'Biblioteca de componentes e IA en Depura',
    context: 'Depura Creatividad',
    description: 'Biblioteca de componentes reutilizables y más de 70 skills propias de Claude Code para un flujo de desarrollo asistido por IA.',
    technologies: ['wordpress', 'php', 'claude'],
    screenshot: 'ai-component-library.png',
    screenshotAlt: 'Biblioteca de componentes de Depura Creatividad',
  },
];

export const legacyProjects: Project[] = [
  {
    id: 'personal-page-2021',
    title: 'Página web personal',
    context: 'Selección Río Software',
    description: 'Primera versión de este sitio, responsiva y con menú en JavaScript.',
    technologies: ['html', 'css', 'javascript'],
    screenshot: 'personal-page-2021.png',
    screenshotAlt: 'Primera versión de la página personal',
  },
  {
    id: 'vital-signs-bot',
    title: 'Bot de registro de signos vitales',
    context: 'Universidad Autónoma de Manizales',
    description: 'Bot de Telegram en Python para registrar y seguir los signos vitales de pacientes. Proyecto en equipo.',
    technologies: ['python', 'telegram'],
    screenshot: 'vital-signs-bot.png',
    screenshotAlt: 'Conversación con el bot de signos vitales',
  },
  {
    id: 'ruta-del-saber',
    title: 'Ruta del Saber',
    context: 'Prosperidad Social',
    description: 'Juego de preguntas y respuestas para capacitar a los equipos de trabajo.',
    technologies: ['visualbasic'],
    screenshot: 'ruta-del-saber.png',
    screenshotAlt: 'Pantalla del juego Ruta del Saber',
  },
  {
    id: 'equipres',
    title: 'EQUIPRES',
    context: 'Universidad Cooperativa de Colombia',
    description: 'Aplicación para administrar el préstamo de equipos de la sala de sistemas.',
    technologies: ['visualbasic'],
    screenshot: 'equipres.png',
    screenshotAlt: 'Pantalla de EQUIPRES',
  },
];
