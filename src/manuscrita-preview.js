// ---------- Familia «Manuscrita» en vivo para la app (31 soportes, 11 tipos de lámina y recetas 16–20) ----------
// Fiel a generador/manuscrita.mjs. Usa var + function para evitar TDZ en creador.html.

var MAN_FOTOS = {
  'mano-tarjeta': {x: 158, y: 225, w: 768, h: 869, pad: '50px 52px 96px 58px', ftIzq: 96, tinta: '#1b2545', marcador: false},
  'mano-libreta': {x: 132, y: 114, w: 836, h: 1120, pad: '58px 60px 34px 64px', ftIzq: 56, tinta: '#1d3a8a', marcador: false},
  'mano-pizarra': {x: 148, y: 174, w: 794, h: 995, pad: '62px 52px 34px 56px', ftIzq: 0, tinta: '#111827', marcador: true},
  'mano-jardin': {x: 144, y: 169, w: 793, h: 994, pad: '52px 54px 34px 76px', ftIzq: 0, tinta: '#1b2545', marcador: false},
};

var MAN_K = 1080 / 1598;
var MAN_FOTOS2 = {
  'foto-pantalla-notebook': {fx: 'negro', a: [[318, 518, 1277, 1478, 36, 36, 30, 36]]},
  'foto-letter-board': {fx: 'letras', a: [[307, 352, 1290, 1670, 40, 40, 40, 40]]},
  'foto-hoja-arrugada': {fx: 'boli', a: [[165, 170, 1440, 1760, 50, 50, 40, 56]]},
  'foto-maquina-escribir': {fx: 'maquina', a: [[385, 190, 1225, 1100, 44, 40, 24, 40]]},
  'foto-polaroid': {fx: 'negro', a: [[388, 498, 1212, 1348, 30, 30, 24, 30], [520, 1352, 1212, 1555, 8, 20, 8, 20]]},
  'foto-diario': {fx: 'diario', a: [[245, 395, 1345, 1700, 40, 40, 30, 40]]},
  'foto-libreta-doble': {fx: 'boli', p: 1, a: [[175, 485, 790, 1550, 36, 30, 30, 52], [805, 485, 1420, 1550, 36, 52, 30, 30]]},
  'foto-libro-caja': {fx: 'boli', p: 1, a: [[145, 540, 790, 1495, 20, 24, 20, 24], [805, 540, 1490, 1495, 20, 24, 20, 24]]},
  'foto-corcho-3-fichas': {fx: 'negro', a: [[347, 167, 1252, 697, 54, 30, 20, 30], [347, 743, 1252, 1275, 54, 30, 20, 30], [347, 1321, 1252, 1852, 54, 30, 20, 30]]},
  'foto-corcho-6': {fx: 'negro', a: [[122, 234, 764, 699, 44, 18, 14, 18], [835, 234, 1475, 699, 44, 18, 14, 18], [122, 768, 764, 1234, 44, 18, 14, 18], [835, 768, 1475, 1234, 44, 18, 14, 18], [122, 1301, 764, 1768, 44, 18, 14, 18], [835, 1301, 1475, 1768, 44, 18, 14, 18]]},
  'foto-tablet': {fx: 'boli', a: [[330, 305, 1268, 1667, 44, 44, 34, 44]]},
  'foto-pizarra-vidrio': {fx: 'plumon', a: [[157, 348, 1440, 1600, 50, 56, 30, 56]]},
  'foto-boleta-larga': {fx: 'maquina', a: [[450, 195, 1145, 1715, 40, 50, 30, 30]]},
  'foto-celular-mano': {fx: 'pantalla', a: [[535, 470, 1062, 1590, 30, 16, 20, 16]]},
  'foto-sobre-documentos': {fx: 'boli', a: [[297, 472, 1307, 1835, 44, 44, 34, 44]]},
  'foto-calendario': {fx: 'negro', p: 1, a: [[230, 520, 1370, 650, 10, 20, 0, 20], [240, 540, 1360, 1625, 30, 40, 30, 40]], cal: {x1: 265, y1: 659, x2: 1333, hdr: 698, filas: [698, 860, 1023, 1186, 1349, 1540]}},
  'foto-escritorio-cenital': {fx: 'boli', p: 1, a: [[175, 625, 795, 1560, 36, 30, 30, 36], [805, 625, 1425, 1560, 36, 36, 30, 30]]},
  'foto-portapapeles': {fx: 'negro', a: [[333, 525, 1268, 1705, 40, 40, 185, 40]]},
  'foto-pizarra-cafe': {fx: 'tiza', a: [[392, 358, 1210, 1565, 40, 40, 34, 40]]},
};

var MAN_SOPORTES = [
  // 8 papeles dibujados
  {id: 'cuaderno', nombre: 'Cuaderno', grupo: 'dibujado', css: 'background:linear-gradient(90deg,transparent 18%,#e7848a 18% 20%,transparent 20%),repeating-linear-gradient(180deg,transparent 0 7px,#a9c3df 7px 8px),#fbf8ef'},
  {id: 'cuadriculado', nombre: 'Cuadriculado', grupo: 'dibujado', css: 'background:repeating-linear-gradient(90deg,transparent 0 7px,#b9d3e6 7px 8px),repeating-linear-gradient(180deg,transparent 0 7px,#b9d3e6 7px 8px),#fdfdfb'},
  {id: 'pizarra', nombre: 'Pizarra blanca', grupo: 'dibujado', css: 'background:#f3f4f4;box-shadow:inset 0 0 0 4px #b9bfc5'},
  {id: 'pizarron', nombre: 'Pizarrón tiza', grupo: 'dibujado', css: 'background:radial-gradient(circle,#3c5a48,#243a2d);box-shadow:inset 0 0 0 3px #7a4e24'},
  {id: 'postit', nombre: 'Post-it', grupo: 'dibujado', css: 'background:radial-gradient(circle at 50% 50%,#ffe94d 0 44%,#b98552 45%)'},
  {id: 'ficha', nombre: 'Ficha', grupo: 'dibujado', css: 'background:linear-gradient(180deg,#fefefe 0 26%,#e8646b 26% 29%,#fefefe 29%);box-shadow:inset 0 0 0 5px #b7c6bc'},
  {id: 'recibo', nombre: 'Recibo', grupo: 'dibujado', css: 'background:linear-gradient(90deg,#1E2A44 0 18%,#fbfaf6 18% 82%,#1E2A44 82%)'},
  {id: 'libro', nombre: 'Libro de caja', grupo: 'dibujado', css: 'background:linear-gradient(90deg,transparent 22%,#d36a6a 22% 24%,transparent 24% 66%,#5f9e7a 66% 68%,transparent 68%),repeating-linear-gradient(180deg,transparent 0 7px,#9fc3ad 7px 8px),#f4f8ef'},
  // 4 fotos con mano
  {id: 'mano-tarjeta', nombre: 'Mano · Tarjeta', grupo: 'mano'},
  {id: 'mano-libreta', nombre: 'Mano · Libreta', grupo: 'mano'},
  {id: 'mano-pizarra', nombre: 'Mano · Pizarra', grupo: 'mano'},
  {id: 'mano-jardin', nombre: 'Mano · Jardín', grupo: 'mano'},
  // 19 fondos de Gemini
  {id: 'foto-escritorio-cenital', nombre: 'Escritorio 2 pág.', grupo: 'gemini'},
  {id: 'foto-portapapeles', nombre: 'Portapapeles', grupo: 'gemini'},
  {id: 'foto-sobre-documentos', nombre: 'Sobre docs.', grupo: 'gemini'},
  {id: 'foto-pantalla-notebook', nombre: 'Notebook post-it', grupo: 'gemini'},
  {id: 'foto-libro-caja', nombre: 'Libro caja foto', grupo: 'gemini'},
  {id: 'foto-tablet', nombre: 'Tablet', grupo: 'gemini'},
  {id: 'foto-pizarra-vidrio', nombre: 'Pizarra vidrio', grupo: 'gemini'},
  {id: 'foto-corcho-3-fichas', nombre: 'Corcho 3 fichas', grupo: 'gemini'},
  {id: 'foto-corcho-6', nombre: 'Corcho 6 fichas', grupo: 'gemini'},
  {id: 'foto-calendario', nombre: 'Calendario', grupo: 'gemini'},
  {id: 'foto-pizarra-cafe', nombre: 'Pizarra café', grupo: 'gemini'},
  {id: 'foto-letter-board', nombre: 'Letter board', grupo: 'gemini'},
  {id: 'foto-hoja-arrugada', nombre: 'Hoja arrugada', grupo: 'gemini'},
  {id: 'foto-boleta-larga', nombre: 'Boleta larga', grupo: 'gemini'},
  {id: 'foto-celular-mano', nombre: 'Celular mano', grupo: 'gemini'},
  {id: 'foto-libreta-doble', nombre: 'Libreta doble', grupo: 'gemini'},
  {id: 'foto-polaroid', nombre: 'Polaroid', grupo: 'gemini'},
  {id: 'foto-maquina-escribir', nombre: 'Máquina escribir', grupo: 'gemini'},
  {id: 'foto-diario', nombre: 'Diario', grupo: 'gemini'},
];

