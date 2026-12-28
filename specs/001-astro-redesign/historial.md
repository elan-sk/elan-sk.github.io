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
- 2026-12-08 — Cambio de alcance RF-25 a RF-35 aprobado (spec y plan, diagrama change-diagram-2.png).
- 2026-12-08 — Capturas de galería: Impulso-SK (droguería de ejemplo del seed, local), PrecioJusto (navegador con SQLite emulado y una panadería ficticia), Cafexport y LocalPartners (DDEV local), Core Tailwind (páginas de estilos de Impulso y PrecioJusto + calculadora publicada), Lens-SK (manual de la skill). Servicios locales apagados al terminar.
- 2026-12-08 — T10–T16: projects.ts con Racafé, Crecer, enlaces aprobados, galerías (3 a 6 por proyecto reciente) y correcciones de Impulso y la biblioteca; verify-build con 25 comprobaciones en OK.
- 2026-12-08 — Logo: Astro 7 no rasteriza SVG por defecto; se generó logo-mark.png de 512 px y el encabezado usa PNG 1x/2x/3x (44/88/132 px).
- 2026-12-08 — Chrome: galería ProjectManagerSK abre en 1/6, flechas del teclado a 3/6, Esc cierra y el foco vuelve a la tarjeta; Anteriores sin navegación; celular 375 px a pantalla completa, deslizar pasa a 2/5. Correcciones: ventana con height fit-content (quedaba espacio vacío), sin margen de figure (la captura perdía 80 px en celular) y enlaces de tarjeta de 44 px de alto.
- 2026-12-08 — T17: ~/Documentos/HOJA DE VIDA/cv.md redactado con enfoque Full stack · AI Engineer.

