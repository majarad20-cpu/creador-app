// efectos de sonido que se pueden poner a mano en cualquier escena (public/sfx/)
const SFX_OPC = [['', 'Ninguno extra'], ['caja', 'Caja registradora (¡cha-ching!)'], ['monedas', 'Monedas'], ['calculadora', 'Calculadora'], ['sello', 'Timbre / sello'], ['hoja', 'Hoja de papel'], ['impresora', 'Impresora'], ['corchetera', 'Corchetera'], ['teclas', 'Tecleo'], ['clic', 'Clic de mouse'], ['notificacion', 'Notificación de mensaje'], ['vibracion', 'Celular vibrando'], ['alarma', 'Alarma de vencimiento'], ['error', 'Error'], ['exito', 'Éxito / check'], ['brillo', 'Destellos'], ['pop', 'Pop'], ['golpe', 'Golpe suave'], ['impacto', 'Impacto grave'], ['subida_corta', 'Subida corta'], ['subida', 'Subida de tensión'], ['glitch', 'Glitch'], ['cuenta', 'Cuenta regresiva'], ['tic', 'Tic de reloj'], ['swoosh', 'Swoosh'], ['whoosh', 'Whoosh']];
// ================= MODO MÁS FORMATOS (infografía, recorrido, diálogo, pantalla, panel) =================
const F_NOMBRE = {secuencia: 'Secuencia', clip: 'Clip', info: 'Infografía', recorrido: 'Recorrido', dialogo: 'Diálogo', pantalla: 'Pantalla', panel: 'Panel', niveles: 'Ranking', top: 'Top', boleta: 'Boleta', grafico: 'Gráfico', comparar: 'Comparación', calendario: 'Línea de tiempo', analogia: 'Analogía', tipos: 'Tipos', titular: 'Reacción', calculadora: 'Calculadora', arbol: 'Árbol', antesdespues: 'Antes y después', escenario: '¿Y si…?', medidor: 'Medidor', carrera: 'Carrera', plazo: 'Plazo', adivina: 'Adivina', glosario: 'Glosario', ciclo: 'Ciclo', iceberg: 'Iceberg', cascada: 'Cascada', banderas: 'Banderas', sipero: 'Sí, pero', balanza: 'Balanza', piramide: 'Pirámide', bingo: 'Bingo', dicevs: 'Dice vs. escuchas', notas: 'Notas', rafaga: 'Ráfaga', rutina: 'Rutina', error: 'Encuentra el error', anatomia: 'Anatomía', perdidas: 'Errores con precio', postits: 'Notas adhesivas', puntaje: 'Puntaje', letrachica: 'Letra chica', truco: 'Truco', ejercicio: 'Ejercicio', wrapped: 'Resumen del año', expectativa: 'Expectativa vs. realidad', envez: 'En vez de esto', asiento: 'Asiento', balance: 'Balance', simulador: 'Simulador', expediente: 'Expediente', agenda: 'Calendario del mes', norma: 'Norma en el cuaderno', ficha: 'Ficha de la norma', seguidor: 'Pregunta de seguidor', pizarron: 'Pizarrón', liquidacion: 'Liquidación', rcv: 'Registro de compras', f29: 'Recorrido F29', escalera: 'Escalera de cálculo', radiografia: 'Radiografía', planilla: 'Planilla', libro: 'Libro contable', ley: 'Libro de ley', tramite: 'Trámite presencial', portal: 'Trámite en línea', podcast: 'Podcast', audios: 'Chat de audios', noticiero: 'Noticiero', debate: 'Debate', sketch: 'Sketch', clase: 'Clase', consulta: 'Consulta', carpeta: 'Arma tu carpeta', tablero: 'Tablero del negocio', flujo: 'Flujo', tabla: 'Tabla comparativa', tutorial: 'Tutorial con lupa', reaccion: 'Reacción del contador', audiograma: 'Audiograma', conviene: '¿Qué conviene más?', semaforo: 'Semáforo del SII', bolsillo: 'Termómetro de bolsillo', whatsapp: 'Consulta WhatsApp', test: 'Test con reloj'};
const SERIE = ['niveles', 'top', 'boleta', 'grafico', 'comparar', 'calendario', 'analogia', 'tipos', 'titular', 'calculadora', 'arbol', 'antesdespues', 'escenario', 'medidor', 'carrera', 'plazo', 'adivina', 'glosario', 'ciclo', 'iceberg', 'cascada', 'banderas', 'sipero', 'balanza', 'piramide', 'bingo', 'dicevs', 'notas', 'rafaga', 'rutina', 'error', 'anatomia', 'perdidas', 'postits', 'puntaje', 'letrachica', 'truco', 'ejercicio', 'wrapped', 'expectativa', 'envez', 'asiento', 'balance', 'simulador', 'expediente', 'agenda', 'norma', 'ficha', 'seguidor', 'pizarron', 'liquidacion', 'rcv', 'f29', 'escalera', 'radiografia', 'planilla', 'libro', 'ley', 'tramite', 'portal', 'podcast', 'audios', 'noticiero', 'debate', 'sketch', 'clase', 'consulta', 'carpeta', 'tablero', 'flujo', 'tabla', 'tutorial', 'reaccion', 'audiograma', 'conviene', 'semaforo', 'bolsillo', 'whatsapp', 'test'];
const F_INFO = {
  secuencia: 'Combina escenas de distinto tipo en un mismo vídeo: texto grande, caos de mensajes, chat con cifra, planilla, formulario, lista y sello. Sirve para cualquier tema.',
  clip: 'Texto cinético, cifras, mito o realidad, quiz, gráficos y noticia, combinables en un mismo vídeo.',
  info: 'Datos y cifras con gráficos animados: contador, reparto, línea de tiempo, comparación y más.',
  recorrido: 'Algo que pasa en el tiempo entre tu negocio, clientes, banco, SII y proveedores, con un reloj que avanza.',
  dialogo: 'Dos personas conversan en una sola escena, cada una con su voz.',
  pantalla: 'Una pregunta de chat y la respuesta en una tarjeta con la cifra. Pieza corta de 10 a 20 segundos.',
  panel: 'Un proceso con muchos números en pantallas seguidas: planilla, documentos, formulario y lista de control.',
  niveles: 'Un tablero con filas (S, A, B, C, D sugeridas) y, uno a uno, elementos que caen en su fila con una razón. Para ordenar hábitos, herramientas o decisiones de cualquier tema.',
  top: 'Cuenta regresiva del 5 al 1 con ícono, título y detalle; el número 1 cierra con fuerza.',
  boleta: 'Un comprobante que se imprime línea por línea y una barra que muestra cuánto del total es cada parte: una venta, un sueldo, una cuota…',
  comparar: 'Dos columnas que se llenan fila a fila: esto o aquello (con ganador por fila) o así sí / así no.',
  calendario: 'Una línea de tiempo que avanza hito a hito: cada uno con cuándo, qué pasa y un ícono; los riesgos en rojo.',
  analogia: 'Explica un concepto con un objeto: un balde que se llena y se vacía, una pizza que se reparte o un ícono, con equivalencias "concepto = parte del objeto".',
  tipos: 'Fichas con ícono (sin personas) que aparecen de a una: tipos de clientes, emprendedores o contribuyentes, y al final "¿Cuál eres tú?".',
  titular: 'Una captura (comentario, publicación o titular) donde se subraya una frase y aparece una nota con la corrección y un sello.',
  calculadora: 'Una calculadora que se teclea sola: cada escena escribe una operación, muestra el resultado y deja una nota.',
  arbol: 'Preguntas de sí o no en escalera: cada respuesta lleva a un resultado o a la pregunta siguiente.',
  antesdespues: 'Pantalla partida: el antes en gris y el después con color, que se revela fila a fila, con cifras opcionales.',
  escenario: 'Una situación que se bifurca en dos decisiones, con las consecuencias de cada camino (en verde o rojo, con cifras).',
  medidor: 'Un medidor verde-amarillo-rojo cuya aguja sube o baja con cada factor. Ideal para "¿qué tan en riesgo estás?".',
  carrera: 'Un ranking que cambia en el tiempo: las barras crecen y se adelantan período a período.',
  plazo: 'Un contador de días que baja hacia una fecha, con una lista de tareas que se van marcando.',
  adivina: 'Una pregunta, un temporizador de 5 segundos con tic-tac y la cifra revelada con su explicación (segunda voz).',
  glosario: 'Una ficha de diccionario: el término, qué es, un ejemplo y con qué no confundirlo. Ideal como serie semanal.',
  ciclo: 'Pasos en círculo que se encienden uno a uno, para procesos que se repiten (ciclo de caja, ciclo contable).',
  iceberg: 'Lo que se ve sobre el agua y, capa por capa, todo lo que no se ve debajo.',
  cascada: 'Gráfico de cascada: parte de un monto, cada bloque suma o resta y al final aparece lo que queda.',
  banderas: 'Señales que aparecen una a una con bandera roja (alerta) o verde (bien), con contador.',
  sipero: 'Pantalla partida: arriba lo atractivo (SÍ), abajo la letra chica (PERO), que aparece con un barrido.',
  balanza: 'Dos opciones en una balanza: cada argumento pesa y la balanza se inclina hacia un lado.',
  piramide: 'Una pirámide que se construye de la base a la cima, nivel por nivel.',
  bingo: 'Un cartón de 3×3 con situaciones que se van marcando y al final "¿Cuántas marcaste?".',
  dicevs: 'Arriba lo que alguien dice y abajo lo que se escucha, con humor sobrio.',
  notas: 'Una app de notas genérica donde se escribe una lista que se va marcando o tachando.',
  rafaga: 'Preguntas seguidas, cada una con un sello inmediato de SÍ, NO o DEPENDE.',
  rutina: 'Tres columnas (cada día, cada semana, cada mes) que se llenan con hábitos. Ideal para guardar como rutina.',
  error: 'Un documento de ejemplo con errores escondidos: temporizador de 5 s, luego el error se encierra en rojo y se explica.',
  anatomia: 'Un documento de ejemplo donde cada parte se resalta con una flecha y una tarjeta que explica qué es.',
  perdidas: 'Errores con su etiqueta de precio y un contador de "Total perdido" que va subiendo.',
  postits: 'Notas adhesivas que se pegan una a una en un tablero, unidas por flechas, hasta armar un plan.',
  puntaje: 'Un criterio fijo y cada opción recibe su nota del 1 al 10 con una barra.',
  letrachica: 'Una oferta de ejemplo con letra chica: la cámara hace zoom a cada cláusula y se explica.',
  truco: 'Una palabra grande con sus letras clave iluminadas y su significado: un truco para no olvidarlo.',
  ejercicio: 'Un ejercicio con "Pausa e inténtalo" y temporizador; luego se resuelve paso a paso en una hoja cuadriculada.',
  wrapped: 'Resumen del año con cifras gigantes que entran de golpe sobre colores que cambian. Ideal para diciembre.',
  expectativa: 'Dos mitades: la expectativa luminosa y la realidad gris, con humor sobrio.',
  envez: 'El mal hábito se tacha con una X roja y entra el reemplazo con un check.',
  asiento: 'Una operación convertida en asiento: el libro diario se llena en el Debe y el Haber, y al final cuadra.',
  balance: 'Activo = Pasivo + Patrimonio: cada operación agrega bloques a ambos lados y siempre quedan iguales.',
  simulador: 'Perillas de precio, unidades, costo y gastos fijos; la ganancia reacciona en vivo a cada cambio.',
  expediente: 'Una carpeta de caso con pistas unidas por un hilo rojo y el sello final "Caso resuelto".',
  agenda: 'Una grilla del mes donde se encienden las fechas clave una a una (solo fechas verificadas).',
  norma: 'Una norma real (ley, resolución, circular, oficio o dictamen) anotada a mano en un cuaderno: qué dice, a quién afecta, desde cuándo y qué hacer. Solo con fuente oficial.',
  ficha: 'Una tarjeta con los datos de una norma real y sus claves numeradas. Pieza corta para publicar el mismo día.',
  seguidor: 'Una pregunta (de ejemplo o de un seguidor, sin nombres) y la respuesta escrita a mano en el cuaderno.',
  pizarron: 'Un pizarrón verde de sala: el borrador limpia y se escriben líneas con tiza, con círculos y subrayados.',
  liquidacion: 'Una liquidación de sueldo de ejemplo que se llena línea por línea con su cálculo, hasta el líquido a pagar.',
  rcv: 'Un registro de compras o ventas de ejemplo: una lupa recorre las filas y marca lo que hay que revisar.',
  f29: 'Un formulario en esquema simplificado (como el F29) recorrido sección por sección hasta el total a pagar.',
  escalera: 'Escalones de cálculo que bajan hasta el resultado: devolución o pago (lógica del F22).',
  radiografia: 'Dos documentos lado a lado y una línea de rayos X que muestra en qué se diferencian (boleta vs. factura).',
  planilla: 'Una planilla que se llena sola mostrando las fórmulas, paso a paso.',
  libro: 'Un libro contable propio que se abre: teoría a la izquierda, fórmula y ejemplo a la derecha, y la página da vuelta.',
  ley: 'Un libro de ley que se abre en el artículo: la cita textual con resaltador y abajo "En simple". Solo con texto oficial verificado.',
  tramite: 'Un trámite en una oficina genérica (SII, DT, TGR, banco… solo el nombre, sin logos), con fila, número y ventanilla. Serio o con humor sobrio.',
  flujo: 'Un proceso como diagrama de nodos en un lienzo oscuro: la cámara va de paso en paso, con reloj, efectos de sonido y cierre «Comenta PALABRA».',
  tabla: 'Tabla comparativa: 2 o 3 opciones en columnas y una fila por criterio; cada celda entra con sonido y al final se ve la tabla completa.',
  tutorial: 'Una ventana de portal o formulario de ejemplo donde el cursor viaja de casilla en casilla, hace clic y acerca con lupa el campo exacto que explica la voz.',
  reaccion: 'Pantalla dividida: arriba el mito o frase típica con sello dinámico (Mito, Error, Realidad…) y abajo la tarjeta del contador con onda de audio real y destacador.',
  audiograma: 'Tarjeta de estudio limpia con onda real extraída de la voz, reloj de reproducción, titular de impacto y transcripción destacada palabra por palabra.',
  conviene: 'Simulador A vs. B frente a frente sobre un mismo monto base: suma o resta cada efecto en vivo y corona la opción que deja más caja disponible.',
  semaforo: 'Un semáforo tributario que enciende luz verde (aceptado), amarilla (con requisitos) o roja (riesgo de rechazo) para cada gasto o práctica frente al SII.',
  bolsillo: 'Termómetro de saldo en vivo: parte de una venta o ingreso bruto y va descontando IVA, costos e impuestos hasta mostrar cuánto queda realmente en tu bolsillo.',
  whatsapp: 'Abre con la consulta real de un dueño de pyme en burbuja de chat arriba y despliega abajo el diagnóstico del contador en pasos accionables.',
  test: 'Test rápido con reloj de cuenta regresiva en pantalla para que el público elija su respuesta antes de revelar la opción correcta.',
  carpeta: 'La lista de lo que necesitas: cada documento cae dentro de una carpeta y se marca.',
  tablero: 'El tablero de un auto aplicado al negocio: la aguja de cada indicador (caja, ventas, deudas…) y sus luces de aviso.',
  clase: 'Una sala de clases (colegio o universidad): el alumno pregunta, la profe responde y escribe en la pizarra (dos voces).',
  consulta: 'En la oficina: el cliente pregunta y la contadora responde mientras se llena la hoja con el cálculo o los pasos del trámite (dos voces).',
  podcast: 'Dos voces en un estudio de podcast: tarjetas con iniciales, onda bajo quien habla y la transcripción abajo.',
  audios: 'Un chat con notas de voz de dos personas (dos voces) que avanzan mientras suenan, con su transcripción.',
  noticiero: 'Un noticiero propio con dos conductores (dos voces): uno presenta la noticia y el otro explica qué significa para tu negocio.',
  debate: 'Dos voces debaten: una plantea una creencia y la otra responde; cada ronda termina con un sello Mito, Realidad o Depende.',
  sketch: 'Una escena en la oficina con dos personas sin rostro y globos de diálogo (dos voces), seria o con humor sobrio.',
  portal: 'Un trámite en línea en una ventana de navegador genérica: pantallas, campos que se escriben solos y un cursor que presiona los botones.',
  grafico: 'Una línea (o barras) que se dibuja por tramos mientras Dora cuenta qué pasa; cada tramo deja una nota con la cifra.',
};
let fFmt = 'secuencia', fDatos = clone(FORMATOS_F.secuencia.ejemplo), fDocId = null, fEstado = 'ejemplo', fVideoUrl = null, fDocs = [];
let fT = 0, fPlaying = false, fRaf = 0, fLast = 0, fCtl = null, fDurCache = null;
const fBorradores = {};
const fAviso = (t, tipo) => { const m = $('fMsg'); m.hidden = false; m.className = 'msg' + (tipo ? ' ' + tipo : ''); m.textContent = t; };
const fDur = () => { if (fDurCache == null) { try { fDurCache = HT.duracionFormato(fFmt, fDatos); } catch { fDurCache = 1; } } return fDurCache; };
const fEscenas = () => (fDatos.escenas || fDatos.paradas || fDatos.lineas || [1]).length;

