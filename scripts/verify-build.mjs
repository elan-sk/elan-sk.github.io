import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const dist = 'dist';
const html = readFileSync(join(dist, 'index.html'), 'utf8');
const results = [];
const check = (label, ok, detail = '') => results.push({ label, ok, detail });

const count = (pattern) => (html.match(pattern) ?? []).length;
const cards = html.match(/<article[^>]*class="[^"]*project-card[\s\S]*?<\/article>/g) ?? [];

check('Un solo h1', count(/<h1[\s>]/g) === 1, `h1: ${count(/<h1[\s>]/g)}`);
check('14 tarjetas de proyecto (10 recientes + 4 anteriores)', cards.length === 14, `tarjetas: ${cards.length}`);
check('Ninguna tarjeta tiene enlaces', cards.every((card) => !/<a[\s>]/.test(card)));
check('Cada tarjeta tiene imagen o fondo de marca', cards.every((card) => /<img[\s>]/.test(card) || /project-card__placeholder/.test(card)), `sin captura real: ${cards.filter((card) => !/<img[\s>]/.test(card)).length}`);
check('Todas las imágenes tienen alt', (html.match(/<img(?![^>]*\balt\b)[^>]*>/g) ?? []).length === 0);
check('Sin diplomas ni carpeta Estudios', !/Estudios\/|BACHILLERATO|PREGRADO|TECNICO SENA|ESP ING/i.test(html) && !existsSync(join(dist, 'images', 'Estudios')));
check('Sin teléfono, Facebook ni YouTube', !/313\s?583|facebook\.com|youtube\.com|youtu\.be|wa\.me/i.test(html));
check('Correo, LinkedIn y GitHub presentes', html.includes('mailto:elan-sk@hotmail.com') && html.includes('linkedin.com/in/') && html.includes('github.com/elan-sk'));
check('Etiqueta de código privado en 3 proyectos', count(/Código privado · demo a solicitud/g) === 3, `veces: ${count(/Código privado · demo a solicitud/g)}`);
check('Secciones en orden', ['id="inicio"', 'id="perfil"', 'id="experiencia"', 'id="proyectos"', 'id="estudios"', 'id="docencia-title"', 'id="contacto"'].every((id, i, all) => i === 0 || html.indexOf(all[i - 1]) < html.indexOf(id)));
check('Open Graph con imagen', /property="og:image" content="https:\/\/elan-sk\.github\.io\//.test(html));
check('Fuentes servidas desde el propio sitio', existsSync(join(dist, '_astro', 'fonts')) && readdirSync(join(dist, '_astro', 'fonts')).length > 0);

for (const folder of ['WPG', 'QuizColfondos', 'RETO1JS-RS', 'PDFestudios']) {
  let same = false;
  try {
    execFileSync('diff', ['-r', join('public', folder), join(dist, folder)]);
    same = existsSync(join(dist, folder, 'index.html'));
  } catch {
    same = false;
  }
  check(`Subpágina /${folder} idéntica`, same);
}

const listFiles = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? listFiles(path) : [path];
});
check('Sin archivos de diplomas en dist', !listFiles(dist).some((file) => /BACHILLERATO|PREGRADO|TECNICO SENA|ESP ING/i.test(file)));

let failed = 0;
for (const { label, ok, detail } of results) {
  if (!ok) failed += 1;
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${label}${detail ? ` (${detail})` : ''}`);
}
process.exit(failed ? 1 : 0);
