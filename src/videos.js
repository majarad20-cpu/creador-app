// ---------- Biblioteca Editorial de Contenidos (Categorías + Control de Publicación + Calendario SII + ZIP Carrusel) ----------
var vLista = [];
var vFiltro = '';
var vAgrupar = 'tema';      // 'tema' | 'formato' | 'series'
var vTipo = 'todo';         // 'todo' | 'video' | 'carrusel'
var vEstado = 'todos';      // 'todos' | 'renovados' | 'pendientes'
var vPubFiltro = 'todo';    // 'todo' | 'por_subir' | 'semana' | 'publicado'
var vCatActiva = 'todas';   // 'todas' | 'serie:...' | id de categoría
var vModalCleanup = null;
var vPubMapa = store.get('cda-pub') || {};
var vCalColapsado = !!store.get('cda-cal-colapsado');
var vListo = false;

const TEMAS_CONTABLES = [
  { id: 'iva', corto: 'IVA y F29', nombre: 'IVA, Facturación y F29', sub: 'Facturas, boletas, crédito fiscal, registro de compras y declaración mensual' },
  { id: 'renta', corto: 'Renta y Regímenes', nombre: 'Operación Renta y Regímenes', sub: 'Formulario 22, Pro Pyme 14 D N°3, Transparente 14 D N°8 y Régimen 14 A' },
  { id: 'honorarios', corto: 'Honorarios', nombre: 'Boletas de Honorarios', sub: 'Retención anual, cálculo bruto a líquido y trabajadores independientes' },
  { id: 'laboral', corto: 'Laboral y Sueldos', nombre: 'Laboral, Contratos y Sueldos', sub: 'Contratos de trabajo, liquidaciones, costo empresa y sueldo empresarial' },
  { id: 'sii', corto: 'Trámites SII y Libros', nombre: 'Trámites SII, Normas y Libros', sub: 'Clave Tributaria, resoluciones SII, libro de caja, asientos y balances' },
  { id: 'caja', corto: 'Flujo de Caja', nombre: 'Flujo de Caja, Precios y Ventas', sub: 'Liquidez real, margen por venta, cobros, precios y créditos comerciales' },
  { id: 'orden', corto: 'Orden y Riesgo Pyme', nombre: 'Orden, Hábitos y Riesgo Pyme', sub: 'Semáforos tributarios, cierres de mes, respaldos y salud del negocio' },
  { id: 'emprendedor', corto: 'Consultas y Humor', nombre: 'Consultas Reales y Humor Contable', sub: 'Situaciones de oficina, dudas típicas, mitos frecuentes y día a día pyme' },
];

const FAMILIAS_FORMATO = [
  { id: 'dialogos', corto: 'Consultas y 2 Voces', nombre: 'Consultas y Diálogos a 2 voces', sub: 'Oficina, WhatsApp, audios, podcast, clase, debate, sketch y noticiero' },
  { id: 'documentos', corto: 'Documentos y Portales', nombre: 'Documentos, Portales y Normas', sub: 'Facturas, F29, RCV, tutoriales con lupa, leyes, resoluciones y libros' },
  { id: 'calculos', corto: 'Cálculos y Tablas', nombre: 'Cálculos, Tablas y Simuladores', sub: 'Termómetro de bolsillo, ¿qué conviene más?, cascadas, planillas y escaleras' },
  { id: 'diagnostico', corto: 'Semáforos y Riesgo', nombre: 'Semáforos, Riesgo y Comparativas', sub: 'Semáforo del SII, reacciones, radiografías, balanzas, errores y banderas' },
  { id: 'dinamicos', corto: 'Tests y Paso a Paso', nombre: 'Tests, Rankings y Paso a Paso', sub: 'Tests con reloj, audiogramas, flujos, líneas de tiempo, tops y pizarrón' },
  { id: 'historias', corto: 'Carruseles e Historias', nombre: 'Carruseles, Historias y Pizarra', sub: 'Carruseles ilustrados para deslizar, historias animadas y pizarra con mano' },
];

const MAPA_FAMILIA = {
  consulta: 'dialogos', whatsapp: 'dialogos', audios: 'dialogos', podcast: 'dialogos',
  debate: 'dialogos', sketch: 'dialogos', clase: 'dialogos', noticiero: 'dialogos', dialogo: 'dialogos', pantalla: 'dialogos',
  anatomia: 'documentos', f29: 'documentos', rcv: 'documentos', tutorial: 'documentos', portal: 'documentos',
  tramite: 'documentos', norma: 'documentos', ficha: 'documentos', ley: 'documentos', libro: 'documentos',
  asiento: 'documentos', balance: 'documentos', liquidacion: 'documentos', boleta: 'documentos', carpeta: 'documentos',
  bolsillo: 'calculos', conviene: 'calculos', cascada: 'calculos', escalera: 'calculos', calculadora: 'calculos',
  planilla: 'calculos', simulador: 'calculos', tabla: 'calculos', grafico: 'calculos', carrera: 'calculos', panel: 'calculos', info: 'calculos', ejercicio: 'calculos',
  semaforo: 'diagnostico', reaccion: 'diagnostico', titular: 'diagnostico', radiografia: 'diagnostico', comparar: 'diagnostico',
  antesdespues: 'diagnostico', sipero: 'diagnostico', balanza: 'diagnostico', error: 'diagnostico', perdidas: 'diagnostico',
  medidor: 'diagnostico', banderas: 'diagnostico', letrachica: 'diagnostico', envez: 'diagnostico', expectativa: 'diagnostico', dicevs: 'diagnostico', tablero: 'diagnostico', iceberg: 'diagnostico',
  test: 'dinamicos', adivina: 'dinamicos', rafaga: 'dinamicos', bingo: 'dinamicos', audiograma: 'dinamicos',
  flujo: 'dinamicos', recorrido: 'dinamicos', calendario: 'dinamicos', agenda: 'dinamicos', plazo: 'dinamicos',
  rutina: 'dinamicos', ciclo: 'dinamicos', niveles: 'dinamicos', top: 'dinamicos', puntaje: 'dinamicos',
  piramide: 'dinamicos', arbol: 'dinamicos', escenario: 'dinamicos', glosario: 'dinamicos', truco: 'dinamicos',
  notas: 'dinamicos', postits: 'dinamicos', pizarron: 'dinamicos', seguidor: 'dinamicos', expediente: 'dinamicos',
  analogia: 'dinamicos', tipos: 'dinamicos', wrapped: 'dinamicos', secuencia: 'dinamicos', clip: 'dinamicos',
  carrusel: 'historias', video: 'historias', pizarra: 'historias',
};

const ESTILOS_NOMBRE = {
  comic: 'Cómic', tipografico: 'Tipográfico', chat: 'Chat', tinta: 'Tinta', cuaderno: 'Cuaderno',
  monigotes: 'Monigotes', tiza: 'Tiza', plano: 'Vector plano', acuarela: 'Acuarela', iso: 'Isométrico',
  grano: 'Grano', vintage: 'Vintage', memphis: 'Memphis', chibi: 'Chibi', marca: 'Marca Creando Gestión',
  boceto: 'Boceto', marcador: 'Marcador', crayon: 'Crayón', manga: 'Manga', titeres: 'Títeres', papercut: 'Paper cut', glass: 'Glass',
};

const HORAS_SUGERIDAS = { 0: '18:00 o 20:00', 1: '16:00', 2: '16:00', 3: '13:00', 4: '15:00 o 20:00', 5: '21:00', 6: '20:00' };
const DIAS_NOM = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