// ---------- validación mínima (evita que la vista previa se rompa) ----------
const LUGARES = ['negocio', 'cliente', 'banco', 'sii', 'proveedor'];
const DIBUJOS = {tienda: 'Tienda', torre: 'Oficina o empresa', institucion: 'Institución', bodega: 'Bodega', casa: 'Casa', fabrica: 'Fábrica', persona: 'Persona', celular: 'Celular', icono: 'Ícono'};
const fValidarBase = (fmt, d) => {
  if (!d || typeof d !== 'object') return 'No es un objeto.';
  if (!d.titulo) d.titulo = 'Sin título';
  const cierre = () => { if (!d.cierre || typeof d.cierre.leccion !== 'string') return 'Falta el cierre (lección y llamada a la acción).'; return null; };
  if (fmt === 'info') {
    if (!Array.isArray(d.escenas) || !d.escenas.length) return 'Faltan las escenas.';
    const tipos = ['contador', 'reparto', 'tiempo', 'comparar', 'flujo', 'puntos', 'icono', 'lista'];
    for (const [i, e] of d.escenas.entries()) { if (typeof e.voz !== 'string') return `La escena ${i + 1} no tiene voz.`; if (!e.grafico || !tipos.includes(e.grafico.tipo)) return `La escena ${i + 1} tiene un gráfico desconocido.`; }
    return cierre();
  }
  if (fmt === 'recorrido') {
    if (!Array.isArray(d.paradas) || !d.paradas.length) return 'Faltan las paradas.';
    if (d.lugares != null && (!Array.isArray(d.lugares) || d.lugares.length < 2 || d.lugares.length > 6 || d.lugares.some((l) => !l.id || !DIBUJOS[l.dibujo]))) return 'Los lugares deben ser entre 2 y 6, cada uno con id y un dibujo válido.';
    const ids = d.lugares?.length ? d.lugares.map((l) => l.id) : LUGARES;
    for (const [i, p] of d.paradas.entries()) {
      if (typeof p.voz !== 'string') return `La parada ${i + 1} no tiene voz.`;
      const fs = p.foco === 'todo' ? [] : Array.isArray(p.foco) ? p.foco : [p.foco];
      if (fs.some((l) => !ids.includes(l))) return `La parada ${i + 1} mira a un lugar que no existe.`;
      if ((p.flujo || []).some((f) => !ids.includes(f.de) || !ids.includes(f.a))) return `La parada ${i + 1} tiene un flujo con un lugar que no existe.`;
      if ((p.rotulos || []).some((r) => !ids.includes(r.en)) || (p.dato && !ids.includes(p.dato.en)) || (p.marca && !ids.includes(p.marca.en))) return `La parada ${i + 1} pone un rótulo en un lugar que no existe.`;
    }
    return cierre();
  }
  if (fmt === 'dialogo') {
    if (!Array.isArray(d.personajes) || d.personajes.length !== 2) return 'El diálogo necesita exactamente dos personajes.';
    const ids = d.personajes.map((p) => p.id);
    if (!Array.isArray(d.lineas) || !d.lineas.length) return 'Faltan las líneas del diálogo.';
    for (const [i, l] of d.lineas.entries()) if (!ids.includes(l.de) || typeof l.texto !== 'string') return `La línea ${i + 1} no tiene quién la dice o qué dice.`;
    return d.cierre ? cierre() : null;
  }
  if (fmt === 'pantalla') {
    if (typeof d.pregunta !== 'string' || typeof d.respuesta !== 'string') return 'Faltan la pregunta o la respuesta.';
    if (!d.tarjeta || typeof d.tarjeta.cifra !== 'number') return 'La tarjeta necesita una cifra numérica.';
    if (!d.titular) d.titular = 'Pregúntale a *tu contador*.';
    return null;
  }
  if (fmt === 'panel') {
    if (!Array.isArray(d.escenas) || !d.escenas.length) return 'Faltan las escenas.';
    for (const [i, e] of d.escenas.entries()) { if (typeof e.voz !== 'string' || typeof e.titular !== 'string') return `La escena ${i + 1} no tiene titular o voz.`; if (!e.tarjeta || !['planilla', 'documentos', 'formulario', 'checklist'].includes(e.tarjeta.tipo)) return `La escena ${i + 1} tiene una tarjeta desconocida.`; }
    return cierre();
  }
  if (fmt === 'secuencia') {
    const req = {texto: ['texto'], caos: ['tarjetas'], chat: ['pregunta', 'cifra'], sello: ['sello'], planilla: ['columnas', 'filas'], documentos: ['contador', 'items'], formulario: ['lineas', 'total'], checklist: ['items']};
    if (!Array.isArray(d.escenas) || !d.escenas.length) return 'Faltan las escenas.';
    for (const [i, e] of d.escenas.entries()) {
      if (!req[e.tipo]) return `La escena ${i + 1} tiene un tipo desconocido.`;
      if (req[e.tipo].some((k) => e[k] == null)) return `A la escena ${i + 1} (${e.tipo}) le faltan datos: ${req[e.tipo].join(', ')}.`;
      if (e.tipo === 'chat' && typeof e.cifra !== 'number') return `La cifra de la escena ${i + 1} debe ser un número.`;
    }
    return cierre();
  }
  if (SERIE.includes(fmt)) {
    if (!d.gancho || typeof d.gancho.texto !== 'string') return 'Falta el gancho (texto de apertura).';
    if (!Array.isArray(d.escenas) || !d.escenas.length) return 'Faltan las escenas.';
    const req = {niveles: ['item', 'nivel'], top: ['titulo'], boleta: ['nombre', 'valor'], grafico: ['hasta'], comparar: ['a', 'b'], calendario: ['cuando', 'que'], analogia: ['concepto', 'equivale'], tipos: ['nombre'], titular: ['comentario'], calculadora: ['operacion', 'resultado'], arbol: ['pregunta'], antesdespues: ['aspecto', 'antes', 'despues'], escenario: ['camino', 'texto'], medidor: ['texto', 'puntos'], carrera: ['hasta'], plazo: ['tarea'], adivina: ['pregunta', 'respuesta'], glosario: ['texto'], ciclo: ['paso'], iceberg: ['texto'], cascada: ['nombre', 'valor'], banderas: ['texto', 'color'], sipero: ['si', 'pero'], balanza: ['lado', 'texto'], piramide: ['nivel'], bingo: ['marca'], dicevs: ['dice', 'escucha'], notas: ['texto'], rafaga: ['pregunta', 'respuesta'], rutina: ['columna', 'texto'], error: ['linea', 'explicacion'], anatomia: ['linea', 'texto'], perdidas: ['error', 'costo'], postits: ['texto'], puntaje: ['opcion', 'nota'], letrachica: ['clausula', 'explicacion'], truco: ['palabra', 'significado'], ejercicio: ['paso'], wrapped: ['numero', 'etiqueta'], expectativa: ['expectativa', 'realidad'], envez: ['malo', 'bueno'], asiento: ['cuenta', 'lado', 'monto'], balance: ['operacion'], simulador: [], expediente: ['pista'], agenda: ['dia', 'texto'], norma: ['seccion', 'texto'], ficha: ['clave'], seguidor: ['texto'], pizarron: ['lineas'], liquidacion: ['tipo', 'concepto', 'monto'], rcv: ['fila', 'marca', 'nota'], f29: ['seccion', 'resultado'], escalera: ['paso', 'signo', 'monto'], radiografia: ['fila', 'texto'], planilla: ['celda', 'formula', 'valor'], libro: ['tema', 'teoria'], ley: ['cita', 'simple'], tramite: ['estado', 'paso'], portal: ['pantalla'], podcast: ['voz', 'vozExtra'], audios: ['voz', 'vozExtra'], noticiero: ['titular', 'voz', 'vozExtra'], debate: ['voz', 'vozExtra'], sketch: ['voz', 'vozExtra'], clase: ['voz', 'vozExtra'], consulta: ['voz', 'vozExtra'], carpeta: ['documento'], flujo: ['voz'], tabla: ['criterio'], tablero: ['indicador', 'estado', 'texto'], tutorial: ['paso', 'voz'], reaccion: ['punto', 'voz'], audiograma: ['idea', 'voz'], conviene: ['concepto', 'deltaA', 'deltaB', 'voz'], semaforo: ['gasto', 'luz', 'nota', 'voz'], bolsillo: ['concepto', 'descuento', 'voz'], whatsapp: ['titulo', 'detalle', 'voz'], test: ['pregunta', 'voz', 'vozExtra']}[fmt];
    if (fmt === 'semaforo' && d.escenas.some((e) => !['verde', 'amarillo', 'rojo'].includes(e.luz))) return 'Cada gasto del semáforo necesita luz verde, amarillo o rojo.';
    if (fmt === 'bolsillo' && (typeof d.ingreso?.monto !== 'number' || !d.ingreso?.etiqueta || d.escenas.some((e) => typeof e.descuento !== 'number'))) return 'Falta el ingreso inicial o algún descuento no es numérico.';
    if (fmt === 'whatsapp' && typeof d.mensaje !== 'string') return 'Falta el mensaje de consulta del cliente.';
    if (fmt === 'test' && d.escenas.some((e) => !Array.isArray(e.opciones) || e.opciones.length < 2 || typeof e.correcta !== 'number')) return 'Cada pregunta del test necesita al menos 2 opciones y cuál es la correcta.';
    if (fmt === 'tutorial' && (!Array.isArray(d.campos) || !d.campos.length || d.escenas.some((e) => !(e.paso >= 0 && e.paso < d.campos.length)))) return 'Faltan los campos del formulario o un paso apunta fuera de la lista.';
    if (fmt === 'reaccion' && typeof d.frase !== 'string') return 'Falta la frase o comentario a reaccionar.';
    if (fmt === 'conviene' && (typeof d.base !== 'number' || !d.opcionA?.nombre || !d.opcionB?.nombre || d.escenas.some((e) => typeof e.deltaA !== 'number' || typeof e.deltaB !== 'number'))) return 'Faltan el monto inicial, las dos opciones o las variaciones numéricas.';
    if (fmt === 'libro' && !d.libro?.titulo) return 'Falta el título del libro.';
    if (fmt === 'ley' && (!d.cuerpo || !d.articulo || !d.fuente)) return 'Faltan el cuerpo legal, el artículo o la fuente.';
    if (fmt === 'tramite' && (!d.lugar || d.escenas.some((e) => !['entra', 'fila', 'ventanilla', 'listo'].includes(e.estado)))) return 'Falta el lugar o un estado no es entra, fila, ventanilla o listo.';
    if (fmt === 'portal' && (!d.sitio || !d.organismo)) return 'Faltan el sitio o el organismo.';
    if (fmt === 'tablero' && d.escenas.some((e) => !['ok', 'ojo', 'alerta'].includes(e.estado) || !(e.nivel >= 0 && e.nivel <= 100))) return 'Cada indicador necesita un nivel de 0 a 100 y un estado (ok, ojo o alerta).';
    if (fmt === 'consulta' && !d.documento?.titulo) return 'Falta el título de la hoja.';
    if (['podcast', 'audios', 'noticiero', 'debate', 'sketch', 'clase', 'consulta'].includes(fmt) && (!d.a?.nombre || !d.b?.nombre || !d.a?.voz || !d.b?.voz)) return 'Faltan las dos personas (nombre y voz).';
    if (['norma', 'ficha'].includes(fmt) && (!d.norma || !d.norma.numero || !d.norma.fuente)) return 'Falta la norma con su número y su fuente oficial.';
    if (fmt === 'seguidor' && !d.pregunta?.texto) return 'Falta la pregunta.';
    if (fmt === 'rcv' && (!Array.isArray(d.filas) || d.escenas.some((e) => !(e.fila >= 0 && e.fila < d.filas.length)))) return 'Cada escena debe apuntar a una fila de la tabla.';
    if (fmt === 'radiografia' && (!d.a || !d.b || !Array.isArray(d.etiquetas) || d.escenas.some((e) => !(e.fila >= 0 && e.fila < d.etiquetas.length)))) return 'Faltan los dos documentos o una escena apunta a una fila que no existe.';
    if (fmt === 'pizarron' && d.escenas.some((e) => !Array.isArray(e.lineas) || !e.lineas.length)) return 'Cada escena del pizarrón necesita al menos una línea.';
    if (fmt === 'asiento') { if (!d.operacion) return 'Falta la operación.'; const s = d.escenas.reduce((a, e) => a + (e.lado === 'debe' ? e.monto : -e.monto), 0); if (Math.abs(s) > 0.5) return 'El asiento no cuadra: la suma del Debe debe ser igual a la del Haber.'; }
    if (fmt === 'balance') { const sm = (xs) => (xs || []).reduce((a, b) => a + b.monto, 0); const m = d.escenas.findIndex((e) => Math.abs(sm(e.activo) - sm(e.pasivo) - sm(e.patrimonio)) > 0.5); if (m >= 0) return `En la operación ${m + 1}, lo que entra al activo no es igual a lo que entra a pasivo + patrimonio.`; }
    if (fmt === 'simulador' && (!d.base || ['precio', 'unidades', 'costoUnit', 'fijos'].some((q) => typeof d.base[q] !== 'number'))) return 'El simulador necesita base: precio, unidades, costoUnit y fijos (números).';
    if (fmt === 'agenda' && (!d.mes || d.escenas.some((e) => !(e.dia >= 1 && e.dia <= (d.dias || 30))))) return 'Falta el mes o hay un día fuera del mes.';
    if (['error', 'anatomia'].includes(fmt)) { const n = d.documento?.lineas?.length; if (!n) return 'Falta el documento con sus filas.'; const m = d.escenas.findIndex((e) => !(e.linea >= 0 && e.linea < n)); if (m >= 0) return `La escena ${m + 1} apunta a una fila que no existe (0 a ${n - 1}).`; }
    if (fmt === 'letrachica') { const n = d.oferta?.clausulas?.length; if (!n) return 'Falta la oferta con su letra chica.'; if (d.escenas.some((e) => !(e.clausula >= 0 && e.clausula < n))) return `Cada escena apunta a una cláusula de 0 a ${n - 1}.`; }
    if (fmt === 'ejercicio' && !d.enunciado) return 'Falta el enunciado.';
    if (fmt === 'postits' && d.escenas.length > 6) return 'Máximo 6 notas.';
    if (fmt === 'cascada' && (!d.inicio || typeof d.inicio.valor !== 'number' || d.escenas.some((e) => typeof e.valor !== 'number'))) return 'El inicio y cada bloque necesitan un valor numérico.';
    if (fmt === 'balanza' && (!d.izquierda?.nombre || !d.derecha?.nombre)) return 'Faltan los nombres de los dos platillos.';
    if (fmt === 'bingo') { if (!Array.isArray(d.casillas) || d.casillas.length !== 9) return 'El bingo necesita exactamente 9 casillas.'; if (d.escenas.some((e) => !Array.isArray(e.marca) || e.marca.some((q) => !(q >= 0 && q <= 8)))) return 'Cada escena marca casillas del 0 al 8.'; }
    if (fmt === 'escenario' && (!Array.isArray(d.opciones) || d.opciones.length !== 2 || typeof d.situacion !== 'string')) return 'Faltan la situación o las dos opciones.';
    if (fmt === 'carrera') { const N = d.periodos?.length; if (!N || !Array.isArray(d.items) || d.items.length < 2) return 'Faltan los períodos o los elementos.'; if (d.items.some((x) => !Array.isArray(x.valores) || x.valores.length !== N || x.valores.some((v) => typeof v !== 'number'))) return `Cada elemento debe tener ${N} números, uno por período.`; }
    if (fmt === 'glosario' && !d.termino) return 'Falta el término.';
    if (['medidor', 'adivina'].includes(fmt) && d.escenas.some((e) => typeof (fmt === 'medidor' ? e.puntos : e.respuesta) !== 'number')) return fmt === 'medidor' ? 'Los puntos deben ser números.' : 'Cada respuesta debe ser un número.';
    if (fmt === 'arbol') { const u = d.escenas.length - 1; const m = d.escenas.findIndex((e, j) => (j < u ? !e.si === !e.no : !e.si || !e.no)); if (m >= 0) return m === u ? 'La última pregunta necesita resultado para sí y para no.' : `En la pregunta ${m + 1}, deja vacía una sola respuesta (la que baja a la siguiente).`; }
    if (fmt === 'titular' && (!d.captura || typeof d.captura.texto !== 'string')) return 'Falta la captura (el texto que se comenta).';
    if (fmt === 'calculadora' && d.escenas.some((e) => typeof e.resultado !== 'number')) return 'Cada resultado debe ser un número.';
    if (fmt === 'tipos' && d.escenas.length > 6) return 'Máximo 6 tipos.';
    for (const [i, e] of d.escenas.entries()) if (req.some((k) => e[k] == null)) return `A la escena ${i + 1} le faltan datos: ${req.join(', ')}.`;
    if (fmt === 'niveles') { const ids = (d.niveles?.length ? d.niveles : [{id: 'S'}, {id: 'A'}, {id: 'B'}, {id: 'C'}, {id: 'D'}]).map((n) => n.id); const m = d.escenas.findIndex((e) => !ids.includes(e.nivel)); if (m >= 0) return `La escena ${m + 1} va a un nivel que no existe (${ids.join(', ')}).`; }
    if (fmt === 'boleta') { if (typeof d.total !== 'number' || d.escenas.some((e) => typeof e.valor !== 'number')) return 'El total y los valores deben ser números.'; const suma = d.escenas.reduce((a, e) => a + e.valor, 0); if (Math.abs(suma - d.total) > 0.5) return `Las líneas suman ${suma.toLocaleString('es-CL')} y el total dice ${d.total.toLocaleString('es-CL')}: deben cuadrar.`; }
    if (fmt === 'grafico') { const N = d.etiquetas?.length; if (!N || !Array.isArray(d.series) || !d.series.length) return 'Faltan las etiquetas o las series.'; if (d.series.some((s) => !Array.isArray(s.valores) || s.valores.length !== N || s.valores.some((v) => typeof v !== 'number'))) return `Cada serie debe tener ${N} números, uno por etiqueta.`; }
    return cierre();
  }
  if (fmt === 'clip') {
    const req = {frase: ['texto'], cifra: ['valor', 'etiqueta'], lista: ['titulo', 'items'], mito: ['mito', 'realidad'], quiz: ['pregunta', 'opciones', 'correcta', 'explicacion'], barras: ['titulo', 'datos'], linea: ['titulo', 'datos'], dona: ['titulo', 'datos'], tiempo: ['titulo', 'hitos'], noticia: ['titular'], cierre: ['texto', 'cta']};
    if (!Array.isArray(d.escenas) || !d.escenas.length) return 'Faltan las escenas.';
    for (const [i, e] of d.escenas.entries()) {
      if (!req[e.tipo]) return `La escena ${i + 1} tiene un tipo desconocido.`;
      if (req[e.tipo].some((k) => e[k] == null)) return `A la escena ${i + 1} (${e.tipo}) le faltan datos: ${req[e.tipo].join(', ')}.`;
    }
    return null;
  }
  return 'Formato desconocido.';
};

