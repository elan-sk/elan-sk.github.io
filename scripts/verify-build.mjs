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
const allowedLinks = [
  'https://palmaco.com.co', 'https://palmarote.com.co', 'https://esc.com.co', 'https://roboticachoco.co',
  'https://youtu.be/yMPJETCzQB0', 'https://github.com/elan-sk/RSreto1b',
  'https://www.youtube.com/watch?v=yRGf2ueneRo', 'https://github.com/Castel2/BotSignosVitales',
  'https://www.dropbox.com/s/kyqb7cla71z10jp/Presentaci%C3%B3n%20RUTA%20DEL%20SABER.pdf?dl=0', 'https://www.youtube.com/watch?v=Yo6BoXxQrGo',
  'https://racafe.2.24.88.123.sslip.io/es/', 'https://moccasin-cat-507535.hostingersite.com/',
  'https://silver-porpoise-137112.hostingersite.com/asi-trabajamos/', 'https://lavender-gull-353405.hostingersite.com/',
  'https://negro70.depura-creatividad.com/', 'https://biblioteca.depura-creatividad.com/',
];
const cardLinks = (card) => [...card.matchAll(/<a[^>]*href="([^"]+)"/g)].map((match) => match[1].replaceAll('&amp;', '&')).filter((url) => !url.startsWith('#'));
const slideCount = (card) => (card.match(/class="gallery-slide"/g) ?? []).length;
const personalCards = cards.filter((card) => card.includes('Proyecto personal'));
const recentCards = cards.slice(0, 13);
check('17 tarjetas de proyecto (13 recientes + 4 antiguos)', cards.length === 17, `tarjetas: ${cards.length}`);
check('Enlaces de tarjetas solo hacia direcciones aprobadas', cards.flatMap(cardLinks).every((url) => allowedLinks.includes(url)), cards.flatMap(cardLinks).filter((url) => !allowedLinks.includes(url)).join(' '));
check('Todos los enlaces aprobados aparecen', allowedLinks.every((url) => cards.flatMap(cardLinks).includes(url)));
check('Proyectos personales sin enlaces (salvo la parte pública de la biblioteca)', personalCards.every((card) => cardLinks(card).every((url) => url === 'https://biblioteca.depura-creatividad.com/')));
check('Enlaces de tarjetas abren en pestaña nueva con noopener', cards.every((card) => (card.match(/<a\s[^>]*>/g) ?? []).filter((tag) => !/data-project-link/.test(tag)).every((tag) => /target="_blank"/.test(tag) && /noopener/.test(tag))));
check('Galerías de 3 a 6 imágenes en los recientes (ProjectManagerSK hasta 9, Rino hasta 13)', recentCards.every((card) => slideCount(card) >= 3 && slideCount(card) <= (card.includes('data-project="Rino') ? 13 : card.includes('ProjectManagerSK') ? 9 : 6)), recentCards.map(slideCount).join(','));
check('Proyectos antiguos con una sola imagen ampliable', cards.slice(13).every((card) => slideCount(card) === 1));
const references = [...html.matchAll(/data-project-link="([^"]+)"/g)].map((match) => match[1]);
check('Las menciones de proyectos enlazan a una tarjeta que existe', references.length > 0 && references.every((id) => html.includes(`data-project-id="${id}"`)), `enlaces: ${references.length}`);
check('Sin enlaces de proyecto sin convertir', !/\]\(#[a-z0-9-]+\)/.test(html));
check('Cada tarjeta abre la ventana de imágenes', cards.every((card) => card.includes('data-gallery-open')));
check('Existe la ventana de galería', /<dialog[^>]*data-gallery/.test(html));
check('Cada tarjeta tiene imagen o fondo de marca', cards.every((card) => /<img[\s>]/.test(card) || /project-card__placeholder/.test(card)), `sin captura real: ${cards.filter((card) => !/<img[\s>]/.test(card)).length}`);
check('Todas las imágenes tienen alt', (html.match(/<img(?![^>]*\balt\b)[^>]*>/g) ?? []).length === 0);
check('Sin diplomas ni carpeta Estudios', !/Estudios\/|BACHILLERATO|PREGRADO|TECNICO SENA|ESP ING/i.test(html) && !existsSync(join(dist, 'images', 'Estudios')));
check('Sin teléfono, Facebook ni WhatsApp', !/313\s?583|facebook\.com|wa\.me/i.test(html));
check('Correo, LinkedIn y GitHub presentes', html.includes('mailto:elan-sk@hotmail.com') && html.includes('linkedin.com/in/') && html.includes('github.com/elan-sk'));
check('Etiqueta «Proyecto personal» en 6 proyectos', personalCards.length === 6, `tarjetas: ${personalCards.length}`);
check('Perfil AI Engineer en inicio, título y bloque IA aplicada', /<title>[^<]*AI Engineer/.test(html) && html.includes('id="ia-aplicada-title"') && count(/AI Engineer/g) >= 3);
check('Secciones en orden', ['id="inicio"', 'id="perfil"', 'id="proyectos"', 'id="experiencia"', 'id="estudios"', 'id="docencia-title"', 'id="contacto"'].every((id, i, all) => i === 0 || html.indexOf(all[i - 1]) < html.indexOf(id)));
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
