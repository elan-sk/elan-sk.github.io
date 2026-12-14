# Especificación 001 — Rediseño de la página personal con Astro

Estado: aprobada (cambio de alcance del 2026-12-08 aprobado)

| | |
|---|---|
| Origen | Pedido por chat, 2026-12-08 |

## Pedido original
> «quiero que actualice la página, como es algo breve usemos astro para no complejizar, moderniza el diseño sin cambiar la esencia, modulariza para más fácil edición, actualiza la información que la página es antigua, agrega animaciones elegantes y bonitas, ya sabes más o menos mi marca personal ya sabes lo que quiero mostrar»

## Fuentes
- `~/Descargas/Otros/github-profile-review.md` (perfil y entrevista del 2026-12-06): experiencia, proyectos, stack, docencia y contacto.
- Página actual (`index.html`, `scss/`, `images/`): esencia visual (naranja #F2A444, rojo #BF2604, Fjalla One + Source Sans Pro, logo con corona, foto `hero.png`).
- Hoja de vida (`Documentos/HOJA DE VIDA/EXPORT/…docx`) y certificados de `CURSOS/` (solo se leyó institución y fecha): estudios y cursos.
- Búsqueda local de URLs: palmaco.com.co, palmarote.com.co, esc.com.co, negro70.depura-creatividad.com; roboticachoco.co sale de la entrevista.

## Contexto y objetivo
La página es de 2021-22 y la hoja de vida la enlaza. Tiene que respaldar la búsqueda de empleo en Colombia: en menos de un minuto, un reclutador debe ver quién es Elan, qué hace hoy, con qué tecnologías trabaja y cómo contactarlo.

## Usuarios
- Reclutador o líder técnico que llega desde la hoja de vida o LinkedIn.
- Elan, que edita el contenido.

## Historias de usuario
- HU-1. Como reclutador, quiero ver el rol actual, la experiencia y los proyectos recientes para decidir si llamo a Elan.
- HU-2. Como Elan, quiero editar textos, proyectos y experiencia en archivos de datos sin tocar el diseño.

## Requisitos funcionales (EARS)
Contenido
- RF-1: EL SISTEMA muestra, de arriba hacia abajo: cabecera con menú, Inicio, Sobre mí / Stack, Portafolio (recientes + «Anteriores»), Experiencia, Estudios, Docencia, Contacto y pie.
- RF-2: EL SISTEMA muestra en Inicio el nombre «Elan Francisco Perea Asprilla», el rol «Desarrollador web full stack», la ubicación «Quibdó, Colombia · trabajo remoto», la foto actual y un botón «Contactar» que lleva a Contacto.
- RF-3: EL SISTEMA muestra el stack agrupado (frontend, backend y datos, CMS, escritorio, herramientas e IA) con las tecnologías del perfil: Next.js, React, TypeScript, Astro, Tailwind CSS, Fastify, Prisma, MySQL/MariaDB, PostgreSQL, Drupal, WordPress, Tauri, Docker y desarrollo asistido por IA (Claude, agentes).
- RF-4: EL SISTEMA muestra la experiencia como línea de tiempo, de la más reciente a la más antigua, con empresa, cargo, fechas según los certificados y 1 o 2 líneas de logros: Depura Creatividad (nov 2021 – actual), Nova Transmedia (jun–jul 2023), Prosperidad Social (ene 2017 – nov 2021), Serviola / Logytech Mobile (ene 2014 – ene 2015), Universidad Cooperativa, práctica (mar–jul 2013), y Variedades Imperio A&A (ene 2011 – feb 2013).
- RF-5: EL SISTEMA muestra en Portafolio, como tarjetas con imagen, título, contexto (propio / Depura / proyecto social), descripción corta, etiquetas de stack y enlace cuando lo hay: ProjectManagerSK, Impulso-SK (en desarrollo), PrecioJusto, multisitio Drupal Palmaco · Palmarote · ESC, Cafexport y LocalPartners, roboticachoco.co, Negro 70 (Astro), Core Tailwind CSS, Lens-SK y la biblioteca de componentes e implementación de IA en Depura.
- RF-6: SI un proyecto es propio de Elan, ENTONCES EL SISTEMA muestra la etiqueta «Proyecto personal» y ningún enlace al repositorio. (modificado 2026-12-14: casi todo el código es privado, así que la etiqueta pasa a decir de quién es el proyecto; la Biblioteca también es personal y la lleva)
- ~~RF-7: SI un proyecto no tiene sitio público ni app que se pueda levantar (Cafexport, LocalPartners, biblioteca de componentes), ENTONCES EL SISTEMA muestra la tarjeta sin botón «Ver sitio» ni captura, con un fondo de marca en lugar de la imagen.~~ (retirado 2026-12-08: todos los proyectos llevan captura y los publicados, enlace; ver RF-26)
- RF-8: EL SISTEMA muestra los 4 proyectos viejos (Página Río Software, Bot de signos vitales, Ruta del Saber y EQUIPRES) en un bloque compacto «Anteriores», debajo de las tarjetas recientes, con sus enlaces actuales.
- RF-9: EL SISTEMA muestra los estudios solo como lista de texto (título, institución y año), sin imágenes ni documentos: Especialización en Ingeniería de Software, Universidad Autónoma de Manizales (2021); Ingeniería de Sistemas, Universidad Cooperativa de Colombia (2014); Técnico en mantenimiento y reparación de equipos de cómputo, SENA (2012); Bachiller técnico con profundización en informática, Instituto Integrado Carrasquilla Industrial (2009).
- RF-22: EL SISTEMA muestra, junto a los estudios, la lista de cursos y certificaciones, también solo en texto: Curso de Tailwind desde Cero, midudev (2025); GSAP desde Cero, midudev (2025); Introducción al Desarrollo Backend, Platzi (2025); Scrum Fundamentals Certified, SCRUMstudy (2022); Desarrollo de Software Frontend, Río Software – Escuela de Robótica del Chocó, 100 h, con mención de honor (2022); Curso de React, Globant (2019); y una línea agrupada de cursos de Platzi (Git y GitHub, HTML5 y CSS3, CSS Grid, diseño responsive, programación básica, estado en React, patrones de render y composición, máquinas de estado en React y npm).
- RF-23: EL SISTEMA no incluye en el sitio publicado ninguna imagen de diploma ni certificado: la carpeta `images/Estudios` se elimina del repositorio.
- RF-24: EL SISTEMA muestra en cada tarjeta de proyecto una etiqueta por tecnología usada; cada etiqueta lleva el ícono de la tecnología y su color de marca como acento suave (punto o borde) sobre fondo claro, con contraste AA en el texto; una misma tecnología se ve idéntica en todas las tarjetas y en la sección de stack, y CUANDO la tarjeta aparece en pantalla, sus etiquetas entran escalonadas (≤ 400 ms en total).
- RF-10: EL SISTEMA muestra la franja Docencia con 2 entradas: Corporación CTP, docente de informática (2020–2024), y ZASCA Jóvenes Quibdó, formador de programación web (2025).
- RF-11: EL SISTEMA muestra en Contacto el correo elan-sk@hotmail.com (enlace `mailto:`), LinkedIn y GitHub; no muestra teléfono, Facebook ni YouTube.

Diseño y comportamiento
- RF-12: EL SISTEMA usa fondo claro, naranja #F2A444 y rojo #BF2604 como acentos, Fjalla One en los títulos, Source Sans Pro en el texto y el logo actual en la cabecera.
- RF-13: MIENTRAS el ancho sea menor de 768 px, EL SISTEMA muestra el menú tras un botón ☰ que abre y cierra un panel, la foto encima del saludo y las tarjetas en 1 columna; entre 768 y 1023 px, en 2 columnas; desde 1024 px, el saludo y la foto lado a lado y las tarjetas en 3 columnas.
- RF-14: CUANDO se pulsa un enlace del menú, EL SISTEMA desplaza suavemente hasta la sección y, en móvil, cierra el panel.
- RF-15: CUANDO la página carga, EL SISTEMA anima la entrada del saludo y la foto (aparición con desplazamiento, ≤ 900 ms); CUANDO una sección entra en pantalla, la revela con una transición de ≤ 600 ms, escalonada en tarjetas y entradas.
- RF-16: CUANDO el puntero pasa sobre una tarjeta de proyecto, EL SISTEMA la eleva levemente y amplía su imagen; el foco con teclado produce el mismo efecto.
- RF-17: MIENTRAS el sistema operativo pida movimiento reducido, EL SISTEMA muestra todo sin animaciones.
- RF-18: EL SISTEMA resalta en el menú la sección visible.

Edición y publicación
- RF-19: EL SISTEMA toma textos, experiencia, proyectos, estudios, docencia, stack y contacto de archivos de datos separados del diseño, y cada sección es un componente aparte.
- RF-20: EL SISTEMA conserva las páginas /WPG, /QuizColfondos, /RETO1JS-RS y /PDFestudios en las mismas direcciones y sin cambios.
- RF-21: CUANDO se une la rama a master, EL SISTEMA se compila y publica solo en https://elan-sk.github.io/ con GitHub Actions.

- RF-25: EL SISTEMA muestra en Portafolio, después de ProjectManagerSK, las tarjetas «Sitio Racafé» (Depura Creatividad; Django, Wagtail, PostgreSQL, Tailwind CSS y Vite; sitio bilingüe con CMS) y «Crecer · landing de Racafé» (Depura Creatividad; Next.js, React, Prisma, MySQL, Tailwind CSS y GSAP; CMS propio por bloques «LaPanga»), con captura tomada de sus sitios de pruebas y sin enlace mientras su dirección sea temporal.
- RF-26: SI un proyecto tiene una dirección pública definitiva, ENTONCES EL SISTEMA muestra en su tarjeta un botón «Ver página» (o «Ver código» / «Ver video» según el destino) que abre en una pestaña nueva. Con dirección definitiva: Palmaco, Palmarote y ESC; roboticachoco.co; en «Anteriores», los repositorios y videos que tenía el sitio original. También Negro 70 (negro70.depura-creatividad.com). Racafé, Crecer, Cafexport y LocalPartners llevan su sitio de pruebas, con un rótulo corto que dice que es de prueba («Sitio de prueba», «Cafexport · prueba»). La biblioteca de Depura lleva «Ver blog público» (su parte pública), aunque su código es privado. Sin botón: los demás privados y Lens-SK.
- RF-27: CUANDO se hace clic (o Enter con el teclado) en la imagen de una tarjeta de la grilla principal, EL SISTEMA abre una ventana con un carrusel de 3 a 6 capturas del proyecto (ProjectManagerSK, hasta 9); cada captura lleva un título corto y un texto de 1 a 3 líneas que explica una función o cualidad real del proyecto, comprobada en su código o en el sitio.
- RF-28: EL SISTEMA destaca en el carrusel, como mínimo: ProjectManagerSK — cronograma, tablero, chat con IA, avisos por WhatsApp, conexión con agentes de IA y gestor de contraseñas; Impulso-SK — punto de venta, buscador, catálogo e inventario por lotes (la facturación electrónica todavía no está construida y no se muestra); Core Tailwind — reutilización de temas a partir de variables estandarizadas, organización y estandarización del diseño, con las guías de estilos de Racafé y Cafexport (la calculadora clamp() se retira por ser secundaria); y en el resto, las funciones que salgan de revisar cada proyecto.
- RF-29: MIENTRAS la ventana del carrusel está abierta, EL SISTEMA permite pasar de captura con flechas en pantalla, con las flechas del teclado y deslizando con el dedo; muestra la posición («2 / 5») y puntos; se cierra con ×, con Escape o tocando fuera; mantiene el foco dentro de la ventana y lo devuelve a la tarjeta al cerrar.
- RF-30: MIENTRAS el ancho sea de 1024 px o más, EL SISTEMA muestra en la ventana la captura grande a la izquierda y el texto a la derecha; con menos de 1024 px, la ventana ocupa toda la pantalla, con la captura arriba y el texto debajo.
- RF-31: CUANDO se hace clic en la imagen de una tarjeta de «Anteriores», EL SISTEMA muestra solo esa imagen en grande, en la misma ventana y sin carrusel.
- RF-32: EL SISTEMA presenta el perfil como «Desarrollador full stack · AI Engineer» en la etiqueta de Inicio, el título del sitio y la descripción para buscadores, y agrega en Sobre mí un bloque «IA aplicada» con lo hecho: desarrollo guiado por especificaciones con agentes, decenas de skills propias, servidores MCP, chat y conexión de agentes en ProjectManagerSK, conexión IA con un CMS (sin nombrar al cliente), Lens-SK y la implementación del desarrollo asistido por IA en Depura.
- RF-33: EL SISTEMA muestra Wagtail en el grupo «CMS» y Django en «Backend y datos» del stack, con su ícono y color oficial.
- RF-34: EL SISTEMA muestra el logo de la cabecera nítido, sin bordes dentados, en pantallas de densidad 1, 2 y 3.
- RF-35: Fuera del sitio: se redacta la hoja de vida (`cv.md`) con el mismo enfoque «Full stack · AI Engineer», con los datos ya acordados en la entrevista de búsqueda de empleo.

## Requisitos no funcionales
- Página estática sin JavaScript de terceros en el navegador; el JS propio se limita al menú, al resaltado del menú y a las animaciones.
- Imágenes optimizadas (formato moderno y tamaño según el ancho) y textos alternativos útiles.
- Contraste AA, foco visible, un solo `h1` y títulos en orden.
- Título y descripción para buscadores y redes (Open Graph) con la foto.
- Nombres de archivos y código en inglés; textos visibles en español.

## Casos límite
- Proyecto sin imagen, sin enlace o con descripción larga: la tarjeta mantiene su altura y su grilla.
- 320 px de ancho: nada se desborda en horizontal.
- Sin JavaScript: todo el contenido se ve (las animaciones no esconden nada) y el menú móvil sigue llegando a las secciones.

## Fuera de alcance
- Botón de descarga de la hoja de vida.
- Modo oscuro, varios idiomas o blog.
- Enlaces y capturas de Cafexport y LocalPartners (se agregan cuando Elan pase las direcciones).
- Cambiar las 4 subpáginas viejas.
- Borrar los diplomas del historial de git (decisión aparte; ver Dudas abiertas).

## Criterios de finalización
- Compila sin errores y se revisa en local en móvil, tablet y escritorio.
- Cada RF queda verificado en la tabla de validación.
- La página actual sigue en línea hasta que Elan apruebe la publicación.

## Decisiones tomadas en la entrevista
- Público → reclutadores (búsqueda de empleo en Colombia).
- Proyectos viejos → bloque compacto «Anteriores».
- Estilo → claro con naranja (modernizado, sin modo oscuro).
- Subpáginas viejas → se conservan tal cual.
- Contacto → correo, LinkedIn y GitHub (sin teléfono, Facebook ni YouTube).
- Imágenes → capturas automáticas con navegador sin ventana; las apps privadas se levantan en local con datos de ejemplo.
- Hoja de vida descargable → no.
- Docencia → franja breve antes de Contacto.
- Cafexport y LocalPartners → sin enlace por ahora.
- Repos privados → sin enlace, con etiqueta «Código privado · demo a solicitud».
- Publicación → rama aparte; se une a master y se cambia Pages a GitHub Actions solo con aprobación.
- Etiquetas de proyectos → una por tecnología, con ícono y color de marca sutil, iguales en todo el sitio (RF-24).
- Estudios → solo lista de texto; diplomas fuera del sitio; se agregan los cursos actuales.
- Móvil → ☰ + 1 columna; tablet 2; escritorio 3.

## Cambios
- 2026-12-09 — RF-27: la galería de ProjectManagerSK admite hasta 9 capturas (pedido del usuario: definición, vista de una tarea y pruebas y aceptación).
- 2026-12-08 — Nuevos RF-25 a RF-35; RF-6 modificado; RF-7 retirado. Pedido del usuario: enlaces en proyectos publicados, galería con explicación de funciones, Racafé y Crecer, énfasis en AI Engineer (página y hoja de vida), etiqueta privada más corta y logo nítido. Decisiones: solo direcciones definitivas llevan botón; carrusel en recientes y ampliación simple en «Anteriores»; texto al lado en escritorio y debajo en celular; la hoja de vida va en esta misma tarea.
- 2026-12-08 — RF-28: Impulso-SK sin facturación (no está construida). RF-27: la biblioteca de Depura abre una sola imagen (el resto de sus páginas pide iniciar sesión). Ajustes de la implementación, informados al usuario al cerrar.
- 2026-12-08 — RF-26: enlace a Negro 70 y a los sitios de prueba de Racafé, Crecer, Cafexport y LocalPartners, con rótulo de prueba (pedido del usuario).
- 2026-12-08 — RF-1: Portafolio pasa antes de Experiencia, también en el menú (recomendación aprobada por el usuario: los proyectos son la mejor carta de presentación).
- 2026-12-08 — RF-26 y RF-28: Core Tailwind sin calculadora (enlace y captura); la galería muestra guías de estilos de Racafé, Cafexport e Impulso-SK (pedido del usuario).
- 2026-12-08 — Biblioteca de Depura: segunda tarjeta, proyecto hermano de ProjectManagerSK, etiqueta «Código privado», enlace a su blog público y galería de 6 capturas (documentos, componentes, ficha, código, instructivo y MCP); retirada la excepción de una sola imagen en RF-27 (pedido del usuario).

## Dudas abiertas
Ninguna de la página. Aparte: las versiones de 2021-22 de los diplomas con la cédula visible siguen en el historial público del repositorio (antes del commit «borrado de cedula»); limpiarlas requiere reescribir el historial y se decide por separado.