// ---------- cierre orgánico: la voz nunca pide nada; el pie permite Síguenos/Guárdalo/Compártelo/Escríbenos ----------
// En la VOZ se bloquea cualquier llamado (síguenos, guárdalo, compártelo, comenta, escríbeme, cuéntame, etiqueta, etc.).
// En el PIE se permiten «Síguenos», «Guárdalo», «Compártelo» y «Escríbenos», y se bloquean «escríbeme» e invitaciones a comentar con 👇.
// En el VIDEO, los botones «Síguenos» (verde), «Guardar» y «Compartir» en pantalla sí están permitidos (no pasan por aquí).
const PIDE_ACCION = /(^|[^a-záéíóúñü])(s[ií]guenos|sigue a|gu[aá]rdal[oa]s?|guarda est[eao]|comp[aá]rte(lo|la|los|las)?|comparte con|com[eé]nta(lo|la|nos|me)?|en (?:los )?comentarios|dale like|me gusta|escr[ií]beme|escr[ií]benos|cu[eé]ntame|cu[eé]ntanos|etiqueta a|d[eé]jal[oa] en|d[eé]janos|env[ií]aselo|m[aá]ndaselo)(?![a-záéíóúñü])/i;
const PIDE_ACCION_PIE = /(^|[^a-záéíóúñü])(escr[ií]beme|com[eé]nta(lo|la|nos|me)?|en (?:los )?comentarios|cu[eé]ntame|cu[eé]ntanos|d[eé]jal[oa] en)(?![a-záéíóúñü])/i;
const fTextosVoz = (d) => {
  const out = [];
  const walk = (x, clave, ruta) => {
    if (typeof x === 'string') { if (/^voz(Extra)?$/.test(clave)) out.push([ruta, x]); return; }
    if (Array.isArray(x)) return x.forEach((v, i) => walk(v, clave, `${ruta} ${i + 1}`));
    if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) if (k !== 'pie') walk(v, k, k === 'escenas' || k === 'paradas' || k === 'lineas' ? (k === 'escenas' ? 'escena' : k === 'paradas' ? 'parada' : 'línea') : ruta || k);
  };
  walk(d, '', '');
  // lo que se lee en voz alta cuando no hay campo «voz»
  if (d.cierre && typeof d.cierre.leccion === 'string' && !d.cierre.voz) out.push(['cierre', d.cierre.leccion]);
  if (d.gancho && typeof d.gancho.texto === 'string' && !d.gancho.voz) out.push(['gancho', d.gancho.texto]);
  (Array.isArray(d.lineas) ? d.lineas : []).forEach((l, i) => { if (l && typeof l.texto === 'string') out.push([`línea ${i + 1}`, l.texto]); });
  for (const k of ['pregunta', 'respuesta']) if (typeof d[k] === 'string') out.push([k, d[k]]);
  return out;
};
const fPideAccion = (d) => {
  if (!d || typeof d !== 'object') return null;
  for (const [donde, txt] of fTextosVoz(d)) {
    const m = txt.match(PIDE_ACCION);
    if (m) return `La voz (${donde || 'texto'}) pide una acción: «${m[2]}». La voz termina con la conclusión, sin pedir que sigan, guarden, compartan, comenten ni escriban.`;
  }
  if (typeof d.pie === 'string') {
    const m = d.pie.match(PIDE_ACCION_PIE);
    if (m) return `El texto de publicación contiene «${m[2]}». Usa «Escríbenos» (en plural) y evita invitaciones a comentar.`;
    if (d.pie.includes('👇')) return 'El texto de publicación tiene 👇. Quita las invitaciones a comentar y termina con «¿Dudas con tu caso? Escríbenos.»';
  }
  return null;
};
// estructura + cierre orgánico (para aplicar cambios, escribir con Claude y guardar o pedir el vídeo)
const fValidar = (fmt, d) => fValidarBase(fmt, d) || fPideAccion(d);

// ---------- vista previa ----------
const fPintar = () => {
  const total = fDur();
  try { HT.pintarFormato($('fView'), fFmt, fDatos, Math.min(fT, total - 0.04)); } catch {}
  $('fTime').textContent = `${fmt(fT)} / ${fmt(total)}`; $('fBadge').textContent = fmt(fT);
  $('fBarFill').style.width = (100 * fT / total) + '%';
};
const fTick = (ts) => {
  if (!fPlaying) return;
  const dt = fLast ? (ts - fLast) / 1000 : 0; fLast = ts; fT += dt;
  if (fT >= fDur()) { fT = fDur() - 0.04; fStop(); }
  fPintar();
  if (fPlaying) fRaf = requestAnimationFrame(fTick);
};
function fStop() { fPlaying = false; cancelAnimationFrame(fRaf); const b = $('fPlay'); if (b) b.textContent = '▶ Reproducir'; }
$('fPlay').addEventListener('click', () => {
  if (fPlaying) return fStop();
  if (fT >= fDur() - 0.1) fT = 0;
  fPlaying = true; fLast = 0; $('fPlay').textContent = '❚❚ Pausa'; fRaf = requestAnimationFrame(fTick);
});
$('fBar').addEventListener('click', (e) => { const r = e.currentTarget.getBoundingClientRect(); fT = ((e.clientX - r.left) / r.width) * fDur(); fPintar(); });