const vDur = (s) => (s ? `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}` : '');
const vNombreFmt = (x) => {
  if (x.tipo === 'carrusel' || x.formato === 'carrusel') {
    return 'Carrusel' + (x.estilo && ESTILOS_NOMBRE[x.estilo] ? ` · ${ESTILOS_NOMBRE[x.estilo]}` : '');
  }
  if (x.formato === 'pizarra') return 'Pizarra con mano';
  if (x.formato === 'video') return 'Historia animada';
  return (typeof F_NOMBRE !== 'undefined' && F_NOMBRE[x.formato]) || x.formato || 'Vídeo';
};

const vNormTexto = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const vNormSerie = (s) => {
  if (!s) return null;
  if (typeof s === 'string') {
    const m = s.match(/^(.*?)\s*[·•\-]\s*(\d+)\s*\/\s*(\d+)\s*$/);
    if (m) return { nombre: m[1].trim(), numero: Number(m[2]), total: Number(m[3]) };
    return s.trim() ? { nombre: s.trim() } : null;
  }
  if (typeof s === 'object' && s.nombre) {
    return {
      nombre: String(s.nombre).trim(),
      ...(s.numero != null ? { numero: Number(s.numero) } : {}),
      ...(s.total != null ? { total: Number(s.total) } : {}),
      ...(s.siguiente ? { siguiente: String(s.siguiente) } : {}),
    };
  }
  return null;
};

const vClasificarTema = (x) => {
  if (x.temaContable && TEMAS_CONTABLES.some((t) => t.id === x.temaContable)) return x.temaContable;
  const base = vNormTexto(`${x.archivo || ''} ${x.titulo || ''}`);
  if (/honorario|retencion|boleta-2027|boleta-de-1-000-000-en-2027/.test(base)) return 'honorarios';
  if (/trabajador|contratar|contrato-por-escrito|liquidacion|sueldo|pago-a-mi-mismo/.test(base)) return 'laboral';
  if (/f22|renta-\d|regimen|pro-pyme|14-a|14-d|retirar-o-reinvertir|no-retiraste-la-ganancia|sistema-tributario/.test(base)) return 'renta';
  if (/clave-tributaria|res-144|guias-de-despacho|depreciacion|libro-de-caja|contabilidad-completa|el-asiento|balance-siempre-cuadra|libros-del-abuelo/.test(base)) return 'sii';
  if (/\biva\b|f29|factura|boleta-vs-factura|emito-boleta|registro-de-compras|\brcv\b|debito-y-credito|venta-de-11-900|ves-el-error|supermercado-con-el-rut|auto-con-el-rut|dia-20/.test(base)) return 'iva';
  if (/caja|bolsillo|vender-mas|vendia-mucho|subo-el-precio|90-dias-para-pagar|formas-de-cobrar|capital-de-trabajo|comprar-o-arrendar|letra-chica-de-tu-credito|plata-del-mes|plata-de-un-cafe|plata-que-desaparecia|1000-de-tu-venta|50-30-20/.test(base)) return 'caja';
  if (/semaforo|gastos-de-tu|orden|cierre-de-mes|cierra-tu-mes|fin-de-mes|respaldos|carpeta|riesgo|esta-sano|errores|rutina|fechas-clave|tablero|plan-financiero|en-vez-de-esto|habito-de-los|2026-en-numeros|mandas-tus-boletas/.test(base)) return 'orden';
  return 'emprendedor';
};

const vClasificarFamilia = (x) => {
  if (x.tipo === 'carrusel') return 'historias';
  return MAPA_FAMILIA[x.formato] || 'dinamicos';
};

const FORMATOS_NUEVOS = new Set(['tutorial', 'reaccion', 'audiograma', 'conviene', 'semaforo', 'bolsillo', 'whatsapp', 'test']);
const vEsRenovado = (x) => {
  if (x.tipo === 'carrusel') return true;
  if (typeof x.renovado === 'boolean') return x.renovado;
  if (FORMATOS_NUEVOS.has(x.formato)) return true;
  if (String(x.archivo || '').includes('-marca.mp4')) return true;
  return false;
};

// ---------- Estado de Publicación (★ Para esta semana / ✓ Publicado) ----------
const vEstadoPub = (id) => vPubMapa[id] || '';
const vGuardarPub = async () => {
  store.set('cda-pub', vPubMapa);
  if (db) {
    try { await db.collection('ajustes').doc('publicaciones').set({ mapa: vPubMapa, actualizado: Date.now() }); } catch {}
  }
};
const vCambiarPub = (id, nuevo) => {
  if (vPubMapa[id] === nuevo) delete vPubMapa[id];
  else vPubMapa[id] = nuevo;
  vGuardarPub();
  vRender();
};

const vMiniatura = (x) => {
  if (x.portada && !String(x.portada).startsWith('repo://')) return x.portada;
  if (x.laminas?.length && !String(x.laminas[0]).startsWith('repo://')) return x.laminas[0];
  if (typeof MINIATURAS !== 'undefined') {
    if (x.tipo === 'carrusel' || x.formato === 'carrusel' || x.formato === 'video') {
      const k = 'estilo-' + (x.estilo || 'comic');
      if (MINIATURAS[k]) return MINIATURAS[k];
      if (MINIATURAS['estilo-marca']) return MINIATURAS['estilo-marca'];
    }
    if (x.formato === 'pizarra' && MINIATURAS['pizarra-blanca']) return MINIATURAS['pizarra-blanca'];
    if (MINIATURAS[x.formato]) return MINIATURAS[x.formato];
    if (MINIATURAS.secuencia) return MINIATURAS.secuencia;
  }
  return null;
};

const vAviso = (el, txt) => {
  const prev = el.dataset.txt || el.textContent;
  el.dataset.txt = prev;
  el.textContent = txt;
  setTimeout(() => { el.textContent = prev; }, 2000);
};

const vGuardarBlob = async (blob, nombre) => {
  if (downloads) {
    try { await downloads.save({filename: nombre, data: blob}); return true; } catch (e) { if (e?.code === 'declined') return false; }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = nombre;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  return true;
};

const vBajar = async (url, nombre, btn) => {
  if (!url || String(url).startsWith('repo://')) {
    const ruta = String(url || '').replace(/^repo:\/\//, '');
    try { await navigator.clipboard.writeText(ruta); vAviso(btn, 'Ruta copiada ✓'); } catch { vAviso(btn, ruta || 'En repositorio'); }
    return;
  }
  try {
    btn.disabled = true; btn.textContent = 'Preparando…';
    const blob = await (await fetch(url)).blob();
    const ok = await vGuardarBlob(blob, nombre);
    btn.disabled = false;
    vAviso(btn, ok ? 'Descargado ✓' : 'Cancelado');
    return;
  } catch {
    btn.disabled = false;
  }
  window.open(url, '_blank', 'noopener');
  if (btn?.dataset?.txt) btn.textContent = btn.dataset.txt;
};

// ---------- Empaquetador ZIP nativo sin dependencias para Carruseles en 1 clic ----------
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    t[i] = c >>> 0;
  }
  return t;
})();

const vCrc32 = (bytes) => {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
};

