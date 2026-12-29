import type { ImageMetadata } from 'astro';
import type { TechnologyId } from './technologies';

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'page' | 'code' | 'video';
}

export interface GallerySlide {
  image: string;
  animation?: string;
  title: string;
  text: string;
}

export interface Project {
  id: string;
  title: string;
  context: string;
  year?: string;
  description: string;
  technologies: TechnologyId[];
  screenshot: string;
  screenshotAlt: string;
  personal?: boolean;
  links?: ProjectLink[];
  gallery?: GallerySlide[];
}

const screenshots = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/**/*.{png,jpg,webp}', { eager: true });

export const getScreenshot = (fileName: string): ImageMetadata | undefined =>
  screenshots[`../assets/projects/${fileName}`]?.default;

export const projects: Project[] = [
  {
    id: 'project-manager-sk',
    title: 'ProjectManagerSK',
    context: 'Proyecto propio · en producción',
    description: 'Gestor de proyectos con tablero Kanban, cronograma Gantt, QA por rondas, avisos por WhatsApp y una API para trabajar con agentes de IA.',
    technologies: ['nextjs', 'typescript', 'prisma', 'mariadb', 'docker', 'claude'],
    screenshot: 'project-manager-sk.png',
    screenshotAlt: 'Tablero de tareas de ProjectManagerSK',
    personal: true,
    gallery: [
      { image: 'project-manager-sk/07-definicion.png', title: 'Definición y avance', text: 'Cada proyecto parte de su definición: objetivos y requerimientos enlazados a las fases del cronograma, con un avance que se calcula solo a partir de las tareas completadas.' },
      { image: 'project-manager-sk/02-cronograma.png', title: 'Cronograma', text: 'Diagrama de Gantt con fases y dependencias en serie o en paralelo. Muestra la ruta crítica, la holgura de cada tarea y los cuellos de botella, y al mover una tarea recalcula las fechas de las siguientes sin contar fines de semana ni días festivos.' },
      { image: 'project-manager-sk/01-tablero.png', title: 'Tablero de tareas', text: 'Las tareas de cada proyecto en columnas por estado, con responsables, fechas y etiquetas de sprint y componente.' },
      { image: 'project-manager-sk/08-tarea.png', title: 'Una tarea por dentro', text: 'Una tarea tiene responsables y fechas planeadas que se cuentan en días hábiles, con avisos cuando está por vencer o se retrasa. Se divide en pasos, puede depender de otras tareas y guarda lo necesario para hacerla y lo que se entrega, junto con lo que se habla con el equipo y con el cliente.\n\nTipos de tarea:\n• **Simple:** el trabajo del día a día.\n• **Hito:** una entrega o fecha clave.\n• **Ajuste:** los cambios que se piden.\n• **Prueba:** el equipo revisa lo construido.\n• **Aceptación:** el cliente aprueba lo entregado.' },
      { image: 'project-manager-sk/09-pruebas-aceptacion.png', title: 'Pruebas y aceptación', text: 'Además de las tareas simples, los hitos y los ajustes, hay dos tipos especiales: la Prueba, en la que un revisor del equipo aprueba o devuelve cada punto, y la Aceptación, en la que el cliente aprueba o devuelve cada característica entregada. Lo devuelto se responde y se reenvía en una nueva ronda.' },
      { image: 'project-manager-sk/03-chat-ia.png', title: 'Asistente con IA', text: 'Un chat con voz que conoce los proyectos: responde qué está atrasado, crea tareas, genera informes del avance y del equipo, y da consejos a partir de la sección de aprendizajes (lecciones con evidencia y recomendación).' },
      { image: 'project-manager-sk/04-whatsapp.png', title: 'Asistente y avisos por WhatsApp', text: 'Cada mañana envía la agenda del día con el avance de cada proyecto y avisa al momento de tareas nuevas o pruebas devueltas. Además, el asistente atiende por WhatsApp: basta escribirle, mandarle un audio o una imagen para consultar el avance o crear tareas sin abrir la aplicación.' },
      { image: 'project-manager-sk/05-conectar-ia.png', title: 'Conectar IA', text: 'Cada tarea tiene un botón que genera un enlace temporal. El desarrollador se lo pasa a su agente de IA, como Claude Code o Codex, que usa en su propio equipo y con su propia cuenta.\n\nCon ese enlace, el agente lee la tarea y los datos del proyecto, hace el trabajo y deja el resultado registrado en la tarea.' },
      { image: 'project-manager-sk/06-contrasenas.png', title: 'Gestor de contraseñas', text: 'Las credenciales de cada proyecto se guardan cifradas; al abrir una se ve quién tiene acceso y cada consulta queda en el historial.' },
    ],
  },
  {
    id: 'ai-component-library',
    title: 'Biblioteca de componentes e IA en Depura',
    context: 'Depura Creatividad',
    description: 'Proyecto hermano de [ProjectManagerSK](#project-manager-sk): la base de código y procedimientos de la empresa, que la IA consulta por MCP para reutilizar y documentar.',
    technologies: ['wordpress', 'php', 'claude'],
    screenshot: 'ai-component-library/01-documentos.jpg',
    screenshotAlt: 'Listado de documentos de la biblioteca de Depura Creatividad',
    personal: true,
    links: [{ label: 'Ver blog público', url: 'https://biblioteca.depura-creatividad.com/', kind: 'page' }],
    gallery: [
      { image: 'ai-component-library/01-documentos.jpg', title: 'La documentación de la empresa', text: 'Componentes, procedimientos, conceptos y referencias en un solo lugar, ordenados por tipo, tecnología y proyecto.' },
      { image: 'ai-component-library/02-componentes.jpg', title: 'Componentes reutilizables', text: 'Banners, carruseles, formularios, filtros y grillas probados en proyectos reales de Drupal, WordPress, Wagtail y Next.js.' },
      { image: 'ai-component-library/03-ficha-componente.jpg', title: 'Ficha de cada componente', text: 'Qué es, cómo funciona, pasos, dependencias, campos del CMS y cómo portarlo a otra plataforma.' },
      { image: 'ai-component-library/04-codigo.jpg', title: 'El código listo para reutilizar', text: 'Cada archivo con su lenguaje, ubicación y rol, para copiarlo o para que un agente lo adapte a un proyecto nuevo.' },
      { image: 'ai-component-library/05-guia-agentes.jpg', title: 'Instructivos y procedimientos', text: 'Las normas y los pasos de la empresa: preparar un proyecto, trabajar con SDD o dejar listo un agente de IA.' },
      { image: 'ai-component-library/06-mcp.jpg', title: 'Conectada a la IA por MCP', text: 'Los agentes consultan la biblioteca antes de construir para reutilizar lo que ya existe, y al terminar documentan el componente nuevo.' },
    ],
  },
  {
    id: 'rino',
    title: 'Rino · asistente de voz',
    context: 'Proyecto propio · Linux',
    description: 'Asistente de escritorio con la forma de un perro: se activa por voz, controla el equipo, consulta los sistemas de trabajo y pide permiso antes de cambiar algo.',
    technologies: ['python', 'claude'],
    screenshot: 'rino/card.webp',
    screenshotAlt: 'Rino, un perro animado, con un globo de texto',
    personal: true,
    gallery: [
      { image: 'rino/intro.webp', animation: '/rino/intro.webp', title: 'Rino', text: 'Un asistente de escritorio con la forma de un perro. Vive sobre las demás ventanas, se llama con un atajo, desde la bandeja del sistema o por voz, y responde hablando y por escrito.\n\nDibujo base: «Boxer Puppy», de Mauricio Sordille (LottieFiles), adaptado a sus colores y animado por piezas.' },
      { image: 'rino/wake.webp', animation: '/rino/wake.webp', title: 'Activación por voz', text: 'Basta decir «Hola Rino», solo o seguido de la orden. El nombre se reconoce en el propio equipo, sin enviar audio a internet, y la escucha se puede pausar en lugares ruidosos.' },
      { image: 'rino/listen.webp', animation: '/rino/listen.webp', title: 'IA local y Claude', text: 'El asistente puede funcionar por completo con un modelo de IA local, y así se planteó y se probó. La memoria del equipo no alcanzaba para mantenerlo cargado mientras trabaja, así que el razonamiento pasó a **Claude**: un modelo económico para lo cotidiano y uno más potente para programación y proyectos.\n\nLa voz, el reconocimiento de habla y la activación siguen siendo locales.' },
      { image: 'rino/write.webp', animation: '/rino/write.webp', title: 'Escribir en vez de hablar', text: 'Cuando no conviene hablar, se escribe. Puede crear documentos y entrega el archivo con botones para abrirlo.' },
      { image: 'rino/system.webp', animation: '/rino/system.webp', title: 'Control del equipo', text: 'Volumen, brillo, música, bloqueo, programas abiertos, memoria y disco. Las órdenes simples se resuelven al instante, sin consultar a la IA.' },
      { image: 'rino/files.webp', animation: '/rino/files.webp', title: 'Archivos con permiso', text: 'Lee y busca. Antes de modificar, mover o borrar algo, dice exactamente qué va a hacer y espera la aprobación.' },
      { image: 'rino/mail.webp', animation: '/rino/mail.webp', title: 'Correo', text: 'Conectado al programa de correo: busca y resume mensajes y guarda borradores. No puede enviar ni borrar nada.' },
      { image: 'rino/company.webp', animation: '/rino/company.webp', title: 'Sistemas de la empresa', text: 'Consulta [ProjectManagerSK](#project-manager-sk) sobre tareas, fechas y avances, y busca en la [biblioteca de código](#ai-component-library) antes de construir algo que ya existe.' },
      { image: 'rino/reminder.webp', animation: '/rino/reminder.webp', title: 'Recordatorios', text: 'Se piden con palabras normales. A la hora aparece solo, con opción de posponerlo; si hay una reunión, espera a que termine.' },
      { image: 'rino/attachments.webp', animation: '/rino/attachments.webp', title: 'Documentos adjuntos', text: 'Se arrastran sobre el perro y se quita cada uno por separado antes de pedir qué hacer con ellos.' },
      { image: 'rino/screen.webp', animation: '/rino/screen.webp', title: 'Ayuda sobre lo que se está viendo', text: 'Si la pregunta depende de la pantalla, toma una captura para entender el contexto. Solo lo hace cuando la necesita.' },
      { image: 'rino/choices.webp', animation: '/rino/choices.webp', title: 'Preguntas con opciones', text: 'Cuando hay que decidir, abre una ventana con cada alternativa explicada, permite marcar varias y muestra el código con un botón para copiarlo.' },
      { image: 'rino/gestures.webp', animation: '/rino/gestures.webp', title: 'Personalidad', text: 'Mientras espera tiene gestos propios en orden aleatorio, y una barra de avance y un aviso al terminar acompañan las tareas largas.' },
      { image: 'rino/chat.webp', animation: '/rino/chat.webp', title: 'Chat ampliado', text: 'Para conversaciones largas, el globo se convierte en una ventana de chat que se puede maximizar o dejar al lado de otro programa. Conserva las charlas anteriores para retomarlas, recibe archivos y resuelve ahí mismo las preguntas y los permisos.' },
    ],
  },
  {
    id: 'racafe',
    title: 'Sitio Racafé',
    context: 'Depura Creatividad',
    description: 'Sitio bilingüe de una exportadora de café en Wagtail, con bloques editables y una conexión para que agentes de IA gestionen el contenido.',
    technologies: ['django', 'wagtail', 'postgresql', 'tailwind', 'vite', 'claude'],
    screenshot: 'racafe/01-inicio.png',
    screenshotAlt: 'Página de inicio del sitio de Racafé',
    links: [{ label: 'Sitio de prueba', url: 'https://racafe.2.24.88.123.sslip.io/es/', kind: 'page' }],
    gallery: [
      { image: 'racafe/01-inicio.png', title: 'Inicio', text: 'Portada construida con bloques de StreamField que el equipo de Racafé arma desde el CMS.' },
      { image: 'racafe/02-internacional.png', title: 'Negocio internacional', text: 'Páginas de servicio con secciones reutilizables y diseño fiel al Figma.' },
      { image: 'racafe/03-productor.png', title: 'Productores', text: 'Contenido pensado para los caficultores, con sus propios recorridos.' },
      { image: 'racafe/04-historias.png', title: 'Historias con filtro', text: 'Las historias se filtran por categoría.' },
      { image: 'racafe/05-english.png', title: 'Bilingüe', text: 'Todo el sitio en español e inglés con traducciones gestionadas desde Wagtail.' },
      { image: 'racafe/06-historia.png', title: 'Historias y conexión IA', text: 'Cada historia se edita en Wagtail o se crea y publica por una API con token pensada para agentes de IA.' },
    ],
  },
  {
    id: 'racafe-crecer',
    title: 'Crecer · landing de Racafé',
    context: 'Depura Creatividad',
    description: 'Landing animada del programa Crecer, con un CMS propio por bloques para editar cada sección.',
    technologies: ['nextjs', 'react', 'prisma', 'mysql', 'tailwind', 'gsap'],
    screenshot: 'crecer/01-inicio.png',
    screenshotAlt: 'Página de inicio de la landing Crecer',
    links: [{ label: 'Sitio de prueba', url: 'https://moccasin-cat-507535.hostingersite.com/', kind: 'page' }],
    gallery: [
      { image: 'crecer/01-inicio.png', title: 'Inicio', text: 'Portada con desplazamiento suave y animaciones que acompañan el recorrido.' },
      { image: 'crecer/02-que-es.png', title: 'Qué es Crecer', text: 'El programa explicado por secciones que el equipo edita desde un CMS hecho a la medida.' },
      { image: 'crecer/03-finca.png', title: 'Ilustración animada', text: 'Una finca ilustrada que se anima al hacer scroll con GSAP.' },
      { image: 'crecer/04-productores.png', title: 'Historias de productores', text: 'Ventana con carrusel para conocer a cada familia productora: foto, vereda y su historia, con desplazamiento propio del texto.' },
      { image: 'crecer/05-donde.png', title: 'Dónde está', text: 'Mapa con las zonas donde trabaja el programa.' },
      { image: 'crecer/06-portafolio.png', title: 'Portafolio', text: 'Los servicios del programa, con imágenes gestionadas en Cloudinary.' },
    ],
  },
  {
    id: 'hi-way',
    title: 'Hi! Way',
    context: 'Proyecto propio · app de escritorio',
    description: 'Aplicación de escritorio para aprender inglés con una ruta a la medida, como un viaje por carretera: evalúa cada lección con IA, recomienda qué reforzar según los errores y lleva hasta conversar por voz. Las lecciones son videos gratuitos de YouTube, con el nombre de quien enseña.',
    technologies: ['python', 'sqlite', 'claude'],
    screenshot: 'hi-way/01-ruta.png',
    screenshotAlt: 'Ruta de aprendizaje de Hi! Way con las lecciones como paradas de una carretera',
    personal: true,
    gallery: [
      { image: 'hi-way/01-ruta.png', title: 'Una ruta a la medida', text: 'El aprendizaje se recorre como una carretera: cada lección es una parada, los refuerzos son desvíos y cada etapa tiene su señal y su color. La ruta es personalizada: puede tener las etapas que hagan falta, según el nivel de cada persona y hasta dónde quiera llegar: B1, B2, C1 o más. La de la imagen es solo un ejemplo.\n\n**¿De dónde salen los videos?** De YouTube: son lecciones gratuitas y públicas de profesores y canales de inglés. La aplicación las busca, las ordena y las abre en YouTube; no las copia ni las presenta como propias. En cada una aparece siempre el nombre de quien enseña.\n\n**Próximo paso:** una evaluación inicial medirá el nivel de cada persona y, con ese resultado, la aplicación armará su temario hasta donde quiera llegar.' },
      { image: 'hi-way/02-evaluacion.png', title: 'Evaluaciones a partir de cada video', text: 'Es el centro de la aplicación: ver un video no basta, hay que comprobar lo aprendido. La IA prepara 15 preguntas nuevas con lo que se explicó en la lección: opciones, completar, ordenar, corregir, traducir y respuesta abierta.\n\nCada respuesta se explica al momento, y al final queda claro qué se domina y qué falta.' },
      { image: 'hi-way/03-refuerzos.png', title: 'Refuerzos según los errores', text: 'Después de cada evaluación, la aplicación detecta los temas débiles, recomienda videos para reforzarlos y los agrega a la ruta con la razón de cada uno. Si el mismo tema vuelve a fallar, cambia de método: una explicación corta con ejemplos y práctica.\n\n**Los videos son de YouTube**, gratuitos y públicos, y se abren allí mismo, en el canal de cada profesor, a quien pertenece todo el crédito y cuyo nombre se muestra siempre. Hi! Way solo sirve de guía: facilita encontrar el video adecuado en el momento adecuado.' },
      { image: 'hi-way/07-ruta-con-refuerzos.png', title: 'La ruta cambia según el resultado', text: 'La ruta no es fija: cada evaluación decide qué sigue. En el ejemplo, una lección quedó en 9 de 15 y la aplicación agregó dos videos nuevos justo después, marcados en naranja como desvíos.\n\n• **Si aprueba:** la ruta continúa con la lección siguiente.\n• **Si falla:** la IA identifica los temas débiles, busca videos en YouTube, elige los más adecuados y los inserta en la ruta, con la razón de cada uno y el nombre de quien enseña.\n• **Después del refuerzo:** la evaluación se repite con preguntas nuevas.\n• **Si vuelve a fallar en lo mismo:** en lugar de más videos, prepara una explicación corta con cinco preguntas de práctica.\n\nCada video agregado se puede cambiar por otro o deshacer.' },
      { image: 'hi-way/04-hablar.png', title: 'Pruebas para hablar', text: 'La meta es conversar, así que cada etapa incluye pruebas orales. Hoy se hacen en el modo de voz de Claude, una decisión de costo: aprovecha una suscripción existente en lugar de pagar un servicio de voz aparte. El informe de la conversación vuelve a la aplicación convertido en notas de comprensión, fluidez, gramática, vocabulario e interacción.\n\n**Próximo paso:** que todo el examen oral se haga dentro de la misma aplicación.' },
      { image: 'hi-way/05-verbos.png', title: 'Palabras y verbos con audio', text: 'Tarjetas con repetición espaciada, que vuelven justo antes de olvidarse, y 100 verbos irregulares agrupados por parecido. La voz se genera en el propio equipo y los errores de las evaluaciones también se convierten en tarjetas.' },
      { image: 'hi-way/06-avance.png', title: 'Qué repasar hoy', text: 'Reúne en un solo lugar lo pendiente, en orden de importancia: refuerzos sin ver, evaluaciones por aprobar y temas que conviene recordar, junto con el avance de cada etapa.' },
    ],
  },
  {
    id: 'impulso-sk',
    title: 'Impulso-SK',
    context: 'Proyecto propio · en desarrollo',
    description: 'Plataforma SaaS multiempresa para negocios: catálogo, inventario por lotes, punto de venta y cuentas por negocio con sus usuarios.',
    technologies: ['react', 'vite', 'tailwind', 'fastify', 'prisma', 'postgresql', 'docker'],
    screenshot: 'impulso-sk.png',
    screenshotAlt: 'Panel de Impulso-SK',
    personal: true,
    gallery: [
      { image: 'impulso-sk/01-punto-de-venta.png', title: 'Punto de venta', text: 'Buscador que encuentra productos por nombre, código o lector de barras y los agrega a la venta con atajos de teclado.' },
      { image: 'impulso-sk/02-catalogo.png', title: 'Catálogo', text: 'Productos con precio, código de barras, IVA y existencias, con búsqueda inmediata sobre todo el catálogo.' },
      { image: 'impulso-sk/03-producto-nuevo.png', title: 'Lotes y vencimientos', text: 'Al crear un producto se puede manejar por lote y fecha de vencimiento, pensado para droguerías.' },
      { image: 'impulso-sk/04-movimientos.png', title: 'Movimientos de inventario', text: 'Historial de entradas y salidas por producto y lote, con fecha y la persona que lo registró.' },
      { image: 'impulso-sk/05-negocio.png', title: 'Varios negocios en una plataforma', text: 'Cada negocio tiene sus datos tributarios y su equipo: el dueño crea cajeros con acceso solo a lo que necesitan.' },
    ],
  },
  {
    id: 'precio-justo',
    title: 'PrecioJusto',
    context: 'Proyecto propio · app de escritorio',
    description: 'Aplicación de escritorio para calcular el precio de venta de los productos de un negocio a partir de sus costos.',
    technologies: ['tauri', 'react', 'typescript', 'sqlite', 'zod'],
    screenshot: 'precio-justo.png',
    screenshotAlt: 'Pantalla principal de PrecioJusto',
    personal: true,
    links: [{ label: 'Comprar en Gumroad', url: 'https://elansk.gumroad.com/l/preciojusto', kind: 'page' }],
    gallery: [
      { image: 'precio-justo/01-cotizaciones.png', title: 'Cotizaciones', text: 'Cada producto muestra su precio por unidad, el costo de elaboración y la ganancia del lote.' },
      { image: 'precio-justo/02-desglose.png', title: 'Así se calculó', text: 'Asistente por pasos que suma insumos, servicios, nómina e impuestos y explica de dónde sale el precio final.' },
      { image: 'precio-justo/03-insumos.png', title: 'Insumos', text: 'Materias primas con su unidad y precio de referencia; las unidades se convierten solas (kilos a gramos, litros a mililitros).' },
      { image: 'precio-justo/04-nomina.png', title: 'Nómina', text: 'El salario de cada persona se reparte por las horas que dedica a cada producto.' },
      { image: 'precio-justo/05-impuestos.png', title: 'Impuestos', text: 'Impuestos porcentuales o fijos que se aplican al precio de venta de cada producto.' },
    ],
  },
  {
    id: 'palm-multisite',
    title: 'Multisitio Palmaco · Palmarote · ESC',
    context: 'Depura Creatividad',
    description: 'Tres sitios corporativos en un solo multisitio Drupal: una estructura de contenidos compleja con un acabado sobrio y elegante.',
    technologies: ['drupal', 'php', 'javascript', 'css'],
    screenshot: 'palm-multisite.png',
    screenshotAlt: 'Páginas de inicio de Palmaco, Palmarote y ESC',
    links: [
      { label: 'Palmaco', url: 'https://palmaco.com.co', kind: 'page' },
      { label: 'Palmarote', url: 'https://palmarote.com.co', kind: 'page' },
      { label: 'ESC', url: 'https://esc.com.co', kind: 'page' },
    ],
    gallery: [
      { image: 'palm-multisite.png', title: 'Tres marcas, un solo sitio', text: 'Palmaco, Palmarote y ESC comparten una instalación de Drupal con contenidos y diseño propios para cada marca.' },
      { image: 'palm-multisite/02-sostenibilidad.jpg', title: 'Sostenibilidad', text: 'Secciones institucionales con una estructura de contenidos rica y un acabado sobrio.' },
      { image: 'palm-multisite/03-documentos.jpg', title: 'Centro de documentos', text: 'Informes y documentos públicos para consulta y descarga.' },
      { image: 'palm-multisite/04-noticias.jpg', title: 'Noticias', text: 'Listado de noticias que cada marca publica desde el mismo panel.' },
    ],
  },
  {
    id: 'cafexport-localpartners',
    title: 'Cafexport y LocalPartners',
    context: 'Depura Creatividad',
    description: 'Sitios WordPress recientes y los primeros en los que la IA se aplicó en serio a todo el proceso de desarrollo.',
    technologies: ['wordpress', 'php', 'javascript', 'claude'],
    screenshot: 'cafexport-localpartners.png',
    screenshotAlt: 'Páginas de inicio de Cafexport y LocalPartners',
    links: [
      { label: 'Cafexport · prueba', url: 'https://silver-porpoise-137112.hostingersite.com/asi-trabajamos/', kind: 'page' },
      { label: 'LocalPartners · prueba', url: 'https://lavender-gull-353405.hostingersite.com/', kind: 'page' },
    ],
    gallery: [
      { image: 'cafexport-localpartners.png', title: 'Dos marcas hermanas', text: 'Cafexport y LocalPartners comparten la base de componentes y cambian identidad, colores y contenidos.' },
      { image: 'cafexport-localpartners/02-historias.png', title: 'Historias con filtros', text: 'Relatos de fincas y productores con filtro por categoría.' },
      { image: 'cafexport-localpartners/03-historia.png', title: 'Página de historia', text: 'Plantilla editorial con botones para compartir y una composición cuidada de imagen y texto.' },
      { image: 'cafexport-localpartners/04-impacto.png', title: 'Cifras de impacto', text: 'Bloques editables desde WordPress para contar resultados con números y mensajes clave.' },
      { image: 'cafexport-localpartners/05-localpartners.png', title: 'LocalPartners', text: 'La misma base con otra identidad: carrusel de portada y llamados a la acción propios.' },
      { image: 'cafexport-localpartners/06-componentes.png', title: 'Página de pruebas de componentes', text: 'Cada componente se revisa aislado antes de usarlo en las páginas, un flujo apoyado en IA.' },
    ],
  },
  {
    id: 'robotica-choco',
    title: 'Escuela de Robótica del Chocó',
    context: 'Depura Creatividad',
    description: 'Sitio institucional en Drupal, destacado por su diseño agradable y fácil de recorrer.',
    technologies: ['drupal', 'php', 'javascript', 'css'],
    screenshot: 'robotica-choco.png',
    screenshotAlt: 'Página de inicio de roboticachoco.co',
    links: [{ label: 'Ver página', url: 'https://roboticachoco.co', kind: 'page' }],
    gallery: [
      { image: 'robotica-choco.png', title: 'Inicio', text: 'Portada colorida y fácil de recorrer, pensada para estudiantes y familias.' },
      { image: 'robotica-choco/02-programas.png', title: 'Programas', text: 'La oferta de programas de la escuela presentada en tarjetas claras.' },
      { image: 'robotica-choco/03-noticias.png', title: 'Noticias con filtro', text: 'Las novedades de la escuela se filtran por categoría.' },
      { image: 'robotica-choco/04-quienes-somos.png', title: 'Quiénes somos', text: 'La historia y el equipo de la escuela contados con imágenes propias.' },
      { image: 'robotica-choco/05-contacto.png', title: 'Contacto', text: 'Formulario para escribirle a la escuela desde la misma página.' },
    ],
  },
  {
    id: 'negro-70',
    title: 'Negro 70',
    context: 'Proyecto social de Depura',
    description: 'Landing para una empresa chocoana de bebidas tradicionales a base de viche: historia, portafolio, video y verificación de edad.',
    technologies: ['astro', 'javascript', 'css'],
    screenshot: 'negro-70.png',
    screenshotAlt: 'Página de inicio de Negro 70',
    links: [{ label: 'Ver página', url: 'https://negro70.depura-creatividad.com/', kind: 'page' }],
    gallery: [
      { image: 'negro-70.png', title: 'Inicio', text: 'Landing con la identidad de la marca y su producto como protagonista.' },
      { image: 'negro-70/01-verificacion.png', title: 'Verificación de edad', text: 'Antes de entrar, la página pide confirmar la mayoría de edad, como exige la venta de bebidas alcohólicas.' },
      { image: 'negro-70/03-quienes-somos.png', title: 'Quiénes somos', text: 'La historia de la empresa y la tradición del viche chocoano.' },
      { image: 'negro-70/04-portafolio.png', title: 'Portafolio', text: 'Las bebidas de la marca presentadas una a una.' },
      { image: 'negro-70/05-historias.png', title: 'Historias', text: 'Relatos sobre el origen y la gente detrás de cada botella.' },
      { image: 'negro-70/06-video.png', title: 'Video', text: 'Video de la marca integrado sin salir de la página.' },
    ],
  },
  {
    id: 'tailwind-core',
    title: 'Core Tailwind CSS',
    context: 'Herramienta propia',
    description: 'Sistema de diseño reutilizable sobre Tailwind v4: variables con nombres estandarizados, temas que se cambian por proyecto y una guía de estilos que organiza colores, tipografía y componentes.',
    technologies: ['tailwind', 'css', 'javascript'],
    screenshot: 'tailwind-core/01-racafe-colores.png',
    screenshotAlt: 'Guía de estilos del sitio de Racafé hecha con el core de Tailwind',
    gallery: [
      { image: 'tailwind-core/01-racafe-colores.png', title: 'Una guía de estilos en cada proyecto', text: 'Cada sitio tiene su página de estilos con colores, tipografía y botones, y las clases listas para copiar: el diseño queda organizado y a la vista del equipo.' },
      { image: 'tailwind-core/02-cafexport-colores.png', title: 'Variables estandarizadas', text: 'Los colores siempre se llaman igual (primary, secondary, tertiary, con sus tonos oscuro y claro). [Cafexport](#cafexport-localpartners) y [Racafé](#racafe) usan las mismas clases con valores distintos.' },
      { image: 'tailwind-core/03-impulso-colores.png', title: 'Temas reutilizables', text: 'Cambiar de marca es cambiar los valores de las variables: el mismo core sirve para sitios WordPress y Wagtail y para aplicaciones como [Impulso-SK](#impulso-sk).' },
      { image: 'tailwind-core/04-racafe-tipografia.png', title: 'Escala tipográfica estándar', text: 'Los mismos nombres de text-h1 a text-small en todos los proyectos, con tamaños fluidos que se ajustan solos a la pantalla.' },
      { image: 'tailwind-core/05-cafexport-tipografia.png', title: 'Misma estructura, otra identidad', text: '[Cafexport](#cafexport-localpartners) conserva la escala y la organización y solo cambia fuentes y medidas del tema.' },
      { image: 'tailwind-core/06-racafe-botones.png', title: 'Componentes base', text: 'Botones primario, secundario y terciario que toman los colores del tema y se adaptan solos a fondos claros u oscuros.' },
    ],
  },
  {
    id: 'lens-sk',
    title: 'Lens-SK',
    context: 'Herramienta propia',
    description: 'Barra flotante de depuración visual que conecta el navegador con la IA para inspeccionar elementos y pedir cambios sobre la página.',
    technologies: ['javascript', 'react', 'claude'],
    screenshot: 'lens-sk.png',
    screenshotAlt: 'Barra de Lens-SK sobre una página web',
    personal: true,
    gallery: [
      { image: 'lens-sk.png', title: 'Barra flotante', text: 'Se inyecta en cualquier página en desarrollo y queda a mano sin tapar el contenido.' },
      { image: 'lens-sk/02-seleccion-componente.png', title: 'Selección de componentes', text: 'Al pasar el puntero resalta el elemento y muestra sus clases para copiarlas.' },
      { image: 'lens-sk/03-vista-estilos.png', title: 'Estilos', text: 'Los estilos aplicados al elemento, editables en vivo.' },
      { image: 'lens-sk/04-vista-layout.png', title: 'Layout', text: 'Márgenes, rellenos y tamaños dibujados sobre la página.' },
      { image: 'lens-sk/05-arbol-html.png', title: 'Árbol HTML', text: 'La estructura de la página para navegar entre elementos.' },
      { image: 'lens-sk/11-valor-negativo-warning.png', title: 'Avisos', text: 'Señala valores sospechosos, como márgenes negativos, antes de pedirle el cambio a la IA.' },
    ],
  },
];