// ---------- editor de textos ----------
const fCampo = (label, valor, set, rows) => {
  const el = rows ? h('textarea', {rows}) : h('input', {type: 'text'});
  el.value = valor ?? '';
  el.addEventListener('input', (e) => { set(e.target.value); fCambio(true); });
  return h('label', {class: 'f'}, label, el);
};
const fGrupo = (titulo, ...campos) => h('div', {class: 'stack fgrupo'}, h('h3', {}, titulo), ...campos);
const fCampos = () => {
  const d = fDatos, box = $('fCampos'); box.textContent = '';
  const g = camposConfig(d);
  if (fFmt === 'secuencia' || fFmt === 'clip') d.escenas.forEach((e, i) => g.push(fGrupo(`Escena ${i + 1} · ${TIPO_N[e.tipo] || e.tipo}`, ...camposGenericos(e), ...(fFmt === 'secuencia' ? camposTarjeta(e) : []))));
  if (fFmt === 'info' || fFmt === 'panel') g.push(fGrupo('Serie', fCampo('Nombre de la serie (opcional)', d.serie, (v) => { if (v) d.serie = v; else delete d.serie; })));
  if (fFmt === 'info') d.escenas.forEach((e, i) => g.push(fGrupo(`Escena ${i + 1}`, fCampo('Etiqueta', e.etiqueta, (v) => { e.etiqueta = v || undefined; }), fCampo('Voz y texto de arriba (*palabra* = en color)', e.voz, (v) => { e.voz = v; }, 3), fCampo('Fuente', e.fuente, (v) => { e.fuente = v || undefined; }),
    ...(e.grafico?.tipo === 'reparto' ? [(() => { const c = fCampo('Encabezado del reparto', e.grafico.encabezado ?? '', (v) => { if (v) e.grafico.encabezado = v; else delete e.grafico.encabezado; }); c.querySelector('input').setAttribute('placeholder', 'De cada (sugerido)'); return c; })()] : []))));
  if (fFmt === 'panel') d.escenas.forEach((e, i) => g.push(fGrupo(`Escena ${i + 1}`, fCampo('Titular (*palabra* = subrayada)', e.titular, (v) => { e.titular = v; }), fCampo('Voz', e.voz, (v) => { e.voz = v; }, 3), fCampo('Fuente', e.fuente, (v) => { e.fuente = v || undefined; }), ...camposTarjeta(e.tarjeta))));
  if (fFmt === 'recorrido') d.paradas.forEach((p, i) => g.push(fGrupo(`Parada ${i + 1}`, fCampo('Reloj', p.reloj, (v) => { p.reloj = v || undefined; }), fCampo('Voz y texto de arriba (*palabra* = en color)', p.voz, (v) => { p.voz = v; }, 3), fCampo('Fuente', p.fuente, (v) => { p.fuente = v || undefined; }))));
  if (fFmt === 'dialogo') {
    g.push(fGrupo('Personajes', ...d.personajes.map((p, i) => fCampo(`${i === 0 ? 'Izquierda' : 'Derecha'} (${p.tipo === 'mujer' ? 'voz de Dora' : 'voz de Alex'})`, p.nombre, (v) => { p.nombre = v; }))));
    g.push(fGrupo('Conversación', ...d.lineas.map((l, i) => fCampo(`${i + 1}. ${d.personajes.find((p) => p.id === l.de)?.nombre ?? l.de}`, l.texto, (v) => { l.texto = v; }, 2))));
  }
  if (fFmt === 'pantalla') g.push(fGrupo('Pantalla', fCampo('Titular (*palabra* = en color)', d.titular, (v) => { d.titular = v; }), fCampo('Pregunta (la lee Alex)', d.pregunta, (v) => { d.pregunta = v; }, 2), fCampo('Respuesta (la lee Dora)', d.respuesta, (v) => { d.respuesta = v; }, 3),
    fCampo('Etiqueta de la cifra', d.tarjeta.etiqueta, (v) => { d.tarjeta.etiqueta = v; }), fCampo('Nota de la tarjeta', d.tarjeta.nota, (v) => { d.tarjeta.nota = v || undefined; }), fCampo('Fuente', d.tarjeta.fuente, (v) => { d.tarjeta.fuente = v || undefined; }), fCampo('Botón', d.boton, (v) => { d.boton = v; })));
  if (SERIE.includes(fFmt)) {
    const esImpacto = d.gancho.modo === 'impacto' || (!d.gancho.modo && d.edicion === 'dinamica');
    g.push(fGrupo('Título y gancho', fCampo('Título (queda arriba; *palabra* = en color)', d.titulo, (v) => { d.titulo = v; }, 2), fCampo('Gancho (*palabra* = en color)', d.gancho.texto, (v) => { d.gancho.texto = v; }, 2), fCampo('Voz del gancho', d.gancho.voz, (v) => { d.gancho.voz = v || undefined; }, 2),
      fSelect('Estilo de edición (alternativa)', [['clasica', 'Clásica (actual por defecto)'], ['dinamica', 'Dinámica (impacto en seg. 0 + transiciones ágiles)']], d.edicion || 'clasica', (v) => { if (v === 'clasica') delete d.edicion; else d.edicion = v; }),
      fSelect('Apertura del gancho', [['', 'Automática según estilo de edición'], ['clasico', 'Texto cinético clásico'], ['impacto', 'Tarjeta de impacto inmediata (seg. 0)']], d.gancho.modo || '', (v) => { if (v) d.gancho.modo = v; else delete d.gancho.modo; }),
      ...(esImpacto ? [fCampo('Etiqueta de alerta arriba (opcional, ej. OJO CON EL SII)', d.gancho.alerta, (v) => { if (v.trim()) d.gancho.alerta = v.trim(); else delete d.gancho.alerta; }), fCampo('Dato o remate visual del gancho (opcional)', d.gancho.dato, (v) => { if (v.trim()) d.gancho.dato = v.trim(); else delete d.gancho.dato; })] : []),
      ...(fFmt === 'niveles' ? [fCampo('Criterio (bajo el título)', d.criterio, (v) => { d.criterio = v || undefined; }), (() => { const c = fCampo('Niveles (separados por coma)', (d.niveles || []).map((n) => n.id).join(', '), (v) => { const ids = v.split(',').map((x) => x.trim()).filter(Boolean).slice(0, 6); if (ids.length) d.niveles = ids.map((id) => ({id})); else delete d.niveles; }); c.querySelector('input').setAttribute('placeholder', 'S, A, B, C, D (sugeridos)'); return c; })()] : []),
      ...(fFmt === 'comparar' ? [fSelect('Modo', [['versus', 'Esto o aquello (sugerido)'], ['sino', 'Así sí / así no']], d.modo || 'versus', (v) => { if (v === 'versus') delete d.modo; else d.modo = v; }), fCampo('Columna izquierda', d.a?.nombre ?? '', (v) => { if (v) d.a = {...(d.a || {}), nombre: v}; else delete d.a; }), fCampo('Columna derecha', d.b?.nombre ?? '', (v) => { if (v) d.b = {...(d.b || {}), nombre: v}; else delete d.b; })] : []),
      ...(fFmt === 'analogia' ? [fSelect('Objeto', [['balde', 'Balde que se llena y se vacía (sugerido)'], ['pizza', 'Pizza que se reparte'], ['icono', 'Un ícono']], d.objeto || 'balde', (v) => { if (v === 'balde') delete d.objeto; else d.objeto = v; }), fCampo('Ícono (si el objeto es un ícono)', d.icono, (v) => { d.icono = v || undefined; })] : []),
      ...(fFmt === 'escenario' ? [fCampo('Situación', d.situacion, (v) => { d.situacion = v; }, 2), ...d.opciones.map((o, j) => fCampo(`Camino ${j + 1}`, o.nombre, (v) => { o.nombre = v; }))] : []),
      ...(fFmt === 'medidor' ? [fCampo('Qué mide (bajo el medidor)', d.rotulo, (v) => { d.rotulo = v || undefined; }), (() => { const c = fCampo('Zonas (tres, separadas por coma)', (d.zonas || []).join(', '), (v) => { const z = v.split(',').map((x) => x.trim()).filter(Boolean); if (z.length === 3) d.zonas = z; else delete d.zonas; }); c.querySelector('input').setAttribute('placeholder', 'Bajo, Medio, Alto (sugeridas)'); return c; })()] : []),
      ...(fFmt === 'plazo' ? [fCampo('Evento ("el cierre de mes")', d.evento, (v) => { d.evento = v; }), fCampo('Fecha (opcional)', d.fecha, (v) => { d.fecha = v || undefined; })] : []),
      ...(fFmt === 'glosario' ? [fCampo('Término', d.termino, (v) => { d.termino = v; d.titulo = v; }), fCampo('Categoría', d.categoria, (v) => { d.categoria = v || undefined; }), fCampo('Serie', d.serie, (v) => { d.serie = v || undefined; })] : []),
      ...(fFmt === 'iceberg' ? [fCampo('Rótulo de arriba', d.arriba, (v) => { d.arriba = v || undefined; }), fCampo('Rótulo de abajo', d.abajo, (v) => { d.abajo = v || undefined; })] : []),
      ...(fFmt === 'cascada' ? [fCampo('Barra inicial', d.inicio.nombre, (v) => { d.inicio.nombre = v; }), fCampo('Monto inicial', String(d.inicio.valor), (v) => { const n = Number(String(v).replace(/[.$\s]/g, '').replace(',', '.')); if (Number.isFinite(n)) d.inicio.valor = n; }), fCampo('Barra final', d.final, (v) => { d.final = v || undefined; })] : []),
      ...(fFmt === 'balanza' ? [fCampo('Platillo izquierdo', d.izquierda.nombre, (v) => { d.izquierda.nombre = v; }), fCampo('Platillo derecho', d.derecha.nombre, (v) => { d.derecha.nombre = v; })] : []),
      ...(fFmt === 'bingo' ? [fCampo('Casillas (9, una por línea)', d.casillas.map((c) => c.texto).join('\n'), (v) => { const xs = v.split('\n').map((x) => x.trim()).filter(Boolean); if (xs.length === 9) xs.forEach((x, q) => { d.casillas[q].texto = x; }); }, 9), fCampo('Pregunta final', d.pregunta, (v) => { d.pregunta = v || undefined; })] : []),
      ...(fFmt === 'notas' ? [fCampo('Título de la nota', d.nota, (v) => { d.nota = v || undefined; }), fCampo('Bajo el título', d.fecha, (v) => { d.fecha = v || undefined; })] : []),
      ...(fFmt === 'dicevs' ? [fCampo('Rótulo de arriba', d.dice?.rotulo ?? '', (v) => { if (v) d.dice = {...(d.dice || {icono: 'briefcase'}), rotulo: v}; else delete d.dice; }), fCampo('Rótulo de abajo', d.escucha?.rotulo ?? '', (v) => { if (v) d.escucha = {...(d.escucha || {icono: 'ear'}), rotulo: v}; else delete d.escucha; })] : []),
      ...(['error', 'anatomia'].includes(fFmt) ? (() => { const doc = d.documento; return [fCampo('Título del documento', doc.titulo, (v) => { doc.titulo = v; }), fCampo('Subtítulo', doc.subtitulo, (v) => { doc.subtitulo = v || undefined; }), fCampo('Filas (una por línea: etiqueta | valor)', doc.lineas.map((l) => `${l.etiqueta} | ${l.valor}`).join('\n'), (v) => { const ls = v.split('\n').map((x) => x.split('|')).filter((x) => x[0].trim()).map(([a, b]) => ({etiqueta: a.trim(), valor: (b || '').trim()})); if (ls.length) doc.lineas = ls; }, 6)]; })() : []),
      ...(fFmt === 'rutina' ? [(() => { const c = fCampo('Columnas (tres, separadas por coma)', (d.columnas || []).join(', '), (v) => { const z = v.split(',').map((x) => x.trim()).filter(Boolean); if (z.length === 3) d.columnas = z; else delete d.columnas; }); c.querySelector('input').setAttribute('placeholder', 'Cada día, Cada semana, Cada mes (sugeridas)'); return c; })()] : []),
      ...(fFmt === 'perdidas' ? [fCampo('Rótulo del contador', d.rotulo, (v) => { d.rotulo = v || undefined; })] : []),
      ...(fFmt === 'puntaje' ? [fCampo('Criterio', d.criterio, (v) => { d.criterio = v || undefined; }, 2)] : []),
      ...(fFmt === 'letrachica' ? [fCampo('Titular de la oferta', d.oferta.titular, (v) => { d.oferta.titular = v; }), fCampo('Bajada', d.oferta.bajada, (v) => { d.oferta.bajada = v || undefined; }), fCampo('Letra chica (una cláusula por línea)', d.oferta.clausulas.join('\n'), (v) => { const xs = v.split('\n').map((x) => x.trim()).filter(Boolean); if (xs.length) d.oferta.clausulas = xs; }, 6)] : []),
      ...(fFmt === 'ejercicio' ? [fCampo('Enunciado', d.enunciado, (v) => { d.enunciado = v; }, 3)] : []),
      ...(fFmt === 'asiento' ? [fCampo('Operación', d.operacion, (v) => { d.operacion = v; }, 2), fCampo('Fecha', d.fecha, (v) => { d.fecha = v || undefined; }), fCampo('Glosa', d.glosa, (v) => { d.glosa = v || undefined; }, 2)] : []),
      ...(fFmt === 'simulador' ? ['precio', 'unidades', 'costoUnit', 'fijos'].map((q) => fCampo({precio: 'Precio inicial', unidades: 'Unidades al mes (inicio)', costoUnit: 'Costo por unidad (inicio)', fijos: 'Gastos fijos del mes (inicio)'}[q], String(d.base[q]), (v) => { const n = Number(String(v).replace(/[.$\s]/g, '').replace(',', '.')); if (Number.isFinite(n)) d.base[q] = n; })) : []),
      ...(fFmt === 'expediente' ? [fCampo('Número de caso', d.caso, (v) => { d.caso = v || undefined; }), fCampo('Sello final', d.sello, (v) => { d.sello = v || undefined; })] : []),
      ...(fFmt === 'agenda' ? [fCampo('Mes', d.mes, (v) => { d.mes = v; }), fSelect('El día 1 cae en', ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map((x, q) => [String(q), x]), String(d.primerDia ?? 0), (v) => { d.primerDia = Number(v); }), fSelect('Días del mes', [['28', '28'], ['29', '29'], ['30', '30'], ['31', '31']], String(d.dias ?? 30), (v) => { d.dias = Number(v); })] : []),
      ...(fFmt === 'wrapped' ? [fCampo('Año', d.anio, (v) => { d.anio = v || undefined; })] : []),
      ...(['norma', 'ficha'].includes(fFmt) ? [fCampo('Tipo de norma', d.norma.tipo, (v) => { d.norma.tipo = v; }), fCampo('Número', d.norma.numero, (v) => { d.norma.numero = v; }), fCampo('Fecha', d.norma.fecha, (v) => { d.norma.fecha = v; }), fCampo('Organismo', d.norma.organismo, (v) => { d.norma.organismo = v; }), ...(fFmt === 'ficha' ? [fCampo('Materia', d.norma.materia, (v) => { d.norma.materia = v; }, 2), fCampo('Timbre de vigencia', d.norma.vigencia, (v) => { d.norma.vigencia = v || undefined; })] : []), fCampo('Fuente oficial', d.norma.fuente, (v) => { d.norma.fuente = v; })] : []),
      ...(fFmt === 'seguidor' ? [fCampo('Pregunta', d.pregunta.texto, (v) => { d.pregunta.texto = v; }, 2), fCampo('Rótulo de la pregunta', d.pregunta.de, (v) => { d.pregunta.de = v || undefined; })] : []),
      ...(fFmt === 'liquidacion' ? [fCampo('Empresa (ficticia)', d.empresa, (v) => { d.empresa = v || undefined; }), fCampo('Trabajador (ficticio)', d.trabajador, (v) => { d.trabajador = v || undefined; }), fCampo('Periodo', d.periodo, (v) => { d.periodo = v || undefined; })] : []),
      ...(fFmt === 'rcv' ? [fCampo('Libro', d.libro, (v) => { d.libro = v || undefined; }), fCampo('Periodo', d.periodo, (v) => { d.periodo = v || undefined; }), fCampo('Filas (una por línea: documento | folio | contraparte | total | estado)', d.filas.map((r) => [r.doc, r.folio, r.contraparte, r.total, r.estado || ''].join(' | ')).join('\n'), (v) => { const fs = v.split('\n').map((x) => x.split('|').map((y) => y.trim())).filter((x) => x[0]).map(([doc, folio, contraparte, total, estado]) => ({doc, folio: folio || '', contraparte: contraparte || '', total: Number(String(total || '0').replace(/[.$\s]/g, '')) || 0, ...(estado ? {estado} : {})})); if (fs.length) d.filas = fs; }, 5)] : []),
      ...(SERIE.includes(fFmt) ? [fCampo('Serie: nombre (opcional, ej. «Regímenes tributarios»)', d.serie?.nombre ?? '', (v) => { if (v) d.serie = {numero: 1, total: 3, ...(d.serie || {}), nombre: v}; else delete d.serie; }),
        ...(d.serie ? [fCampo('Serie: número de este vídeo', String(d.serie.numero), (v) => { const n = parseInt(v, 10); if (n > 0) d.serie.numero = n; }), fCampo('Serie: total de vídeos', String(d.serie.total), (v) => { const n = parseInt(v, 10); if (n > 0) d.serie.total = n; }), fCampo('Serie: qué viene en el siguiente', d.serie.siguiente ?? '', (v) => { if (v) d.serie.siguiente = v; else delete d.serie.siguiente; })] : [])] : []),
      ...(fFmt === 'tabla' ? d.columnas.flatMap((c, q) => [fCampo(`Columna ${q + 1}: nombre`, c.nombre, (v) => { c.nombre = v; }), fCampo(`Columna ${q + 1}: bajada (ej. 14 D N°3)`, c.sub, (v) => { c.sub = v || undefined; }), fCampo(`Columna ${q + 1}: ícono (Lucide)`, c.icono, (v) => { c.icono = v || undefined; })]) : []),
      ...(fFmt === 'f29' ? [fCampo('Rótulo', d.rotulo, (v) => { d.rotulo = v || undefined; }), fCampo('Periodo', d.periodo, (v) => { d.periodo = v || undefined; })] : []),
      ...(fFmt === 'radiografia' ? [fCampo('Documento izquierdo', d.a.titulo, (v) => { d.a.titulo = v; }), fCampo('Documento derecho', d.b.titulo, (v) => { d.b.titulo = v; }), fCampo('Filas (una por línea: etiqueta | izquierda | derecha)', d.etiquetas.map((et, q) => [et, d.a.filas[q] || '', d.b.filas[q] || ''].join(' | ')).join('\n'), (v) => { const fs = v.split('\n').map((x) => x.split('|').map((y) => y.trim())).filter((x) => x[0]); if (fs.length) { d.etiquetas = fs.map((x) => x[0]); d.a.filas = fs.map((x) => x[1] || ''); d.b.filas = fs.map((x) => x[2] || ''); } }, 6)] : []),
      ...(fFmt === 'planilla' ? [fCampo('Celdas iniciales (una por línea: celda | valor)', d.celdas.map((c) => `${c.celda} | ${c.valor}`).join('\n'), (v) => { const cs = v.split('\n').map((x) => x.split('|').map((y) => y.trim())).filter((x) => /^[A-C][1-8]$/i.test(x[0])).map(([celda, valor]) => ({celda: celda.toUpperCase(), valor: valor || ''})); d.celdas = cs; }, 5)] : []),
      ...(fFmt === 'libro' ? [fCampo('Título del libro', d.libro.titulo, (v) => { d.libro.titulo = v; }), fCampo('Subtítulo', d.libro.subtitulo, (v) => { d.libro.subtitulo = v || undefined; })] : []),
      ...(fFmt === 'ley' ? [fCampo('Cuerpo legal o norma', d.cuerpo, (v) => { d.cuerpo = v; }), fCampo('Artículo', d.articulo, (v) => { d.articulo = v; }), fCampo('Fuente oficial', d.fuente, (v) => { d.fuente = v; })] : []),
      ...(fFmt === 'tramite' ? [fCampo('Lugar (solo el nombre, sin logos)', d.lugar, (v) => { d.lugar = v; }), fCampo('Número de atención', String(d.numero ?? 47), (v) => { const n = parseInt(v, 10); if (n > 0) d.numero = n; })] : []),
      ...(['podcast', 'audios', 'noticiero', 'debate', 'sketch', 'clase', 'consulta'].includes(fFmt) ? ['a', 'b'].flatMap((q) => [fCampo(q === 'a' ? 'Primera persona (habla en «Voz»)' : 'Segunda persona (habla en «Respuesta»)', d[q].nombre, (v) => { d[q].nombre = v; }), fSelect('Se ve como', [['', 'Según la voz (Catalina, Sofía y Dora = mujer)'], ['mujer', 'Mujer'], ['hombre', 'Hombre']], d[q].genero || '', (v) => { if (v) d[q].genero = v; else delete d[q].genero; }), ...(!['audios', 'sketch', 'clase', 'consulta'].includes(fFmt) ? [fCampo('Su rol', d[q].rol, (v) => { d[q].rol = v || undefined; })] : []), fSelect('Su voz', [['manuel', 'Manuel (su voz clonada, principal)'], ['catalina', 'Catalina (mujer real clonada)'], ['lorenzo', 'Lorenzo (hombre chileno natural · rápida)'], ['catalina_cl', 'Catalina CL (mujer chilena natural · rápida)'], ['gonzalo', 'Gonzalo (hombre neutro natural)'], ['salome', 'Salomé (mujer neutra natural)'], ['sofia', 'Sofía (mujer chilena diseñada)'], ['alex', 'Alex (hombre)'], ['dora', 'Dora (mujer)'], ['santa', 'Santa (hombre, grave)'], ['tomas', 'Tomás (hombre, grave)'], ['sofia_anterior', 'Sofía anterior (mujer)']].filter(([v]) => !(typeof OCULTOS !== 'undefined' && OCULTOS.voces.has(v)) || v === d[q].voz), d[q].voz, (v) => { d[q].voz = v; })]) : [fSelect('Voz que narra', [['', 'Voz principal (Manuel)'], ['manuel', 'Manuel (su voz clonada)'], ['catalina', 'Catalina (mujer real clonada)'], ['lorenzo', 'Lorenzo (hombre chileno natural · rápida)'], ['catalina_cl', 'Catalina CL (mujer chilena natural · rápida)'], ['gonzalo', 'Gonzalo (hombre neutro natural)'], ['salome', 'Salomé (mujer neutra natural)'], ['sofia', 'Sofía (mujer chilena diseñada)'], ['dora', 'Dora'], ['alex', 'Alex'], ['tomas', 'Tomás']], d.hablante || '', (v) => { if (v) d.hablante = v; else delete d.hablante; })]),
      ...(['podcast', 'noticiero'].includes(fFmt) ? [fCampo('Nombre del programa', d.programa, (v) => { d.programa = v || undefined; })] : []),
      ...(fFmt === 'audios' ? [fCampo('Nombre arriba del chat', d.contacto, (v) => { d.contacto = v || undefined; })] : []),
      ...(fFmt === 'carpeta' ? [fCampo('Rótulo de la lista', d.rotulo, (v) => { d.rotulo = v || undefined; })] : []),
      ...(['sketch', 'consulta'].includes(fFmt) ? [fCampo('Lugar', d.lugar, (v) => { d.lugar = v || undefined; })] : []),
      ...(fFmt === 'clase' ? [fSelect('Sala', [['universidad', 'Universidad (pizarra blanca)'], ['colegio', 'Colegio (pizarra verde)']], d.nivel || 'universidad', (v) => { d.nivel = v; }), fCampo('Ramo o sala', d.sala, (v) => { d.sala = v || undefined; })] : []),
      ...(fFmt === 'consulta' ? [fCampo('Título de la hoja', d.documento.titulo, (v) => { d.documento.titulo = v; }), fCampo('Bajo el título', d.documento.subtitulo, (v) => { d.documento.subtitulo = v || undefined; })] : []),
      ...(fFmt === 'portal' ? [fCampo('Sitio', d.sitio, (v) => { d.sitio = v; }), fCampo('Encabezado (organismo · pantalla de ejemplo)', d.organismo, (v) => { d.organismo = v; })] : []),
      ...(fFmt === 'tutorial' ? [fCampo('Dirección de ejemplo', d.portal, (v) => { d.portal = v || undefined; }), fCampo('Subtítulo de la ventana', d.subtitulo, (v) => { d.subtitulo = v || undefined; }), fCampo('Campos (uno por línea: etiqueta | valor | tipo | nota)', d.campos.map((c) => [c.etiqueta, c.valor, c.tipo || 'input', c.nota || ''].join(' | ')).join('\n'), (v) => { const cs = v.split('\n').map((x) => x.split('|').map((y) => y.trim())).filter((x) => x[0]).map(([etiqueta, valor, tipo, nota]) => ({etiqueta, valor: valor || '', ...(tipo && ['input', 'select', 'boton', 'alerta', 'resultado'].includes(tipo) ? {tipo} : {}), ...(nota ? {nota} : {})})); if (cs.length) d.campos = cs; }, 5)] : []),
      ...(fFmt === 'reaccion' ? [fCampo('Frase o mito (*palabra* = resaltada)', d.frase, (v) => { d.frase = v; }, 2), fCampo('Encabezado superior', d.autor, (v) => { d.autor = v || undefined; }), fCampo('Contexto', d.contexto, (v) => { d.contexto = v || undefined; }), fCampo('Nombre abajo (contador/a)', d.contador?.nombre ?? 'Tu contador', (v) => { d.contador = {...(d.contador || {}), nombre: v}; }), fSelect('Avatar abajo', [['hombre', 'Hombre'], ['mujer', 'Mujer']], d.contador?.genero || 'hombre', (v) => { d.contador = {...(d.contador || {nombre: 'Tu contador'}), genero: v}; })] : []),
      ...(fFmt === 'audiograma' ? [fCampo('Categoría', d.categoria, (v) => { d.categoria = v || undefined; }), fCampo('Autor', d.autor?.nombre ?? 'Creando Gestión', (v) => { d.autor = {...(d.autor || {}), nombre: v}; }), fCampo('Rol', d.autor?.rol ?? '', (v) => { d.autor = {...(d.autor || {nombre: 'Creando Gestión'}), rol: v || undefined}; }), fSelect('Avatar', [['hombre', 'Hombre'], ['mujer', 'Mujer']], d.autor?.genero || 'hombre', (v) => { d.autor = {...(d.autor || {nombre: 'Creando Gestión'}), genero: v}; })] : []),
      ...(fFmt === 'conviene' ? [fCampo('Supuesto base', d.supuesto, (v) => { d.supuesto = v; }), fCampo('Monto inicial ($)', String(d.base), (v) => { const n = Number(String(v).replace(/[.$\s]/g, '')); if (Number.isFinite(n)) d.base = n; }), fCampo('Opción A: nombre', d.opcionA.nombre, (v) => { d.opcionA.nombre = v; }), fCampo('Opción A: bajada', d.opcionA.sub, (v) => { d.opcionA.sub = v || undefined; }), fCampo('Opción B: nombre', d.opcionB.nombre, (v) => { d.opcionB.nombre = v; }), fCampo('Opción B: bajada', d.opcionB.sub, (v) => { d.opcionB.sub = v || undefined; }), fSelect('Opción que conviene más', [['', 'Sin coronar'], ['a', 'Opción A'], ['b', 'Opción B']], d.ganador || '', (v) => { if (v) d.ganador = v; else delete d.ganador; }), fCampo('Veredicto final', d.veredicto, (v) => { d.veredicto = v || undefined; }, 2)] : []),
      ...(fFmt === 'semaforo' ? [fCampo('Subtítulo opcional', d.subtitulo, (v) => { d.subtitulo = v || undefined; })] : []),
      ...(fFmt === 'bolsillo' ? [fCampo('Etiqueta del ingreso inicial', d.ingreso?.etiqueta ?? 'Venta bruta', (v) => { d.ingreso = {...(d.ingreso || {monto: 0}), etiqueta: v}; }), fCampo('Monto inicial ($)', String(d.ingreso?.monto ?? 0), (v) => { const n = Number(String(v).replace(/[.$\s]/g, '')); if (Number.isFinite(n)) d.ingreso = {...(d.ingreso || {etiqueta: 'Venta'}), monto: n}; }), fCampo('Etiqueta del saldo en vivo', d.etiquetaFinal, (v) => { d.etiquetaFinal = v || undefined; })] : []),
      ...(fFmt === 'whatsapp' ? [fCampo('Nombre arriba del chat', d.cliente, (v) => { d.cliente = v || undefined; }), fCampo('Consulta del cliente (*palabra* = resaltada)', d.mensaje, (v) => { d.mensaje = v; }, 3), fCampo('Hora del mensaje (ej. 09:42)', d.hora, (v) => { d.hora = v || undefined; })] : []),
      ...(fFmt === 'ciclo' ? [fCampo('Texto al centro', d.centro, (v) => { d.centro = v || undefined; })] : []),
      ...(fFmt === 'antesdespues' ? [fCampo('Rótulo izquierdo', d.antes, (v) => { d.antes = v || undefined; }), fCampo('Rótulo derecho', d.despues, (v) => { d.despues = v || undefined; })] : []),
      ...(fFmt === 'tipos' ? [fCampo('Pregunta final', d.pregunta, (v) => { d.pregunta = v || undefined; })] : []),
      ...(fFmt === 'titular' ? [fSelect('Qué se comenta', [['comentario', 'Un comentario (sugerido)'], ['post', 'Una publicación'], ['titular', 'Un titular']], d.captura.tipo || 'comentario', (v) => { d.captura.tipo = v; }), fCampo('Texto de la captura', d.captura.texto, (v) => { d.captura.texto = v; }, 2), fCampo('Fuente (o "Ejemplo")', d.captura.fuente, (v) => { d.captura.fuente = v || undefined; })] : []),
      ...(fFmt === 'boleta' ? [fCampo('Encabezado del comprobante', d.comercio, (v) => { d.comercio = v || undefined; }), fCampo('Nota al pie del comprobante', d.nota, (v) => { d.nota = v || undefined; })] : [])));
    const ET = {item: 'Elemento', gasto: 'Gasto o práctica', nivel: fFmt === 'piramide' ? 'Nivel' : 'Nivel (id de la fila)', razon: 'Razón', titulo: 'Título', detalle: 'Detalle', nombre: fFmt === 'tipos' ? 'Nombre del tipo' : 'Línea', rasgo: 'Rasgo', criterio: 'Criterio', a: 'Izquierda', b: 'Derecha', cuando: 'Cuándo', que: 'Qué pasa', concepto: 'Concepto', equivale: 'Equivale a', resalta: 'Frase a subrayar (igual que en la captura)', comentario: 'Comentario', operacion: 'Operación', etiqueta: 'Etiqueta del resultado', pregunta: 'Pregunta', si: 'Si responde sí → resultado (vacío = sigue)', no: 'Si responde no → resultado (vacío = sigue)', aspecto: 'Aspecto', antes: 'Antes', despues: 'Después', texto: 'Texto', tarea: 'Tarea', pista: 'Pista', explicacion: 'Explicación', vozExtra: 'Voz de la respuesta', paso: 'Paso', frasco: 'Frasco', tema: 'Tema', dice: 'Lo que dice', escucha: 'Lo que escuchas', error: 'Error', opcion: 'Opción', medida: 'Medida', ingrediente: 'Ingrediente', seccion: 'Sección', teoria: 'Teoría', ejemplo: 'Ejemplo', cita: 'Cita textual', simple: 'En simple', globo: 'Globo de pensamiento', pantalla: 'Pantalla', boton: 'Botón', destacar: 'Frase destacada (igual que en el texto)', postit: 'Post-it «¡Ojo!»', calculo: 'Cálculo', formula: 'Fórmula', celda: 'Celda', valor: 'Valor', clave: fFmt === 'ficha' ? 'Clave' : 'Letras clave', frase: 'Frase', expectativa: 'Expectativa', realidad: 'Realidad', malo: 'En vez de esto', bueno: 'Haz esto', logro: 'Logro', cuenta: 'Cuenta', minuto: 'Minuto', dia: 'Día', dato: 'Dato', pieza: 'Pieza', palabra: 'Palabra', significado: 'Significado', claveSignificado: 'Parte resaltada del significado', resultado: 'Resultado', correcto: 'Valor correcto', nota: 'Nota', icono: 'Ícono (nombre Lucide)', documento: 'Documento', indicador: 'Indicador', mide: 'Qué mide (con la analogía del auto)', hora: 'Hora del reloj', resumen: 'Resumen de la vista general', titular: 'Titular del rótulo', textoA: 'Globo de la primera persona (opcional)', textoB: 'Globo de la segunda persona (opcional)', punto: 'Punto clave (*palabra* = en color)', idea: 'Idea clave (*palabra* = en color)'};
    d.escenas.forEach((e, i) => g.push(fGrupo(fFmt === 'top' ? `Puesto #${d.escenas.length - i}` : `Escena ${i + 1}`,
      ...Object.keys(ET).filter((k) => typeof e[k] === 'string' || (fFmt === 'arbol' && (k === 'si' || k === 'no'))).map((k) => fCampo(ET[k], e[k] ?? '', (v) => { if (v || !(fFmt === 'arbol' && (k === 'si' || k === 'no'))) e[k] = v; else delete e[k]; }, k === 'razon' || k === 'detalle' || k === 'nota' ? 2 : 0)),
      fSelect('Efecto de sonido (opcional)', SFX_OPC, (e.sfx && (typeof e.sfx[0] === 'string' ? e.sfx[0] : e.sfx[0]?.son)) || '', (v) => { if (v) e.sfx = [v]; else delete e.sfx; }),
      ...(fFmt === 'semaforo' ? [fSelect('Luz del semáforo', [['rojo', 'Roja (riesgo / rechazado)'], ['amarillo', 'Amarilla (con requisitos)'], ['verde', 'Verde (aceptado por el SII)']], e.luz || 'amarillo', (v) => { e.luz = v; }), fCampo('Sello personalizado (opcional)', e.sello, (v) => { e.sello = v || undefined; })] : []),
      ...(fFmt === 'bolsillo' ? [fCampo('Monto que se descuenta ($)', String(Math.abs(e.descuento ?? 0)), (v) => { const n = Number(String(v).replace(/[.$\s−-]/g, '')); if (Number.isFinite(n)) e.descuento = n; })] : []),
      ...(fFmt === 'whatsapp' ? [fSelect('Tipo de paso', [['alerta', 'Riesgo (rojo)'], ['regla', 'Regla del SII (azul)'], ['accion', 'Qué hacer hoy (verde)']], e.tipo || 'regla', (v) => { e.tipo = v; })] : []),
      ...(fFmt === 'test' ? [fCampo('Opciones (una por línea, de 2 a 4)', (e.opciones || []).join('\n'), (v) => { const ops = v.split('\n').map((x) => x.trim()).filter(Boolean).slice(0, 4); if (ops.length >= 2) { e.opciones = ops; if (e.correcta >= ops.length) e.correcta = 0; } }, 3), fSelect('Opción correcta', (e.opciones || []).map((op, q) => [String(q), `${['A', 'B', 'C', 'D'][q] || q + 1}. ${op.slice(0, 36)}`]), String(e.correcta ?? 0), (v) => { e.correcta = Number(v); }), fCampo('Segundos del reloj en pantalla', String(e.segundos ?? 2.1), (v) => { const n = Number(String(v).replace(',', '.')); if (n >= 0.8 && n <= 8) e.segundos = n; })] : []),
      ...(fFmt === 'tutorial' ? [fSelect('Casilla a la que va el cursor', d.campos.map((c, q) => [String(q), `${q + 1}. ${c.etiqueta}`]), String(e.paso ?? 0), (v) => { e.paso = Number(v); }), fCheck('Acercar con lupa tras el clic', e.lupa !== false, (v) => { if (v) delete e.lupa; else e.lupa = false; })] : []),
      ...(fFmt === 'reaccion' ? [fSelect('Sello arriba', [['', 'Mantener anterior / ninguno'], ['mito', 'Mito común'], ['error', 'Error caro'], ['realidad', 'Realidad'], ['cuidado', 'Ojo con esto'], ['depende', 'Depende']], e.sello || '', (v) => { if (v) e.sello = v; else delete e.sello; })] : []),
      ...(fFmt === 'conviene' ? [fCampo(`Variación en ${d.opcionA.nombre} ($; negativo = resta)`, String(e.deltaA), (v) => { const n = Number(String(v).replace('−', '-').replace(/[.$\s]/g, '')); if (Number.isFinite(n)) e.deltaA = n; }), fCampo(`Variación en ${d.opcionB.nombre} ($; negativo = resta)`, String(e.deltaB), (v) => { const n = Number(String(v).replace('−', '-').replace(/[.$\s]/g, '')); if (Number.isFinite(n)) e.deltaB = n; })] : []),
      ...(fFmt === 'boleta' ? [fCampo('Valor (número)', String(e.valor), (v) => { const n = Number(String(v).replace(/[.$\s]/g, '').replace(',', '.')); if (Number.isFinite(n)) e.valor = n; })] : []),
      ...(['cascada'].includes(fFmt) ? [fCampo(fFmt === 'cascada' ? 'Valor (negativo = resta)' : 'Valor (número)', String(e.valor), (v) => { const n = Number(String(v).replace('−', '-').replace(/[.$\s]/g, '').replace(',', '.')); if (Number.isFinite(n)) e.valor = n; })] : []),
      ...(fFmt === 'banderas' ? [fSelect('Bandera', [['roja', 'Roja (alerta)'], ['verde', 'Verde (bien)']], e.color, (v) => { e.color = v; })] : []),
      ...(fFmt === 'balanza' ? [fSelect('Lado', [['0', d.izquierda.nombre], ['1', d.derecha.nombre]], String(e.lado), (v) => { e.lado = Number(v); }), fSelect('Peso', [['1', '1'], ['2', '2'], ['3', '3']], String(e.peso ?? 1), (v) => { e.peso = Number(v); })] : []),
      ...(fFmt === 'rafaga' ? [fSelect('Respuesta', [['si', 'Sí'], ['no', 'No'], ['depende', 'Depende']], e.respuesta, (v) => { e.respuesta = v; })] : []),
      ...(fFmt === 'notas' ? [fSelect('Estado', [['', 'Pendiente'], ['hecho', 'Hecho (marcado)'], ['tachar', 'Tachado']], e.hecho ? 'hecho' : e.tachar ? 'tachar' : '', (v) => { delete e.hecho; delete e.tachar; if (v) e[v] = true; })] : []),
      ...(fFmt === 'bingo' ? [fCampo('Casillas que marca (números del 1 al 9, separados por coma)', e.marca.map((q) => q + 1).join(', '), (v) => { const xs = v.split(',').map((x) => parseInt(x, 10) - 1).filter((q) => q >= 0 && q <= 8); if (xs.length) e.marca = xs; })] : []),
      ...(['error', 'anatomia'].includes(fFmt) ? [fSelect('Fila', d.documento.lineas.map((l, q) => [String(q), `${q + 1}. ${l.etiqueta}`]), String(e.linea), (v) => { e.linea = Number(v); })] : []),
      ...(fFmt === 'letrachica' ? [fSelect('Cláusula', d.oferta.clausulas.map((c, q) => [String(q), `${q + 1}. ${c.slice(0, 40)}`]), String(e.clausula), (v) => { e.clausula = Number(v); })] : []),
      ...(fFmt === 'rutina' ? [fSelect('Columna', (d.columnas || ['Cada día', 'Cada semana', 'Cada mes']).map((c, q) => [String(q), c]), String(e.columna), (v) => { e.columna = Number(v); })] : []),
      ...(fFmt === 'perdidas' ? [fCampo('Costo (número)', String(e.costo), (v) => { const n = Number(String(v).replace(/[.$\s]/g, '').replace(',', '.')); if (Number.isFinite(n)) e.costo = n; })] : []),
      ...(fFmt === 'puntaje' ? [fSelect('Nota', Array.from({length: 10}, (_, q) => [String(q + 1), String(q + 1)]), String(e.nota), (v) => { e.nota = Number(v); })] : []),
      ...(fFmt === 'ejercicio' ? [fCheck('Pausa e inténtalo antes de este paso', e.pausa, (v) => { if (v) e.pausa = true; else delete e.pausa; }), fCheck('Es una comprobación', e.comprueba, (v) => { if (v) e.comprueba = true; else delete e.comprueba; })] : []),
      ...(fFmt === 'asiento' ? [fSelect('Lado', [['debe', 'Debe'], ['haber', 'Haber']], e.lado, (v) => { e.lado = v; }), fCampo('Monto', String(e.monto), (v) => { const n = Number(String(v).replace(/[.$\s]/g, '').replace(',', '.')); if (Number.isFinite(n)) e.monto = n; })] : []),
      ...(fFmt === 'wrapped' ? [fCampo('Cifra (número)', String(e.numero), (v) => { const n = Number(String(v).replace(/\./g, '').replace(',', '.')); if (Number.isFinite(n)) e.numero = n; })] : []),
      ...(fFmt === 'agenda' ? [fCheck('Es un vencimiento (en rojo)', e.alerta, (v) => { if (v) e.alerta = true; else delete e.alerta; })] : []),
      ...(fFmt === 'pizarron' ? [fCampo('Líneas de tiza (una por línea)', e.lineas.join('\n'), (v) => { const ls = v.split('\n').map((x) => x.trim()).filter(Boolean); if (ls.length) e.lineas = ls; }, 4), fSelect('Encerrar en círculo', [['', 'Ninguna'], ...e.lineas.map((l, q) => [String(q), `${q + 1}. ${l.slice(0, 24)}`])], e.circulo == null ? '' : String(e.circulo), (v) => { if (v === '') delete e.circulo; else e.circulo = Number(v); })] : []),
      ...(fFmt === 'liquidacion' ? [fSelect('Tipo', [['haber', 'Haber imponible'], ['noimponible', 'Haber no imponible'], ['descuento', 'Descuento']], e.tipo, (v) => { e.tipo = v; }), fCampo('Monto', String(e.monto), (v) => { const n = Number(String(v).replace(/[.$\s]/g, '').replace(',', '.')); if (Number.isFinite(n)) e.monto = n; })] : []),
      ...(fFmt === 'rcv' ? [fSelect('Fila', d.filas.map((r, q) => [String(q), `${q + 1}. ${r.doc} ${r.folio}`]), String(e.fila), (v) => { e.fila = Number(v); }), fSelect('Marca', [['ok', '✓ Bien'], ['ojo', '! Ojo'], ['mal', '✗ Problema']], e.marca, (v) => { e.marca = v; })] : []),
      ...(fFmt === 'escalera' ? [fSelect('Signo', [['+', '+'], ['-', '−'], ['=', '=']], e.signo, (v) => { e.signo = v; }), fCampo('Monto', String(e.monto), (v) => { const n = Number(String(v).replace(/[.$\s]/g, '').replace(',', '.')); if (Number.isFinite(n)) e.monto = n; })] : []),
      ...(fFmt === 'radiografia' ? [fSelect('Fila', d.etiquetas.map((et, q) => [String(q), `${q + 1}. ${et}`]), String(e.fila), (v) => { e.fila = Number(v); })] : []),
      ...(fFmt === 'tramite' ? [fSelect('Dónde está la persona', [['entra', 'Entrando'], ['fila', 'En la fila'], ['ventanilla', 'En la ventanilla'], ['listo', 'Saliendo con su documento']], e.estado, (v) => { e.estado = v; })] : []),
      ...(fFmt === 'clase' ? [fCampo('Pizarra (una línea por renglón)', (e.pizarra || []).join('\n'), (v) => { const ls = v.split('\n').map((x) => x.trim()).filter(Boolean); if (ls.length) e.pizarra = ls; else delete e.pizarra; }, 2)] : []),
      ...(fFmt === 'consulta' ? [fCampo('Filas de la hoja (una por línea: concepto | monto | resta o total)', (e.filas || []).map((f) => [f.concepto, f.monto ?? '', f.resta ? 'resta' : f.total ? 'total' : ''].join(' | ').replace(/( \| )+$/, '')).join('\n'), (v) => { const fs = v.split('\n').map((x) => x.split('|').map((y) => y.trim())).filter((x) => x[0]).map(([concepto, monto, tipo]) => { const n = Number(String(monto || '').replace(/[.$\s]/g, '')); return {concepto, ...(monto && Number.isFinite(n) ? {monto: n} : {}), ...(tipo === 'resta' ? {resta: true} : tipo === 'total' ? {total: true} : {})}; }); if (fs.length) e.filas = fs; else delete e.filas; }, 3)] : []),
      ...(fFmt === 'tabla' ? [fCampo('Celdas (una por columna, separadas por «|»)', (e.celdas || []).join(' | '), (v) => { e.celdas = v.split('|').map((x) => x.trim()); }), fSelect('Celda destacada', [['', 'Ninguna'], ...d.columnas.map((c, q) => [String(q), c.nombre])], e.destaca === undefined ? '' : String(e.destaca), (v) => { if (v === '') delete e.destaca; else e.destaca = Number(v); })] : []),
      ...(fFmt === 'flujo' && e.nodo ? [fCampo('Nodo: título', e.nodo.titulo, (v) => { e.nodo.titulo = v; }), fCampo('Nodo: bajada', e.nodo.sub, (v) => { e.nodo.sub = v || undefined; }), fCampo('Nodo: ícono (Lucide)', e.nodo.icono, (v) => { e.nodo.icono = v || undefined; })] : []),
      ...(fFmt === 'flujo' && e.detalle ? [fSelect('Detalle: tipo', [['mensaje', 'Mensaje'], ['lista', 'Lista con ✓'], ['calculo', 'Cálculo (la última línea es el total)'], ['nota', 'Nota']], e.detalle.tipo, (v) => { e.detalle.tipo = v; }), fCampo('Detalle: líneas (una por línea; «concepto | monto»)', e.detalle.lineas.join('\n'), (v) => { const ls = v.split('\n').map((x) => x.trim()).filter(Boolean); if (ls.length) e.detalle.lineas = ls; }, 3)] : []),
      ...(fFmt === 'flujo' && e.comenta ? [fCampo('Palabra que deben comentar', e.comenta.palabra, (v) => { e.comenta.palabra = v.toUpperCase(); }), fCampo('Pregunta (*palabra* = en color)', e.comenta.pregunta, (v) => { e.comenta.pregunta = v || undefined; }), fCampo('Qué entregas', e.comenta.entrega, (v) => { e.comenta.entrega = v || undefined; }), fCampo('Nombre del archivo', e.comenta.archivo, (v) => { e.comenta.archivo = v || undefined; })] : []),
      ...(fFmt === 'tablero' ? [fCampo('Nivel (0 a 100)', String(e.nivel), (v) => { const n = Number(v); if (n >= 0 && n <= 100) e.nivel = n; }), fSelect('Estado', [['ok', 'En orden (verde)'], ['ojo', 'Ojo (ámbar)'], ['alerta', 'Alerta (rojo)']], e.estado, (v) => { e.estado = v; }), fCheck('Un nivel alto es malo (deudas, gastos)', e.invertido, (v) => { if (v) e.invertido = true; else delete e.invertido; })] : []),
      ...(fFmt === 'debate' ? [fSelect('Sello al final', [['', 'Sin sello'], ['mito', 'Mito'], ['realidad', 'Realidad'], ['depende', 'Depende']], e.veredicto || '', (v) => { if (v) e.veredicto = v; else delete e.veredicto; }), fCampo('Ronda', e.ronda, (v) => { e.ronda = v || undefined; })] : []),
      ...(fFmt === 'portal' ? [fCampo('Campos (uno por línea: etiqueta | valor ficticio)', (e.campos || []).map((c) => `${c.etiqueta} | ${c.valor}`).join('\n'), (v) => { const cs = v.split('\n').map((x) => x.split('|').map((y) => y.trim())).filter((x) => x[0]).map(([etiqueta, valor]) => ({etiqueta, valor: valor || '', ...(/clave|contraseña/i.test(etiqueta) ? {oculto: true} : {})})); if (cs.length) e.campos = cs; else delete e.campos; }, 3)] : []),
      ...(fFmt === 'medidor' ? [fCampo('Puntos (+ sube, − baja)', String(e.puntos), (v) => { const n = Number(String(v).replace('−', '-')); if (Number.isFinite(n)) e.puntos = n; })] : []),
      ...(fFmt === 'adivina' ? [fCampo('Respuesta (número; revisa el cálculo)', String(e.respuesta), (v) => { const n = Number(String(v).replace(/[.$\s]/g, '').replace(',', '.')); if (Number.isFinite(n)) e.respuesta = n; })] : []),
      ...(fFmt === 'plazo' ? [fCampo('Faltan (número en el contador)', e.faltan == null ? '' : String(e.faltan), (v) => { const n = parseInt(v, 10); if (Number.isFinite(n)) e.faltan = n; else delete e.faltan; })] : []),
      ...(fFmt === 'escenario' ? [fSelect('Camino', [['0', d.opciones[0]?.nombre || 'Izquierda'], ['1', d.opciones[1]?.nombre || 'Derecha']], String(e.camino), (v) => { e.camino = Number(v); }), fSelect('Tono', [['', 'Neutro'], ['bien', 'Bien (verde)'], ['mal', 'Mal (rojo)']], e.tono || '', (v) => { if (v) e.tono = v; else delete e.tono; })] : []),
      ...(fFmt === 'glosario' ? [fSelect('Tipo de tarjeta', [['definicion', 'Qué es'], ['ejemplo', 'Ejemplo'], ['ojo', 'No confundir'], ['dato', 'Dato']], e.tipo || 'definicion', (v) => { e.tipo = v; })] : []),
      ...(fFmt === 'calculadora' ? [fCampo('Resultado (número; revisa el cálculo)', String(e.resultado), (v) => { const n = Number(String(v).replace(/[.$\s]/g, '').replace(',', '.')); if (Number.isFinite(n)) e.resultado = n; })] : []),
      ...(fFmt === 'comparar' && d.modo !== 'sino' ? [fSelect('Gana', [['', 'Sin ganador'], ['a', 'Izquierda'], ['b', 'Derecha'], ['empate', 'Empate']], e.gana || '', (v) => { if (v) e.gana = v; else delete e.gana; })] : []),
      ...(fFmt === 'calendario' ? [fCheck('Es un riesgo (en rojo)', e.alerta, (v) => { if (v) e.alerta = true; else delete e.alerta; })] : []),
      ...(fFmt === 'titular' ? [fSelect('Sello', [['', 'Sin sello'], ['falso', 'Falso'], ['verdadero', 'Verdadero'], ['depende', 'Depende'], ['ojo', 'Ojo']], e.veredicto || '', (v) => { if (v) e.veredicto = v; else delete e.veredicto; })] : []),
      ...(fFmt === 'grafico' ? [fCampo(`Hasta el punto (1 a ${d.etiquetas.length})`, String(e.hasta), (v) => { const n = parseInt(v, 10); if (n >= 1) e.hasta = Math.min(n, d.etiquetas.length); })] : []),
      fCampo('Voz', e.voz, (v) => { if (v.trim()) e.voz = v; else delete e.voz; }, 2))));
    if (fFmt === 'boleta') g.push(fGrupo('Total', fCampo('Total (número; debe ser la suma de las líneas)', String(d.total), (v) => { const n = Number(String(v).replace(/[.$\s]/g, '').replace(',', '.')); if (Number.isFinite(n)) d.total = n; })));
    if (fFmt === 'grafico') g.push(fGrupo('Datos del gráfico', fSelect('Tipo', [['linea', 'Línea (sugerida)'], ['barras', 'Barras']], d.tipo || 'linea', (v) => { if (v === 'linea') delete d.tipo; else d.tipo = v; }), fCampo('Etiquetas (separadas por coma)', d.etiquetas.join(', '), (v) => { const xs = v.split(',').map((x) => x.trim()).filter(Boolean); if (xs.length === d.etiquetas.length) d.etiquetas = xs; }),
      ...d.series.map((s, j) => fCampo(`Serie ${j + 1}: ${s.nombre} (valores separados por punto y coma)`, s.valores.join('; '), (v) => { const xs = v.split(';').map((x) => Number(x.trim().replace(/\./g, '').replace(',', '.'))); if (xs.length === d.etiquetas.length && xs.every(Number.isFinite)) s.valores = xs; }))));
  }
  if (d.cierre) {
    const cm = d.cierre.comenta || d.comenta || {};
    const asegurarCm = () => { if (!d.cierre.comenta) d.cierre.comenta = {palabra: ''}; delete d.comenta; return d.cierre.comenta; };
    const modoC = ['clasico', 'seguir', 'guardar', 'compartir', 'comenta'].includes(d.cierre.modo) ? d.cierre.modo : 'organico';
    g.push(fGrupo('Cierre',
      fCampo('Idea clave (*palabra* = en color)', d.cierre.leccion, (v) => { d.cierre.leccion = v; }, 2),
      fSelect('Tipo de cierre', [['organico', 'Orgánico (por defecto): logo, idea clave, tarjeta + Seguir y Guardar/Compartir'], ['seguir', 'A mano · Solo tarjeta + Seguir'], ['guardar', 'A mano · Botón Guardar'], ['compartir', 'A mano · Botón Compartir'], ['clasico', 'A mano · Botón simple'], ['comenta', 'A mano · Comenta PALABRA']], modoC, (v) => { if (v === 'organico') delete d.cierre.modo; else d.cierre.modo = v; fRender(); }),
      ...(modoC === 'organico' || modoC === 'seguir' ? [fCampo('Bajada bajo la tarjeta (opcional; deja vacío para no mostrar nada)', d.cierre.promesa ?? (modoC === 'organico' ? 'Contabilidad, impuestos y gestión pyme, explicados simple' : ''), (v) => { d.cierre.promesa = v.trim(); })] : []),
      ...(['clasico', 'guardar', 'compartir'].includes(modoC) ? [fCampo('Texto del botón', d.cierre.cta, (v) => { d.cierre.cta = v; })] : []),
      fCampo('Voz del cierre (la conclusión; sin pedir que sigan, guarden, compartan ni comenten)', d.cierre.voz, (v) => { d.cierre.voz = v || undefined; }, 2),
      ...(modoC === 'comenta' ? [
        fCampo('Palabra para comentar (ej. RENTA)', cm.palabra || '', (v) => { const s = v.trim().toUpperCase(); if (s) asegurarCm().palabra = s; else { delete d.cierre.comenta; delete d.comenta; } }),
        fCampo('Qué entregas por mensaje (opcional)', cm.entrega || '', (v) => { if (v.trim()) asegurarCm().entrega = v.trim(); else if (d.cierre.comenta) delete d.cierre.comenta.entrega; }),
        fCampo('Archivo prometido (opcional)', cm.archivo || '', (v) => { if (v.trim()) asegurarCm().archivo = v.trim(); else if (d.cierre.comenta) delete d.cierre.comenta.archivo; })] : [])));
  }
  if (SERIE.includes(fFmt)) {
    g.push(fGrupo('Retención y capítulos',
      fCampo('Capítulos arriba (opcional, uno por escena separados por «|»)', Array.isArray(d.capitulos) ? d.capitulos.join(' | ') : '', (v) => { const xs = v.split('|').map((x) => x.trim()); if (xs.some(Boolean)) d.capitulos = xs; else delete d.capitulos; }),
      fCheck('Mostrar barra de progreso arriba', d.capitulos !== false, (v) => { if (v) delete d.capitulos; else d.capitulos = false; }),
      fCheck('Zoom suave sincronizado con cifras y claves', d.zoomVoz !== false, (v) => { if (v) delete d.zoomVoz; else d.zoomVoz = false; }),
      fCheck('Destacador amarillo al pronunciar cifras y *claves*', d.destacarVoz !== false, (v) => { if (v) delete d.destacarVoz; else d.destacarVoz = false; })));
  }
  g.push(fGrupo('Cuenta', fCampo('Tu cuenta (aparece en el vídeo)', d.cuenta, (v) => { d.cuenta = v || undefined; hCuenta = v; store.set('cda-cuenta', v); })));
  box.append(...g);
};
// editor genérico: muestra los textos que tenga cada escena (sirve para clip y secuencia)
const TIPO_N = {texto: 'Texto', caos: 'Caos de mensajes', chat: 'Chat con cifra', planilla: 'Planilla', documentos: 'Documentos', formulario: 'Formulario', checklist: 'Lista de control', sello: 'Sello', frase: 'Frase', cifra: 'Cifra', lista: 'Lista', mito: 'Mito o realidad', quiz: 'Quiz', barras: 'Barras', linea: 'Línea', dona: 'Dona', tiempo: 'Línea de tiempo', noticia: 'Noticia', cierre: 'Cierre'};
const ETIQ = {titular: 'Titular (*palabra* = en color)', texto: 'Texto (*palabra* = en color)', hora: 'Hora del reloj (ej. 18:00)', titulo: 'Título', pregunta: 'Pregunta', etiqueta: 'Etiqueta', mito: 'Mito', realidad: 'Realidad', explicacion: 'Explicación', sello: 'Sello', detalle: 'Detalle', nota: 'Nota', fuente: 'Fuente', cinta: 'Cinta del noticiero', archivo: 'Nombre del archivo', cta: 'Llamada a la acción'};
const LARGOS = ['texto', 'realidad', 'explicacion', 'pregunta', 'titular'];
const camposGenericos = (e) => {
  const c = Object.keys(ETIQ).filter((k) => typeof e[k] === 'string').map((k) => fCampo(ETIQ[k], e[k], (v) => { e[k] = v; }, LARGOS.includes(k) ? 2 : 0));
  if (Array.isArray(e.items) && e.items.every((x) => typeof x === 'string')) c.push(fCampo('Ítems (uno por línea)', e.items.join('\n'), (v) => { e.items = v.split('\n').map((x) => x.trim()).filter(Boolean); }, 4));
  if (Array.isArray(e.puntos)) c.push(fCampo('Puntos (uno por línea)', e.puntos.join('\n'), (v) => { e.puntos = v.split('\n').map((x) => x.trim()).filter(Boolean); }, 3));
  if (Array.isArray(e.tarjetas)) c.push(fCampo('Mensajes (uno por línea: remitente | texto)', e.tarjetas.map((x) => `${x.titulo} | ${x.texto}`).join('\n'), (v) => { e.tarjetas = v.split('\n').map((x) => x.split('|')).filter((x) => x[0].trim()).map(([a, b]) => ({titulo: a.trim(), texto: (b || '').trim()})); }, 5));
  c.push(fCampo('Voz (vacía = sin voz' + (fFmt === 'clip' ? ', se lee el texto)' : ')'), e.voz, (v) => { if (v.trim()) e.voz = v; else delete e.voz; }, 2));
  return c;
};
// ---------- controles con sugerencias (lo actual queda como opción sugerida) ----------
const fSelect = (label, opciones, valor, set) => {
  const sel = h('select', {class: 'mini-sel'});
  for (const [v, t] of opciones) sel.append(h('option', {value: v}, t ?? v));
  if (!opciones.some(([v]) => v === valor)) sel.append(h('option', {value: valor}, valor + ' (personalizado)'));
  sel.value = valor;
  sel.addEventListener('change', (e) => { set(e.target.value); fCambio(); });
  return h('label', {class: 'f'}, label, sel);
};
const fCheck = (label, valor, set) => { const c = h('input', {type: 'checkbox'}); c.checked = !!valor; c.addEventListener('change', (e) => { set(e.target.checked); fCambio(); }); return h('label', {class: 'note voz-toggle'}, c, ' ' + label); };
const UNIDADES = [['$', '$ (sugerido)'], ['UF', 'UF'], ['US$', 'US$'], ['%', 'Porcentaje (%)'], ['dias', 'Días'], ['cantidad', 'Cantidad sin unidad']];
const unidadDe = (c) => (c.prefijo === undefined && c.sufijo === undefined ? '$' : c.prefijo === 'UF ' && !c.sufijo ? 'UF' : c.prefijo === 'US$ ' && !c.sufijo ? 'US$' : c.prefijo === '' && c.sufijo === '%' ? '%' : c.prefijo === '' && c.sufijo === ' días' ? 'dias' : c.prefijo === '' && !c.sufijo ? 'cantidad' : 'otra');
const ponerUnidad = (c, u) => { delete c.prefijo; delete c.sufijo; if (u === 'UF') c.prefijo = 'UF '; if (u === 'US$') c.prefijo = 'US$ '; if (u === '%') { c.prefijo = ''; c.sufijo = '%'; } if (u === 'dias') { c.prefijo = ''; c.sufijo = ' días'; } if (u === 'cantidad') c.prefijo = ''; };
const ESTADOS = [['', 'Registrado (sugerido)'], ['Pagado', 'Pagado'], ['Pendiente', 'Pendiente'], ['Vencido', 'Vencido'], ['Revisado', 'Revisado'], ['-', 'Sin estado']];
const camposTarjeta = (c) => {
  if (!['planilla', 'documentos', 'formulario'].includes(c.tipo)) return [];
  const out = [fSelect('Unidad de los montos', UNIDADES, unidadDe(c), (u) => { if (u !== 'otra') ponerUnidad(c, u); })];
  if (c.tipo === 'documentos') out.push(fSelect('Estado de los documentos', ESTADOS, c.estado === undefined ? '' : c.estado === '' ? '-' : c.estado, (v) => { if (v === '') delete c.estado; else c.estado = v === '-' ? '' : v; }));
  return out;
};
const camposConfig = (d) => {
  const g = [];
  if (fFmt === 'recorrido') {
    const lugares = d.lugares?.length ? d.lugares : null;
    const mapa = h('select', {class: 'mini-sel'}, ...Object.keys(MAPAS_F).map((k) => h('option', {value: k}, k)));
    const usar = h('button', {class: 'btn sm', type: 'button', onclick: () => {
      const viejos = (d.lugares?.length ? d.lugares : MAPAS_F[Object.keys(MAPAS_F)[0]]).map((l) => l.id);
      const nuevos = clone(MAPAS_F[mapa.value]);
      const m = (id) => nuevos[Math.max(0, viejos.indexOf(id))]?.id ?? nuevos[0].id;
      for (const p of d.paradas) {
        if (p.foco !== 'todo') p.foco = Array.isArray(p.foco) ? [...new Set(p.foco.map(m))] : m(p.foco);
        (p.flujo || []).forEach((f) => { f.de = m(f.de); f.a = m(f.a); });
        (p.rotulos || []).forEach((x) => { x.en = m(x.en); });
        if (p.dato) p.dato.en = m(p.dato.en);
        if (p.marca) p.marca.en = m(p.marca.en);
      }
      d.lugares = nuevos; delete d.nombres; fCambio();
      fAviso('Mapa aplicado. Revisa que cada parada mire al lugar correcto.', 'ok');
    }}, 'Usar este mapa');
    g.push(fGrupo('Mapa', h('label', {class: 'f'}, 'Mapas sugeridos', mapa), usar));
    const ls = lugares ?? MAPAS_F[Object.keys(MAPAS_F)[0]];
    const asegurar = () => { if (!d.lugares?.length) { d.lugares = clone(ls); if (d.nombres) d.lugares.forEach((l) => { if (d.nombres[l.id]) l.nombre = d.nombres[l.id]; }); delete d.nombres; } return d.lugares; };
    ls.forEach((l, i) => {
      const c = [fCampo('Nombre', l.nombre, (v) => { asegurar()[i].nombre = v; }),
        fSelect('Dibujo', Object.entries(DIBUJOS), l.dibujo, (v) => { asegurar()[i].dibujo = v; })];
      if (l.dibujo === 'institucion') c.push(fCampo('Símbolo (ej. $, SII, AFP)', l.simbolo, (v) => { asegurar()[i].simbolo = v || undefined; }), fCheck('Bandera (organismo público)', l.bandera, (v) => { asegurar()[i].bandera = v || undefined; }));
      if (l.dibujo === 'icono') c.push(fCampo('Ícono (nombre en inglés, ej. stethoscope)', l.icono, (v) => { asegurar()[i].icono = v || undefined; }));
      g.push(fGrupo(`Lugar ${i + 1}${i === 0 ? ' · centro' : ''} (${l.id})`, ...c));
    });
  }
  if (fFmt === 'dialogo') {
    g.push(fGrupo('Escenario', fSelect('Dónde conversan', [['dormitorio', 'Dormitorio (sugerido)'], ['oficina', 'Oficina'], ['cafe', 'Café'], ['living', 'Living'], ['liso', 'Fondo de marca']], d.escenario ?? 'dormitorio', (v) => { d.escenario = v; })));
    d.personajes.forEach((p, i) => g.push(fGrupo(`${i === 0 ? 'Izquierda' : 'Derecha'}: ${p.nombre || p.id}`,
      fSelect('Apariencia', [['hombre', 'Hombre'], ['mujer', 'Mujer']], p.tipo, (v) => { p.tipo = v; }),
      fSelect('Peinado', [['', 'Sugerido'], ['corto', 'Corto'], ['coleta', 'Coleta con moño'], ['largo', 'Largo'], ['mono', 'Tomado arriba'], ['calvo', 'Calvo']], p.peinado ?? '', (v) => { if (v) p.peinado = v; else delete p.peinado; }),
      fCheck('Lentes', p.lentes, (v) => { if (v) p.lentes = true; else delete p.lentes; }),
      fCheck('Barba', p.barba, (v) => { if (v) p.barba = true; else delete p.barba; }))));
  }
  if (fFmt === 'pantalla') {
    const rot = fCampo('Rótulo bajo la caja de texto', d.rotulo ?? '', (v) => { if (v) d.rotulo = v; else delete d.rotulo; });
    rot.querySelector('input').setAttribute('placeholder', 'Tu contador · en línea (sugerido)');
    const VOCES = [['manuel', 'Manuel (su voz)'], ['catalina', 'Catalina'], ['lorenzo', 'Lorenzo (chileno natural)'], ['catalina_cl', 'Catalina CL (chilena natural)'], ['gonzalo', 'Gonzalo (neutro)'], ['salome', 'Salomé (neutra)'], ['sofia', 'Sofía (chilena)'], ['alex', 'Alex'], ['dora', 'Dora'], ['santa', 'Santa'], ['tomas', 'Tomás'], ['sofia_anterior', 'Sofía anterior']];
    g.push(fGrupo('Chat', rot, fSelect('Voz de la pregunta', VOCES, d.vozPregunta ?? 'alex', (v) => { d.vozPregunta = v; }), fSelect('Voz de la respuesta', VOCES, d.vozRespuesta ?? 'manuel', (v) => { d.vozRespuesta = v; })));
  }
  return g;
};
let fTimer = 0;
const fCambio = (suave) => {
  if (fEstado !== 'borrador') fEstado = 'borrador';
  fDurCache = null; fBorradores[fFmt] = fDatos;
  store.set('cda-pieza', {fFmt, fDatos, fDocId});
  fHead(); $('fJson').value = JSON.stringify(fDatos, null, 2);
  clearTimeout(fTimer);
  if (suave) fTimer = setTimeout(() => { fT = Math.min(fT, fDur() - 0.04); fPintar(); fHechos(); }, 300);
  else fRender();
};