const vCrearZip = (archivos) => {
  const enc = new TextEncoder();
  const partes = [];
  const directorio = [];
  let offset = 0;

  for (const f of archivos) {
    const nomBytes = enc.encode(f.nombre);
    const data = f.bytes;
    const crc = vCrc32(data);

    const local = new Uint8Array(30 + nomBytes.length);
    const dv = new DataView(local.buffer);
    dv.setUint32(0, 0x04034b50, true);
    dv.setUint16(4, 20, true);
    dv.setUint16(6, 0x0800, true); // UTF-8
    dv.setUint16(8, 0, true);      // STORE
    dv.setUint16(10, 0, true);
    dv.setUint16(12, 0x21, true);
    dv.setUint32(14, crc, true);
    dv.setUint32(18, data.length, true);
    dv.setUint32(22, data.length, true);
    dv.setUint16(26, nomBytes.length, true);
    dv.setUint16(28, 0, true);
    local.set(nomBytes, 30);

    const cd = new Uint8Array(46 + nomBytes.length);
    const cdv = new DataView(cd.buffer);
    cdv.setUint32(0, 0x02014b50, true);
    cdv.setUint16(4, 20, true);
    cdv.setUint16(6, 20, true);
    cdv.setUint16(8, 0x0800, true);
    cdv.setUint16(10, 0, true);
    cdv.setUint16(12, 0, true);
    cdv.setUint16(14, 0x21, true);
    cdv.setUint32(16, crc, true);
    cdv.setUint32(20, data.length, true);
    cdv.setUint32(24, data.length, true);
    cdv.setUint16(28, nomBytes.length, true);
    cdv.setUint16(30, 0, true);
    cdv.setUint16(32, 0, true);
    cdv.setUint16(34, 0, true);
    cdv.setUint16(36, 0, true);
    cdv.setUint32(38, 0, true);
    cdv.setUint32(42, offset, true);
    cd.set(nomBytes, 46);

    partes.push(local, data);
    directorio.push(cd);
    offset += local.length + data.length;
  }

  const cdSize = directorio.reduce((s, b) => s + b.length, 0);
  const eocd = new Uint8Array(22);
  const edv = new DataView(eocd.buffer);
  edv.setUint32(0, 0x06054b50, true);
  edv.setUint16(4, 0, true);
  edv.setUint16(6, 0, true);
  edv.setUint16(8, archivos.length, true);
  edv.setUint16(10, archivos.length, true);
  edv.setUint32(12, cdSize, true);
  edv.setUint32(16, offset, true);
  edv.setUint16(20, 0, true);

  return new Blob([...partes, ...directorio, eocd], { type: 'application/zip' });
};

const vSvgAPngBytes = async (svgEl) => {
  const xml = new XMLSerializer().serializeToString(svgEl);
  const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
  const img = new Image();
  img.decoding = 'sync';
  await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
  const canvas = document.createElement('canvas');
  canvas.width = 1080; canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.drawImage(img, 0, 0, 1080, 1350);
  const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
  return new Uint8Array(await blob.arrayBuffer());
};

const vBajarCarruselZip = async (doc, btn) => {
  const x = doc.data();
  const base = (x.archivo || slug(x.titulo || 'carrusel')).replace(/-carrusel$/, '');
  const esRepo = String(x.laminas?.[0] || '').startsWith('repo://');
  const prevTxt = btn.dataset.txt || btn.textContent;
  btn.dataset.txt = prevTxt;
  btn.disabled = true;
  btn.textContent = 'Armando .zip…';

  try {
    const archivos = [];
    if (!esRepo && x.laminas?.length) {
      const respuestas = await Promise.all(x.laminas.map((u) => fetch(u).then((r) => r.arrayBuffer())));
      respuestas.forEach((ab, idx) => {
        archivos.push({ nombre: `${String(idx + 1).padStart(2, '0')}-lamina.png`, bytes: new Uint8Array(ab) });
      });
    } else {
      const docHist = (typeof hLibDocs !== 'undefined' ? hLibDocs : []).find((d) => d.id === x.docOrigen?.id);
      if (!docHist || typeof HT === 'undefined' || !HT.pintarLamina) throw new Error('sin_fuente');
      const nTotal = x.numLaminas || HT.numLaminas(docHist.data().historia);
      const cajaTmp = document.createElement('div');
      cajaTmp.style.position = 'fixed'; cajaTmp.style.left = '-9999px'; cajaTmp.style.width = '1080px'; cajaTmp.style.height = '1350px';
      document.body.appendChild(cajaTmp);
      try {
        for (let i = 0; i < nTotal; i++) {
          cajaTmp.replaceChildren();
          HT.pintarLamina(cajaTmp, docHist.data().historia, i);
          const sv = cajaTmp.querySelector('svg');
          if (sv) {
            sv.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
            archivos.push({ nombre: `${String(i + 1).padStart(2, '0')}-lamina.png`, bytes: await vSvgAPngBytes(sv) });
          }
        }
      } finally {
        cajaTmp.remove();
      }
    }

    if (x.pie) {
      archivos.push({ nombre: 'texto-publicacion.txt', bytes: new TextEncoder().encode(x.pie) });
    }
    const zipBlob = vCrearZip(archivos);
    const ok = await vGuardarBlob(zipBlob, `${base}-carrusel.zip`);
    btn.disabled = false;
    vAviso(btn, ok ? '¡ZIP descargado ✓!' : 'Cancelado');
  } catch {
    btn.disabled = false;
    vAviso(btn, 'Error al empaquetar');
  }
};

const vCopiarTexto = async (txt, btn) => {
  try {
    await navigator.clipboard.writeText(txt || '');
    vAviso(btn, 'Copiado ✓');
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = txt || '';
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      document.execCommand('copy');
      ta.remove();
      vAviso(btn, 'Copiado ✓');
    } catch { vAviso(btn, 'Error al copiar'); }
  }
};

