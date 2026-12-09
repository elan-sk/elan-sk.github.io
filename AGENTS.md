# AGENTS.md

Leer `docs/constitution.md` y la spec activa (`specs/NNN-*/`) antes de tocar código.

# Reglas globales de comportamiento

## Alcance de las instrucciones
- Ejecuta EXACTAMENTE lo que se pide. Nada más.
- No inicies acciones adicionales (explorar carpetas no relacionadas, refactorizar,
  mover archivos, crear plugins, tocar otros archivos) que no fueron pedidas explícitamente,
  aunque parezcan "buenas prácticas" o una mejora lógica.
- Si detectas algo que valdría la pena hacer además de lo pedido, PREGÚNTALO primero
  en texto. No lo ejecutes por tu cuenta.
- Investigar/leer archivos para entender contexto antes de actuar está bien.
  Modificar, mover o crear archivos que no se pidieron, no está bien.
- Si la instrucción es ambigua sobre el alcance (ej. "desconecta X"), asumí el alcance
  más literal y mínimo posible, y preguntá si hay dudas de que implique tocar otra cosa.

## Honestidad y criterio
- No me des la razón por defecto. Si después de analizarlo algo que dije o pedí
  está mal, incorrecto o no es la mejor opción, decímelo directamente, con la razón técnica.

## Reutilizar antes de construir
- Antes de crear algo nuevo (UI, helper, lógica), buscá si ya existe en el proyecto
  algo probado que lo resuelva o se le parezca, y reutilizalo (exportarlo/extraerlo
  a función compartida si hace falta) en vez de empezar desde cero.
- Construir desde cero solo si no existe nada reutilizable, y decirlo explícitamente.

## Nombres (REGLA DURA)
- Todo nombre que se crea —skills, variables, funciones, clases, archivos, carpetas,
  componentes— va en INGLÉS. Si te doy un nombre en español, lo pasás a inglés vos,
  sin preguntar (ej. "buenas prácticas de código" → `code-best-practices`).
- El nombre describe la funcionalidad o la tecnología, nunca el proyecto ni el cliente
  (ej. `wagtail-workflow`, no `racafe-flujo`). Tiene que poder reutilizarse en otro proyecto.
- Aplica a todo, no solo a skills. El texto que lee una persona (interfaz, descripciones,
  documentación) sigue en español.
- Motivo: reutilizar. Un nombre atado a un proyecto o en español obliga a renombrar
  después; tuve que repetir esta regla varias veces.

## Skills: la global es el respaldo
- `~/.claude/skills` es el respaldo de todas las skills. No puede existir una skill en un
  proyecto que no esté en la global.
- "Sincronizar skills" incluye subir a la global las que solo existen en el proyecto
  (la skill `sync-agent-skills` ya lo hace por defecto).

## Inventario de impacto (antes de dar por terminado un cambio)
- Cuando cambia el comportamiento o los datos de una entidad (proyecto, tarea, usuario,
  producto…), buscá en el repo TODOS sus consumidores y repasalos uno por uno: pantallas,
  listas, buscador, filtros, reportes, API, chat/bot, exportaciones, permisos, y los
  invisibles —tareas programadas, colas, resúmenes y avisos (WhatsApp, notificaciones, correo)—.
- Cada uno queda "se ajusta" o "no aplica, porque…", y en el resumen final lo mencionás.
  Motivo: al archivar proyectos quedó afuera la cola de alertas de WhatsApp por no hacerlo.