// ---------- cabecera, hechos y vídeo final ----------
const fHead = () => {
  $('fTitulo').value = fDatos.titulo || '';
  const map = {ejemplo: ['ejemplo', 'Ejemplo'], borrador: ['borrador', fDocId ? 'Borrador guardado' : 'Sin guardar'], pedido: ['pedido', 'Vídeo pedido'], listo: ['listo', 'Listo']};
  const [c, t] = map[fEstado] || map.borrador;
  $('fChip').replaceChildren(h('span', {class: 'chip ' + c}, t));
  const fin = $('fFinal');
  if (fEstado === 'listo' && fVideoUrl) { fin.hidden = false; fin.replaceChildren(h('h2', {}, 'Vídeo final'), h('video', {class: 'final', src: fVideoUrl, controls: '', playsinline: ''})); }
  else fin.hidden = true;
};
const fHechos = () => { $('ffEsc').textContent = fEscenas(); $('ffDur').textContent = Math.round(fDur()) + ' s'; };
function fRender() {
  $('fFormato').value = fFmt; $('fFormatoInfo').textContent = F_INFO[fFmt];
  $('fTemaBox').hidden = !FORMATOS_F[fFmt].temas;
  const [o0, o1] = $('fTemaVisual').options;
  o0.textContent = fFmt === 'clip' ? 'Clásico (azul, amarillo y coral) · sugerido' : ['secuencia', ...SERIE].includes(fFmt) ? 'Oscuro (azul noche) · sugerido' : 'Oscuro (morado con brillo) · sugerido';
  o0.value = fFmt === 'clip' ? 'clasico' : 'oscuro'; o1.textContent = 'Mi marca (crema y naranja)';
  $('fTemaVisual').value = fDatos.tema === 'marca' ? 'marca' : o0.value;
  $('fJson').value = JSON.stringify(fDatos, null, 2); $('fPie').value = fDatos.pie || '';
  fDurCache = null; fT = Math.min(fT, fDur() - 0.04);
  fHead(); fHechos(); fCampos(); fPintar(); fLibRender();
}

