# Historial 001

- 2026-12-08 — Fuentes: perfil (github-profile-review.md), página actual, hoja de vida .docx, certificados (solo institución y fecha). Biblioteca de Depura no consultada: proyecto personal, no de Depura.
- 2026-12-08 — Entrevista: 3 rondas + cambios (capturas sin enlaces, todos con captura, estudios sin diplomas, etiquetas con ícono y color).
- 2026-12-08 — Spec aprobada. Historial de git: limpiar diplomas después del rediseño (aprobado).
- 2026-12-08 — Plan aprobado. Prueba visual autorizada con Playwright sin ventana. Rama feat/astro-redesign.
- 2026-12-08 — T1: Astro 7.4.14, subpáginas a public/, borrados index.html, scss/, css/, fonts/, icomoon/, images/ (incluye images/Estudios). La foto images/hero.png local ya era distinta de la de GitHub (864×1168); se usó la local.
- 2026-12-08 — Reutilización: logos vectoriales de SOFTWARE/Logo-Elan-SK-Soft.svg y PrecioJusto/Logo-Elan-SK-Soft-corto.svg (los viejos logo.svg, github.svg y linkedin.svg eran JPEG incrustados en SVG; no servían). Limpieza con Python (npx svgo fue denegado).
- 2026-12-08 — T2-T6: datos, layout, componentes y scripts. Se quitaron años de proyectos y frases no verificables.
- 2026-12-08 — T7: capturas con Chromium sin ventana. Públicas: Negro 70, roboticachoco, calculadora clamp, biblioteca (pública). DDEV: Cafexport y LocalPartners (se detuvieron al terminar; antes figuraban «paused», ahora «stopped»). Local: PrecioJusto (vista Cotizaciones; nombres de prueba reemplazados en pantalla por datos de ejemplo), Impulso-SK (usuario demo del README; base detenida al terminar), Lens-SK (página test-notch). Pendientes: Palmaco/Palmarote/ESC (la red actual bloquea esos dominios) y ProjectManagerSK (la base local tiene proyectos reales de clientes).
- 2026-12-08 — T8: workflow deploy.yml para master (withastro/action@v6, deploy-pages@v5).
- 2026-12-08 — T9: astro check 0 errores; build OK; verify 17/17 OK; contraste AA 15/15 pares; prueba visual 320/375/800/1440 sin desborde, 1/2/3 columnas, menú ☰ abre/cierra, sin JS todo visible, movimiento reducido sin animación, 0 errores de consola.

## Validación RF por RF
| RF | Cómo | Resultado |
|---|---|---|
| RF-1 orden de secciones | verify «Secciones en orden» | ✅ |
| RF-2 inicio | lectura del build + captura | ✅ |
| RF-3 stack agrupado | captura | ✅ |
| RF-4 experiencia | captura | ✅ |
| RF-5 tarjetas recientes | verify (14 tarjetas) + captura | ✅ |
| RF-6 etiqueta privado | verify (3) | ✅ |
| RF-7 captura en cada proyecto | verify (sin captura real: 0) | ✅ |
| RF-8 anteriores sin enlaces | verify | ✅ |
| RF-9 estudios en texto | captura | ✅ |
| RF-10 docencia | captura | ✅ |
| RF-11 contacto | verify | ✅ |
| RF-12 estilo | captura | ✅ |
| RF-13 responsive | prueba visual 320/375/800/1440 | ✅ |
| RF-14 menú y desplazamiento | prueba (abre, cierra al elegir, llega a Proyectos) | ✅ |
| RF-15 animaciones de entrada | CSS: saludo 880 ms, foto 870 ms, secciones 600 ms | ✅ |
| RF-16 hover/foco tarjeta | Chrome: tarjeta sube 6 px e imagen 1.05 | ✅ |
| RF-17 movimiento reducido | prueba con reducedMotion | ✅ |
| RF-18 menú resalta sección | prueba (aria-current) | ✅ |
| RF-19 datos separados | estructura src/data + componentes | ✅ |
| RF-20 subpáginas idénticas | verify diff -r | ✅ |
| RF-21 publicación con Actions | workflow escrito | ⚠️ se prueba al publicar |
| RF-22 cursos | captura | ✅ |
| RF-23 sin diplomas | verify | ✅ |
| RF-24 etiquetas con ícono y color | captura; entrada 380 ms | ✅ |
- 2026-12-08 — Palmaco, Palmarote y ESC capturados desde el Chrome del usuario (su red sí los abre); aviso de datos ocultado solo en pantalla, sin aceptarlo. Composición anclada a la izquierda para conservar logos.
- 2026-12-08 — ProjectManagerSK: usuario y proyecto de ejemplo temporales («Tienda en línea · ejemplo») en la base local, captura de la pestaña Cronograma sin datos de clientes; luego se borraron ambos y se apagó el servidor.
- 2026-12-08 — Corrección: el hover de la tarjeta y del botón de correo no subía porque la animación de entrada fijaba transform; ahora usan la propiedad translate. Probado en Chrome.
