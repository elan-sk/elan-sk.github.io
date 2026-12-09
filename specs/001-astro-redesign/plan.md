# Plan 001 — Rediseño de la página personal con Astro

Spec: `spec.md` (aprobada 2026-12-08). Rama: `feat/astro-redesign`.
Diagrama del cambio: [change-diagram.png](change-diagram.png).

## Inventario de impacto

| Consumidor | Estado |
|---|---|
| Página https://elan-sk.github.io/ | ✅ se reemplaza (RF-1…RF-19, RF-21-24) |
| Subpáginas /WPG, /QuizColfondos, /RETO1JS-RS, /PDFestudios | ✅ se mueven a `public/` sin cambios; ninguna usa archivos de la raíz (verificado con grep) (RF-20) |
| Configuración de GitHub Pages (hoy «legacy», rama master) | ✅ pasa a «GitHub Actions» solo al publicar, con aprobación (RF-21) |
| Hoja de vida (.docx) que enlaza a elan-sk.github.io | ✅ la URL raíz no cambia |
| Otros repos de elan-sk que enlacen la página | ➖ no aplica: la búsqueda de código en GitHub no encontró ninguno |
| Imágenes de diplomas `images/Estudios` | ✅ se borran (RF-23); historial de git aparte, después |
| `css/`, `scss/`, `estilo.min.css*`, `fonts/`, `icomoon/`, `grid para las cosas.png`, `images/Proyectos/imagecompressor.zip`, íconos de Facebook/YouTube | ✅ se borran: solo los usaba el `index.html` viejo |
| Buscadores y redes (vista previa al compartir) | ✅ título, descripción y Open Graph nuevos |

## Estructura

```
astro.config.mjs        site, fuentes (Fjalla One, Source Sans 3) con la API de fuentes
package.json            scripts dev, build, preview, check
.github/workflows/deploy.yml   withastro/action@v6 + deploy-pages@v5, en push a master
public/                 WPG/ QuizColfondos/ RETO1JS-RS/ PDFestudios/ favicon.ico
src/
  pages/index.astro     arma las secciones en orden (RF-1)
  layouts/BaseLayout.astro    head, SEO, Open Graph, <Font>, estilos globales, scripts
  styles/global.css     variables de color/espaciado, reset, utilidades de animación
  data/
    profile.ts          nombre, rol, ubicación, resumen, contacto (RF-2, RF-11)
    navigation.ts       enlaces del menú
    technologies.ts     catálogo: id, nombre, ícono (simple-icons), color (RF-3, RF-24)
    experience.ts       (RF-4)
    projects.ts         recientes + anteriores, con ids de tecnologías (RF-5…RF-8)
    education.ts        estudios + cursos (RF-9, RF-22)
    teaching.ts         (RF-10)
  components/
    SiteHeader.astro    logo, menú, botón ☰ (RF-13, RF-14, RF-18)
    HeroSection.astro   (RF-2, RF-15)
    AboutSection.astro  resumen + stack agrupado con TechTag (RF-3)
    ExperienceSection.astro   línea de tiempo (RF-4)
    ProjectsSection.astro     grilla + bloque «Anteriores» (RF-5, RF-8)
    ProjectCard.astro   captura, contexto, descripción, etiquetas, «Código privado» (RF-5…RF-7, RF-16)
    TechTag.astro       ícono + punto/borde de color (RF-24)
    EducationSection.astro    estudios y cursos en texto (RF-9, RF-22)
    TeachingSection.astro     (RF-10)
    ContactSection.astro      (RF-11)
    SiteFooter.astro
    SectionHeading.astro      título + subtítulo reutilizable
  scripts/
    navigation.ts       abrir/cerrar ☰, cerrar al elegir, resaltar sección visible (RF-14, RF-18)
    reveal.ts           IntersectionObserver que agrega la clase visible (RF-15, RF-24)
  assets/
    profile/hero.png    foto actual
    brand/logo.svg, logotype.png
    projects/*.png      capturas nuevas + las 4 viejas
    icons/linkedin.svg, github.svg, envelope.svg
```