// ---------- Hito del Calendario Tributario Chileno según la fecha actual ----------
const vHitoTributarioHoy = (hoy = new Date()) => {
  const dia = hoy.getDate();
  const mes = hoy.getMonth() + 1; // 1..12
  const hora = HORAS_SUGERIDAS[hoy.getDay()] || '16:00';
  const nombreDia = DIAS_NOM[hoy.getDay()];

  if (mes === 4) {
    return {
      etiqueta: 'Calendario Tributario · Abril',
      titulo: 'Operación Renta y Formulario 22 en curso',
      detalle: 'Momento clave para explicar devolución vs. pago, regímenes Pro Pyme y errores frecuentes en el F22.',
      temas: ['renta', 'sii'],
      claves: /f22|renta|regimen|pro-pyme|14-a|14-d/,
      hora: `${nombreDia}: mejor hora sugerida ${hora} hrs`,
    };
  }
  if ((mes === 2 || mes === 3) && (dia < 12 || dia > 20)) {
    return {
      etiqueta: 'Calendario Tributario · Pre-Renta',
      titulo: 'Preparación de Declaraciones Juradas y Regímenes Tributarios',
      detalle: 'Ideal para educar sobre 14 D N°3 vs. 14 D N°8, sueldos, libro de caja y orden previo a abril.',
      temas: ['renta', 'sii', 'laboral'],
      claves: /regimen|pro-pyme|14-d|libro-de-caja|balance|renta/,
      hora: `${nombreDia}: mejor hora sugerida ${hora} hrs`,
    };
  }
  if (dia >= 11 && dia <= 20) {
    const faltan = 20 - dia;
    return {
      etiqueta: faltan === 0 ? '¡Hoy vence el F29!' : `Faltan ${faltan} ${faltan === 1 ? 'día' : 'días'} para el F29`,
      titulo: 'Recta final de IVA, facturas y Registro de Compras (día 20)',
      detalle: 'Los temas de crédito fiscal, facturas rechazadas, boletas y F29 generan más guardados y consultas esta semana.',
      temas: ['iva', 'orden'],
      claves: /f29|iva|factura|registro-de-compras|supermercado|auto-con-el-rut|dia-20/,
      hora: `${nombreDia}: mejor hora sugerida ${hora} hrs`,
    };
  }
  if (mes === 12 && dia <= 10) {
    return {
      etiqueta: 'Calendario Tributario · Cierre de Año y Sueldos',
      titulo: 'Inicio de diciembre: remuneraciones, cierre anual y boletas 2027',
      detalle: 'Excelente semana para publicar sobre liquidaciones, contratos, gastos aceptados por el SII y la nueva retención de honorarios.',
      temas: ['laboral', 'honorarios', 'orden'],
      claves: /liquidacion|contrato|sueldo|boleta-2027|honorario|semaforo|cierra-tu-mes|factura-en-diciembre/,
      hora: `${nombreDia}: mejor hora sugerida ${hora} hrs`,
    };
  }
  if (mes === 1 && dia <= 10) {
    return {
      etiqueta: 'Calendario Tributario · Enero',
      titulo: 'Nueva retención anual de Boletas de Honorarios e inicio de año pyme',
      detalle: 'Todos los independientes buscan cuánto retiene su boleta este año y cómo ordenar su negocio desde enero.',
      temas: ['honorarios', 'orden', 'renta'],
      claves: /honorario|retencion|boleta-2027|cierra-tu-mes|orden/,
      hora: `${nombreDia}: mejor hora sugerida ${hora} hrs`,
    };
  }
  if (dia <= 10) {
    return {
      etiqueta: 'Calendario Mensual · Días 1 al 10',
      titulo: 'Cierre del mes anterior, liquidaciones de sueldo y contratos',
      detalle: 'Buen momento para contenidos de remuneraciones, imposiciones, respaldos contables y cierre mensual.',
      temas: ['laboral', 'orden', 'sii'],
      claves: /liquidacion|contrato|sueldo|cierra-tu-mes|carpeta|libro/,
      hora: `${nombreDia}: mejor hora sugerida ${hora} hrs`,
    };
  }
  return {
    etiqueta: 'Calendario Mensual · Post-F29',
    titulo: 'Flujo de caja real, margen de ganancia y orden de la pyme',
    detalle: 'Pasado el pago de impuestos del día 20, los dueños de pymes buscan entender a dónde se fue la plata y cuánto les queda.',
    temas: ['caja', 'orden', 'emprendedor'],
    claves: /bolsillo|caja|conviene|semaforo|audios|consulta|debate/,
    hora: `${nombreDia}: mejor hora sugerida ${hora} hrs`,
  };
};

// ---------- Modal de Vista Rápida (Reproductor de Vídeo o Visor de Carrusel) ----------
const vCerrarModal = () => {
  const modal = $('vModal');
  if (!modal) return;
  modal.querySelectorAll('video').forEach((v) => { try { v.pause(); v.removeAttribute('src'); v.load(); } catch {} });
  if (vModalCleanup) { vModalCleanup(); vModalCleanup = null; }
  modal.hidden = true;
  modal.replaceChildren();
  document.body.classList.remove('sin-scroll');
};