// ---------- controles ----------
$('fFormato').addEventListener('change', (e) => {
  fStop(); fBorradores[fFmt] = fDatos; fFmt = e.target.value;
  fDatos = fBorradores[fFmt] || clone(FORMATOS_F[fFmt].ejemplo); if (hCuenta) fDatos.cuenta = hCuenta;
  fDocId = null; fEstado = fBorradores[fFmt] ? 'borrador' : 'ejemplo'; fVideoUrl = null; fT = 0; fRender();
});
$('fTemaVisual').addEventListener('change', (e) => { fDatos.tema = e.target.value; fCambio(); });
$('fTitulo').addEventListener('input', (e) => { fDatos.titulo = e.target.value; store.set('cda-pieza', {fFmt, fDatos, fDocId}); });
$('fPie').addEventListener('input', (e) => { fDatos.pie = e.target.value; fCambio(true); });
$('fCopiarPie').addEventListener('click', (e) => copiar(fDatos.pie || '', e.target));
$('fAplicar').addEventListener('click', () => {
  let d; try { d = JSON.parse($('fJson').value); } catch { return fAviso('El texto no es un JSON válido. Revisa comas y comillas.', 'err'); }
  const err = fValidar(fFmt, d); if (err) return fAviso(err, 'err');
  fDatos = d; fCambio(); fAviso('Cambios aplicados.', 'ok');
});
$('fBtnEjemplo').addEventListener('click', () => { fStop(); fDatos = clone(FORMATOS_F[fFmt].ejemplo); if (hCuenta) fDatos.cuenta = hCuenta; fDocId = null; fEstado = 'ejemplo'; fVideoUrl = null; fT = 0; fRender(); });