## Qué se reutiliza
- Foto `hero.png`, `logo.svg`, `LOGOTIPO.png`, `favicon.ico` y las 4 capturas viejas de `images/Proyectos`.
- Íconos de LinkedIn, GitHub y correo de `images/` (simple-icons ya no incluye LinkedIn).
- Paleta y tipografías del `scss/estilo.scss` actual, pasadas a variables CSS.
- Script de captura de PrecioJusto (`scratch-shot2.mjs`, Playwright) como base del de capturas.
- Íconos y colores de marca de tecnologías: paquete `simple-icons` (trae el trazo SVG y el color oficial). Tecnologías sin ícono (Visual Basic) usan un punto de color.
- Desde cero: componentes, CSS y scripts de animación; no hay nada parecido en el repo.

## Lógica principal
- `technologies.ts` es la única fuente de nombre, ícono y color; proyectos y stack solo guardan ids → la misma tecnología se ve igual en todo el sitio (RF-24).
- Animaciones: el contenido es visible por defecto; `BaseLayout` agrega `js` a `<html>` al cargar y solo entonces el CSS oculta lo que se revela. `reveal.ts` marca `is-visible` al entrar en pantalla, con retardo escalonado por índice (`--stagger`). `@media (prefers-reduced-motion: reduce)` anula transiciones (RF-15, RF-17, casos límite sin JS).
- Tarjetas: `:hover` y `:focus-within` aplican elevación y zoom de la imagen (RF-16).
- Menú móvil: botón con `aria-expanded` y `aria-controls`; sin JS, el panel queda abierto como lista (RF-13, RF-14).
- Resaltado del menú: IntersectionObserver sobre las secciones, `aria-current` en el enlace (RF-18).
- Imágenes con `<Picture formats={['avif','webp']}>` y `sizes` por ancho (no funcional: optimizadas).
- CSS sin framework: un sitio de una página, con variables CSS y anidado nativo, no justifica Tailwind. Alternativa descartada: el core de Tailwind propio, porque suma dependencias y configuración para ~12 componentes.

## Capturas de proyectos (RF-7)
Script en el scratchpad con Playwright y su Chromium ya instalado (navegador sin ventana; no abre tu Chrome). Escritorio de 1440 × 900, solo la primera pantalla.

| Proyecto | Origen |
|---|---|
| Multisitio Palmaco · Palmarote · ESC | sitios públicos; montaje de las 3 capturas en una imagen |
| roboticachoco.co, Negro 70 | sitios públicos (en Negro 70 se pasa la verificación de edad) |
| Cafexport, LocalPartners, biblioteca de componentes | proyectos DDEV locales: `ddev start`, captura y `ddev stop` para dejarlos pausados como estaban |
| ProjectManagerSK | `npm run dev` local; se captura una vista con datos de ejemplo. Si la base local tiene datos reales de clientes, se crea un proyecto de demostración o te pregunto antes |
| Impulso-SK | docker compose de desarrollo, con datos de ejemplo |
| PrecioJusto | `npm run dev` (Vite) en el navegador |
| Core Tailwind + calculadora clamp | GitHub Pages de `calculadora-clamp-css` |
| Lens-SK | la toolbar activa sobre una página local |
| 4 anteriores | imágenes actuales de `images/Proyectos` |

Antes de usar cada captura la reviso: nada de datos de clientes, correos, teléfonos ni tokens. Si una no se puede sacar, te lo digo y no la invento.

## Publicación (RF-21)
Workflow en `.github/workflows/deploy.yml` para la rama `master` (la doc usa `main`). Al aprobar la publicación: merge a master, `gh api -X PUT repos/elan-sk/elan-sk.github.io/pages -f build_type=workflow` y comprobar que el deploy termine. Hasta entonces la página actual sigue en línea.

## Verificación
- `npm run check` (astro check) y `npm run build` sin errores.
- Script de chequeo sobre `dist/`: un solo `h1`; ningún `<a>` dentro de las tarjetas de proyecto; ninguna imagen de `Estudios`; no aparecen teléfono, Facebook ni YouTube; existen `dist/WPG/index.html` y las otras 3 subpáginas idénticas a las de master (`diff -r`); cada proyecto tiene imagen; todo `<img>` tiene `alt`.
- Contraste AA calculado con los colores de `global.css` (texto, etiquetas, botón).
- Prueba visual (móvil 375, tablet 800, escritorio 1440 y 320 px): con Playwright sin ventana sobre `npm run preview`, en una sola pasada; si prefieres verla tú, te dejo el link local.