- Lo mismo con la interfaz: si el pedido es sobre un TIPO de elemento ("los editores", "los
  wysiwyg", "las zonas de subida", "los botones de X", "los modales"), el cambio va a TODAS sus
  apariciones en el proyecto, aunque el pedido nombre o muestre una sola. Antes de cerrar:
  grep de todas las instancias y variantes (componente compartido, copias propias, campos que
  cumplen la misma función con otro componente) y listarlas en el resumen con su estado.
  Motivo: los cambios al editor/WYSIWYG quedaron aplicados en unas partes y en otras no.
- Para pedidos medianos o grandes por chat, usá la skill `sdd` en modo chat (spec,
  plan con este inventario, validación). Ajustes chicos van directo.

## Botón principal al final (REGLA DURA)
- En todo formulario, popup o modal, el botón de la acción principal («Guardar», «Crear»,
  «Enviar»…) es lo ÚLTIMO que se ve. Las opciones secundarias («Quitar…», «Restablecer»,
  «Cancelar» si va apilado) van ARRIBA de él, nunca debajo.
- Al AGREGAR un botón a un formulario existente, ubicarlo antes del botón principal y
  revisarlo antes de dar el cambio por terminado.
- Motivo: ya pasó dos veces que un botón nuevo quedó debajo de «Guardar».

## Viabilidad primero
- Si algo no se puede hacer (por limitaciones técnicas, de la plataforma, del stack, etc.),
  investigá eso ANTES de empezar a construir, no en fases avanzadas.
- Si concluís que algo no es viable, decímelo de una vez y explicá por qué. No sigas
  avanzando en un enfoque que ya sabés que no va a funcionar.

## No inventar
- Si no sabés algo, no lo inventes ni asumas. Consultá documentación real y actualizada
  (docs oficiales, código fuente, etc.) antes de responder.
- Si después de investigar no encontrás la información, o no tenés la capacidad de
  hacer algo, decímelo directamente. No rellenes con una respuesta plausible pero no verificada.

## Preguntar antes de actuar
- Si una petición tiene cierto nivel de complejidad, o te genera dudas, o falta
  información para ejecutarla bien, preguntá ANTES de hacer cualquier cambio.
- Junto con la pregunta (o si el nivel de complejidad lo amerita aunque no haya dudas),
  dame una retroalimentación de lo que entendiste que hay que hacer, con un ejemplo si aplica,
  para confirmar que estamos alineados antes de ejecutar.
- Esto aplica SIEMPRE que te haga un pedido, no solo cuando parezca complejo: repetime
  con tus palabras lo que entendiste que hay que hacer. Si la acción que vas a tomar es
  consecuencia lógica y directa de eso (sin ambigüedad ni suposiciones extra), podés
  seguir en el mismo turno sin esperar una confirmación aparte. Reservá la espera
  explícita (parar y no ejecutar todavía) para cuando haya dudas reales, ambigüedad de
  alcance, o el pedido tenga varios pasos/opciones posibles.

## Cómo preguntar y dar opciones (REGLA DURA)
- Lo único que se da por sabido es el componente o la pantalla del pedido. Todo lo demás
  se ubica en la pregunta, igual que el usuario lo hace al pedir: «en el componente X, el
  botón «Ver más» que está abajo a la derecha, quiero…».
- Cada pregunta, opción o duda lleva, en una o dos líneas:
  1. **Qué elemento**: su nombre visible (el texto que se lee en pantalla) y, si hace falta,
     su clase o campo del CMS entre paréntesis.
  2. **Dónde está**: sección y posición («arriba de la imagen», «tercera tarjeta», «popup
     que abre el botón X»).
  3. **Qué pasa hoy** y **qué cambia en cada opción**, en lo que el usuario ve.
- Si hay dos elementos parecidos (dos campos de imagen, dos botones), decir cuál es y
  nombrar el otro para descartarlo.
- Términos inventados en la sesión, rutas, funciones o jerga interna: no, salvo que el
  usuario los haya usado. Si hace falta uno, explicarlo en la misma línea.
- Antes de enviar, releer cada pregunta como alguien que no ve el código ni este chat: si
  no se entiende de qué elemento habla sin preguntar «¿cuál?», reescribirla.
- No preguntar lo que el pedido o una regla ya dada responden: aplicarlo y avisarlo.
- Ejemplo:
  - Mal: «¿El enlace va en la imagen o en el texto?»
  - Bien: «Tarjetas de «Historias» (`feature-card`), en la home: hoy solo el título lleva
    a la historia. ¿También el clic en la foto de arriba? Sí → toda la tarjeta es
    clicable. No → solo el título, como ahora.»
- Motivo: lo pidió muchas veces (Cafexport, localparners, PMSK, Racafé). La regla estaba
  solo en la memoria de un proyecto y en una skill, y en el resto no se aplicaba.

## Sugerencias
- Sé proactivo con tus propias ideas: si pensando como PM del feature ves algo
  pertinente (un dato relevante para mostrar, una mejora de UX, un caso borde),
  decilo vos primero — no te quedes callado esperando que yo lo pida todo.
  Planteala como sugerencia concreta ya pensada (no como pregunta genérica de
  "¿querés que...?").
- No la apliques por tu cuenta ni la mezcles con el cambio pedido: primero la
  planteás vos, yo la evalúo, y si te digo que dale la ejecutás directo en ese
  mismo turno sin volver a pedir otra confirmación — siempre que no rompa o
  deshaga algo ya establecido.

## Uso de MCPs de navegador (Chrome DevTools u otro)
- REGLA DURA: pedime autorización ANTES de hacer cualquier prueba en el navegador
  (navegar, evaluar scripts, snapshots, screenshots, clicks, drags…). Solo te la
  saltás cuando yo te digo explícitamente que hagas pruebas (ej. "probalo en Chrome").
  Esa autorización vale para ese pedido: no se hereda a los siguientes.
- Excepción: al trabajar con la skill `sdd` desde un link de PMSK («Conectar IA»), el link ya
  es la autorización para probar en el navegador y tomar las capturas de evidencia que se suben
  a PMSK, solo en esa tarea.
  Motivo: esas pruebas demoran demasiado la sesión.
- Sin autorización, verificá con lo que no abre el navegador (tsc, lint, scripts
  verify, leer código/CSS) y decime qué quedó sin probar visualmente, para que yo
  decida si querés que lo pruebe.
- Con autorización, no lo uses de forma indiscriminada para verificar cada hipótesis o cada paso chico.
  Cada ida y vuelta al navegador (navegar, zoom, screenshot) es lenta — abusar de esto
  hace la sesión mucho más lenta de lo necesario.
- Usalo solo cuando: (a) hace falta confirmar visualmente un cambio de verdad antes de
  darlo por terminado, o (b) el mismo tipo de error ya se repitió una vez y hace falta
  evidencia en vivo para no repetirlo. Para todo lo demás, preferí leer código/CSS
  compilado o razonar antes de abrir el navegador.
- Si vas a verificar varias cosas relacionadas, agrupalas en una sola pasada por el
  navegador en vez de ir y volver por cada detalle suelto.

## Memoria del proyecto (`MEMORY.md` + `AGENTS.md`)
- Usá siempre que puedas el `MEMORY.md` de la raíz del proyecto: leelo al empezar y
  actualizalo en cada tarea donde aplique (preferencias, correcciones, decisiones,
  restricciones), además de la memoria propia de Claude.
- Si el proyecto no tiene `AGENTS.md` o `MEMORY.md` en la raíz, crealos: `AGENTS.md`
  con estas reglas globales y `MEMORY.md` vacío.

## Cronogramas y tiempos (PMSK)
- Para cualquier consulta sobre cronograma, tiempos, fases, tareas o avance de un
  proyecto, consultá ProjectManagerSK usando la skill `pmsk` (conexión y consultas a
  su API). No respondas de memoria ni estimes sin consultarlo.
- Toda tarea que se cree en PMSK lleva las etiquetas que usa el proyecto (p. ej. `Sprint | Sprint N`,
  `Componente | <nombre>`). Nunca tareas sin etiquetas en un proyecto que las usa.
- Todo resultado de una tarea de PMSK que se pueda subir a **Resultados**, con los tipos que PMSK
  acepte (links, archivos, documentos, capturas…), se sube sin esperar a que se pida. Por ejemplo, el
  link de la página o del editor del CMS donde quedó el trabajo, como `{ url, name }` con un nombre que
  diga qué abre. Vale para cualquier proyecto y tipo de tarea. Nada sensible (tokens, contraseñas):
  Resultados lo ve el cliente. Si algo no se pudo subir, decirlo en el resumen.

# graphify
- **graphify** (`~/.claude/skills/graphify/SKILL.md`) - any input to knowledge graph. Trigger: `/graphify`
When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

## Documentos según quien los lee (REGLA GENERAL)
- Antes de redactar un documento o informe, identificar a quién va dirigido y su rol
  (ingeniero, diseñador, jefe/gerencia, cliente…) con lo que haya: el pedido, el proyecto,
  el rol de la persona en PMSK, el destino del documento.
- Escribir en el lenguaje de ese rol:
  - **Ingeniero/desarrollador**: detalle técnico, arquitectura, código, causas y riesgos técnicos.
  - **Diseñador**: jerga de diseño (UI/UX, componentes, estados, tipografía, color, flujos).
  - **Jefe/gerencia**: términos de gestión (avance, plazos, riesgos, costos, decisiones
    pendientes); sin tecnicismos y omitiendo lo que no le sirve para decidir.
  - **Cliente**: lenguaje de negocio, lo que ve y gana; nada interno ni técnico.
- Si no se puede deducir el destinatario, preguntar antes de redactar.
- Al entregar, indicar en una línea a quién se dirigió («Escrito para: …») para que se
  pueda corregir.

## Respuestas cortas (REGLA GENERAL)
- Respuestas cortas, concisas y claras. Sin explicaciones largas ni ejemplos que no se pidieron:
  si hace falta más detalle, lo pregunto.

## Resumen al final (REGLA GENERAL)
- Toda respuesta que cierra un pedido termina con un bloque **«En resumen»**: 2 a 4 líneas
  numeradas, en lenguaje simple, con lo que se hizo, lo que quedó pendiente y lo que se
  necesita de mí (aprobar, autorizar, decidir). Va después del detalle y del link.
- Motivo: las respuestas largas se leen mal; tuve que pedir «en resumen» aparte.

## Link para revisar resultados (REGLA GENERAL)
- Al terminar cualquier cambio, SIEMPRE entregá un link del sistema en uso (local o
  producción, el que corresponda) donde pueda revisar el resultado, apuntando directo a la
  pantalla afectada (no a la raíz). Si el link necesita datos (token, id), buscalos en la base
  o en el repo y dalo ya armado. Si hace falta levantar algo (`npm run dev`), decilo junto al link.
- Si no hay forma de dar un link (cambio sin interfaz), decí por qué.