const vAbrirModal = (doc) => {
  const modal = $('vModal');
  if (!modal) return;
  if (vModalCleanup) { vModalCleanup(); vModalCleanup = null; }
  const x = doc.data();
  const esCarr = x.tipo === 'carrusel';
  const esRepo = String(esCarr ? (x.laminas?.[0] || '') : (x.video || '')).startsWith('repo://');
  const titulo = (x.titulo || 'Sin título').replace(/\*/g, '');
  const temaObj = TEMAS_CONTABLES.find((t) => t.id === vClasificarTema(x));
  const serie = vNormSerie(x.serie);
  const renov = vEsRenovado(x);
  const base = (x.archivo || slug(titulo) || 'contenido').replace(/\.mp4$/, '');

  const mediaBox = h('div', {class: 'v-modal-media'});
  let idxLam = 0;
  let btnBajarUna = null;

  if (esCarr) {
    const nTotal = x.numLaminas || x.laminas?.length || 1;
    const visor = h('div', {class: 'v-modal-carr'});
    const marco = h('div', {style: 'width:min(330px, 100%);aspect-ratio:4/5;border-radius:10px;overflow:hidden;background:#fff;box-shadow:0 8px 24px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;'});
    const lblIdx = h('span', {}, `Lámina 1 de ${nTotal}`);
    const bAnt = h('button', {type: 'button'}, '◀');
    const bSig = h('button', {type: 'button'}, '▶');

    const docHist = (typeof hLibDocs !== 'undefined' ? hLibDocs : []).find((d) => d.id === x.docOrigen?.id);

    const pintarSlide = () => {
      lblIdx.textContent = `Lámina ${idxLam + 1} de ${nTotal}`;
      bAnt.disabled = idxLam <= 0;
      bSig.disabled = idxLam >= nTotal - 1;
      marco.replaceChildren();
      if (!esRepo && x.laminas?.[idxLam]) {
        marco.append(h('img', {src: x.laminas[idxLam], alt: `${titulo} · lámina ${idxLam + 1}`, style: 'width:100%;height:100%;object-fit:contain;display:block;'}));
      } else if (docHist && typeof HT !== 'undefined' && HT.pintarLamina) {
        const svgWrap = h('div', {style: 'width:100%;height:100%;'});
        marco.append(svgWrap);
        try { HT.pintarLamina(svgWrap, docHist.data().historia, idxLam); const sv = svgWrap.querySelector('svg'); if (sv) { sv.style.width = '100%'; sv.style.height = '100%'; sv.style.display = 'block'; } } catch {}
      } else {
        const mini = vMiniatura(x);
        if (mini) marco.append(h('img', {src: mini, alt: titulo, style: 'width:100%;height:100%;object-fit:cover;'}));
      }
      if (btnBajarUna && !esRepo) {
        const txt = `Solo lámina ${idxLam + 1}`;
        btnBajarUna.textContent = txt;
        btnBajarUna.dataset.txt = txt;
      }
    };

    bAnt.addEventListener('click', () => { if (idxLam > 0) { idxLam--; pintarSlide(); } });
    bSig.addEventListener('click', () => { if (idxLam < nTotal - 1) { idxLam++; pintarSlide(); } });
    visor.append(marco, h('div', {class: 'v-modal-carr-nav'}, bAnt, lblIdx, bSig));
    mediaBox.append(visor);
    queueMicrotask(pintarSlide);

    const onKey = (ev) => {
      if (ev.key === 'Escape') vCerrarModal();
      else if (ev.key === 'ArrowLeft' && idxLam > 0) { idxLam--; pintarSlide(); }
      else if (ev.key === 'ArrowRight' && idxLam < nTotal - 1) { idxLam++; pintarSlide(); }
    };
    window.addEventListener('keydown', onKey);
    vModalCleanup = () => window.removeEventListener('keydown', onKey);
  } else {
    if (esRepo) {
      const mini = vMiniatura(x);
      mediaBox.append(
        h('div', {style: 'padding:24px;text-align:center;color:#f1f5f9;display:flex;flex-direction:column;align-items:center;gap:12px;position:relative;width:100%;height:100%;justify-content:center;'},
          ...(mini ? [h('img', {src: mini, alt: '', style: 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.28;pointer-events:none;'})] : []),
          h('div', {style: 'position:relative;background:rgba(15,21,32,.86);padding:8px 14px;border-radius:999px;font-weight:800;font-size:13px;border:1px solid rgba(255,255,255,.16);'}, `✓ Archivo listo: salida/${x.archivo}`),
          h('p', {style: 'position:relative;margin:0;max-width:260px;font-size:13px;opacity:.9;line-height:1.45;'}, 'Abre la aplicación web en línea para reproducir y descargar el MP4 directo, o copia su ruta abajo.'))
      );
    } else {
      const mDrive = x.driveId || (String(x.video || '').match(/drive\.google\.com\/file\/d\/([^/]+)/) || [])[1];
      if (mDrive) {
        mediaBox.append(h('iframe', {
          src: `https://drive.google.com/file/d/${mDrive}/preview`,
          allow: 'autoplay',
          allowfullscreen: '',
          style: 'width:100%;height:100%;border:0;border-radius:14px;background:#0f172a',
        }));
      } else {
        const poster = vMiniatura(x);
        const vid = h('video', {controls: '', autoplay: '', playsinline: '', ...(poster ? {poster} : {})});
        vid.src = x.video;
        mediaBox.append(vid);
      }
    }
    const onKey = (ev) => { if (ev.key === 'Escape') vCerrarModal(); };
    window.addEventListener('keydown', onKey);
    vModalCleanup = () => window.removeEventListener('keydown', onKey);
  }

  // Etiquetas informativas
  const tags = h('div', {class: 'v-modal-tags'},
    esCarr
      ? h('span', {class: 'v-tag ok'}, `✓ Carrusel listo (${x.numLaminas || x.laminas?.length || 0} láminas)`)
      : renov
        ? h('span', {class: 'v-tag ok'}, '✓ Edición y voces renovadas')
        : h('span', {class: 'v-tag warn'}, 'Por renovar en próximos lotes'),
    ...(temaObj ? [h('span', {class: 'v-tag'}, temaObj.corto)] : []),
    h('span', {class: 'v-tag'}, vNombreFmt(x)),
    ...(serie ? [h('span', {class: 'v-tag'}, `Serie: ${serie.nombre}${serie.numero ? ` · ${serie.numero}/${serie.total || '?'}` : ''}`)] : [])
  );

  // Control rápido de publicación dentro del modal
  const barraPubModal = h('div', {class: 'v-pub-bar'});
  const pintarPubModal = () => {
    const est = vEstadoPub(doc.id);
    const bSem = h('button', {
      class: 'v-pub-btn' + (est === 'semana' ? ' activo-semana' : ''),
      type: 'button',
      onclick: () => { vCambiarPub(doc.id, 'semana'); pintarPubModal(); }
    }, est === 'semana' ? '★ En cola de esta semana' : '☆ Marcar para esta semana');
    const bPub = h('button', {
      class: 'v-pub-btn' + (est === 'publicado' ? ' activo-pub' : ''),
      type: 'button',
      onclick: () => { vCambiarPub(doc.id, 'publicado'); pintarPubModal(); }
    }, est === 'publicado' ? '✓ Ya publicado en redes' : '○ Marcar como publicado');
    barraPubModal.replaceChildren(bSem, bPub);
  };
  pintarPubModal();

  // Pie de publicación
  const bCopiarPie = h('button', {class: 'btn sm', type: 'button', 'data-txt': 'Copiar texto'}, 'Copiar texto');
  bCopiarPie.addEventListener('click', () => vCopiarTexto(x.pie || '', bCopiarPie));
  const pieBox = h('div', {class: 'v-modal-pie-box'},
    h('div', {class: 'v-modal-pie-head'}, h('span', {}, 'Texto para la publicación'), ...(x.pie ? [bCopiarPie] : [])),
    h('p', {class: 'v-modal-pie'}, x.pie || 'Sin texto de acompañamiento guardado para esta pieza.')
  );

  // Botones de acción
  const acciones = h('div', {class: 'v-modal-actions'});
  if (esCarr) {
    const bTodoZip = h('button', {class: 'btn primary', type: 'button', 'data-txt': 'Descargar todas (.zip)'}, 'Descargar todas (.zip)');
    bTodoZip.addEventListener('click', () => vBajarCarruselZip(doc, bTodoZip));
    acciones.append(bTodoZip);
    if (!esRepo) {
      btnBajarUna = h('button', {class: 'btn', type: 'button', 'data-txt': 'Solo lámina 1'}, 'Solo lámina 1');
      btnBajarUna.addEventListener('click', () => {
        if (x.laminas?.[idxLam]) vBajar(x.laminas[idxLam], `${base}-lamina-${idxLam + 1}.png`, btnBajarUna);
      });
      acciones.append(btnBajarUna);
    }
  } else {
    const mDriveDl = x.driveId || (String(x.video || '').match(/drive\.google\.com\/file\/d\/([^/]+)/) || [])[1];
    const txtVid = mDriveDl ? 'Descargar MP4 (Drive)' : (esRepo ? 'Copiar ruta del MP4' : 'Descargar MP4');
    const bDesc = h('button', {class: 'btn primary', type: 'button', 'data-txt': txtVid}, txtVid);
    bDesc.addEventListener('click', () => {
      if (mDriveDl) window.open(`https://drive.google.com/uc?export=download&id=${mDriveDl}`, '_blank', 'noopener');
      else vBajar(x.video, base + '.mp4', bDesc);
    });
    acciones.append(bDesc);
    if (x.portada && !String(x.portada).startsWith('repo://')) {
      const bPort = h('button', {class: 'btn', type: 'button', 'data-txt': 'Portada PNG'}, 'Portada PNG');
      bPort.addEventListener('click', () => vBajar(x.portada, base + '-portada.png', bPort));
      acciones.append(bPort);
    }
    if (x.varianteB && !String(x.varianteB).startsWith('repo://')) {
      const bVar = h('button', {class: 'btn', type: 'button', 'data-txt': 'Gancho B'}, 'Gancho B');
      bVar.addEventListener('click', () => vBajar(x.varianteB, base + '-gancho-b.mp4', bVar));
      acciones.append(bVar);
    }
  }

  if (x.docOrigen && typeof window.abrirEnEstudio === 'function') {
    const bEdit = h('button', {class: 'btn', type: 'button'}, 'Editar guion');
    bEdit.addEventListener('click', () => {
      vCerrarModal();
      window.abrirEnEstudio(x.docOrigen);
    });
    acciones.append(bEdit);
  }

  const bCerrar = h('button', {class: 'btn icon sm', type: 'button', 'aria-label': 'Cerrar vista rápida', onclick: vCerrarModal}, '✕');
  const side = h('div', {class: 'v-modal-side'},
    h('div', {class: 'v-modal-top'}, h('h3', {class: 'v-modal-t'}, titulo), bCerrar),
    tags,
    barraPubModal,
    pieBox,
    acciones
  );

  const box = h('div', {class: 'v-modal-box', onclick: (e) => e.stopPropagation()}, mediaBox, side);
  modal.replaceChildren(box);
  modal.onclick = vCerrarModal;
  modal.hidden = false;
  document.body.classList.add('sin-scroll');
};

// ---------- Tarjeta Compacta ----------
const vTarjeta = (doc, mostrarTema = false) => {
  const x = doc.data();
  const esCarr = x.tipo === 'carrusel';
  const esRepo = String(esCarr ? (x.laminas?.[0] || '') : (x.video || '')).startsWith('repo://');
  const titulo = (x.titulo || 'Sin título').replace(/\*/g, '');
  const base = (x.archivo || slug(titulo) || 'contenido').replace(/\.mp4$/, '');
  const mini = vMiniatura(x);
  const serie = vNormSerie(x.serie);
  const renov = vEsRenovado(x);
  const temaObj = TEMAS_CONTABLES.find((t) => t.id === vClasificarTema(x));
  const estPub = vEstadoPub(doc.id);

  const pillIzq = esCarr
    ? h('span', {class: 'v-pill carrusel'}, `Carrusel · ${x.numLaminas || x.laminas?.length || 0} lám.`)
    : renov
      ? h('span', {class: 'v-pill renovado'}, '✓ Renovado')
      : h('span', {class: 'v-pill pendiente'}, 'Por renovar');

  const pillDer = estPub === 'publicado'
    ? h('span', {class: 'v-pill pub'}, '✓ Publicado')
    : estPub === 'semana'
      ? h('span', {class: 'v-pill sem'}, '★ Semana')
      : serie?.numero
        ? h('span', {class: 'v-pill serie'}, `${serie.numero}${serie.total ? '/' + serie.total : ''}`)
        : null;

  const badges = h('div', {class: 'v-badges-top'}, pillIzq, ...(pillDer ? [pillDer] : []));

  const thumb = h('button', {class: 'v-thumb', type: 'button', 'aria-label': `Ver ${titulo}`, onclick: () => vAbrirModal(doc)},
    mini
      ? h('img', {src: mini, alt: titulo, loading: 'lazy'})
      : h('div', {class: 'v-thumb-fallback'}, titulo),
    badges,
    h('div', {class: 'v-play-overlay'}, h('span', {class: 'v-play-circle'}, esCarr ? '☷' : '▶'))
  );

  // Botones rápidos de planificación/publicación
  const bSem = h('button', {
    class: 'v-pub-btn' + (estPub === 'semana' ? ' activo-semana' : ''),
    type: 'button',
    title: 'Guardar en tu cola para publicar esta semana',
    onclick: () => vCambiarPub(doc.id, 'semana'),
  }, estPub === 'semana' ? '★ Semana' : '☆ Semana');

  const bPub = h('button', {
    class: 'v-pub-btn' + (estPub === 'publicado' ? ' activo-pub' : ''),
    type: 'button',
    title: 'Marcar como ya subido a Instagram / TikTok',
    onclick: () => vCambiarPub(doc.id, 'publicado'),
  }, estPub === 'publicado' ? '✓ Subido' : '○ Subido');

  const bVer = h('button', {class: 'btn sm primary', type: 'button'}, esCarr ? 'Láminas' : 'Ver');
  bVer.addEventListener('click', () => vAbrirModal(doc));

  const txtBajar = esCarr ? 'ZIP' : (esRepo ? 'Ruta' : 'Bajar');
  const bBajar = h('button', {class: 'btn sm', type: 'button', 'data-txt': txtBajar, title: esCarr ? 'Descargar todas las láminas juntas en .zip' : 'Descargar archivo'}, txtBajar);
  bBajar.addEventListener('click', () => {
    if (esCarr) vBajarCarruselZip(doc, bBajar);
    else vBajar(x.video, base + '.mp4', bBajar);
  });

  const bPie = x.pie ? h('button', {class: 'btn sm', type: 'button', 'data-txt': 'Pie'}, 'Pie') : null;
  if (bPie) bPie.addEventListener('click', () => vCopiarTexto(x.pie, bPie));

  const metaItems = [];
  if (mostrarTema && temaObj) metaItems.push(h('span', {class: 'v-meta-cat'}, temaObj.corto), '·');
  metaItems.push(vNombreFmt(x));
  if (x.duracion) metaItems.push('·', vDur(x.duracion));

  return h('article', {class: 'v-card' + (esCarr ? ' es-carrusel' : '') + (estPub === 'publicado' ? ' ya-publicado' : '')},
    thumb,
    h('div', {class: 'v-info'},
      h('div', {class: 'v-titulo', onclick: () => vAbrirModal(doc)}, titulo),
      h('div', {class: 'v-meta'}, ...metaItems),
      h('div', {class: 'v-pub-bar'}, bSem, bPub),
      h('div', {class: 'v-acciones'}, bVer, bBajar, ...(bPie ? [bPie] : []))
    )
  );
};

// ---------- Franja de Sugeridos según Calendario Tributario Chileno ----------
const vPintarSugeridos = () => {
  const box = $('vSugeridos');
  if (!box) return;
  if (!vLista.length || vFiltro.trim() || vCatActiva !== 'todas' || vPubFiltro === 'publicado') {
    box.hidden = true;
    return;
  }

  const hito = vHitoTributarioHoy();
  const candidatos = vLista.filter((d) => vEstadoPub(d.id) !== 'publicado');
  const puntuados = candidatos.map((d) => {
    const x = d.data();
    const tema = vClasificarTema(x);
    const base = vNormTexto(`${x.archivo || ''} ${x.titulo || ''}`);
    let pts = 0;
    if (vEsRenovado(x)) pts += 30;
    const idxTema = hito.temas.indexOf(tema);
    if (idxTema === 0) pts += 25;
    else if (idxTema > 0) pts += 15;
    if (hito.claves.test(base)) pts += 20;
    if (vEstadoPub(d.id) === 'semana') pts += 8;
    return { doc: d, pts, esCarr: x.tipo === 'carrusel', fmt: x.formato };
  }).sort((a, b) => b.pts - a.pts);

  // Elegir 4 piezas variadas (intentando incluir 3 videos de formato distinto + 1 carrusel afín)
  const elegidos = [];
  const fmtsUsados = new Set();
  const carAfin = puntuados.find((p) => p.esCarr && p.pts >= 40);
  for (const p of puntuados) {
    if (elegidos.length >= (carAfin ? 3 : 4)) break;
    if (p.esCarr) continue;
    if (fmtsUsados.has(p.fmt)) continue;
    fmtsUsados.add(p.fmt);
    elegidos.push(p.doc);
  }
  if (carAfin && elegidos.length < 4) elegidos.push(carAfin.doc);
  for (const p of puntuados) {
    if (elegidos.length >= 4) break;
    if (!elegidos.includes(p.doc)) elegidos.push(p.doc);
  }

  if (!elegidos.length) { box.hidden = true; return; }

  box.hidden = false;
  const bToggle = h('button', {
    class: 'btn sm', type: 'button',
    onclick: () => { vCalColapsado = !vCalColapsado; store.set('cda-cal-colapsado', vCalColapsado); vPintarSugeridos(); }
  }, vCalColapsado ? 'Mostrar sugeridos de hoy' : 'Ocultar');

  box.replaceChildren(
    h('div', {class: 'bib-cal-box'},
      h('div', {class: 'bib-cal-head'},
        h('div', {},
          h('div', {class: 'bib-cal-kicker'}, '📅 ', hito.etiqueta),
          h('h3', {class: 'bib-cal-t'}, hito.titulo),
          ...(vCalColapsado ? [] : [h('p', {class: 'bib-cal-sub'}, hito.detalle)])
        ),
        h('div', {class: 'bib-cal-meta'},
          h('span', {class: 'bib-cal-hora'}, '🕒 ', hito.hora),
          bToggle
        )
      ),
      ...(vCalColapsado ? [] : [h('div', {class: 'v-grid'}, ...elegidos.map((d) => vTarjeta(d, true)))])
    )
  );
};

// ---------- Orden y Renderizado por Categorías y Series ----------
const vOrdenarDocs = (docs) =>
  [...docs].sort((a, b) => {
    const xa = a.data(), xb = b.data();
    const ra = vEsRenovado(xa) ? 1 : 0;
    const rb = vEsRenovado(xb) ? 1 : 0;
    if (ra !== rb) return rb - ra;
    return (xb.fecha || 0) - (xa.fecha || 0);
  });

const vArmarSeries = (docs, soloMultiparte = false) => {
  const mapa = new Map();
  for (const d of docs) {
    const s = vNormSerie(d.data().serie);
    if (!s) continue;
    if (!mapa.has(s.nombre)) mapa.set(s.nombre, []);
    mapa.get(s.nombre).push({ doc: d, serie: s });
  }
  const grupos = [];
  for (const [nombre, arr] of mapa.entries()) {
    if (soloMultiparte && (arr.length < 2 || !arr.some((x) => x.serie.numero != null))) continue;
    arr.sort((a, b) => (a.serie.numero || 99) - (b.serie.numero || 99));
    const total = arr[0]?.serie?.total || arr.length;
    const renovados = arr.filter((x) => vEsRenovado(x.doc.data())).length;
    grupos.push({ nombre, total, renovados, items: arr.map((x) => x.doc) });
  }
  grupos.sort((a, b) => (b.renovados - a.renovados) || (b.items.length - a.items.length) || a.nombre.localeCompare(b.nombre, 'es'));
  return grupos;
};

function vRender() {
  if (!vListo) return;
  const cont = $('vLista');
  const rail = $('vCats');
  if (!cont) return;

  // Contadores globales
  const totalVideos = vLista.filter((d) => d.data().tipo !== 'carrusel').length;
  const totalCarr = vLista.filter((d) => d.data().tipo === 'carrusel').length;
  const totalRenov = vLista.filter((d) => d.data().tipo !== 'carrusel' && vEsRenovado(d.data())).length;
  const nSemana = vLista.filter((d) => vEstadoPub(d.id) === 'semana').length;
  const nPub = vLista.filter((d) => vEstadoPub(d.id) === 'publicado').length;

  if ($('navBiblioCount')) $('navBiblioCount').textContent = vLista.length ? String(vLista.length) : '0';
  if ($('vBtnSem')) $('vBtnSem').textContent = nSemana ? `★ Esta semana (${nSemana})` : '★ Esta semana';
  if ($('vBtnPub')) $('vBtnPub').textContent = nPub ? `✓ Publicados (${nPub})` : '✓ Publicados';

  vPintarSugeridos();

  const q = vNormTexto(vFiltro.trim());
  const baseFiltrada = vLista.filter((d) => {
    const x = d.data();
    const esCarr = x.tipo === 'carrusel';
    if (vTipo === 'video' && esCarr) return false;
    if (vTipo === 'carrusel' && !esCarr) return false;
    const renov = vEsRenovado(x);
    if (vEstado === 'renovados' && !renov) return false;
    if (vEstado === 'pendientes' && renov) return false;
    const ep = vEstadoPub(d.id);
    if (vPubFiltro === 'por_subir' && ep === 'publicado') return false;
    if (vPubFiltro === 'semana' && ep !== 'semana') return false;
    if (vPubFiltro === 'publicado' && ep !== 'publicado') return false;
    if (q) {
      const temaObj = TEMAS_CONTABLES.find((t) => t.id === vClasificarTema(x));
      const serie = vNormSerie(x.serie);
      const bolsa = vNormTexto(`${x.titulo || ''} ${vNombreFmt(x)} ${temaObj?.nombre || ''} ${serie?.nombre || ''} ${x.pie || ''}`);
      if (!bolsa.includes(q)) return false;
    }
    return true;
  });

  if ($('vCuenta')) {
    $('vCuenta').textContent = vLista.length
      ? `· ${baseFiltrada.length} visibles (${totalRenov}/${totalVideos} videos renovados · ${totalCarr} carruseles${nPub ? ` · ${nPub} publicados` : ''})`
      : '';
  }

  if (!vLista.length) {
    if (rail) rail.replaceChildren();
    cont.replaceChildren(h('div', {class: 'empty'}, 'Aún no hay contenidos listos en la biblioteca.'));
    return;
  }

  // Modo "Más recientes" (últimos videos y carruseles primero)
  if (vAgrupar === 'recientes') {
    const ordenados = [...baseFiltrada].sort((a, b) => (b.data().fecha || 0) - (a.data().fecha || 0));
    if (rail) {
      rail.replaceChildren(
        h('div', {class: 'bib-cats-t'}, 'Orden cronológico'),
        h('button', {class: 'bib-cat-btn', type: 'button', 'aria-current': 'true'},
          h('span', {}, 'Más recientes primero'),
          h('span', {class: 'bib-cat-n'}, String(ordenados.length))
        )
      );
    }
    cont.replaceChildren(
      h('section', {class: 'bib-sec'},
        h('div', {class: 'bib-sec-head'},
          h('div', {},
            h('h3', {class: 'bib-sec-t'}, 'Más recientes'),
            h('p', {class: 'bib-sec-sub'}, 'Tus últimos videos y carruseles creados o renovados, ordenados del más nuevo al más antiguo.')
          ),
          h('span', {class: 'bib-sec-count'}, `${ordenados.length} piezas`)
        ),
        h('div', {class: 'v-grid'}, ...ordenados.map((d) => vTarjeta(d, true)))
      )
    );
    return;
  }

  // Modo "Solo series"
  if (vAgrupar === 'series') {
    const gruposSerie = vArmarSeries(baseFiltrada, false);
    if (rail) {
      rail.replaceChildren(
        h('div', {class: 'bib-cats-t'}, 'Series y colecciones'),
        h('button', {
          class: 'bib-cat-btn', type: 'button',
          'aria-current': String(vCatActiva === 'todas'),
          onclick: () => { vCatActiva = 'todas'; vRender(); }
        }, h('span', {}, 'Todas las series'), h('span', {class: 'bib-cat-n'}, String(gruposSerie.length))),
        ...gruposSerie.map((g) => h('button', {
          class: 'bib-cat-btn', type: 'button',
          'aria-current': String(vCatActiva === 'serie:' + g.nombre),
          onclick: () => { vCatActiva = vCatActiva === 'serie:' + g.nombre ? 'todas' : 'serie:' + g.nombre; vRender(); }
        }, h('span', {}, g.nombre), h('span', {class: 'bib-cat-n'}, String(g.items.length))))
      );
    }
    if (!gruposSerie.length) {
      cont.replaceChildren(h('div', {class: 'empty'}, 'Ninguna serie coincide con los filtros actuales.'));
      return;
    }
    const visibles = vCatActiva.startsWith('serie:') ? gruposSerie.filter((g) => 'serie:' + g.nombre === vCatActiva) : gruposSerie;
    cont.replaceChildren(...visibles.map((g) =>
      h('section', {class: 'bib-series-box'},
        h('div', {class: 'bib-serie-cab'},
          h('div', {class: 'bib-serie-nombre'}, h('span', {class: 'bib-serie-tag'}, 'Serie'), g.nombre),
          h('span', {class: 'bib-sec-count'}, `${g.items.length}${g.total > g.items.length ? ' de ' + g.total : ''} partes`)
        ),
        h('div', {class: 'v-grid'}, ...g.items.map((d) => vTarjeta(d, true)))
      )
    ));
    return;
  }

  // Modo por Tema Contable o por Familia de Formato
  const esquema = vAgrupar === 'tema' ? TEMAS_CONTABLES : FAMILIAS_FORMATO;
  const fnCat = vAgrupar === 'tema' ? vClasificarTema : vClasificarFamilia;

  const porCat = new Map(esquema.map((c) => [c.id, []]));
  for (const d of baseFiltrada) {
    const cid = fnCat(d.data());
    if (!porCat.has(cid)) porCat.set(cid, []);
    porCat.get(cid).push(d);
  }

  const catsConDatos = esquema.filter((c) => (porCat.get(c.id) || []).length > 0);
  if (vCatActiva !== 'todas' && !catsConDatos.some((c) => c.id === vCatActiva)) vCatActiva = 'todas';

  const seriesMultiparte = vArmarSeries(baseFiltrada, true);

  if (rail) {
    rail.replaceChildren(
      h('div', {class: 'bib-cats-t'}, vAgrupar === 'tema' ? 'Temas contables' : 'Tipos de formato'),
      h('button', {
        class: 'bib-cat-btn', type: 'button',
        'aria-current': String(vCatActiva === 'todas'),
        onclick: () => { vCatActiva = 'todas'; vRender(); }
      }, h('span', {}, 'Todas las categorías'), h('span', {class: 'bib-cat-n'}, String(baseFiltrada.length))),
      ...esquema.map((c) => {
        const n = (porCat.get(c.id) || []).length;
        return h('button', {
          class: 'bib-cat-btn', type: 'button',
          disabled: n === 0 ? '' : null,
          style: n === 0 ? 'opacity:.42;cursor:default;' : '',
          'aria-current': String(vCatActiva === c.id),
          onclick: () => { if (!n) return; vCatActiva = vCatActiva === c.id ? 'todas' : c.id; vRender(); }
        }, h('span', {}, c.corto), h('span', {class: 'bib-cat-n'}, String(n)));
      })
    );
  }

  if (!baseFiltrada.length) {
    const msgVacio = vPubFiltro === 'semana'
      ? 'Aún no has marcado piezas con «★ Semana». Toca ☆ Semana en las tarjetas que quieras publicar estos días.'
      : vPubFiltro === 'publicado'
        ? 'Aún no has marcado piezas como «✓ Subido».'
        : 'Ningún contenido coincide con la búsqueda o filtros seleccionados.';
    cont.replaceChildren(h('div', {class: 'empty'}, msgVacio));
    return;
  }

  const bloques = [];

  if (vCatActiva === 'todas' && !q && vPubFiltro === 'todo' && seriesMultiparte.length) {
    bloques.push(
      h('section', {class: 'bib-series-box'},
        h('div', {class: 'bib-sec-head', style: 'border-bottom:0;padding-bottom:0;'},
          h('div', {},
            h('h3', {class: 'bib-sec-t'}, 'Series en partes ordenadas'),
            h('p', {class: 'bib-sec-sub'}, 'Colecciones conectadas para publicar en secuencia (parte 1, 2, 3…)')
          ),
          h('button', {
            class: 'btn sm', type: 'button',
            onclick: () => {
              vAgrupar = 'series'; vCatActiva = 'todas';
              document.querySelectorAll('#vAgrupar button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.agrupar === 'series')));
              vRender();
            }
          }, 'Ver todas las series →')
        ),
        ...seriesMultiparte.map((g) =>
          h('div', {class: 'bib-serie-grupo'},
            h('div', {class: 'bib-serie-cab'},
              h('div', {class: 'bib-serie-nombre'}, h('span', {class: 'bib-serie-tag'}, `Serie · ${g.items.length} partes`), g.nombre)
            ),
            h('div', {class: 'v-grid'}, ...g.items.map((d) => vTarjeta(d, true)))
          )
        )
      )
    );
  }

  const mostrarCats = vCatActiva === 'todas' ? catsConDatos : catsConDatos.filter((c) => c.id === vCatActiva);
  for (const c of mostrarCats) {
    const items = vOrdenarDocs(porCat.get(c.id) || []);
    if (!items.length) continue;
    bloques.push(
      h('section', {class: 'bib-sec', id: 'cat-' + c.id},
        h('div', {class: 'bib-sec-head'},
          h('div', {},
            h('h3', {class: 'bib-sec-t'}, c.nombre),
            h('p', {class: 'bib-sec-sub'}, c.sub)
          ),
          h('span', {class: 'bib-sec-count'}, `${items.length} ${items.length === 1 ? 'pieza' : 'piezas'}`)
        ),
        h('div', {class: 'v-grid'}, ...items.map((d) => vTarjeta(d, vAgrupar !== 'tema')))
      )
    );
  }

  cont.replaceChildren(...bloques);
}

// ---------- Inicialización y Eventos ----------
function vCapacidades() {
  $('vBuscar')?.addEventListener('input', (e) => { vFiltro = e.target.value; vRender(); });

  document.querySelectorAll('#vAgrupar button').forEach((btn) => {
    btn.addEventListener('click', () => {
      vAgrupar = btn.dataset.agrupar;
      vCatActiva = 'todas';
      document.querySelectorAll('#vAgrupar button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      vRender();
    });
  });

  document.querySelectorAll('#vPub button').forEach((btn) => {
    btn.addEventListener('click', () => {
      vPubFiltro = btn.dataset.pub;
      document.querySelectorAll('#vPub button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      vRender();
    });
  });

  document.querySelectorAll('#vTipo button').forEach((btn) => {
    btn.addEventListener('click', () => {
      vTipo = btn.dataset.tipo;
      document.querySelectorAll('#vTipo button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      vRender();
    });
  });

  document.querySelectorAll('#vEstado button').forEach((btn) => {
    btn.addEventListener('click', () => {
      vEstado = btn.dataset.estado;
      document.querySelectorAll('#vEstado button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      vRender();
    });
  });

  if (!db) {
    $('vLista')?.replaceChildren(h('div', {class: 'empty'}, 'Abre esta página en línea para explorar tu biblioteca de contenidos.'));
    return;
  }

  // Sincronizar estado de publicaciones ("semana" / "publicado") guardado en la colección ajustes
  db.collection('ajustes').onSnapshot((snap) => {
    const docPub = snap.docs.find((x) => x.id === 'publicaciones');
    const data = docPub ? docPub.data() : null;
    if (data?.mapa && typeof data.mapa === 'object') {
      vPubMapa = data.mapa;
      store.set('cda-pub', vPubMapa);
      vRender();
    } else if (!docPub && Object.keys(vPubMapa).length) {
      vGuardarPub();
    }
  }, () => {});

  const timer = setTimeout(() => {
    if (!vLista.length) $('vLista')?.replaceChildren(h('div', {class: 'empty'}, 'No se pudo cargar la biblioteca todavía.'));
  }, 10000);

  db.collection('videos').orderBy('fecha', 'desc').onSnapshot((snap) => {
    if (!snap.metadata.fromCache) clearTimeout(timer);
    vLista = snap.docs;
    vRender();
  }, () => {
    clearTimeout(timer);
    $('vLista')?.replaceChildren(h('div', {class: 'empty'}, 'Se perdió la conexión. Recarga la página para reintentar.'));
  });
}
window.vCrearZip = vCrearZip;
vListo = true;