// ---------- escribir con Claude ----------
$('fBtnGen').addEventListener('click', async () => {
  const tema = $('fTema').value.trim();
  if (!tema) return fAviso('Escribe de qué trata la pieza.', 'err');
  if (!sample) return fAviso('Claude no está disponible en esta vista.', 'err');
  fStop(); fCtl = new AbortController();
  $('fBtnGen').disabled = true; $('fBtnStop').hidden = false; $('fMsg').hidden = true;
  const pr = $('fProgress'); pr.hidden = false; pr.textContent = 'Pensando…';
  const F = FORMATOS_F[fFmt];
  const prompt = [F.reglas, PUBLICO_F, `Tema de la pieza: ${tema}`, F.temas && `Usa "tema": "${$('fTemaVisual').value}".`, `Cuenta: ${hCuenta || F.ejemplo.cuenta}`,
    `Ejemplo completo de la forma exacta (usa las mismas claves y tipos; NO copies su contenido):\n${JSON.stringify(F.ejemplo)}`, 'Responde SOLO con el objeto JSON.'].filter(Boolean).join('\n\n');
  try {
    let g = await sample.json(prompt, {signal: fCtl.signal, cache: false, modelTier: 'complex', onText: ({text}) => { pr.textContent = `Escribiendo… ${text.length} caracteres`; }});
    let err = fValidar(fFmt, g);
    if (err) {
      pr.textContent = 'Corrigiendo un detalle…';
      g = await sample.json(`${prompt}\n\nTu respuesta anterior tenía este problema: ${err} Corrígelo y responde de nuevo SOLO con el JSON completo.`, {signal: fCtl.signal, cache: false, modelTier: 'complex'});
      err = fValidar(fFmt, g);
      if (err) throw Object.assign(new Error(err), {code: 'invalid_json'});
    }
    g.cuenta = hCuenta || g.cuenta || F.ejemplo.cuenta; if (F.temas) g.tema = $('fTemaVisual').value;
    fDatos = g; fDocId = null; fEstado = 'borrador'; fVideoUrl = null; fT = 0; fBorradores[fFmt] = fDatos;
    store.set('cda-pieza', {fFmt, fDatos, fDocId}); fRender();
    fAviso('Listo. Revisa los textos y, sobre todo, las cifras: si hay tasas o plazos, verifícalos antes de publicar. Luego pulsa Guardar o Pedir vídeo.', 'ok');
  } catch (e) {
    fAviso(e?.code === 'invalid_json' && e.message ? 'La respuesta no vino completa. Pulsa de nuevo para reintentar.' : errTexto(e), e?.code === 'cancelled' ? '' : 'err');
  } finally { $('fBtnGen').disabled = false; $('fBtnStop').hidden = true; pr.hidden = true; }
});
$('fBtnStop').addEventListener('click', () => fCtl?.abort());