var CARRUSEL_TIPOS_MAN = [
  {id: 'portada', nombre: 'Portada manuscrita'},
  {id: 'nota', nombre: 'Nota / apunte'},
  {id: 'lista', nombre: 'Lista (✓ / ✗ / •)'},
  {id: 'paso', nombre: 'Paso numerado'},
  {id: 'nuncadi', nombre: 'Nunca digas / Di'},
  {id: 'cuenta', nombre: 'Cuenta / boleta / libro'},
  {id: 'doble', nombre: 'Doble página (izq / der)'},
  {id: 'fichas', nombre: 'Fichas (corcho 3 o 6)'},
  {id: 'calendario', nombre: 'Calendario marcado'},
  {id: 'chat', nombre: 'Chat en celular'},
  {id: 'cierre', nombre: 'Cierre manuscrito'},
];

var CARRUSEL_PLANTILLAS_MAN = [
  {
    id: 'apuntes-del-contador',
    estilo: 'manuscrita',
    soporte: 'cuaderno',
    nombre: '16. Apuntes del contador',
    desc: 'portada → paso × 5 (cuaderno/pizarra/ficha) → nuncadi → cierre',
    slug: '5-cosas-que-tu-contador-quiere-que-sepas',
    titulo: '5 cosas que tu contador quiere que sepas',
    serie: 'Pyme al día',
    categoria: 'APUNTES DEL CONTADOR',
    cuenta: '@creandogestion_contabilidad',
    pie: '5 cosas que tu contador quiere que sepas (y que nadie te explicó):\n\n1. Aunque no vendas, el F29 se presenta igual: se declara sin movimiento cada mes mientras la empresa exista (art. 65 DL 825).\n2. Del total que cobras, el IVA no es tuyo: total ÷ 1,19 = neto.\n3. En 2027 la retención de honorarios sube a 16 %: para recibir $500.000 líquidos, la boleta es de $595.238 (Ley 21.133).\n4. El código provisorio del SII dura 48 horas: crea tu Clave Tributaria el mismo día.\n5. En Pro Pyme, el gasto cuenta en el año en que lo pagas: guarda la factura y el comprobante de pago (art. 14 D N° 3 LIR).\n\n¿Dudas con tu caso? Escríbenos.\n\n#Pyme #EmprendedoresChile #SII #ContabilidadChile #CreandoGestion',
    laminas: [
      {tipo: 'portada', kicker: 'Apuntes de tu contador', titulo: '5 cosas que tu contador [[quiere]] que sepas', bajada: '(y que _nadie_ te explicó)', nota: 'Para tener a mano'},
      {tipo: 'paso', n: 1, de: 5, titulo: 'Aunque no vendas, el F29 *se presenta igual*.', texto: 'Mientras tu empresa exista, se declara «sin movimiento» cada mes. Dejar de declarar ((no la cierra)).', fuente: 'Art. 65 DL 825'},
      {tipo: 'paso', n: 2, de: 5, soporte: 'pizarra', titulo: 'Del total que cobras, ((el IVA)) no es tuyo.', texto: 'Total ÷ 1,19 = neto. La diferencia es IVA: *sepáralo el mismo día*.', fuente: 'DL 825 (tasa 19 %)'},
      {tipo: 'paso', n: 3, de: 5, titulo: 'En 2027 la retención de honorarios sube a *16 %*.', texto: 'Para recibir $500.000 líquidos, la boleta es de _$595.238_ (líquido ÷ 0,84).', fuente: 'Ley 21.133, art. 5° transitorio'},
      {tipo: 'paso', n: 4, de: 5, soporte: 'ficha', titulo: 'El código provisorio del SII dura *48 horas*.', texto: 'Crea tu Clave Tributaria el mismo día que lo recibes. Y no la compartas: existe el mandatario digital.', fuente: 'SII · Clave Tributaria'},
      {tipo: 'paso', n: 5, de: 5, titulo: 'Guarda la factura *y* el comprobante de pago.', texto: 'En Pro Pyme, el gasto cuenta en el año en que lo ((pagas)), no cuando llega la factura.', fuente: 'Art. 14 D N° 3 LIR'},
      {tipo: 'nuncadi', soporte: 'postit', no: 'Lo veo en abril', si: 'Lo reviso *cada mes*', porque: 'En abril ya no hay tiempo para ordenar: hay que declarar.'},
      {tipo: 'cierre', leccion: 'Lo que se *anota*, se puede ordenar.', promesa: '¿Dudas con tu caso? Escríbenos.'},
    ],
  },
  {
    id: 'nunca-digas-di',
    estilo: 'manuscrita',
    soporte: 'postit',
    nombre: '17. Nunca digas / Di',
    desc: 'portada → nuncadi × 4 (post-it) → cierre',
    slug: 'nunca-digas-di-pyme-sii',
    titulo: '4 frases que te meten en problemas con el SII',
    serie: 'Notas rápidas',
    categoria: 'NUNCA DIGAS / DI',
    cuenta: '@creandogestion_contabilidad',
    pie: '4 frases cotidianas que cuestan multas o gastos rechazados en una pyme chilena y cómo reemplazarlas.\n\nFuentes: Art. 65 DL 825 · Ley 21.133 · Art. 31 y 14 D N° 3 LIR.\n\n¿Dudas con tu caso? Escríbenos.\n\n#PymesChile #SII #ContabilidadChile #CreandoGestion',
    laminas: [
      {tipo: 'portada', soporte: 'cuaderno', kicker: 'Errores frecuentes', titulo: '4 frases que te meten en [[problemas]] con el SII', bajada: 'Y qué decir (y hacer) en su lugar.'},
      {tipo: 'nuncadi', soporte: 'postit', no: 'Este mes no vendí, no declaro', si: 'Presento mi F29 *sin movimiento*', porque: 'Mientras la empresa esté vigente, el F29 es mensual.', fuente: 'Art. 65 inc. 2 DL 825'},
      {tipo: 'nuncadi', soporte: 'postit', no: 'Te cobro 500 lucas', si: 'Son *$595.238 brutos* (recibo $500.000)', porque: 'En 2027 la retención de honorarios es 16 %.', fuente: 'Ley 21.133'},
      {tipo: 'nuncadi', soporte: 'postit', no: 'Pídelo con factura de la empresa', si: 'Solo facturo gastos *del giro*', porque: 'Compras personales son gasto rechazado (art. 21 LIR).', fuente: 'Arts. 21 y 31 LIR'},
      {tipo: 'nuncadi', soporte: 'postit', no: 'Lo veo todo en abril', si: 'Concilio y reviso *cada mes*', porque: 'El cierre comercial es el 31 de diciembre.', fuente: 'Art. 14 D N° 3 LIR'},
      {tipo: 'cierre', soporte: 'cuaderno', leccion: 'Cambiar el *hábito* evita la multa.', promesa: '¿Dudas con tu caso? Escríbenos.'},
    ],
  },
  {
    id: 'la-boleta-por-dentro',
    estilo: 'manuscrita',
    soporte: 'recibo',
    nombre: '18. La boleta por dentro',
    desc: 'portada → cuenta (recibo) × 2 → nota → cierre',
    slug: 'la-boleta-por-dentro-iva-honorarios',
    titulo: 'Tu boleta por dentro: IVA y honorarios',
    serie: 'Cuentas claras',
    categoria: 'BOLETA POR DENTRO',
    cuenta: '@creandogestion_contabilidad',
    pie: 'Cómo se desglosa una venta con IVA incluido (19 %) y una boleta de honorarios con retención de 16 % en 2027.\n\nFuentes: D.L. N° 825 · Ley N° 21.133.\n\n¿Dudas con tu caso? Escríbenos.\n\n#IVAChile #BoletaDeHonorarios #PymesChile #CreandoGestion',
    laminas: [
      {tipo: 'portada', soporte: 'recibo', kicker: 'Cuentas claras', titulo: 'Tu boleta [[por dentro]]', bajada: 'Cuánto es realmente tuyo en una venta con IVA y en honorarios.'},
      {tipo: 'cuenta', soporte: 'recibo', titulo: 'VENTA CON IVA (19 %)', subtitulo: 'Comercial Cachapoal Ltda.', filas: [['Total cobrado', '$119.000'], ['Neto (÷ 1,19)', '$100.000'], ['IVA débito (19 %)', '$19.000']], total: ['ES DE TU NEGOCIO', '*$100.000*'], texto: 'El IVA de $19.000 se declara en el F29.', fuente: 'D.L. N° 825'},
      {tipo: 'cuenta', soporte: 'recibo', titulo: 'HONORARIOS 2027 (16 %)', subtitulo: 'Desde el 01-01-2027', filas: [['Boleta bruta', '$1.000.000'], ['Retención 16 %', '-$160.000']], total: ['RECIBES LÍQUIDO', '*$840.000*'], texto: 'Para cobrar $500.000 líquidos: ÷ 0,84 = $595.238.', fuente: 'Ley 21.133, art. 5° trans.'},
      {tipo: 'nota', soporte: 'ficha', titulo: 'La regla rápida de *bolsillo*', texto: 'En ventas con IVA divide por ((1,19)).\nEn honorarios 2027 divide el líquido por ((0,84)).', fuente: 'DL 825 · Ley 21.133'},
      {tipo: 'cierre', soporte: 'cuaderno', leccion: 'Saber *desglosar* protege tu margen.', promesa: '¿Dudas con tu caso? Escríbenos.'},
    ],
  },
  {
    id: 'clase-en-la-pizarra',
    estilo: 'manuscrita',
    soporte: 'pizarron',
    nombre: '19. Clase en la pizarra',
    desc: 'portada (pizarrón) → nota × 3 → lista → cierre',
    slug: 'clase-en-la-pizarra-glosario-pyme',
    titulo: '3 palabras que todo dueño de pyme debe dominar',
    serie: 'Clase rápida',
    categoria: 'CLASE EN LA PIZARRA',
    cuenta: '@creandogestion_contabilidad',
    pie: 'Glosario rápido en pizarra: Remanente de crédito fiscal, PPM y RLI explicados en simple.\n\nFuentes: D.L. N° 825 · Art. 84 y LIR.\n\n¿Dudas con tu caso? Escríbenos.\n\n#GlosarioContable #PymesChile #ContabilidadChile #CreandoGestion',
    laminas: [
      {tipo: 'portada', soporte: 'pizarron', kicker: 'Clase en 1 minuto', titulo: '3 siglas de tu F29 y F22 *en simple*', bajada: 'Remanente, PPM y RLI explicados sin enredos.'},
      {tipo: 'nota', soporte: 'pizarron', titulo: '1. *Remanente* de IVA', texto: 'Es el crédito fiscal que sobra cuando el IVA de tus compras supera al IVA de tus ventas del mes.\nSe arrastra en el código 77 del F29, reajustado en UTM.', fuente: 'Art. 27 DL 825'},
      {tipo: 'nota', soporte: 'pizarron', titulo: '2. *PPM* (Pago Provisional)', texto: 'Es un abono mensual a cuenta del Impuesto a la Renta de abril.\nSe calcula como un porcentaje de tus ingresos brutos del mes y se declara en el F29.', fuente: 'Art. 84 LIR'},
      {tipo: 'nota', soporte: 'pizarron', titulo: '3. *RLI* (Renta Líquida)', texto: 'Es la base tributaria sobre la cual se calcula el Impuesto de Primera Categoría de tu empresa.\nNo siempre coincide con la plata en el banco.', fuente: 'Ley sobre Impuesto a la Renta'},
      {tipo: 'lista', soporte: 'pizarron', titulo: 'Resumen para *tu mes*', items: [{m: 'ok', t: 'Remanente: IVA a favor para el mes siguiente'}, {m: 'ok', t: 'PPM: ahorro obligatorio para abril'}, {m: 'ok', t: 'RLI: base sobre la que tributa la empresa'}]},
      {tipo: 'cierre', soporte: 'pizarron', leccion: 'Entender las *siglas* te da el control.', promesa: '¿Dudas con tu caso? Escríbenos.'},
    ],
  },
  {
    id: 'libro-de-caja',
    estilo: 'manuscrita',
    soporte: 'libro',
    nombre: '20. Libro de caja',
    desc: 'portada → cuenta (libro) → lista → cierre',
    slug: 'libro-de-caja-comercial-cachapoal',
    titulo: 'Cómo anotar un mes en tu libro de caja',
    serie: 'Orden de caja',
    categoria: 'LIBRO DE CAJA',
    cuenta: '@creandogestion_contabilidad',
    pie: 'Ejemplo simple de cómo registrar ingresos y pagos del mes en el libro de caja de Comercial Cachapoal Ltda.\n\nFuente: Art. 14 D N° 3 LIR.\n\n¿Dudas con tu caso? Escríbenos.\n\n#LibroDeCaja #FlujoDeCaja #PymesChile #ContabilidadChile #CreandoGestion',
    laminas: [
      {tipo: 'portada', soporte: 'libro', kicker: 'Ejemplo práctico', titulo: 'Cómo anotar un mes en tu *Libro de Caja*', bajada: 'Ejemplo de Comercial Cachapoal Ltda. en Pro Pyme.'},
      {tipo: 'cuenta', soporte: 'libro', titulo: 'Comercial Cachapoal Ltda. · Mes', filas: [['02/03', 'Saldo inicial', '$450.000', ''], ['08/03', 'Ventas pagadas *giro*', '$1.190.000', ''], ['12/03', 'Pago proveedor insumos', '', '$520.000'], ['20/03', 'Pago F29 del mes', '', '$115.000'], ['30/03', 'Arriendo local', '', '$350.000']], texto: 'Cada movimiento tiene fecha, detalle y respaldo bancario.', fuente: 'Art. 14 D N° 3 LIR'},
      {tipo: 'lista', soporte: 'cuadriculado', titulo: '3 reglas de oro del *libro de caja*', items: [{m: 'ok', t: 'Anota la fecha real en que entra o sale la plata'}, {m: 'ok', t: 'Guarda factura + comprobante de transferencia'}, {m: 'no', t: 'No mezcles gastos personales con la caja del negocio'}]},
      {tipo: 'cierre', soporte: 'libro', leccion: 'Una caja *ordenada* evita sustos a fin de mes.', promesa: '¿Dudas con tu caso? Escríbenos.'},
    ],
  },
];

