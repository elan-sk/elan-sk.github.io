export interface EducationItem {
  title: string;
  institution: string;
  year: string;
  note?: string;
  distinction?: string;
}

export const degrees: EducationItem[] = [
  { title: 'Especialista en Ingeniería de Software', institution: 'Universidad Autónoma de Manizales', year: '2021', distinction: 'Promedio 4,56 / 5,0' },
  { title: 'Ingeniero de Sistemas', institution: 'Universidad Cooperativa de Colombia', year: '2014' },
  { title: 'Técnico en mantenimiento y reparación de equipos de cómputo', institution: 'SENA', year: '2012' },
  { title: 'Bachiller técnico con profundización en informática', institution: 'Instituto Integrado Carrasquilla Industrial', year: '2009' },
];

export const courses: EducationItem[] = [
  { title: 'Curso de Tailwind desde Cero', institution: 'midudev', year: '2025' },
  { title: 'GSAP desde Cero', institution: 'midudev', year: '2025' },
  { title: 'Introducción al Desarrollo Backend', institution: 'Platzi', year: '2025' },
  { title: 'Bootcamp de React', institution: 'Globant University · Río Software', year: '2024' },
  { title: 'Scrum Fundamentals Certified', institution: 'SCRUMstudy', year: '2022' },
  { title: 'Desarrollo de Software Frontend', institution: 'Río Software · Escuela de Robótica del Chocó', year: '2022', note: '100 horas', distinction: 'Mención de honor' },
];

export const platziCourses = {
  institution: 'Platzi',
  titles: [
    'Git y GitHub',
    'HTML5 y CSS3',
    'CSS Grid Layout',
    'Diseño responsive',
    'Programación básica',
    'Estado en React',
    'Patrones de render y composición',
    'Máquinas de estado en React',
    'npm',
  ],
};