| RF | Verificación | Resultado |
|---|---|---|
| RF-6 «Código privado» | verify (3 tarjetas) | ✅ |
| RF-25 Racafé y Crecer | verify 16 tarjetas; orden en projects.ts | ✅ |
| RF-26 enlaces | verify (lista permitida, todos presentes, privados sin enlace, pestaña nueva) | ✅ |
| RF-27 carrusel 3 a 6 | verify (6,6,5,5,5,4,6,5,6,5,6; biblioteca 1) + Chrome | ✅ |
| RF-28 funciones destacadas | lectura de projects.ts frente a capturas y código | ✅ |
| RF-29 flechas, teclado, dedo, cierre, foco | Chrome | ✅ |
| RF-30 escritorio y celular | Chrome 1920 px y marco de 375 px | ✅ |
| RF-31 Anteriores solo imagen | Chrome (navegación oculta) + verify | ✅ |
| RF-32 AI Engineer | verify (título, bloque, 3+ menciones) | ✅ |
| RF-33 Wagtail y Django | technologies.ts | ✅ |
| RF-34 logo nítido | srcset 1x/2x/3x en PNG | ⚠️ falta confirmación visual del usuario en su pantalla |
| RF-35 cv.md | archivo creado | ✅ |
- 2026-12-08 — Pedido del usuario: el chat de PMSK también genera informes y da consejos con la sección Aprendizajes (verificado en chontatec.ts y LearningsPanel.tsx); texto de la galería actualizado. Salto al hacer hover: el hover se activa desde el li de la grilla (la tarjeta al subir ya no pierde el puntero), sube 4 px y la captura escala 1.025 anclada arriba. Sin prueba visual (falta autorización de navegador para este pedido).
- 2026-12-08 — Pedido del usuario: enlaces de Negro 70 y de los sitios de prueba de Racafé, Crecer, Cafexport (silver-porpoise, logo Cafexport) y LocalPartners (lavender-gull, logo Local Partners); los cinco responden 200. RF-26 y verify actualizados.
- 2026-12-08 — Pedido del usuario (capturas): enlaces de tarjeta más cerca del borde inferior (margin-bottom -0.75rem) y apilados con 2 px entre sí; alto del enlace 28 px (cumple 24 px de WCAG 2.2 AA 2.5.8; ya no los 44 px de AAA).
- 2026-12-08 — Orden: Proyectos antes de Experiencia en página, menú y verify; fondos intercambiados (Proyectos tintado, Experiencia claro) para mantener la alternancia.
- 2026-12-08 — Pedido del usuario: se quitó el efecto hover (desplazamiento, borde y sombra) de las tarjetas de Trayectoria porque no son clicables. Revisados los demás hover: solo quedan en elementos clicables, salvo las etiquetas de tecnología, que cambian de color sin moverse.
- 2026-12-08 — Pedido del usuario: captura del carrusel de productores de Crecer (Descargas/Screenshot_20261208_223024.png, recortada a la ventana) agregada como 4.ª imagen; la galería de Crecer queda en 6.
- 2026-12-08 — Pedido del usuario: «festivos» suelto quitado de la tarjeta de ProjectManagerSK y del cv.md; en la galería se explica (el cronograma no cuenta fines de semana ni festivos).
- 2026-12-08 — Pedido del usuario: Core Tailwind sin calculadora; galería con guías de estilos de Racafé (sitio de pruebas /estilos/) y Cafexport (DDEV local /estilos/, apagado después) más la de Impulso-SK; textos sobre reutilización de temas, variables estandarizadas y organización del diseño. Se quitó la mención a PrecioJusto (su guía usa tokens propios). cv.md y verify actualizados.
- 2026-12-08 — Pedido del usuario: biblioteca con código privado, segunda tras PMSK (proyectos hermanos), enlace a la raíz (redirige al blog público) y 6 capturas tomadas en su Chrome con sesión iniciada (barra de administración oculta, sin credenciales en pantalla). verify: 4 privados, galerías 3-6 sin excepción.
- 2026-12-08 — Pedido del usuario: el subtítulo «Anteriores» pasa a «Proyectos antiguos».
- 2026-12-08 — Pedido del usuario: Visual Basic no tenía logo (Simple Icons no incluye logos de Microsoft); se agregó un monograma «VB» blanco sobre cuadro morado #68217A en la etiqueta.
- 2026-12-08 — Pedido del usuario: en «IA aplicada» (y en cv.md) la conexión IA se describe en general («un sitio en su CMS»), sin nombrar a Racafé.
- 2026-12-08 — Ajustes estéticos pedidos: encabezado (logo más cerca del texto, contorno de 4 a 3 px); insignia «Actual» más compacta y más aire con el título; «Mención de honor» en su propia línea como pastilla sutil; Platzi «entre otros»; botón de correo en contorno naranja con fondo translúcido (se rellena al pasar el puntero); pie oscuro centrado con logo de 300 px en variante para fondo oscuro (ELAN-SK naranja). Revisado con capturas sin ventana (Playwright).
- 2026-12-08 — Pedido del usuario: encabezado con fondo sólido (sin transparencia ni desenfoque); se esconde al bajar y aparece al subir; siempre visible arriba de la página, con el menú móvil abierto o con el foco del teclado dentro.
- 2026-12-08 — Encabezado: logo a 3 px del texto y texto centrado verticalmente con el ícono (diferencia medida 0.3 px). Contacto: sin desplazamiento ni sombra al pasar el puntero en el botón de correo (salto raro) ni en LinkedIn/GitHub; solo cambian de color.
- 2026-12-08 — Pedido del usuario: en Trayectoria (Depura) y en cv.md, primera tarea «Llevo los proyectos y dirijo el equipo de desarrollo, además de programar».
- 2026-12-08 — Pedido del usuario: promedio de la especialización (4,56 / 5,0, tomado del certificado de notas de la UAM) como pastilla destacada en Formación académica y en cv.md. No se sube ningún documento.
- 2026-12-08 — Texto de liderazgo en Depura reescrito (sitio y cv.md): «Lidero el equipo de desarrollo y la gestión de los proyectos, de la planeación a la entrega, sin dejar de programar.»
- 2026-12-08 — Pedido del usuario: todos los textos en tercera persona (sitio y cv.md): hero «Elan Francisco Perea Asprilla.», resumen, IA aplicada, Trayectoria (Lidera/Implementó/Creó), títulos «Construye para la web…», «También enseña», «herramientas que usa a diario», Contacto «¿Tiene un proyecto en mente?» + «Elan está abierto… Escríbale por correo o en LinkedIn.»; ubicación «disponible en remoto».
- 2026-12-08 — Pedido del usuario: Contacto y pie de página se ven como un solo bloque oscuro; el pie sigue aparte (fuera de main). El resplandor rojo se centra en la unión con medidas fijas (55vw × 36rem) y cada bloque pinta su mitad; sin línea divisoria.
- 2026-12-08 — Pedido del usuario («dale»): menos espacio entre los botones de Contacto y el logo del pie (Contacto abajo 3rem, pie arriba 1.5rem).
- 2026-12-08 — Pedido del usuario: animación de cierre en el pie al hacer scroll (reutiliza data-reveal): logo sube y pasa de desenfocado a nítido (1.4s), línea naranja fina se dibuja desde el centro (0.5s), texto aparece al final (0.9s). Sin movimiento con «reducir movimiento».
- 2026-12-08 — Contacto: sin el nombre en tercera persona; texto «Disponible para nuevas oportunidades como desarrollador full stack y AI Engineer. Escríbale por correo o en LinkedIn.»
- 2026-12-08 — Contacto: sin imperativo; «…Si lo desea, puede escribir por correo o contactar por LinkedIn.» (trato respetuoso, en forma de sugerencia).
- 2026-12-08 — Pedido del usuario: el Perfil (resumen e «IA aplicada») y el perfil de cv.md ya no nombran a Depura Creatividad, para no atarlo a una sola empresa. Depura sigue en Trayectoria y en los proyectos donde corresponde.
- 2026-12-08 — Pedido del usuario: la tarjeta de ProjectManagerSK (proyecto propio) ya no menciona a Depura.
- 2026-12-08 — Perfil, segundo párrafo: quitado «En sus proyectos propios»; ahora «Construye productos completos con TypeScript, Prisma y Docker…».
- 2026-12-08 — Pedido del usuario (opción «Encaje automático»): al bajar, cuando Contacto pasa el 60 % de la pantalla y el scroll se detiene, la página se desliza sola hasta el final (src/scripts/end-snap.ts). Al subir no actúa; no actúa con el menú móvil o la galería abiertos; con «reducir movimiento» salta sin animación.
- 2026-12-09 — Pedido del usuario: borde de las letras del encabezado de 3 a 2.25 px. ProjectManagerSK, diapositiva 4: capturas de WhatsApp del usuario (mensaje diario + avisos de prueba devuelta y tareas nuevas) unidas en una imagen, con los enlaces de PMSK desenfocados (incluían enlaces a archivos subidos); reemplaza la captura de la agenda.
- 2026-12-09 — ProjectManagerSK, diapositiva 4: reemplazada por las capturas de «Descargas/para subir» (mensaje diario, avisos con cliente tapado y creación de tarea por chat con encuesta), unidas en una imagen con el mismo tamaño de letra. Se desenfocó la imagen reenviada del chat de creación (mostraba nombres, dirección, teléfono y correo de terceros).
- 2026-12-09 — Pedido del usuario: zoom en las imágenes de la galería (estilo tienda en línea): un clic amplía 2.2× en el punto del clic, la imagen sigue al puntero (o al dedo) para ver detalles, otro clic vuelve al tamaño normal; cursor de lupa +/−; con zoom no se cambia de imagen al deslizar; se reinicia al cambiar de imagen o cerrar.
- 2026-12-09 — Zoom: al ampliar se cambia «sizes» para que el navegador cargue la versión más grande disponible (1600 px). Las capturas originales miden ~1440 px, por eso el detalle ampliado tiene ese límite; para más nitidez habría que retomarlas al doble de resolución.
- 2026-12-09 — PMSK, diapositiva 4: sin mención de la encuesta de confirmación; agrega que el asistente atiende por WhatsApp con texto, audios o imágenes.
- 2026-12-09 — PMSK, diapositiva 6: nueva captura de una contraseña abierta, tomada en la versión local de prueba con usuario y datos de ejemplo (creados y borrados en la sesión; servidor en puerto 3100 apagado). Texto: cifrado, quién tiene acceso e historial.
- 2026-12-09 — RF-27: ProjectManagerSK admite 7 imágenes (pedido del usuario, opción «Séptima imagen»). Nueva diapositiva 2 «Definición y avance»: captura del resumen de avance y los objetivos, tomada en la versión local con un proyecto de ejemplo con objetivos, requerimientos y roles (creado y borrado en la sesión).
- 2026-12-09 — PMSK, «Conectar IA»: aclara que es para el agente que cada desarrollador usa en su equipo (Claude Code, Codex…), con su propia cuenta, consultando los datos del proyecto.
- 2026-12-09 — PMSK, orden de la galería: Definición y avance, Cronograma, Tablero, Asistente con IA, WhatsApp, Conectar IA, Contraseñas (pedido del usuario). La portada de la tarjeta sigue siendo el tablero.
- 2026-12-09 — PMSK, «Cronograma»: menciona ruta crítica, holgura, cuellos de botella y dependencias en serie o en paralelo (verificado en el código de PMSK).
- 2026-12-09 — PMSK, nueva diapositiva 4 «Una tarea por dentro» (después del Tablero): imagen compuesta con datos y estado, insumos y resultados, conversaciones con el cliente y el equipo, una Prueba devuelta y una Aceptación con una característica devuelta; texto con los tipos de tarea. Tomada en la versión local con datos de ejemplo (dos usuarios, archivos de muestra), todo borrado al terminar. RF-27: ProjectManagerSK hasta 8 imágenes.
- 2026-12-09 — Pie de página: «Hecho con Astro» → «Todos los derechos reservados».
- 2026-12-09 — «Una tarea por dentro» se veía muy pequeña: dividida en dos imágenes de una columna (opción del usuario «2 imágenes»): «Una tarea por dentro» (datos, insumos y resultados, conversaciones) y «Pruebas y aceptación». RF-27: ProjectManagerSK hasta 9.
- 2026-12-09 — «Una tarea por dentro»: texto conceptual (responsables, fechas en días hábiles, avisos de vencimiento y retraso, pasos, dependencias, insumos/resultados, conversación con equipo y cliente), sin describir la imagen literalmente.
- 2026-12-09 — «Una tarea por dentro»: segundo párrafo con los cinco tipos de tarea y para qué sirve cada uno; los textos de la galería respetan saltos de párrafo.
- 2026-12-09 — Tipos de tarea en formato lista: nombre y enseguida para qué se usa.
- 2026-12-09 — Galería: los textos admiten negritas con **…**; nombres de los tipos de tarea en negrita.
- 2026-12-09 — Galería no circular (pedido del usuario): en la primera imagen «anterior» queda desactivada y en la última «siguiente»; teclado y deslizar no dan la vuelta.
- 2026-12-09 — Pedido del usuario: el encabezado es transparente mientras está sobre el banner naranja del inicio (texto oscuro y subrayado oscuro para contrastar con el naranja) y vuelve al fondo claro sólido con los colores actuales al pasarlo. El banner sube detrás del encabezado sin mover su contenido. Con el menú del celular abierto, siempre sólido.
- 2026-12-09 — Encabezado: transparente solo arriba del todo; en cuanto la página se mueve pasa a blanco (el texto del banner se leía mal debajo del encabezado transparente).
- 2026-12-09 — Tarjetas de proyecto: cursor de manito sobre la imagen; la lupa queda solo dentro de la galería, donde hay zoom.
- 2026-12-09 — Proyectos antiguos con año junto a la institución: página personal 2021 y bot de signos vitales 2021 (fechas de sus repositorios), EQUIPRES 2013 (práctica en la Cooperativa). Ruta del Saber sin año: falta el dato del usuario.
- 2026-12-09 — Ruta del Saber: 2020 (un año antes de salir de Prosperidad Social, indicado por el usuario).
- 2026-12-09 — Encabezado y menú del celular en blanco (--color-surface), distinto del fondo crema de la página.
- 2026-12-09 — Encabezado y menú del celular en un crema algo más oscuro que el fondo (--color-bg-deep #f2ebe2), en lugar de blanco.
- 2026-12-09 — Pedido del usuario: imán también hacia arriba. Al subir, si el scroll se detiene con un poco más de la mitad del banner del inicio a la vista (55 %), la página se desliza sola al tope. El imán del final y el de arriba comparten src/scripts/edge-snap.ts (antes end-snap.ts).
- 2026-12-09 — Encabezado: sigue transparente hasta que el scroll avanza 1,5 veces su altura (antes cambiaba al moverse 8 px).
- 2026-12-09 — Imán hacia arriba: actúa con la cuarta parte de abajo del banner a la vista (antes, con un poco más de la mitad).
- 2026-12-09 — Banner del inicio en celular y tableta (menos de 1024 px): texto, etiqueta, ubicación y botones centrados bajo la foto centrada. En escritorio sigue a la izquierda junto a la foto.
- 2026-12-09 — Texto de «Conectar IA» reescrito más claro, en dos párrafos (pedido del usuario).
- 2026-12-09 — Curso de Globant corregido según el certificado: «Bootcamp de React», Globant University · Río Software, oct–dic 2024 (antes decía 2019). Movido a su lugar por año en Formación y en cv.md.
- 2026-12-28 — Proyectos antiguos en celular (menos de 768 px): imagen arriba y datos abajo (pedido del usuario). Desde 768 px siguen lado a lado.