function manEsc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function manMk(s) {
  return manEsc(s)
    .replace(/\(\(([^)]+)\)\)/g, '<span class="circ">$1</span>')
    .replace(/\[\[([^\]]+)\]\]/g, '<span class="caja">$1</span>')
    .replace(/\*([^*]+)\*/g, '<span class="hl">$1</span>')
    .replace(/\{\{([^}]+)\}\}/g, '<span class="hl v">$1</span>')
    .replace(/(^|[\s(«"¿¡])_([^_]+)_/g, '$1<span class="sub">$2</span>')
    .replace(/~([^~]+)~/g, '<span class="tach">$1</span>')
    .replace(/!!([^!]+)!!/g, '<span class="roja">$1</span>')
    .replace(/\n/g, '<br>');
}

function manFotoUrl(soporte) {
  var map = window.FONDOS_MAN || {};
  return map[soporte] || '';
}

function manBuildCss() {
  var fm = window.FUENTES_MAN || {};
  var ft = window.FUENTES_TIPO || {};
  var ff = function (fam, uri, w) {
    if (!uri) return '';
    return "@font-face{font-family:'" + fam + "';src:url(" + uri + ") format('woff2');" + (w ? 'font-weight:' + w + ';' : '') + '}';
  };
  var fonts = ff('Caveat', fm.caveat, '400 700') + ff('Kalam', fm.kalam, '700') + ff('Marker', fm.marker) +
    ff('Patrick', fm.patrick) + ff('Courier Prime', fm.courier400, '400') + ff('Courier Prime', fm.courier700, '700') +
    ff('Plus Jakarta Sans', ft.jakarta, '200 900') + ff('Playfair', fm.playfair, '400 900');
  var onda = function (c) {
    return 'url("data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='60' height='14' viewBox='0 0 60 14'><path d='M0 8 Q 7 2 15 7 T 30 7 T 45 8 T 60 6' fill='none' stroke='" + c + "' stroke-width='3.4' stroke-linecap='round'/></svg>") + '")';
  };
  var espiral = 'url("data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='70' height='54'><ellipse cx='30' cy='27' rx='11' ry='11' fill='#3b3b3b'/><ellipse cx='30' cy='27' rx='7' ry='7' fill='#9a9488'/><path d='M30 20 C 60 14, 72 30, 42 34' fill='none' stroke='#5b5b5b' stroke-width='5' stroke-linecap='round'/><path d='M30 20 C 60 14, 72 30, 42 34' fill='none' stroke='#cfcfcf' stroke-width='1.6' stroke-linecap='round'/></svg>") + '")';
  return fonts +
    "*{box-sizing:border-box;margin:0;padding:0}" +
    "html,body{width:1080px;height:1350px;overflow:hidden;-webkit-font-smoothing:antialiased}" +
    ".s{width:1080px;height:1350px;position:relative;overflow:hidden}" +
    ".papel{position:absolute;display:flex;flex-direction:column}" +
    ".b{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;overflow:hidden;z-index:2}" +
    ".tit{font-family:'Kalam',cursive;font-weight:700;line-height:1.12}" +
    ".txt{font-family:'Caveat',cursive;font-weight:600;line-height:1.22;margin-top:26px}" +
    ".peq{font-family:'Patrick',cursive}" +
    ".hd,.ft{position:relative;z-index:3;display:flex;justify-content:space-between;align-items:center;font-family:'Patrick',cursive;font-size:30px}" +
    ".ft .des{font-family:'Caveat',cursive;font-weight:700;font-size:44px}" +
    ".hl{background:linear-gradient(100deg,transparent 1%,var(--hl) 3%,var(--hl) 96%,transparent 99%);background-size:100% 62%;background-position:0 78%;background-repeat:no-repeat;padding:0 .12em;-webkit-box-decoration-break:clone;box-decoration-break:clone}" +
    ".hl.v{--hl:rgba(140,230,90,.62)}" +
    ".sub{background-image:" + onda('#d6262b') + ";background-repeat:repeat-x;background-size:52px 14px;background-position:0 100%;padding-bottom:5px;white-space:nowrap}" +
    ".circ{display:inline-block;border:4.5px solid #d6262b;border-radius:50%;padding:0 .3em;margin:0 -.05em;transform:rotate(-2deg);filter:url(#rugoso)}" +
    ".caja{display:inline-block;border:5px solid #d6262b;padding:0 .14em;color:#d6262b;transform:rotate(-1.5deg);filter:url(#rugoso)}" +
    ".tach{text-decoration:line-through;text-decoration-color:#d6262b;text-decoration-thickness:5px}" +
    ".roja{color:#d6262b}" +
    ".fuente{display:inline-block;margin-top:26px;font-family:'Patrick',cursive;font-size:28px;opacity:.8;border-top:2px dashed currentColor;padding-top:8px}" +
    "ul.chk{list-style:none;margin-top:22px;display:flex;flex-direction:column;gap:6px}" +
    "ul.chk li{font-family:'Caveat',cursive;font-weight:600;font-size:1em;line-height:1.15;display:flex;gap:18px;align-items:baseline}" +
    "ul.chk li .m{font-family:'Marker',cursive;font-size:.8em;flex-shrink:0;width:.8em}" +
    ".m.ok{color:#16a34a}.m.no{color:#d6262b}.m.pt{color:inherit}" +
    ".etq{font-family:'Marker',cursive;letter-spacing:1px}" +
    ".cuaderno{background:#efe6d2;--hl:rgba(255,224,60,.75)}" +
    ".cuaderno .papel{inset:26px;background:linear-gradient(90deg,transparent 150px,#e7848a 150px,#e7848a 153px,transparent 153px),repeating-linear-gradient(180deg,transparent 0 62px,#a9c3df 62px 64px),#fbf8ef;background-position:0 0,0 22px,0 0;border-radius:6px 14px 14px 6px;box-shadow:0 18px 40px rgba(60,40,10,.25);padding:44px 70px 40px 190px;color:#1d3a8a}" +
    ".cuaderno .papel::before{content:'';position:absolute;left:-14px;top:40px;bottom:40px;width:70px;background:" + espiral + " repeat-y;background-size:70px 64px;z-index:4}" +
    ".cuadriculado{background:#dfe6ea}" +
    ".cuadriculado .papel{inset:30px;background:repeating-linear-gradient(90deg,transparent 0 43px,#b9d3e6 43px 45px),repeating-linear-gradient(180deg,transparent 0 43px,#b9d3e6 43px 45px),#fdfdfb;box-shadow:0 18px 40px rgba(20,40,60,.2);padding:50px 70px 40px;color:#1f2937;--hl:rgba(255,224,60,.78)}" +
    ".pizarra{background:linear-gradient(160deg,#d8d4cc,#b9b2a6)}" +
    ".pizarra .papel{inset:40px 40px 110px 40px;background:radial-gradient(circle at 30% 20%,#ffffff 0%,#f3f4f4 55%,#e6e8e8 100%);border:22px solid #c8ccd0;border-image:linear-gradient(135deg,#eef0f2,#9aa1a8,#e3e6e9,#8c939a) 1;box-shadow:0 20px 40px rgba(0,0,0,.28);padding:50px 66px 34px;color:#111827;--hl:rgba(255,224,60,.7)}" +
    ".pizarra .tit{font-family:'Marker',cursive;font-weight:400;letter-spacing:.5px}" +
    ".pizarra .txt{font-family:'Kalam',cursive;font-weight:700;font-size:.85em}" +
    ".pizarra .bandeja{position:absolute;left:60px;right:60px;bottom:58px;height:34px;background:linear-gradient(#aab0b6,#7f868d);border-radius:4px;box-shadow:0 8px 14px rgba(0,0,0,.25)}" +
    ".pizarra .plumon{position:absolute;bottom:72px;height:26px;width:150px;border-radius:13px;z-index:2}" +
    ".pizarron{background:linear-gradient(135deg,#8a5a2b,#5e3a19)}" +
    ".pizarron .papel{inset:34px;background:radial-gradient(circle at 40% 30%,#3c5a48 0%,#2e4637 60%,#243a2d 100%);border:6px solid rgba(0,0,0,.25);box-shadow:inset 0 0 120px rgba(0,0,0,.45),0 14px 30px rgba(0,0,0,.35);padding:56px 70px 40px;color:#f4f1e8}" +
    ".pizarron .papel::after{content:'';position:absolute;inset:0;pointer-events:none;opacity:.12;background-image:radial-gradient(rgba(255,255,255,.9) 1px,transparent 1.4px);background-size:7px 9px}" +
    ".pizarron .tit,.pizarron .txt,.pizarron li{text-shadow:0 0 2px rgba(255,255,255,.55),1px 1px 0 rgba(255,255,255,.15)}" +
    ".pizarron .tit{font-family:'Caveat',cursive;font-weight:700;line-height:1.02}" +
    ".pizarron .hl{background:none;color:#f9e27d;border-bottom:4px solid #f9e27d}.pizarron .hl.v{color:#a6e3a1;border-color:#a6e3a1}" +
    ".pizarron .circ,.pizarron .caja{border-color:#f7a6a6}.pizarron .caja,.pizarron .roja{color:#f7a6a6}" +
    ".pizarron .sub{background-image:" + onda('#f7a6a6') + "}.pizarron .m.ok{color:#a6e3a1}.pizarron .m.no{color:#f7a6a6}" +
    ".postit{background:#b98552;background-image:radial-gradient(rgba(70,40,10,.35) 1.2px,transparent 1.6px),radial-gradient(rgba(255,230,180,.25) 1px,transparent 1.5px);background-size:9px 11px,13px 7px}" +
    ".postit .papel{left:120px;right:120px;top:150px;bottom:170px;background:linear-gradient(180deg,#fff27a 0%,#ffe94d 70%,#f7dc3c 100%);transform:rotate(-2.2deg);box-shadow:0 26px 30px -12px rgba(0,0,0,.45),0 2px 4px rgba(0,0,0,.15);padding:60px 56px 40px;color:#2a2a2a;--hl:rgba(255,140,170,.55)}" +
    ".postit .pin{position:absolute;top:-22px;left:50%;width:46px;height:46px;margin-left:-23px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ff8a8a,#c81e1e 60%,#7a0d0d);box-shadow:0 6px 8px rgba(0,0,0,.4);z-index:5}" +
    ".postit .hd,.postit .ft{position:absolute;left:60px;right:60px;color:#fff8ec;text-shadow:0 2px 4px rgba(0,0,0,.5)}.postit .hd{top:50px}.postit .ft{bottom:60px}" +
    ".ficha{background:linear-gradient(115deg,#cfd9d2 0%,#b7c6bc 45%,#a3b5aa 100%)}" +
    ".ficha .papel{left:90px;right:90px;top:140px;bottom:160px;border-radius:26px;background:linear-gradient(180deg,transparent 150px,#e8646b 150px,#e8646b 153px,transparent 153px),repeating-linear-gradient(180deg,transparent 0 66px,#c6d7ea 66px 68px),#fefefe;background-position:0 0,0 150px,0 0;transform:rotate(1.4deg);box-shadow:0 30px 50px -10px rgba(20,40,30,.45);padding:56px 60px 40px;color:#1d2a52;--hl:rgba(255,215,70,.75)}" +
    ".ficha .hd,.ficha .ft{position:absolute;left:70px;right:70px;color:#203528}.ficha .hd{top:56px}.ficha .ft{bottom:66px}" +
    ".recibo{background:#1E2A44}" +
    ".recibo .papel{left:170px;right:170px;top:90px;bottom:110px;background:#fbfaf6;color:#222;padding:60px 48px;font-family:'Courier Prime',monospace;box-shadow:0 30px 50px rgba(0,0,0,.45);--hl:rgba(248,176,40,.55)}" +
    ".recibo .tit{font-family:'Courier Prime',monospace;font-weight:700;text-align:center;text-transform:uppercase;letter-spacing:1px}" +
    ".recibo .txt{font-family:'Courier Prime',monospace;font-weight:400;font-size:.62em;text-align:center}" +
    ".recibo .hd,.recibo .ft{position:absolute;left:70px;right:70px;color:#F6EFE2;font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:24px}" +
    ".recibo .hd{top:34px}.recibo .ft{bottom:44px}.recibo .ft .des{font-family:'Plus Jakarta Sans';font-size:26px;color:#F8B028}" +
    ".sep{border-top:3px dashed #555;margin:22px 0}.fila{display:flex;justify-content:space-between;gap:20px;font-size:34px;line-height:1.5}.fila.tot{font-weight:700;font-size:42px}" +
    ".libro{background:#3a2f25}" +
    ".libro .papel{inset:30px;background:linear-gradient(90deg,transparent 175px,#d36a6a 175px 178px,transparent 178px 640px,#5f9e7a 640px 643px,transparent 643px 820px,#5f9e7a 820px 823px,transparent 823px),repeating-linear-gradient(180deg,transparent 0 58px,#9fc3ad 58px 60px),#f4f8ef;box-shadow:0 18px 40px rgba(0,0,0,.4);padding:44px 40px 36px;color:#1f3b2c;--hl:rgba(255,224,60,.75)}" +
    ".tabla{width:100%;border-collapse:collapse;font-family:'Caveat',cursive;font-weight:600;font-size:46px;margin-top:20px}" +
    ".tabla th{font-family:'Patrick',cursive;font-weight:400;font-size:26px;text-transform:uppercase;letter-spacing:1px;text-align:left;padding:4px 12px;color:#2e6b4b}" +
    ".tabla td{padding:2px 12px;height:60px;vertical-align:bottom}.tabla td.n,.tabla th.n{text-align:right;font-variant-numeric:tabular-nums}" +
    ".foto{background-size:cover;background-position:center}.foto .papel{color:var(--tinta);--hl:rgba(255,224,60,.7)}.foto .papel .b,.foto .papel .hd,.foto .papel .ft{mix-blend-mode:multiply}" +
    ".foto.marcador .tit{font-family:'Marker',cursive;font-weight:400}.foto.marcador .txt{font-family:'Kalam',cursive;font-weight:700;font-size:.85em}" +
    ".foto .hd,.foto .ft{font-size:26px}.foto .ft .des{font-size:38px}" +
    ".fx{position:absolute;display:flex;flex-direction:column;z-index:2}.fx .b{mix-blend-mode:multiply}" +
    ".fx-boli{color:#1d3a8a;--hl:rgba(255,224,60,.72)}.fx-negro{color:#1b1f2a;--hl:rgba(255,224,60,.72)}" +
    ".fx-plumon{color:#111827;--hl:rgba(255,224,60,.65)}.fx-plumon .tit{font-family:'Marker',cursive;font-weight:400}.fx-plumon .txt{font-family:'Kalam',cursive;font-weight:700;font-size:.85em}" +
    ".fx-maquina{color:#1f1f1f;--hl:rgba(248,176,40,.5)}.fx-maquina .tit,.fx-maquina .txt,.fx-maquina li,.fx-maquina .etq{font-family:'Courier Prime',monospace!important;font-weight:700}.fx-maquina .txt{font-weight:400;font-size:.72em;line-height:1.35}.fx-maquina .fila,.fx-maquina .sep{font-family:'Courier Prime',monospace}" +
    ".fx-diario{color:#1c1c1c;--hl:rgba(248,176,40,.45)}.fx-diario .tit{font-family:'Playfair',serif;font-weight:900;line-height:1.05}.fx-diario .txt{font-family:'Playfair',serif;font-weight:400;font-size:.62em;line-height:1.4}" +
    ".fx-diario .masthead{font-family:'Playfair',serif;font-weight:900;font-size:56px;text-align:center;border-bottom:4px double #1c1c1c;padding-bottom:8px;margin-bottom:6px;letter-spacing:1px}" +
    ".fx-diario .fecha{font-family:'Courier Prime',monospace;font-size:20px;text-align:center;border-bottom:2px solid #1c1c1c;padding-bottom:6px;margin-bottom:20px}" +
    ".fx-tiza,.fx-letras{color:#f4f1e8}.fx-tiza .b,.fx-letras .b{mix-blend-mode:normal}" +
    ".fx-tiza .tit,.fx-tiza .txt,.fx-tiza li{text-shadow:0 0 2px rgba(255,255,255,.55);font-family:'Caveat',cursive;font-weight:700}" +
    ".fx-tiza .hl{background:none;color:#f9e27d;border-bottom:4px solid #f9e27d}.fx-tiza .circ,.fx-tiza .caja{border-color:#f7a6a6}.fx-tiza .caja,.fx-tiza .roja{color:#f7a6a6}" +
    ".fx-letras{text-align:center;align-items:stretch}.fx-letras .tit,.fx-letras .txt,.fx-letras li{font-family:'Plus Jakarta Sans',sans-serif!important;font-weight:800;text-transform:uppercase;letter-spacing:4px;text-shadow:0 2px 3px rgba(0,0,0,.6)}.fx-letras .txt{font-weight:700;letter-spacing:3px;font-size:.6em}.fx-letras .hl{background:none;color:#F8B028}" +
    ".fx-pantalla{color:#111827;font-family:'Plus Jakarta Sans',sans-serif}.fx-pantalla .b{mix-blend-mode:normal;justify-content:flex-start}" +
    ".chip{position:absolute;z-index:5;font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:22px;color:#1E2A44;background:rgba(255,255,255,.9);padding:8px 16px;border-radius:999px;box-shadow:0 4px 10px rgba(0,0,0,.18)}.chip.des{background:#1E2A44;color:#F8B028}" +
    ".etiq{display:inline-block;font-family:'Marker',cursive;font-size:30px;margin-bottom:8px;opacity:.85}" +
    ".cal-mes{font-family:'Marker',cursive;font-size:66px;text-align:center;color:#1b1f2a;mix-blend-mode:multiply}" +
    ".cal-wd{position:absolute;z-index:3;font-family:'Kalam',cursive;font-weight:700;font-size:20px;text-align:center;color:#5b6478;mix-blend-mode:multiply}" +
    ".cal-c{position:absolute;z-index:3;mix-blend-mode:multiply;color:#1b1f2a}" +
    ".cal-n{font-family:'Kalam',cursive;font-weight:700;font-size:26px;position:absolute;left:8px;top:2px}" +
    ".cal-t{position:absolute;left:6px;right:6px;bottom:6px;font-family:'Caveat',cursive;font-weight:700;font-size:23px;line-height:1;color:#d6262b;text-align:center}" +
    ".cal-circ{position:absolute;inset:6px;border:4px solid #d6262b;border-radius:50%;filter:url(#rugoso)}" +
    ".cal-x{position:absolute;inset:0;background:linear-gradient(to top right,transparent 46%,#d6262b 47%,#d6262b 53%,transparent 54%);opacity:.85}" +
    ".cal-nota{position:absolute;z-index:4;left:60px;right:60px;bottom:52px;text-align:center;font-family:'Caveat',cursive;font-weight:700;font-size:44px;color:#1b1f2a;mix-blend-mode:multiply}" +
    ".wa{display:flex;flex-direction:column;gap:10px;height:100%}.wa-top{display:flex;align-items:center;gap:10px;padding:6px 4px 10px;border-bottom:1px solid #e5e7eb;margin-top:26px}" +
    ".wa-av{width:38px;height:38px;border-radius:50%;background:#cbd5e1;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:16px;color:#475569}" +
    ".wa-nm{font-weight:800;font-size:21px}.wa-bd{flex:1;display:flex;flex-direction:column;gap:10px;justify-content:center;background:#efeae2;border-radius:10px;padding:12px 8px;overflow:hidden}" +
    ".wa-m{max-width:88%;padding:11px 14px;border-radius:14px;font-size:23px;line-height:1.3;font-weight:600;box-shadow:0 1px 1px rgba(0,0,0,.12)}.wa-m.cli{align-self:flex-start;background:#fff;border-top-left-radius:2px}.wa-m.con{align-self:flex-end;background:#d9fdd3;border-top-right-radius:2px}.wa-m b{color:#d6262b}" +
    ".perfil{display:flex;align-items:center;justify-content:space-between;gap:16px;background:#fff;color:#141c2e;border:4px solid #16a34a;border-radius:28px;padding:18px 22px;margin-top:40px;box-shadow:0 14px 30px rgba(0,0,0,.18);transform:rotate(-1deg);font-family:'Plus Jakarta Sans',sans-serif}" +
    ".av{width:70px;height:70px;border-radius:50%;background:#1E2A44;border:4px solid #F8B028;color:#F8B028;font-weight:900;font-size:26px;display:flex;align-items:center;justify-content:center;flex-shrink:0}" +
    ".btn{background:#16a34a;color:#fff;font-weight:900;font-size:26px;padding:12px 26px;border-radius:999px;white-space:nowrap}" +
    ".pills{display:flex;gap:26px;justify-content:center;margin-top:30px}.pl{font-family:'Caveat',cursive;font-weight:700;font-size:46px;border:4px solid currentColor;border-radius:40px;padding:2px 30px;filter:url(#rugoso)}";
}

function manCuerpo(l, cuenta, soporte) {
  var esc = manEsc, mk = manMk;
  var tit = function (t, max, min, extra) { return '<div class="tit fit" style="font-size:' + max + 'px' + (extra ? ';' + extra : '') + '" data-min="' + (min || 44) + '">' + mk(t) + '</div>'; };
  var txt = function (t, max, min) { return t ? '<div class="txt fitb" style="font-size:' + (max || 58) + 'px" data-min="' + (min || 34) + '">' + mk(t) + '</div>' : ''; };
  var fuente = function (f) { return f ? '<div><span class="fuente">Fuente: ' + esc(f) + '</span></div>' : ''; };
  var marca = function (x) { return x === 'no' ? '✗' : x === 'pt' ? '•' : '✓'; };
  var t = l.tipo;
  if (t === 'portada') {
    return (l.kicker ? '<div class="peq" style="font-size:34px;margin-bottom:14px;opacity:.8">' + esc(l.kicker) + '</div>' : '') +
      tit(l.titulo, l.tam || 120, 56) + txt(l.bajada, 62) +
      (l.nota ? '<div style="margin-top:34px;align-self:flex-start;background:#fff27a;color:#2a2a2a;padding:18px 30px;font-family:\'Caveat\';font-weight:700;font-size:48px;transform:rotate(-3deg);box-shadow:0 12px 18px rgba(0,0,0,.2)">' + mk(l.nota) + '</div>' : '');
  }
  if (t === 'nota') return tit(l.titulo, l.tam || 92, 44) + txt(l.texto) + fuente(l.fuente);
  if (t === 'lista') {
    return tit(l.titulo, l.tam || 88, 44) + '<ul class="chk fitb" style="font-size:' + (l.tamItems || 60) + 'px" data-min="24">' +
      (l.items || []).map(function (it) { var o = typeof it === 'string' ? {t: it} : it; return '<li><span class="m ' + (o.m || 'ok') + '">' + marca(o.m) + '</span><span>' + mk(o.t) + '</span></li>'; }).join('') +
      '</ul>' + txt(l.texto, 52) + fuente(l.fuente);
  }
  if (t === 'paso') {
    return '<div class="etq" style="font-size:64px;color:#d6262b;transform:rotate(-2deg);align-self:flex-start;margin-bottom:22px">' + esc(l.etiqueta || ('Paso ' + (l.n || 1) + '/' + (l.de || 5))) + '</div>' +
      tit(l.titulo, l.tam || 96, 46) + txt(l.texto) + fuente(l.fuente);
  }
  if (t === 'nuncadi') {
    return '<div class="etq" style="font-size:48px">NUNCA DIGAS</div>' +
      '<div class="txt" style="font-size:70px;margin-top:4px"><span class="tach">«' + esc(l.no) + '»</span></div>' +
      '<div class="etq" style="font-size:48px;margin-top:34px">DI</div>' +
      '<div class="txt" style="font-size:70px;margin-top:4px">«' + mk(l.si) + '»</div>' +
      (l.porque ? '<div class="etq" style="font-size:40px;margin-top:34px;opacity:.85">POR QUÉ</div>' + txt(l.porque, 54) : '') + fuente(l.fuente);
  }
  if (t === 'cuenta') {
    if (soporte === 'libro') {
      return tit(l.titulo, l.tam || 76, 40, 'padding-left:6px') +
        '<table class="tabla"><tr><th>Fecha</th><th>Detalle</th><th class="n">Entra</th><th class="n">Sale</th></tr>' +
        (l.filas || []).map(function (r) { return '<tr><td style="width:150px">' + esc(r[0]) + '</td><td>' + mk(r[1]) + '</td><td class="n" style="width:180px">' + esc(r[2] || '') + '</td><td class="n" style="width:180px">' + esc(r[3] || '') + '</td></tr>'; }).join('') +
        '</table>' + txt(l.texto, 52) + fuente(l.fuente);
    }
    return tit(l.titulo, l.tam || 58, 36) + (l.subtitulo ? '<div class="txt" style="font-size:30px;margin-top:8px">' + esc(l.subtitulo) + '</div>' : '') + '<div class="sep"></div>' +
      (l.filas || []).map(function (r) { return '<div class="fila"><span>' + mk(r[0]) + '</span><span>' + esc(r[1]) + '</span></div>'; }).join('') +
      '<div class="sep"></div>' + (l.total ? '<div class="fila tot"><span>' + esc(l.total[0]) + '</span><span>' + mk(l.total[1]) + '</span></div>' : '') +
      (l.texto ? '<div class="sep"></div><div style="font-size:30px;line-height:1.4;text-align:center">' + mk(l.texto) + '</div>' : '') +
      (l.fuente ? '<div style="font-size:24px;text-align:center;margin-top:18px;opacity:.7">Fuente: ' + esc(l.fuente) + '</div>' : '');
  }
  if (t === 'cierre') {
    var logoUri = window.LOGO_MARCA || '';
    var prom = l.promesa !== undefined ? l.promesa : 'Contabilidad, impuestos y gestión pyme, explicados simple';
    return '<div style="text-align:center;display:flex;flex-direction:column;align-items:center">' +
      (logoUri ? '<div style="background:#fff;padding:12px 24px;border-radius:16px;margin-bottom:34px;transform:rotate(-2deg);box-shadow:0 8px 16px rgba(0,0,0,.15)"><img src="' + logoUri + '" style="height:70px"></div>' : '') +
      tit(l.leccion, l.tam || 96, 48, 'text-align:center') +
      '<div class="perfil"><div style="display:flex;align-items:center;gap:16px;text-align:left"><div class="av">CG</div><div><div style="font-weight:900;font-size:25px">' + esc(cuenta) + '</div><div style="font-weight:700;font-size:20px;color:#5b6478;margin-top:3px">Contabilidad, impuestos y caja pyme</div></div></div><div class="btn">Síguenos</div></div>' +
      (prom ? '<div class="txt" style="font-size:52px;margin-top:22px">' + esc(prom) + '</div>' : '') +
      '<div class="pills"><span class="pl">Guardar</span><span class="pl">Compartir</span></div></div>';
  }
  return tit(l.titulo || '', 92, 44) + txt(l.texto);
}

function manBloque(o, max) {
  max = max || 60;
  if (!o) return '';
  if (typeof o === 'string') return '<div class="txt fitb" style="font-size:' + max + 'px" data-min="24">' + manMk(o) + '</div>';
  var marca = function (x) { return x === 'no' ? '✗' : x === 'pt' ? '•' : '✓'; };
  return (o.etiqueta ? '<div class="etiq">' + manEsc(o.etiqueta) + '</div>' : '') +
    (o.titulo ? '<div class="tit fit" style="font-size:' + (o.tam || max + 10) + 'px" data-min="30">' + manMk(o.titulo) + '</div>' : '') +
    (o.texto ? '<div class="txt fitb" style="font-size:' + (max - 6) + 'px" data-min="24">' + manMk(o.texto) + '</div>' : '') +
    (o.items ? '<ul class="chk fitb" style="font-size:' + (max - 8) + 'px" data-min="22">' + o.items.map(function (it) { var q = typeof it === 'string' ? {t: it} : it; return '<li><span class="m ' + (q.m || 'ok') + '">' + marca(q.m) + '</span><span>' + manMk(q.t) + '</span></li>'; }).join('') + '</ul>' : '') +
    (o.fuente ? '<div><span class="fuente">Fuente: ' + manEsc(o.fuente) + '</span></div>' : '');
}

function carrEdHtmlDocManuscrita(data, idx) {
  var lams = data.laminas || [];
  var total = lams.length || 1;
  var l = lams[idx] || {};
  var soporte = l.soporte || data.soporte || 'cuaderno';
  var cuenta = data.cuenta || '@creandogestion_contabilidad';
  var esCierre = l.tipo === 'cierre';
  var num = (idx + 1) + '/' + total;
  var serie = l.serie || data.serie || '';
  var cue = l.siguiente || (idx < total - 1 ? 'Desliza →' : '');
  var SVG_DEFS = '<svg width="0" height="0" style="position:absolute"><filter id="rugoso"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter></svg>';
  var FIT_JS = '<script>(function(){function ok(){var bs=document.querySelectorAll(".b");for(var k=0;k<bs.length;k++){if(bs[k].scrollHeight>bs[k].clientHeight+1)return false;}var f=document.querySelectorAll(".fit");for(var i=0;i<f.length;i++)if(f[i].scrollWidth>f[i].clientWidth+1)return false;return true;}function run(){var f=[].slice.call(document.querySelectorAll(".fit,.fitb"));var g=0;while(!ok()&&g++<160){var a=false;f.forEach(function(e){var s=parseFloat(e.style.fontSize),m=+e.dataset.min||30;if(s>m){e.style.fontSize=(s*.965).toFixed(1)+"px";a=true;}});if(!a)break;}}(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(run);})();<\\/script>';
  var CSS = manBuildCss();

  if (MAN_FOTOS2[soporte]) {
    var F = MAN_FOTOS2[soporte];
    var px = function (v) { return Math.round(v * MAN_K); };
    var areaCss = function (r) { return 'left:' + px(r[0]) + 'px;top:' + px(r[1]) + 'px;width:' + px(r[2] - r[0]) + 'px;height:' + px(r[3] - r[1]) + 'px;padding:' + r[4] + 'px ' + r[5] + 'px ' + r[6] + 'px ' + r[7] + 'px'; };
    var area = function (r, html) { return '<div class="fx fx-' + F.fx + '" style="' + areaCss(r) + '"><div class="b">' + html + '</div></div>'; };
    var chips = esCierre ? '' : '<div class="chip" style="left:24px;top:22px">' + manEsc(serie) + (serie ? ' · ' : '') + num + '</div><div class="chip" style="left:24px;bottom:22px">' + manEsc(cuenta) + '</div>' + (cue ? '<div class="chip des" style="right:24px;bottom:22px">' + manEsc(cue) + '</div>' : '');
    var capas = '';
    var t = l.tipo;
    if (t === 'doble' && F.a.length >= 2) {
      capas = area(F.a[0], manBloque(l.izq, l.tam || 56)) + area(F.a[1], manBloque(l.der, l.tam || 56));
    } else if (t === 'fichas' && F.a.length >= 3) {
      var big = l.tam || (F.a.length > 3 ? 58 : 72);
      capas = (l.items || []).slice(0, F.a.length).map(function (it, i) {
        var o = typeof it === 'string' ? {texto: it} : it;
        return area(F.a[i], (o.etiqueta ? '<div class="tit fit" style="font-family:\'Marker\',cursive;font-weight:400;font-size:' + big + 'px" data-min="26">' + manMk(o.etiqueta) + '</div>' : '') + (o.texto ? '<div class="txt fitb" style="font-size:' + (big - 8) + 'px" data-min="22">' + manMk(o.texto) + '</div>' : ''));
      }).join('');
      if (l.titulo) capas += '<div class="chip" style="left:50%;transform:translateX(-50%);top:' + (F.a.length > 3 ? 92 : 64) + 'px;font-size:30px;padding:10px 26px;white-space:nowrap">' + manMk(l.titulo) + '</div>';
    } else if (t === 'calendario' && F.cal) {
      var c = F.cal, cw = (c.x2 - c.x1) / 7;
      var dias = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
      capas = area(F.a[0], '<div class="cal-mes">' + manMk(l.mes || '') + '</div>');
      capas += dias.map(function (d, i) { return '<div class="cal-wd" style="left:' + px(c.x1 + i * cw) + 'px;top:' + (px(c.y1) + 2) + 'px;width:' + px(cw) + 'px">' + d + '</div>'; }).join('');
      var celdas = {};
      for (var d = 1; d <= (l.dias || 31); d++) {
        var ci = (l.inicio || 0) + d - 1;
        if (ci >= 35) ci -= 7;
        (celdas[ci] = celdas[ci] || []).push(d);
      }
      Object.keys(celdas).forEach(function (k) {
        var ds = celdas[k], idxC = Number(k), col = idxC % 7, fila = Math.floor(idxC / 7);
        var x = px(c.x1 + col * cw), y = px(c.filas[fila]), w = px(cw), h = px(c.filas[fila + 1] - c.filas[fila]);
        var marcas = ds.map(function (day) { return (l.marcas || {})[String(day)]; }).filter(Boolean);
        var m = marcas[0];
        capas += '<div class="cal-c" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px">' +
          (m && m.m === 'circ' ? '<div class="cal-circ"></div>' : '') + (m && m.m === 'tach' ? '<div class="cal-x"></div>' : '') +
          '<div class="cal-n">' + ds.join('/') + '</div>' + (m && m.t ? '<div class="cal-t">' + manEsc(m.t) + '</div>' : '') + '</div>';
      });
      if (l.nota) capas += '<div class="cal-nota">' + manMk(l.nota) + '</div>';
    } else if (t === 'chat' && F.fx === 'pantalla') {
      var nm = l.contacto || 'Cliente (ejemplo)';
      capas = area(F.a[0], '<div class="wa"><div class="wa-top"><div class="wa-av">' + manEsc(nm[0] || 'C') + '</div><div class="wa-nm">' + manEsc(nm) + '</div></div>' +
        '<div class="wa-bd">' + (l.mensajes || []).map(function (m) { return '<div class="wa-m ' + (m.rol === 'contador' ? 'con' : 'cli') + '">' + manEsc(m.texto).replace(/\*([^*]+)\*/g, '<b>$1</b>') + '</div>'; }).join('') + '</div></div>');
    } else {
      var ai = F.p || 0;
      var html = manCuerpo(l, cuenta, soporte);
      if (F.fx === 'diario' && l.tipo !== 'cierre') html = '<div class="masthead">' + manEsc(l.cabecera || 'El Diario Pyme') + '</div><div class="fecha">' + manEsc(l.fecha || 'Edición especial · Creando Gestión') + '</div>' + html;
      capas = area(F.a[ai], html);
      if (F.p === 1 && F.a[0] && (l.izq || l.margen)) capas += area(F.a[0], manBloque(l.izq || l.margen, 50));
      if (soporte === 'foto-polaroid' && l.pie2) capas += area(F.a[1], '<div style="font-family:\'Caveat\';font-weight:700;font-size:40px;text-align:center">' + manMk(l.pie2) + '</div>');
    }
    return '<!doctype html><html lang="es"><head><meta charset="utf-8"><style>' + CSS + '</style></head><body>' + SVG_DEFS + '<div class="s" style="background:url(' + manFotoUrl(soporte) + ') center/cover">' + capas + chips + '</div>' + FIT_JS + '</body></html>';
  }

  if (MAN_FOTOS[soporte]) {
    var ft = MAN_FOTOS[soporte];
    var hdF = esCierre ? '' : '<div class="hd" style="margin-bottom:14px"><span>' + manEsc(serie) + '</span><span>' + num + '</span></div>';
    var ftF = esCierre ? '' : '<div class="ft" style="margin-top:12px;padding-left:' + ft.ftIzq + 'px"><span>' + manEsc(cuenta) + '</span>' + (cue ? '<span class="des">' + manEsc(cue) + '</span>' : '') + '</div>';
    return '<!doctype html><html lang="es"><head><meta charset="utf-8"><style>' + CSS + '</style></head><body>' + SVG_DEFS +
      '<div class="s foto' + (ft.marcador ? ' marcador' : '') + '" style="background-image:url(' + manFotoUrl(soporte) + ');--tinta:' + ft.tinta + '">' +
      '<div class="papel" style="left:' + ft.x + 'px;top:' + ft.y + 'px;width:' + ft.w + 'px;height:' + ft.h + 'px;padding:' + ft.pad + '">' + hdF + '<div class="b">' + manCuerpo(l, cuenta, soporte) + '</div>' + ftF + '</div></div>' + FIT_JS + '</body></html>';
  }

  var fuera = ['postit', 'ficha', 'recibo'].indexOf(soporte) >= 0;
  var hd = esCierre ? '' : '<div class="hd"' + (fuera ? '' : ' style="margin-bottom:18px"') + '><span>' + manEsc(serie) + '</span><span>' + num + '</span></div>';
  var ftB = esCierre ? '' : '<div class="ft"' + (fuera ? '' : ' style="margin-top:14px"') + '><span>' + manEsc(cuenta) + '</span>' + (cue ? '<span class="des">' + manEsc(cue) + '</span>' : '') + '</div>';
  var extra = soporte === 'pizarra' ? '<div class="bandeja"></div><div class="plumon" style="left:140px;background:linear-gradient(90deg,#1d3a8a 0 22%,#e5e7eb 22%)"></div><div class="plumon" style="left:320px;width:130px;background:linear-gradient(90deg,#d6262b 0 22%,#e5e7eb 22%)"></div>' : '';
  var pin = soporte === 'postit' ? '<div class="pin"></div>' : '';
  var body = fuera ? (hd + '<div class="papel">' + pin + '<div class="b">' + manCuerpo(l, cuenta, soporte) + '</div></div>' + ftB) : ('<div class="papel">' + hd + '<div class="b">' + manCuerpo(l, cuenta, soporte) + '</div>' + ftB + '</div>' + extra);
  return '<!doctype html><html lang="es"><head><meta charset="utf-8"><style>' + CSS + '</style></head><body>' + SVG_DEFS + '<div class="s ' + soporte + '">' + body + '</div>' + FIT_JS + '</body></html>';
}

function manPlantillaNueva(tipo) {
  if (tipo === 'portada') return {tipo: 'portada', kicker: 'Apuntes de tu contador', titulo: 'Tu idea [[principal]] a mano', bajada: 'Explicada en simple.', nota: 'Para tener a mano'};
  if (tipo === 'nota') return {tipo: 'nota', titulo: 'Idea *clave* del día', texto: 'Explicación breve y directa con ((énfasis)) a mano.', fuente: ''};
  if (tipo === 'lista') return {tipo: 'lista', titulo: 'Checklist *rápido*', items: [{m: 'ok', t: 'Primer punto correcto'}, {m: 'ok', t: 'Segundo punto correcto'}, {m: 'no', t: 'Lo que debes evitar'}]};
  if (tipo === 'paso') return {tipo: 'paso', n: 1, de: 5, titulo: 'Primer paso *clave*', texto: 'Detalle práctico para tu pyme.', fuente: ''};
  if (tipo === 'nuncadi') return {tipo: 'nuncadi', soporte: 'postit', no: 'Lo veo en abril', si: 'Lo reviso *cada mes*', porque: 'En abril ya no hay tiempo para ordenar.'};
  if (tipo === 'cuenta') return {tipo: 'cuenta', titulo: 'DESGLOSE', filas: [['Total cobrado', '$119.000'], ['Neto (÷ 1,19)', '$100.000'], ['IVA (19 %)', '$19.000']], total: ['NETO REAL', '*$100.000*']};
  if (tipo === 'doble') return {tipo: 'doble', soporte: 'foto-libreta-doble', izq: {etiqueta: 'Mito', titulo: 'Sin ventas *no declaro*', texto: 'Creencia común en pymes.'}, der: {etiqueta: 'Realidad', titulo: 'El F29 se presenta *cada mes*', texto: 'Aunque sea sin movimiento.', fuente: 'Art. 65 DL 825'}};
  if (tipo === 'fichas') return {tipo: 'fichas', soporte: 'foto-corcho-3-fichas', titulo: 'Antes · Ahora · Después', items: [{etiqueta: 'Antes', texto: 'Boletas desordenadas'}, {etiqueta: 'Ahora', texto: 'Todo respaldado cada mes'}, {etiqueta: 'Después', texto: 'Renta sin sorpresas'}]};
  if (tipo === 'calendario') return {tipo: 'calendario', soporte: 'foto-calendario', mes: 'MARZO 2027', inicio: 0, dias: 31, marcas: {'12': {m: 'circ', t: 'F29'}, '29': {m: 'circ', t: 'DJ 1887'}}, nota: 'Fechas clave del mes'};
  if (tipo === 'chat') return {tipo: 'chat', soporte: 'foto-celular-mano', contacto: 'Cliente pyme', mensajes: [{rol: 'cliente', texto: 'Si no vendí este mes, ¿debo presentar F29?'}, {rol: 'contador', texto: '*Sí*, siempre sin movimiento mientras la empresa exista.'}]};
  return {tipo: 'cierre', leccion: 'Lo que se *anota*, se puede ordenar.', promesa: '¿Dudas con tu caso? Escríbenos.'};
}

function manPintarSelectorSoportes() {
  var box = $('carrManSoportesGrid');
  if (!box || !carrEdData) return;
  var l = (carrEdData.laminas || [])[carrEdSel] || {};
  var actual = l.soporte || carrEdData.soporte || 'cuaderno';
  box.innerHTML = '';
  var grupos = [
    {id: 'dibujado', titulo: '8 papeles dibujados'},
    {id: 'mano', titulo: '4 fotos con mano'},
    {id: 'gemini', titulo: '19 fondos de Gemini'},
  ];
  grupos.forEach(function (g) {
    var hdr = document.createElement('div');
    hdr.style.cssText = 'font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);margin:6px 0 4px';
    hdr.textContent = g.titulo;
    box.appendChild(hdr);
    var grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px';
    MAN_SOPORTES.filter(function (s) { return s.grupo === g.id; }).forEach(function (s) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.title = s.nombre + ' (' + s.id + ')';
      btn.dataset.soporte = s.id;
      var sel = s.id === actual;
      btn.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:3px;padding:4px;border-radius:8px;cursor:pointer;background:#fff;border:' + (sel ? '2.5px solid #d9480f' : '1px solid rgba(30,42,68,0.16)');
      var thumb = document.createElement('div');
      var bgUrl = s.grupo !== 'dibujado' ? manFotoUrl(s.id) : '';
      thumb.style.cssText = 'width:100%;aspect-ratio:4/5;border-radius:5px;overflow:hidden;' + (bgUrl ? 'background:url(' + bgUrl + ') center/cover' : (s.css || 'background:#fbf8ef'));
      var lbl = document.createElement('span');
      lbl.style.cssText = 'font-size:10px;font-weight:700;color:#131f36;line-height:1.15;text-align:center;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
      lbl.textContent = s.nombre;
      btn.append(thumb, lbl);
      btn.addEventListener('click', function () {
        l.soporte = s.id;
        manPintarSelectorSoportes();
        carrEdPintarPreview();
      });
      grid.appendChild(btn);
    });
    box.appendChild(grid);
  });
}

function manPintarInspectorCampos(box, l, soporte) {
  var t = l.tipo;
  if (t === 'portada') {
    carrEdCampo(box, 'Kicker (sobre el título)', l.kicker || '', function (v) { l.kicker = v; }, false);
    carrEdCampo(box, 'Título (*resaltador*, [[recuadro]], ((círculo)))', l.titulo || '', function (v) { l.titulo = v; }, true);
    carrEdCampo(box, 'Bajada', l.bajada || '', function (v) { l.bajada = v; }, true);
    carrEdCampo(box, 'Nota adhesiva (opcional)', l.nota || '', function (v) { l.nota = v; }, false);
  } else if (t === 'nota') {
    carrEdCampo(box, 'Título', l.titulo || '', function (v) { l.titulo = v; }, false);
    carrEdCampo(box, 'Texto', l.texto || '', function (v) { l.texto = v; }, true);
    carrEdCampo(box, 'Fuente legal (opcional)', l.fuente || '', function (v) { l.fuente = v; }, false);
  } else if (t === 'lista') {
    carrEdCampo(box, 'Título', l.titulo || '', function (v) { l.titulo = v; }, false);
    var txtL = (l.items || []).map(function (it) { return typeof it === 'string' ? 'ok | ' + it : (it.m || 'ok') + ' | ' + (it.t || ''); }).join('\n');
    carrEdCampo(box, 'Ítems (1 por línea: «ok/no/pt | texto»)', txtL, function (v) {
      l.items = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(function (line) {
        var p = line.split('|');
        return p.length > 1 ? {m: p[0].trim().toLowerCase(), t: p.slice(1).join('|').trim()} : {m: 'ok', t: line};
      });
    }, true);
    carrEdCampo(box, 'Texto adicional (opcional)', l.texto || '', function (v) { l.texto = v; }, false);
    carrEdCampo(box, 'Fuente legal (opcional)', l.fuente || '', function (v) { l.fuente = v; }, false);
  } else if (t === 'paso') {
    carrEdCampo(box, 'Etiqueta (ej. Paso 1/5)', l.etiqueta || ('Paso ' + (l.n || 1) + '/' + (l.de || 5)), function (v) { l.etiqueta = v; }, false);
    carrEdCampo(box, 'Título', l.titulo || '', function (v) { l.titulo = v; }, false);
    carrEdCampo(box, 'Texto', l.texto || '', function (v) { l.texto = v; }, true);
    carrEdCampo(box, 'Fuente legal (opcional)', l.fuente || '', function (v) { l.fuente = v; }, false);
  } else if (t === 'nuncadi') {
    carrEdCampo(box, 'Nunca digas', l.no || '', function (v) { l.no = v; }, false);
    carrEdCampo(box, 'Di', l.si || '', function (v) { l.si = v; }, false);
    carrEdCampo(box, 'Por qué', l.porque || '', function (v) { l.porque = v; }, true);
    carrEdCampo(box, 'Fuente legal (opcional)', l.fuente || '', function (v) { l.fuente = v; }, false);
  } else if (t === 'cuenta') {
    carrEdCampo(box, 'Título', l.titulo || '', function (v) { l.titulo = v; }, false);
    carrEdCampo(box, 'Subtítulo (recibo, opcional)', l.subtitulo || '', function (v) { l.subtitulo = v; }, false);
    var txtF = (l.filas || []).map(function (r) { return r.join(' | '); }).join('\n');
    carrEdCampo(box, soporte === 'libro' ? 'Filas (Fecha | Detalle | Entra | Sale)' : 'Filas (Concepto | Monto)', txtF, function (v) {
      l.filas = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(function (r) { return r.split('|').map(function (c) { return c.trim(); }); });
    }, true);
    if (soporte !== 'libro') {
      carrEdCampo(box, 'Total (Etiqueta | Monto)', l.total ? l.total.join(' | ') : '', function (v) {
        var p = v.split('|').map(function (x) { return x.trim(); });
        l.total = p[0] ? [p[0], p[1] || ''] : undefined;
      }, false);
    }
    carrEdCampo(box, 'Nota inferior', l.texto || '', function (v) { l.texto = v; }, false);
    carrEdCampo(box, 'Fuente legal (opcional)', l.fuente || '', function (v) { l.fuente = v; }, false);
  } else if (t === 'doble') {
    l.izq = l.izq || {}; l.der = l.der || {};
    carrEdCampo(box, 'Izquierda · Etiqueta', l.izq.etiqueta || '', function (v) { l.izq.etiqueta = v; }, false);
    carrEdCampo(box, 'Izquierda · Título', l.izq.titulo || '', function (v) { l.izq.titulo = v; }, false);
    carrEdCampo(box, 'Izquierda · Texto', l.izq.texto || '', function (v) { l.izq.texto = v; }, true);
    carrEdCampo(box, 'Derecha · Etiqueta', l.der.etiqueta || '', function (v) { l.der.etiqueta = v; }, false);
    carrEdCampo(box, 'Derecha · Título', l.der.titulo || '', function (v) { l.der.titulo = v; }, false);
    carrEdCampo(box, 'Derecha · Texto', l.der.texto || '', function (v) { l.der.texto = v; }, true);
  } else if (t === 'fichas') {
    carrEdCampo(box, 'Título superior (chip opcional)', l.titulo || '', function (v) { l.titulo = v; }, false);
    var txtFi = (l.items || []).map(function (it) { return typeof it === 'string' ? it : ((it.etiqueta || '') + ' | ' + (it.texto || '')); }).join('\n');
    carrEdCampo(box, 'Fichas (1 por línea: «Etiqueta | texto»)', txtFi, function (v) {
      l.items = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(function (line) {
        var p = line.split('|');
        return p.length > 1 ? {etiqueta: p[0].trim(), texto: p.slice(1).join('|').trim()} : {texto: line};
      });
    }, true);
  } else if (t === 'calendario') {
    carrEdCampo(box, 'Mes (ej. MARZO 2027)', l.mes || '', function (v) { l.mes = v; }, false);
    carrEdCampo(box, 'Día de inicio (0=lun … 6=dom)', l.inicio != null ? l.inicio : 0, function (v) { l.inicio = Number(v) || 0; }, false);
    carrEdCampo(box, 'Cantidad de días (28–31)', l.dias || 31, function (v) { l.dias = Number(v) || 31; }, false);
    var txtM = Object.keys(l.marcas || {}).map(function (k) { var m = l.marcas[k]; return k + ' | ' + (m.m || 'circ') + ' | ' + (m.t || ''); }).join('\n');
    carrEdCampo(box, 'Marcas (1 por línea: «día | circ/tach | texto»)', txtM, function (v) {
      var obj = {};
      v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (line) {
        var p = line.split('|').map(function (x) { return x.trim(); });
        if (p[0]) obj[p[0]] = {m: p[1] || 'circ', t: p[2] || ''};
      });
      l.marcas = obj;
    }, true);
    carrEdCampo(box, 'Nota inferior', l.nota || '', function (v) { l.nota = v; }, false);
  } else if (t === 'chat') {
    carrEdCampo(box, 'Nombre contacto', l.contacto || '', function (v) { l.contacto = v; }, false);
    var txtC = (l.mensajes || []).map(function (m) { return (m.rol === 'contador' ? 'contador' : 'cliente') + ' | ' + (m.texto || ''); }).join('\n');
    carrEdCampo(box, 'Mensajes (1 por línea: «cliente/contador | texto»)', txtC, function (v) {
      l.mensajes = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(function (line) {
        var p = line.split('|');
        return {rol: (p[0] || '').trim().toLowerCase() === 'contador' ? 'contador' : 'cliente', texto: (p.slice(1).join('|') || '').trim()};
      });
    }, true);
  } else if (t === 'cierre') {
    carrEdCampo(box, 'Lección final', l.leccion || '', function (v) { l.leccion = v; }, true);
    carrEdCampo(box, 'Promesa / bajada', l.promesa !== undefined ? l.promesa : '¿Dudas con tu caso? Escríbenos.', function (v) { l.promesa = v; }, false);
  }
  if (soporte === 'foto-polaroid') {
    carrEdCampo(box, 'Pie polaroid (borde inferior)', l.pie2 || '', function (v) { l.pie2 = v; }, false);
  }
  if (soporte === 'foto-diario' && t !== 'cierre') {
    carrEdCampo(box, 'Cabecera diario', l.cabecera || 'El Diario Pyme', function (v) { l.cabecera = v; }, false);
    carrEdCampo(box, 'Fecha / edición', l.fecha || 'Edición especial · Creando Gestión', function (v) { l.fecha = v; }, false);
  }
}