// ---------- biblioteca (colección "piezas") ----------
let fFiltroPieza = '';
$('fBuscarPieza')?.addEventListener('input', (e) => { fFiltroPieza = e.target.value; fLibRender(); });
const fLibRender = () => {
  const list = $('fLib'); list.textContent = '';
  if (!db) return list.append(h('div', {class: 'empty'}, 'Tu biblioteca no está disponible en esta vista. Puedes seguir editando y exportar el JSON.'));
  if (!fDocs.length) return list.append(h('div', {class: 'empty'}, 'Aún no tienes piezas guardadas. Escribe una con Claude o edita el ejemplo y pulsa Guardar.'));
  const q = fFiltroPieza.trim().toLowerCase();
  const filtrados = fDocs.filter((d) => {
    if (!q) return true;
    const x = d.data();
    return `${x.titulo || ''} ${F_NOMBRE[x.formato] || x.formato || ''}`.toLowerCase().includes(q);
  });
  if (!filtrados.length) return list.append(h('div', {class: 'empty'}, 'Ninguna pieza coincide con el filtro.'));
  for (const d of filtrados) {
    const x = d.data(); const st = x.estado || 'borrador';
    list.append(h('button', {class: 'lib-item' + (d.id === fDocId ? ' sel' : ''), type: 'button', onclick: () => fAbrir(d)},
      h('span', {class: 't'}, (x.titulo || 'Sin título').replace(/\*/g, '')),
      h('span', {class: 'm'}, h('span', {class: 'chip ' + st}, {borrador: 'Borrador', pedido: 'Pedido', listo: 'Listo'}[st] || st), F_NOMBRE[x.formato] || x.formato, x.actualizado ? new Date(x.actualizado).toLocaleDateString('es') : '')));
  }
};
const fAbrir = (d) => {
  const x = d.data(); fStop();
  if (fValidarBase(x.formato, clone(x.datos))) return fAviso('Esta pieza tiene datos incompletos y no se puede abrir.', 'err');
  fFmt = x.formato; fDatos = clone(x.datos); fDocId = d.id; fEstado = x.estado || 'borrador'; fVideoUrl = x.videoUrl || null; fT = 0; fRender();
};
window.abrirEnEstudio = (origen) => {
  if (!origen) return false;
  if (origen.col === 'piezas') {
    const d = fDocs.find((x) => x.id === origen.id);
    if (!d) return false;
    ponerModo('formatos'); fAbrir(d); return true;
  }
  if (origen.col === 'historias') {
    const d = (typeof hLibDocs !== 'undefined' ? hLibDocs : []).find((x) => x.id === origen.id);
    if (!d) return false;
    hAbrir(d);
    if (modo === 'videos') ponerModo(d.data().formato === 'video' ? 'video' : 'carrusel');
    return true;
  }
  if (origen.col === 'guiones') {
    const d = (typeof biblio !== 'undefined' ? biblio : []).find((x) => x.id === origen.id);
    if (!d) return false;
    ponerModo('pizarra'); abrir(d); return true;
  }
  return false;
};
const fGuardar = async (nuevo) => {
  if (!db) { fAviso('No se puede guardar en esta vista. Usa Exportar JSON.', 'err'); return false; }
  const err = fValidar(fFmt, fDatos); if (err) { fAviso(err, 'err'); return false; }
  const estado = nuevo || 'borrador';
  const body = {titulo: fDatos.titulo || 'Sin título', formato: fFmt, datos: clone(fDatos), estado, actualizado: Date.now(), videoUrl: null};
  try {
    if (fDocId) await db.collection('piezas').doc(fDocId).set(body); else fDocId = (await db.collection('piezas').add(body)).id;
    fEstado = estado; fVideoUrl = null; store.set('cda-pieza', {fFmt, fDatos, fDocId}); fHead(); fLibRender(); return true;
  } catch (e) { fAviso(e?.code === 'quota_exceeded' ? 'La biblioteca está llena. Borra piezas antiguas.' : 'No se pudo guardar. Inténtalo de nuevo.', 'err'); return false; }
};
const enFormatos = (fn) => (e) => { if (modo !== 'formatos') return; e.stopImmediatePropagation(); fn(e); };
$('btnSave').addEventListener('click', enFormatos(async () => { const b = $('btnSave'); b.disabled = true; if (await fGuardar()) { b.textContent = 'Guardado ✓'; setTimeout(() => (b.textContent = 'Guardar'), 1600); } b.disabled = false; }), {capture: true});
$('btnOrder').addEventListener('click', enFormatos(async () => { if (await fGuardar('pedido')) fAviso('Vídeo pedido. Escríbele a Claude en el chat: «Renderiza mis pedidos».', 'ok'); }), {capture: true});
$('btnExport').addEventListener('click', enFormatos(async () => {
  const json = JSON.stringify({formato: fFmt, ...fDatos}, null, 2);
  if (downloads) { try { await downloads.save({filename: slug(fDatos.titulo) + '.json', data: json}); return; } catch (e) { if (e?.code === 'declined') return; } }
  copiar(json, $('btnExport'));
}), {capture: true});

// ---------- arranque ----------
function fCapacidades() {
  if (!sample) $('fBtnGen').disabled = true;
  if (!db) return fLibRender();
  db.collection('piezas').orderBy('actualizado', 'desc').onSnapshot((snap) => {
    fDocs = snap.docs;
    const cur = fDocs.find((x) => x.id === fDocId);
    if (cur) { const x = cur.data(); if (x.estado !== fEstado || x.videoUrl !== fVideoUrl) { fEstado = x.estado; fVideoUrl = x.videoUrl || null; fHead(); } }
    fLibRender();
  }, () => $('fLib').replaceChildren(h('div', {class: 'empty'}, 'Se perdió la conexión con tu biblioteca. Recarga la página para reintentar.')));
}
(() => {
  const b = store.get('cda-pieza');
  if (b?.fFmt && FORMATOS_F[b.fFmt] && b.fDatos && !fValidarBase(b.fFmt, clone(b.fDatos))) { fFmt = b.fFmt; fDatos = b.fDatos; fDocId = b.fDocId || null; fEstado = 'borrador'; fBorradores[fFmt] = fDatos; }
  if (!sample) $('fBtnGen').disabled = true;
})();