---

# Cambio de alcance 2026-12-08 (RF-25 a RF-35)

Diagrama: [change-diagram-2.png](change-diagram-2.png)

## Inventario de impacto
| Consumidor | Estado |
|---|---|
| `ProjectCard` (grilla y compacta) | ✅ imagen como botón, botón de enlace, etiqueta corta (RF-6, 26, 27, 31) |
| `ProjectsSection` | ✅ monta una sola ventana de galería para toda la sección (RF-27) |
| `HeroSection`, `BaseLayout` (título, descripción, Open Graph) | ✅ toman el rol nuevo de `profile.ts` (RF-32) |
| `AboutSection` y grupos de stack | ✅ bloque «IA aplicada», Wagtail y Django (RF-32, 33) |
| `SiteHeader` (logo) | ✅ PNG 1x/2x/3x generado desde el mismo SVG (RF-34); el logo del pie es grande y no lo necesita, se revisa igual |
| `scripts/reveal.ts`, `navigation.ts` | ➖ no cambian: la ventana vive fuera de las secciones observadas |
| `verify-build.mjs` | ✅ 16 tarjetas, enlaces solo a la lista permitida, galerías de 3 a 6 en recientes, sin enlaces en privados (RF-25, 26, 27) |
| Subpáginas de `public/` | ➖ no se tocan |
| Hoja de vida (`~/Documentos/HOJA DE VIDA/cv.md`) | ✅ nueva, con los textos de `profile.ts` y la entrevista (RF-35) |

## Archivos
- `src/data/projects.ts`: campos `link?: { label, url }` y `gallery?: { image, title, text }[]`; Racafé y Crecer; textos de cada galería.
- `src/assets/projects/<id>/NN-<tema>.png`: capturas de la galería (la portada actual sigue siendo la primera).
- `src/components/ProjectGallery.astro` (nuevo): un `<dialog>` nativo con la estructura del carrusel. Cada tarjeta trae su contenido en un `<template>` con `<Picture>` optimizado, así no se descarga ninguna captura de la galería hasta abrirla.
- `src/scripts/gallery.ts` (nuevo): abre con el contenido del `<template>`, flechas, teclado (← → Esc), deslizar con el dedo (pointer events), «n / total», puntos; `showModal()` da el foco atrapado y Escape; al cerrar devuelve el foco a la tarjeta.
- `src/data/profile.ts`, `AboutSection.astro`, `technologies.ts`, `SiteHeader.astro`, `scripts/verify-build.mjs`.

## Reutilización
- Botones con las clases `.button` existentes; íconos con `Icon.astro` (se agregan flecha izquierda, cerrar y enlace externo).
- Capturas con las herramientas del scratchpad (`capture.mjs`, `compose.mjs`, `pmsk.mjs`) y el Chrome del usuario (autorizado para este pedido).
- Carrusel construido desde cero sobre `<dialog>`: no hay uno en el proyecto y una librería (Swiper) suma ~40 KB para un solo uso.

## Decisión técnica
- Galería en `<dialog>` con `<template>` por tarjeta. Alternativa descartada: una página por proyecto, porque pediste ventana emergente y saca a la persona del recorrido.
- Logo: PNG de 132 px (3x) con `getImage` desde el SVG y `srcset` 1x/2x/3x. Alternativa descartada: simplificar el vector, porque cambia la marca.

## Capturas de la galería
Con tu Chrome cuando el sitio es público o de pruebas, y con el navegador sin ventana cuando hace falta iniciar sesión en local. Apps privadas solo con datos de ejemplo (PMSK: proyecto y usuario temporales que se borran al terminar; Impulso-SK: usuario demo; PrecioJusto: nombres de ejemplo). Nada de datos de clientes, correos, teléfonos ni tokens.

## Verificación
`npm run check`, `npm run build`, `npm run verify` y una pasada en Chrome: abrir, pasar, cerrar con Escape, teclado y celular (375 px).
