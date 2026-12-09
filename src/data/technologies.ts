import {
  siNextdotjs, siReact, siTypescript, siJavascript, siAstro, siTailwindcss, siCss, siHtml5,
  siVite, siFastify, siNodedotjs, siPrisma, siMysql, siMariadb, siPostgresql, siSqlite,
  siDrupal, siWordpress, siPhp, siTauri, siDocker, siClaude, siGit, siPython, siTelegram,
  siZod, siGsap, siWagtail, siDjango,
} from 'simple-icons';

export interface Technology {
  name: string;
  color: string;
  path?: string;
  monogram?: string;
}

const fromIcon = (icon: { title: string; hex: string; path: string }): Technology => ({
  name: icon.title,
  color: `#${icon.hex}`,
  path: icon.path,
});

export const technologies = {
  nextjs: fromIcon(siNextdotjs),
  react: fromIcon(siReact),
  typescript: fromIcon(siTypescript),
  javascript: fromIcon(siJavascript),
  astro: fromIcon(siAstro),
  tailwind: fromIcon(siTailwindcss),
  css: fromIcon(siCss),
  html: fromIcon(siHtml5),
  vite: fromIcon(siVite),
  fastify: fromIcon(siFastify),
  node: fromIcon(siNodedotjs),
  prisma: fromIcon(siPrisma),
  mysql: fromIcon(siMysql),
  mariadb: fromIcon(siMariadb),
  postgresql: fromIcon(siPostgresql),
  sqlite: fromIcon(siSqlite),
  drupal: fromIcon(siDrupal),
  wordpress: fromIcon(siWordpress),
  php: fromIcon(siPhp),
  tauri: fromIcon(siTauri),
  docker: fromIcon(siDocker),
  claude: { ...fromIcon(siClaude), name: 'IA · Claude' },
  git: fromIcon(siGit),
  python: fromIcon(siPython),
  telegram: fromIcon(siTelegram),
  zod: fromIcon(siZod),
  gsap: fromIcon(siGsap),
  wagtail: fromIcon(siWagtail),
  django: fromIcon(siDjango),
  visualbasic: { name: 'Visual Basic', color: '#68217A', monogram: 'VB' },
} satisfies Record<string, Technology>;

export type TechnologyId = keyof typeof technologies;

export const stackGroups: { title: string; items: TechnologyId[] }[] = [
  { title: 'Frontend', items: ['react', 'nextjs', 'astro', 'typescript', 'javascript', 'tailwind', 'html', 'css', 'gsap'] },
  { title: 'Backend y datos', items: ['node', 'fastify', 'django', 'prisma', 'mysql', 'mariadb', 'postgresql', 'sqlite', 'php'] },
  { title: 'CMS', items: ['wordpress', 'drupal', 'wagtail'] },
  { title: 'Escritorio', items: ['tauri'] },
  { title: 'Herramientas e IA', items: ['docker', 'git', 'vite', 'claude'] },
];
