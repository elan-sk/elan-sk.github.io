# Constitución del proyecto

Principios innegociables de la página personal (aprobados 2026-12-08).

1. Sitio estático con Astro: sin servidor ni frameworks de interfaz en el navegador; el JS propio se limita al menú, al resaltado del menú y a las animaciones.
2. El contenido vive en `src/data/`, cada sección es un componente en `src/components/` y los componentes no tienen textos fijos.
3. Nombres de archivos, carpetas y código en inglés; textos visibles en español.
4. Cero comentarios en el código: las decisiones van a `docs/` y `specs/`.
5. Se verifica con `npm run check` (astro check) y `npm run build` sin errores antes de entregar.
6. Las subpáginas viejas de `public/` (WPG, QuizColfondos, RETO1JS-RS, PDFestudios) no se tocan.
7. Accesibilidad mínima: contraste AA, foco visible, un solo `h1` y respeto a `prefers-reduced-motion`.
8. Nada sensible en el sitio (documentos, diplomas, cédula, teléfono) y nada se publica en `master` sin aprobación de Elan.