export const legacyProjects: Project[] = [
  {
    id: 'personal-page-2021',
    title: 'Página web personal',
    context: 'Selección Río Software',
    year: '2021',
    description: 'Primera versión de este sitio, responsiva y con menú en JavaScript.',
    technologies: ['html', 'css', 'javascript'],
    screenshot: 'personal-page-2021.png',
    screenshotAlt: 'Primera versión de la página personal',
    links: [
      { label: 'Ver video', url: 'https://youtu.be/yMPJETCzQB0', kind: 'video' },
      { label: 'Ver código', url: 'https://github.com/elan-sk/RSreto1b', kind: 'code' },
    ],
  },
  {
    id: 'vital-signs-bot',
    title: 'Bot de registro de signos vitales',
    context: 'Universidad Autónoma de Manizales',
    year: '2021',
    description: 'Bot de Telegram en Python para registrar y seguir los signos vitales de pacientes. Proyecto en equipo.',
    technologies: ['python', 'telegram'],
    screenshot: 'vital-signs-bot.png',
    screenshotAlt: 'Conversación con el bot de signos vitales',
    links: [
      { label: 'Ver video', url: 'https://www.youtube.com/watch?v=yRGf2ueneRo', kind: 'video' },
      { label: 'Ver código', url: 'https://github.com/Castel2/BotSignosVitales', kind: 'code' },
    ],
  },
  {
    id: 'ruta-del-saber',
    title: 'Ruta del Saber',
    context: 'Prosperidad Social',
    year: '2020',
    description: 'Juego de preguntas y respuestas para capacitar a los equipos de trabajo.',
    technologies: ['visualbasic'],
    screenshot: 'ruta-del-saber.png',
    screenshotAlt: 'Pantalla del juego Ruta del Saber',
    links: [{ label: 'Ver presentación', url: 'https://www.dropbox.com/s/kyqb7cla71z10jp/Presentaci%C3%B3n%20RUTA%20DEL%20SABER.pdf?dl=0', kind: 'page' }],
  },
  {
    id: 'equipres',
    title: 'EQUIPRES',
    context: 'Universidad Cooperativa de Colombia',
    year: '2013',
    description: 'Aplicación para administrar el préstamo de equipos de la sala de sistemas.',
    technologies: ['visualbasic'],
    screenshot: 'equipres.png',
    screenshotAlt: 'Pantalla de EQUIPRES',
    links: [{ label: 'Ver video', url: 'https://www.youtube.com/watch?v=Yo6BoXxQrGo', kind: 'video' }],
  },
];
