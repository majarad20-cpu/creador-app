// ---------- Elementos estilo Canva / KANVA (vista previa en vivo + panel de edición) ----------
// Espejo de generador/elementos.mjs para las tres familias (clásica, tipográfica y manuscrita).
// Usa var + function para evitar TDZ al concatenarse en interfaz/creador.html.

var KANVA_W = 1080;
var KANVA_H = 1350;
var KANVA_MARCA = {
  amarillo: '#F8B028',
  marino: '#1E2A44',
  naranja: '#d9480f',
  verde: '#16A34A',
  rojo: '#DC2626',
  crema: '#FEF0C7',
  blanco: '#FFFFFF',
  negro: '#000000',
};
var KANVA_MARCA_LISTA = [
  ['amarillo', 'Amarillo (#F8B028)'],
  ['marino', 'Marino (#1E2A44)'],
  ['naranja', 'Naranja (#d9480f)'],
  ['verde', 'Verde (#16A34A)'],
  ['rojo', 'Rojo (#DC2626)'],
  ['crema', 'Crema (#FEF0C7)'],
  ['blanco', 'Blanco (#FFFFFF)'],
  ['negro', 'Negro (#000000)'],
];
var KANVA_POS_LISTA = [
  ['arriba-izq', 'Arriba izquierda'],
  ['arriba', 'Arriba centro'],
  ['arriba-der', 'Arriba derecha'],
  ['izq', 'Centro izquierda'],
  ['centro', 'Centro'],
  ['der', 'Centro derecha'],
  ['abajo-izq', 'Abajo izquierda'],
  ['abajo', 'Abajo centro'],
  ['abajo-der', 'Abajo derecha'],
  ['custom', 'Coordenadas X / Y'],
];
var KANVA_FUENTES_LISTA = [
  ['jakarta', 'Plus Jakarta'],
  ['anton', 'Anton (condensada)'],
  ['caveat', 'Caveat (manuscrita)'],
  ['marker', 'Permanent Marker'],
  ['kalam', 'Kalam'],
  ['courier', 'Courier Prime'],
  ['playfair', 'Playfair (editorial)'],
];
var KANVA_DESTACADOS_ICONOS = [
  ['piggy-bank', 's'],
  ['file-invoice-dollar', 's'],
  ['calculator', 's'],
  ['receipt', 's'],
  ['building-columns', 's'],
  ['scale-balanced', 's'],
  ['chart-line', 's'],
  ['calendar-days', 's'],
  ['clock', 's'],
  ['triangle-exclamation', 's'],
  ['circle-check', 's'],
  ['lightbulb', 's'],
  ['briefcase', 's'],
  ['store', 's'],
  ['users', 's'],
  ['whatsapp', 'b'],
  ['instagram', 'b'],
  ['tiktok', 'b'],
];

function kanvaPoli(n, rOut, rIn, rot) {
  var r0 = rot == null ? -90 : rot;
  var pts = [];
  var tot = rIn ? n * 2 : n;
  for (var i = 0; i < tot; i++) {
    var r = rIn && i % 2 ? rIn : rOut;
    var a = ((r0 + (360 / tot) * i) * Math.PI) / 180;
    pts.push((50 + r * Math.cos(a)).toFixed(2) + ',' + (50 + r * Math.sin(a)).toFixed(2));
  }
  return 'M' + pts.join(' L') + ' Z';
}

var KANVA_FORMAS = {
  rect: {d: 'M0 0H100V100H0Z'},
  redondeado: {d: 'M18 0H82Q100 0 100 18V82Q100 100 82 100H18Q0 100 0 82V18Q0 0 18 0Z'},
  pildora: {vb: '0 0 200 100', d: 'M50 0H150A50 50 0 0 1 150 100H50A50 50 0 0 1 50 0Z'},
  circulo: {d: 'M50 0A50 50 0 1 1 49.99 0Z'},
  elipse: {vb: '0 0 160 100', d: 'M80 0A80 50 0 1 1 79.99 0Z'},
  anillo: {d: 'M50 0A50 50 0 1 1 49.99 0ZM50 18A32 32 0 1 0 50.01 18Z', evenodd: true},
  semicirculo: {vb: '0 0 100 50', d: 'M0 50A50 50 0 0 1 100 50Z'},
  cuarto: {d: 'M0 100V0A100 100 0 0 1 100 100Z'},
  arco: {d: 'M8 92A46 46 0 0 1 92 92', trazo: true},
  triangulo: {d: 'M50 0L100 100H0Z'},
  'triangulo-rect': {d: 'M0 0V100H100Z'},
  rombo: {d: 'M50 0L100 50L50 100L0 50Z'},
  pentagono: {d: kanvaPoli(5, 50, null, -90)},
  hexagono: {d: kanvaPoli(6, 50, null, 0)},
  octagono: {d: kanvaPoli(8, 50, null, -67.5)},
  estrella: {d: kanvaPoli(5, 50, 20, -90)},
  'estrella-4': {d: kanvaPoli(4, 50, 14, -90)},
  'estrella-6': {d: kanvaPoli(6, 50, 28, -90)},
  sello: {d: kanvaPoli(16, 50, 42, -90)},
  explosion: {d: 'M50 0L58 26L82 8L74 36L100 34L80 52L98 72L70 68L72 98L54 76L36 100L36 70L6 80L22 56L0 40L28 36L16 10L42 24Z'},
  corazon: {d: 'M50 92C14 64 0 44 6 26C12 8 34 2 50 22C66 2 88 8 94 26C100 44 86 64 50 92Z'},
  mas: {d: 'M35 0H65V35H100V65H65V100H35V65H0V35H35Z'},
  equis: {d: 'M21 0L50 29L79 0L100 21L71 50L100 79L79 100L50 71L21 100L0 79L29 50L0 21Z'},
  paralelogramo: {d: 'M25 0H100L75 100H0Z'},
  trapecio: {d: 'M20 0H80L100 100H0Z'},
  flecha: {d: 'M0 30H60V5L100 50L60 95V70H0Z'},
  'flecha-doble': {d: 'M0 50L28 10V32H72V10L100 50L72 90V68H28V90Z'},
  chevron: {d: 'M0 0H70L100 50L70 100H0L30 50Z'},
  etiqueta: {d: 'M0 0H78L100 50L78 100H0Z'},
  banderin: {d: 'M0 0H100V100L50 76L0 100Z'},
  cinta: {vb: '0 0 100 40', d: 'M0 0H100L92 20L100 40H0L8 20Z'},
  globo: {d: 'M10 4H90Q96 4 96 10V64Q96 70 90 70H42L22 94L26 70H10Q4 70 4 64V10Q4 4 10 4Z'},
  'globo-redondo': {d: 'M50 4C78 4 98 21 98 41C98 61 78 77 50 77C44 77 38 76 33 75L14 94L19 71C8 63 2 53 2 41C2 21 22 4 50 4Z'},
  'globo-pensar': {d: 'M24 64C10 64 2 55 2 44C2 33 11 25 22 26C24 13 36 4 50 6C62 7 71 15 73 26C86 25 98 34 98 46C98 58 88 66 76 65C70 71 60 73 50 70C40 74 30 70 24 64ZM14 82A7 7 0 1 1 14 82.1ZM6 95A4 4 0 1 1 6 95.1Z'},
  nube: {d: 'M25 80C10 80 2 70 2 58C2 46 12 37 24 38C26 22 40 12 55 14C67 15 77 24 79 36C91 36 98 46 98 57C98 70 89 80 76 80Z'},
  gota: {d: 'M50 2C50 2 15 45 15 65C15 85 31 98 50 98C69 98 85 85 85 65C85 45 50 2 50 2Z'},
  escudo: {d: 'M50 2L92 16V48C92 74 74 90 50 98C26 90 8 74 8 48V16Z'},
  blob: {d: 'M71 8C86 14 97 30 95 48C93 66 82 82 64 90C46 98 24 94 12 80C0 66 2 44 10 28C18 12 36 2 52 2C59 2 65 5 71 8Z'},
  'blob-2': {d: 'M60 4C78 8 96 22 97 42C98 60 86 70 82 84C78 96 60 99 44 96C26 93 8 84 4 66C0 48 10 34 20 22C30 10 44 0 60 4Z'},
  ola: {vb: '0 0 100 30', d: 'M0 15C15 0 35 0 50 15C65 30 85 30 100 15V30H0Z'},
  pincelada: {vb: '0 0 100 30', d: 'M3 12C20 4 45 6 60 5C75 4 90 3 97 9C99 14 96 20 90 22C70 26 45 24 25 26C14 27 4 25 2 19C1 16 1 14 3 12Z'},
  marco: {d: 'M0 0H100V100H0ZM10 10V90H90V10Z', evenodd: true},
  'circulo-punteado': {d: 'M50 6A44 44 0 1 1 49.99 6Z', trazo: true, guion: '6 6'},
  'circulo-mano': {d: 'M52 8C76 7 95 24 94 49C93 74 72 93 47 92C23 91 5 72 6 48C7 26 24 9 44 7C49 6 56 7 60 9', trazo: true},
  subrayado: {vb: '0 0 100 20', d: 'M2 12C25 6 50 7 75 8C85 8 93 9 98 12', trazo: true},
};

var KANVA_LINEAS = ['recta', 'punteada', 'puntos', 'flecha', 'doble-flecha', 'curva', 'curva-flecha', 'zigzag', 'ondas', 'mano', 'mano-flecha'];

var KANVA_STICKERS = {
  ojo: {t: '¡OJO!', bg: '#DC2626', fg: '#fff', f: 'sello', rot: -8},
  mito: {t: 'MITO', bg: '#DC2626', fg: '#fff', i: 'xmark'},
  realidad: {t: 'REALIDAD', bg: '#16A34A', fg: '#fff', i: 'check'},
  plazo: {t: '30', sup: 'ABRIL', f: 'calendario'},
  guarda: {t: 'GUARDA ESTE POST', bg: '#F8B028', fg: '#000', i: 'bookmark', sombra: true},
  nuevo: {t: 'NUEVO 2027', bg: '#1E2A44', fg: '#F8B028', f: 'caja', rot: -6},
  alerta: {t: 'ALERTA SII', bg: '#DC2626', fg: '#fff', i: 'triangle-exclamation'},
  'pro-pyme': {t: 'PRO PYME', bg: '#F8B028', fg: '#000', i: 'star'},
  dato: {t: 'DATO CLAVE', bg: '#1E2A44', fg: '#fff', i: 'lightbulb'},
  tip: {t: 'TIP', bg: '#16A34A', fg: '#fff', i: 'lightbulb', f: 'sello', rot: 8},
  importante: {t: 'IMPORTANTE', bg: '#d9480f', fg: '#fff', i: 'circle-exclamation'},
  error: {t: 'ERROR COMÚN', bg: '#DC2626', fg: '#fff', i: 'ban'},
  correcto: {t: 'ASÍ SÍ', bg: '#16A34A', fg: '#fff', i: 'circle-check'},
  incorrecto: {t: 'ASÍ NO', bg: '#DC2626', fg: '#fff', i: 'circle-xmark'},
  vence: {t: 'VENCE', bg: '#1E2A44', fg: '#F8B028', i: 'clock'},
  f29: {t: 'F29', bg: '#1E2A44', fg: '#fff', i: 'file-invoice-dollar', f: 'sello', rot: -6},
  ley: {t: 'NUEVA LEY', bg: '#1E2A44', fg: '#fff', i: 'scale-balanced'},
  sabias: {t: '¿SABÍAS QUE…?', bg: '#F8B028', fg: '#1E2A44', i: 'circle-question'},
  paso: {t: 'PASO 1', bg: '#d9480f', fg: '#fff', f: 'caja', rot: -4},
  check: {t: 'LISTO', bg: '#16A34A', fg: '#fff', i: 'square-check'},
};

var KANVA_POS_MAP = {
  'arriba-izq': [70, 150], arriba: [null, 150], 'arriba-der': [-70, 150],
  izq: [70, null], centro: [null, null], der: [-70, null],
  'abajo-izq': [70, -140], abajo: [null, -140], 'abajo-der': [-70, -140],
};

var KANVA_PANORAMICOS = [
  {tipo: 'hilo', nombre: 'Hilo numerado', def: {tipo: 'hilo', y: 1195, color: 'amarillo'}},
  {tipo: 'flecha', nombre: 'Flecha entre láminas', def: {tipo: 'flecha', bordes: [1], y: 1110, color: 'amarillo'}},
  {tipo: 'circulo', nombre: 'Círculo partido', def: {tipo: 'circulo', bordes: [1], y: 260, radio: 110, color: 'naranja'}},
  {tipo: 'ola', nombre: 'Ola continua', def: {tipo: 'ola', y: 1090, color: 'amarillo', detras: true}},
  {tipo: 'cinta', nombre: 'Cinta continua', def: {tipo: 'cinta', y: 1040, color: 'amarillo'}},
  {tipo: 'foto', nombre: 'Foto panorámica (ruta repo)', def: {tipo: 'foto', src: '', opacidad: 0.35, detras: true}},
];

var kanvaUid = 0;
var kanvaSubTab = 'iconos';
var kanvaIcoQuery = '';
var kanvaIcoEst = 'todos';
var kanvaFaInyectado = false;

function kanvaEsc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function kanvaCol(c, def) {
  return KANVA_MARCA[c] || c || def;
}
function kanvaInyectarFAHost() {
  if (kanvaFaInyectado || typeof document === 'undefined' || !window.FUENTES_FA) return;
  kanvaFaInyectado = true;
  var st = document.createElement('style');
  var css = '';
  if (window.FUENTES_FA.s) css += "@font-face{font-family:'FA6S';font-weight:900;src:url(" + window.FUENTES_FA.s + ") format('woff2')}";
  if (window.FUENTES_FA.r) css += "@font-face{font-family:'FA6R';font-weight:400;src:url(" + window.FUENTES_FA.r + ") format('woff2')}";
  if (window.FUENTES_FA.b) css += "@font-face{font-family:'FA6B';font-weight:400;src:url(" + window.FUENTES_FA.b + ") format('woff2')}";
  st.textContent = css;
  document.head.appendChild(st);
}
function kanvaBuscaIcono(n, est) {
  var I = window.FA_ICONOS || {s: {}, r: {}, b: {}};
  var orden = [est || 's', 's', 'r', 'b'];
  for (var i = 0; i < orden.length; i++) {
    var e = orden[i];
    if (I[e] && I[e][n]) return [e, I[e][n]];
  }
  return null;
}
function kanvaFontFace(k) {
  var fa = window.FUENTES_FA || {};
  var tp = window.FUENTES_TIPO || {};
  var mn = window.FUENTES_MAN || {};
  var map = {
    fa_s: ['FA6S', fa.s, 900],
    fa_r: ['FA6R', fa.r, 400],
    fa_b: ['FA6B', fa.b, 400],
    anton: ['CE Anton', tp.anton, 400],
    jakarta: ['CE Jakarta', tp.jakarta, '200 900'],
    caveat: ['CE Caveat', mn.caveat, '400 700'],
    marker: ['CE Marker', mn.marker, 400],
    kalam: ['CE Kalam', mn.kalam, 700],
    courier: ['CE Courier', mn.courier700 || mn.courier400, 700],
    playfair: ['CE Playfair', mn.playfair, '400 900'],
  };
  var m = map[k];
  if (!m || !m[1]) return '';
  return "@font-face{font-family:'" + m[0] + "';font-weight:" + m[2] + ";src:url(" + m[1] + ") format('woff2')}";
}
function kanvaFamilia(k) {
  var m = {anton: 'CE Anton', jakarta: 'CE Jakarta', caveat: 'CE Caveat', marker: 'CE Marker', kalam: 'CE Kalam', courier: 'CE Courier', playfair: 'CE Playfair'};
  return "'" + (m[k] || 'CE Jakarta') + "', sans-serif";
}
function kanvaCaja(e, w, h) {
  var x = e.x, y = e.y;
  if (e.pos && KANVA_POS_MAP[e.pos]) {
    var p = KANVA_POS_MAP[e.pos];
    x = p[0] == null ? (KANVA_W - w) / 2 : p[0] < 0 ? KANVA_W + p[0] - w : p[0];
    y = p[1] == null ? (KANVA_H - h) / 2 : p[1] < 0 ? KANVA_H + p[1] - h : p[1];
  }
  return {x: x != null ? x : (KANVA_W - w) / 2, y: y != null ? y : (KANVA_H - h) / 2, w: w, h: h};
}
function kanvaEstiloComun(e, c, z) {
  return 'position:absolute;left:' + c.x + 'px;top:' + c.y + 'px;width:' + c.w + 'px;height:' + c.h + 'px;z-index:' + (e.detras ? 1 : z) + ';' +
    (e.rot ? 'transform:rotate(' + e.rot + 'deg);' : '') +
    (e.opacidad != null ? 'opacity:' + e.opacidad + ';' : '') +
    (e.sombra ? 'filter:drop-shadow(0 10px 18px rgba(0,0,0,.28));' : '');
}
function kanvaSvgForma(e, w, h) {
  var F = KANVA_FORMAS[e.forma];
  if (!F) return '';
  var vb = F.vb || '0 0 100 100';
  var c1 = kanvaCol(e.color, KANVA_MARCA.amarillo);
  var c2 = kanvaCol(e.color2, KANVA_MARCA.naranja);
  var estilo = F.trazo ? 'contorno' : (e.relleno || 'solido');
  var id = 'ce' + (++kanvaUid);
  var defs = '', fill = c1;
  if (estilo === 'degradado') { defs = '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>'; fill = 'url(#' + id + ')'; }
  if (estilo === 'puntos') { defs = '<pattern id="' + id + '" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="' + c1 + '"/><circle cx="4" cy="4" r="1.6" fill="' + c2 + '"/></pattern>'; fill = 'url(#' + id + ')'; }
  if (estilo === 'rayas') { defs = '<pattern id="' + id + '" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="' + c1 + '"/><rect width="3" height="8" fill="' + c2 + '"/></pattern>'; fill = 'url(#' + id + ')'; }
  var g = e.grosor || (F.trazo ? 6 : 4);
  var attrs = estilo === 'contorno'
    ? 'fill="none" stroke="' + kanvaCol(e.borde, c1) + '" stroke-width="' + g + '" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" ' + (F.guion ? 'stroke-dasharray="' + F.guion + '"' : '')
    : 'fill="' + fill + '" ' + (F.evenodd ? 'fill-rule="evenodd"' : '') + ' ' + (e.borde ? 'stroke="' + kanvaCol(e.borde) + '" stroke-width="' + g + '" vector-effect="non-scaling-stroke"' : '');
  var par = e.estirar ? 'none' : 'xMidYMid meet';
  return '<svg viewBox="' + vb + '" width="' + w + '" height="' + h + '" preserveAspectRatio="' + par + '" style="overflow:visible;display:block"><defs>' + defs + '</defs><path d="' + F.d + '" ' + attrs + '/></svg>';
}
function kanvaGlifo(n, est, tam, color) {
  var r = kanvaBuscaIcono(n, est);
  if (!r) return '';
  var fam = {s: 'FA6S', r: 'FA6R', b: 'FA6B'}[r[0]];
  return '<span style="font-family:\'' + fam + '\';font-weight:' + (r[0] === 's' ? 900 : 400) + ';font-size:' + tam + 'px;line-height:1;color:' + color + ';display:inline-block">&#x' + r[1] + ';</span>';
}
function kanvaHtmlSticker(e, z, usa) {
  var S = KANVA_STICKERS[e.sticker] || {t: 'TEXTO', bg: KANVA_MARCA.marino, fg: '#fff'};
  var t = kanvaEsc(e.texto || S.t), bg = kanvaCol(e.color, S.bg), fg = kanvaCol(e.colorTexto, S.fg);
  var k = e.tam ? e.tam / 100 : 1;
  usa.add('anton'); usa.add('fa_s');
  var rot = e.rot != null ? e.rot : (S.rot != null ? S.rot : 0);
  var eRot = Object.assign({}, e, {rot: rot});
  if (S.f === 'calendario') {
    var w = 230 * k, h = 250 * k, c = kanvaCaja(e, w, h);
    return '<div style="' + kanvaEstiloComun(eRot, c, z) + '"><div style="width:100%;height:100%;background:#fff;border:' + (5 * k) + 'px solid #1E2A44;border-radius:' + (24 * k) + 'px;overflow:hidden;box-shadow:0 14px 28px rgba(0,0,0,.25);display:flex;flex-direction:column">' +
      '<div style="background:#DC2626;color:#fff;font-family:' + kanvaFamilia('anton') + ';font-size:' + (34 * k) + 'px;letter-spacing:' + (3 * k) + 'px;text-align:center;padding:' + (8 * k) + 'px 0">' + kanvaEsc(e.sup || S.sup) + '</div>' +
      '<div style="flex:1;display:flex;align-items:center;justify-content:center;font-family:' + kanvaFamilia('anton') + ';font-size:' + (120 * k) + 'px;color:#1E2A44;line-height:1">' + t + '</div></div></div>';
  }
  if (S.f === 'sello') {
    var d = 260 * k, cs = kanvaCaja(e, d, d);
    return '<div style="' + kanvaEstiloComun(eRot, cs, z) + '"><div style="position:relative;width:100%;height:100%">' + kanvaSvgForma({forma: 'sello', color: bg}, d, d) +
      '<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:' + fg + ';font-family:' + kanvaFamilia('anton') + ';font-size:' + ((t.length > 6 ? 44 : 64) * k) + 'px;letter-spacing:' + (2 * k) + 'px;text-align:center;line-height:1;padding:' + (40 * k) + 'px">' + (S.i && !e.sinIcono ? '<div style="margin-bottom:' + (8 * k) + 'px">' + kanvaGlifo(S.i, 's', 40 * k, fg) + '</div>' : '') + t + '</div></div></div>';
  }
  if (S.f === 'caja') {
    var wc = Math.max(220, t.length * 30 + 80) * k, hc = 92 * k, cc = kanvaCaja(e, wc, hc);
    return '<div style="' + kanvaEstiloComun(eRot, cc, z) + 'width:max-content;"><div style="width:max-content;min-width:100%;height:100%;padding:0 ' + (30 * k) + 'px;background:' + bg + ';color:' + fg + ';border-radius:' + (12 * k) + 'px;display:flex;align-items:center;justify-content:center;font-family:' + kanvaFamilia('anton') + ';font-size:' + (44 * k) + 'px;letter-spacing:' + (4 * k) + 'px;box-shadow:0 10px 22px rgba(0,0,0,.22)">' + t + '</div></div>';
  }
  var wp = (t.length * 25 + (S.i ? 130 : 80)) * k, hp = 84 * k, cp = kanvaCaja(e, wp, hp);
  return '<div style="' + kanvaEstiloComun(eRot, cp, z) + 'width:max-content;"><div style="width:max-content;height:100%;padding:0 ' + (36 * k) + 'px;background:' + bg + ';color:' + fg + ';border-radius:' + (42 * k) + 'px;display:flex;align-items:center;justify-content:center;gap:' + (14 * k) + 'px;font-family:' + kanvaFamilia('anton') + ';font-size:' + (36 * k) + 'px;letter-spacing:' + (3 * k) + 'px;white-space:nowrap;' + (S.sombra || e.sombra ? 'box-shadow:0 10px 22px rgba(0,0,0,.28);' : '') + '">' + (S.i ? kanvaGlifo(S.i, 's', 34 * k, fg) : '') + '<span>' + t + '</span></div></div>';
}
function kanvaSvgLinea(e, z) {
  var desde = e.desde || [200, 700], hasta = e.hasta || [880, 700];
  var x1 = desde[0], y1 = desde[1], x2 = hasta[0], y2 = hasta[1];
  var c = kanvaCol(e.color, KANVA_MARCA.naranja), g = e.grosor || 8, t = e.linea;
  var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  var id = 'ce' + (++kanvaUid);
  var d = 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, dash = '';
  if (t === 'punteada') dash = 'stroke-dasharray="' + (g * 3) + ' ' + (g * 2.2) + '"';
  if (t === 'puntos') dash = 'stroke-dasharray="0.1 ' + (g * 2.4) + '"';
  if (t === 'curva' || t === 'curva-flecha') {
    var k = (e.curvatura != null ? e.curvatura : 0.3) * L;
    var cx = (x1 + x2) / 2 + nx * k, cy = (y1 + y2) / 2 + ny * k;
    d = 'M' + x1 + ' ' + y1 + 'Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x2 + ' ' + y2;
  }
  if (t === 'zigzag' || t === 'ondas') {
    var n = Math.max(4, Math.round(L / (e.paso || 50))), a = e.amplitud || 18, pts = [];
    for (var i = 0; i <= n; i++) {
      var f = i / n, s = i === 0 || i === n ? 0 : (i % 2 ? 1 : -1) * a;
      pts.push([x1 + dx * f + nx * s, y1 + dy * f + ny * s]);
    }
    if (t === 'zigzag') {
      d = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L');
    } else {
      d = 'M' + x1 + ' ' + y1 + pts.slice(1).map(function (p, j) { var q = pts[j]; return 'Q' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ' ' + ((q[0] + p[0]) / 2).toFixed(1) + ' ' + ((q[1] + p[1]) / 2).toFixed(1); }).join('') + 'L' + x2 + ' ' + y2;
    }
  }
  if (t === 'mano' || t === 'mano-flecha') {
    var nm = Math.max(6, Math.round(L / 40)), ptsm = [];
    for (var m = 0; m <= nm; m++) {
      var fm = m / nm, sm = m === 0 || m === nm ? 0 : Math.sin(m * 2.3) * 5;
      ptsm.push((x1 + dx * fm + nx * sm).toFixed(1) + ' ' + (y1 + dy * fm + ny * sm).toFixed(1));
    }
    d = 'M' + ptsm.join('L');
  }
  var fin = ['flecha', 'doble-flecha', 'curva-flecha', 'mano-flecha'].indexOf(t) >= 0;
  var ini = t === 'doble-flecha';
  var mk = '<marker id="' + id + '" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="' + (e.punta || 4) + '" markerHeight="' + (e.punta || 4) + '" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="' + c + '"/></marker>';
  return '<svg width="' + KANVA_W + '" height="' + KANVA_H + '" style="position:absolute;left:0;top:0;z-index:' + (e.detras ? 1 : z) + ';overflow:visible;' + (e.opacidad != null ? 'opacity:' + e.opacidad + ';' : '') + '"><defs>' + mk + '</defs><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + g + '" stroke-linecap="round" stroke-linejoin="round" ' + dash + ' ' + (fin ? 'marker-end="url(#' + id + ')"' : '') + ' ' + (ini ? 'marker-start="url(#' + id + ')"' : '') + '/></svg>';
}
function kanvaHtmlElemento(e, z, usa) {
  if (e.sticker) return kanvaHtmlSticker(e, z, usa);
  if (e.linea) return kanvaSvgLinea(e, z);
  if (e.forma) {
    var F = KANVA_FORMAS[e.forma];
    if (!F) return '';
    var vbp = (F.vb || '0 0 100 100').split(' ');
    var vw = Number(vbp[2]), vh = Number(vbp[3]);
    var w = e.w || e.tam || 220, h = e.h || (e.tam ? e.tam * vh / vw : w * vh / vw), c = kanvaCaja(e, w, h);
    var txt = '';
    if (e.texto) {
      var f = e.fuente || 'anton'; usa.add(f);
      txt = '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:12%;font-family:' + kanvaFamilia(f) + ';font-weight:800;font-size:' + (e.tamTexto || 40) + 'px;line-height:1.05;color:' + kanvaCol(e.colorTexto, '#fff') + '">' + kanvaEsc(e.texto) + '</div>';
    }
    return '<div style="' + kanvaEstiloComun(e, c, z) + '">' + kanvaSvgForma(e, w, h) + txt + '</div>';
  }
  if (e.icono) {
    var r = kanvaBuscaIcono(e.icono, e.estilo || 's');
    if (!r) return '';
    usa.add({s: 'fa_s', r: 'fa_r', b: 'fa_b'}[r[0]]);
    var tam = e.tam || 140, ci = kanvaCaja(e, tam, tam);
    var fondo = e.fondo ? 'background:' + kanvaCol(e.fondo) + ';border-radius:' + (e.fondoForma === 'cuadrado' ? '22%' : '50%') + ';' : '';
    var ti = e.fondo ? tam * 0.55 : tam;
    return '<div style="' + kanvaEstiloComun(e, ci, z) + 'display:flex;align-items:center;justify-content:center;' + fondo + '">' + kanvaGlifo(e.icono, r[0], ti, kanvaCol(e.color, KANVA_MARCA.marino)) + '</div>';
  }
  if (e.texto) {
    var ft = e.fuente || 'jakarta'; usa.add(ft);
    var wt = e.w || 600, ht = e.h || (e.tam || 56) * 1.4, ct = kanvaCaja(e, wt, ht);
    return '<div style="' + kanvaEstiloComun(e, ct, z) + 'font-family:' + kanvaFamilia(ft) + ';font-weight:' + (e.peso || 800) + ';font-size:' + (e.tam || 56) + 'px;line-height:1.1;color:' + kanvaCol(e.color, KANVA_MARCA.marino) + ';text-align:' + (e.alinear || 'left') + ';' + (e.fondo ? 'background:' + kanvaCol(e.fondo) + ';padding:10px 18px;border-radius:14px;' : '') + '">' + kanvaEsc(e.texto) + '</div>';
  }
  return '';
}
function kanvaHtmlPanoramico(pano, idx, total, usa) {
  var lista = Array.isArray(pano) ? pano : [pano];
  var Wt = KANVA_W * total;
  var svg = '';
  lista.forEach(function (p) {
    var c = kanvaCol(p.color, KANVA_MARCA.amarillo);
    var z = p.detras ? 1 : 40;
    if (p.tipo === 'flecha') {
      var y = p.y || 1180;
      var bordes = p.bordes || [];
      if (!bordes.length) for (var bi = 1; bi < total; bi++) bordes.push(bi);
      bordes.forEach(function (b) {
        var x = b * KANVA_W, id = 'ce' + (++kanvaUid), largo = p.largo || 300;
        svg += '<g style="z-index:' + z + '"><defs><marker id="' + id + '" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="' + c + '"/></marker></defs><path d="M' + (x - largo) + ' ' + y + 'L' + (x + largo) + ' ' + y + '" stroke="' + c + '" stroke-width="' + (p.grosor || 14) + '" stroke-linecap="round" marker-end="url(#' + id + ')"/></g>';
      });
    }
    if (p.tipo === 'circulo') {
      var yc = p.y || KANVA_H / 2, r = p.radio || 260, bc = p.bordes || [1];
      bc.forEach(function (b) {
        svg += '<circle cx="' + (b * KANVA_W) + '" cy="' + yc + '" r="' + r + '" fill="' + (p.relleno === 'contorno' ? 'none' : c) + '" stroke="' + c + '" stroke-width="' + (p.grosor || 0) + '" opacity="' + (p.opacidad != null ? p.opacidad : 1) + '"/>';
      });
    }
    if (p.tipo === 'hilo') {
      var yh = p.y || KANVA_H - 190, fg = kanvaCol(p.colorLinea, KANVA_MARCA.marino);
      svg += '<path d="M' + (KANVA_W / 2) + ' ' + yh + 'L' + ((total - 1) * KANVA_W + KANVA_W / 2) + ' ' + yh + '" stroke="' + fg + '" stroke-width="4" stroke-dasharray="16 14" opacity=".5"/>';
      usa.add('jakarta');
      for (var i = 0; i < total; i++) {
        svg += '<circle cx="' + (i * KANVA_W + KANVA_W / 2) + '" cy="' + yh + '" r="24" fill="' + c + '" stroke="' + fg + '" stroke-width="4"/><text x="' + (i * KANVA_W + KANVA_W / 2) + '" y="' + (yh + 8) + '" text-anchor="middle" font-family="CE Jakarta,sans-serif" font-weight="900" font-size="22" fill="#000">' + (i + 1) + '</text>';
      }
    }
    if (p.tipo === 'ola') {
      var yo = p.y || KANVA_H - 260, ao = p.amplitud || 40, no = total * 4, d = 'M0 ' + yo;
      for (var oi = 0; oi < no; oi++) {
        var x0 = oi * (Wt / no), x1 = x0 + Wt / no;
        d += 'Q' + (x0 + Wt / no / 2) + ' ' + (yo + (oi % 2 ? ao : -ao)) + ' ' + x1 + ' ' + yo;
      }
      svg += '<path d="' + d + 'V' + KANVA_H + 'H0Z" fill="' + c + '" opacity="' + (p.opacidad != null ? p.opacidad : 0.9) + '"/>';
    }
    if (p.tipo === 'cinta') {
      var yci = p.y || 1040, aci = p.alto || 90;
      svg += '<path d="M0 ' + yci + 'C' + (Wt * 0.25) + ' ' + (yci - 120) + ' ' + (Wt * 0.5) + ' ' + (yci + 120) + ' ' + (Wt * 0.75) + ' ' + (yci - 60) + 'S' + Wt + ' ' + (yci + 40) + ' ' + Wt + ' ' + yci + '" stroke="' + c + '" stroke-width="' + aci + '" fill="none" stroke-linecap="round" opacity="' + (p.opacidad != null ? p.opacidad : 0.85) + '"/>';
    }
  });
  var zSvg = lista.some(function (p) { return p.detras; }) ? 1 : 40;
  return svg ? '<svg width="' + Wt + '" height="' + KANVA_H + '" style="position:absolute;left:' + (-idx * KANVA_W) + 'px;top:0;z-index:' + zSvg + ';overflow:visible">' + svg + '</svg>' : '';
}

function kanvaConElementos(html, lam, idx, total, carrusel) {
  var els = (lam && lam.elementos) || [];
  var pano = carrusel && carrusel.panoramico && !lam.sinPanoramico ? carrusel.panoramico : null;
  if (!els.length && !pano) return html;
  var usa = new Set();
  var atras = [], frente = [];
  els.forEach(function (e, i) {
    var h = kanvaHtmlElemento(Object.assign({}, e, {detras: false}), i + 1, usa);
    if (e.detras) atras.push(h); else frente.push(h);
  });
  if (pano) {
    var lista = Array.isArray(pano) ? pano : [pano];
    var det = lista.filter(function (p) { return p.detras || (p.tipo === 'foto' && p.detras !== false); });
    var enc = lista.filter(function (p) { return det.indexOf(p) < 0; });
    if (det.length) atras.unshift(kanvaHtmlPanoramico(det.map(function (p) { return Object.assign({}, p, {detras: false}); }), idx, total, usa));
    if (enc.length) frente.unshift(kanvaHtmlPanoramico(enc.map(function (p) { return Object.assign({}, p, {detras: false}); }), idx, total, usa));
  }
  var faces = '';
  usa.forEach(function (k) { faces += kanvaFontFace(k); });
  var css = '<style>' + faces + '.ce-capa{position:fixed;left:0;top:0;width:' + KANVA_W + 'px;height:' + KANVA_H + 'px;pointer-events:none;overflow:hidden}</style>';
  var bloque = css + (atras.length ? '<div class="ce-capa" style="z-index:1">' + atras.join('') + '</div>' : '') + (frente.length ? '<div class="ce-capa" style="z-index:30">' + frente.join('') + '</div>' : '');
  var iBody = html.lastIndexOf('</body>');
  return iBody >= 0 ? html.slice(0, iBody) + bloque + html.slice(iBody) : html + bloque;
}

function kanvaEsLaminaOscura(data, l) {
  if (!l) return false;
  if (data && data.estilo === 'manuscrita') {
    var sop = l.soporte || data.soporte || '';
    return sop === 'pizarron' || sop === 'foto-pizarra-cafe' || sop === 'foto-letter-board';
  }
  if ((data && data.estilo === 'tipografico') || l.estilo === 'tipografico' || ['titular', 'indice', 'numerada', 'lista', 'versus', 'antesdespues', 'cifra', 'frase'].indexOf(l.tipo) >= 0) {
    var f = l.fondo;
    if (f === 'oscuro' || f === 'marino') return true;
    if (f === 'claro' || f === 'crema' || f === 'ambar') return false;
    return l.tipo === 'titular' || l.tipo === 'cifra';
  }
  return (l.tipo === 'portada' && l.fondo !== 'claro') || l.fondo === 'oscuro';
}

// ---------- Panel interactivo en el editor de carruseles ----------
function kanvaAgregarElemento(lam, obj) {
  if (!lam.elementos) lam.elementos = [];
  lam.elementos.push(obj);
  if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
  if (typeof carrEdPintarInspector === 'function') carrEdPintarInspector();
}

function kanvaNombreElemento(e) {
  if (e.icono) return 'Ícono · ' + e.icono + (e.estilo && e.estilo !== 's' ? ' (' + e.estilo + ')' : '');
  if (e.forma) return 'Forma · ' + e.forma;
  if (e.linea) return 'Línea · ' + e.linea;
  if (e.sticker) return 'Sticker · ' + e.sticker;
  if (e.texto) return 'Texto · ' + String(e.texto).slice(0, 22);
  if (e.imagen) return 'Imagen · ' + e.imagen;
  return 'Elemento';
}

function kanvaSelColor(val, onChange) {
  var sel = document.createElement('select');
  sel.style.cssText = 'font-size:12px;padding:3px 6px';
  var optDef = document.createElement('option');
  optDef.value = ''; optDef.textContent = 'Color por defecto';
  sel.appendChild(optDef);
  KANVA_MARCA_LISTA.forEach(function (o) {
    var op = document.createElement('option');
    op.value = o[0]; op.textContent = o[1];
    sel.appendChild(op);
  });
  if (val && !KANVA_MARCA[val]) {
    var opC = document.createElement('option');
    opC.value = val; opC.textContent = val;
    sel.appendChild(opC);
  }
  sel.value = val || '';
  sel.addEventListener('change', function (ev) {
    onChange(ev.target.value || undefined);
    if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
  });
  return sel;
}

function kanvaPintarPanel(box, data, idx) {
  kanvaInyectarFAHost();
  var l = (data.laminas || [])[idx];
  if (!l) return;

  var info = document.createElement('p');
  info.className = 'small';
  info.style.cssText = 'margin:0;color:var(--muted)';
  info.textContent = 'Agrega íconos (2.020), formas (45), líneas (11), stickers (20), texto libre o recursos panorámicos sobre cualquier familia.';
  box.appendChild(info);

  // Sub-pestañas de biblioteca
  var tabs = document.createElement('div');
  tabs.className = 'row';
  tabs.style.cssText = 'gap:4px;flex-wrap:wrap';
  [
    ['iconos', 'Íconos'],
    ['formas', 'Formas'],
    ['lineas', 'Líneas'],
    ['stickers', 'Stickers'],
    ['texto', 'Texto'],
    ['panoramico', 'Panorámico'],
  ].forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn sm' + (kanvaSubTab === t[0] ? ' primary' : '');
    b.textContent = t[1];
    b.addEventListener('click', function () {
      kanvaSubTab = t[0];
      if (typeof carrEdPintarInspector === 'function') carrEdPintarInspector();
    });
    tabs.appendChild(b);
  });
  box.appendChild(tabs);

  var lib = document.createElement('div');
  lib.style.cssText = 'border:1px solid var(--line,#e2e8f0);border-radius:10px;padding:8px;background:rgba(0,0,0,.02);display:flex;flex-direction:column;gap:8px';
  box.appendChild(lib);

  if (kanvaSubTab === 'iconos') {
    var rowSearch = document.createElement('div');
    rowSearch.className = 'row';
    rowSearch.style.cssText = 'gap:6px';
    var inp = document.createElement('input');
    inp.type = 'text';
    inp.placeholder = 'Buscar ícono en inglés (piggy, invoice, whatsapp…)';
    inp.value = kanvaIcoQuery;
    inp.style.flex = '1';
    var selEst = document.createElement('select');
    [['todos', 'Todos'], ['s', 'Sólidos'], ['r', 'Contorno'], ['b', 'Marcas']].forEach(function (o) {
      var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; selEst.appendChild(op);
    });
    selEst.value = kanvaIcoEst;
    rowSearch.append(inp, selEst);
    lib.appendChild(rowSearch);

    var gridIco = document.createElement('div');
    gridIco.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:5px;max-height:190px;overflow-y:auto';
    lib.appendChild(gridIco);

    function pintarGridIco() {
      gridIco.innerHTML = '';
      var q = kanvaIcoQuery.trim().toLowerCase();
      var I = window.FA_ICONOS || {s: {}, r: {}, b: {}};
      var res = [];
      if (!q && kanvaIcoEst === 'todos') {
        KANVA_DESTACADOS_ICONOS.forEach(function (p) {
          if (I[p[1]] && I[p[1]][p[0]]) res.push([p[0], p[1], I[p[1]][p[0]]]);
        });
      } else {
        var ests = kanvaIcoEst === 'todos' ? ['s', 'r', 'b'] : [kanvaIcoEst];
        for (var ei = 0; ei < ests.length && res.length < 48; ei++) {
          var ek = ests[ei], mapa = I[ek] || {};
          var keys = Object.keys(mapa);
          for (var ki = 0; ki < keys.length && res.length < 48; ki++) {
            if (!q || keys[ki].indexOf(q) >= 0) res.push([keys[ki], ek, mapa[keys[ki]]]);
          }
        }
      }
      if (!res.length) {
        var vac = document.createElement('div');
        vac.className = 'small';
        vac.style.cssText = 'grid-column:1/-1;color:var(--muted);padding:8px';
        vac.textContent = 'Sin coincidencias. Prueba en inglés (ej: check, chart, money, phone).';
        gridIco.appendChild(vac);
        return;
      }
      res.forEach(function (item) {
        var name = item[0], est = item[1], hex = item[2];
        var fam = {s: 'FA6S', r: 'FA6R', b: 'FA6B'}[est];
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn sm';
        b.title = name + ' (' + est + ')';
        b.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 4px;min-height:54px;overflow:hidden';
        b.innerHTML = '<span style="font-family:\'' + fam + '\';font-weight:' + (est === 's' ? 900 : 400) + ';font-size:20px;line-height:1">&#x' + hex + ';</span>' +
          '<span style="font-size:10px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + kanvaEsc(name) + '</span>';
        b.addEventListener('click', function () {
          var colDef = kanvaEsLaminaOscura(data, l) ? 'amarillo' : 'marino';
          kanvaAgregarElemento(l, {icono: name, estilo: est, pos: 'abajo-der', tam: 140, color: colDef});
        });
        gridIco.appendChild(b);
      });
    }
    inp.addEventListener('input', function (ev) { kanvaIcoQuery = ev.target.value; pintarGridIco(); });
    selEst.addEventListener('change', function (ev) { kanvaIcoEst = ev.target.value; pintarGridIco(); });
    pintarGridIco();
  } else if (kanvaSubTab === 'formas') {
    var gridF = document.createElement('div');
    gridF.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:5px;max-height:210px;overflow-y:auto';
    Object.keys(KANVA_FORMAS).forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn sm';
      b.title = k;
      b.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 4px;min-height:54px;overflow:hidden';
      b.innerHTML = '<div style="width:26px;height:26px;display:flex;align-items:center;justify-content:center">' + kanvaSvgForma({forma: k, color: '#F8B028'}, 24, 24) + '</div>' +
        '<span style="font-size:10px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + kanvaEsc(k) + '</span>';
      b.addEventListener('click', function () {
        kanvaAgregarElemento(l, {forma: k, pos: 'centro', w: 240, color: 'amarillo'});
      });
      gridF.appendChild(b);
    });
    lib.appendChild(gridF);
  } else if (kanvaSubTab === 'lineas') {
    var gridL = document.createElement('div');
    gridL.style.cssText = 'display:grid;grid-template-columns:repeat(2,1fr);gap:5px';
    KANVA_LINEAS.forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn sm';
      b.textContent = '+ ' + k;
      b.addEventListener('click', function () {
        kanvaAgregarElemento(l, {linea: k, desde: [180, 960], hasta: [900, 960], color: 'naranja', grosor: 8});
      });
      gridL.appendChild(b);
    });
    lib.appendChild(gridL);
  } else if (kanvaSubTab === 'stickers') {
    var gridS = document.createElement('div');
    gridS.style.cssText = 'display:grid;grid-template-columns:repeat(2,1fr);gap:5px;max-height:210px;overflow-y:auto';
    Object.keys(KANVA_STICKERS).forEach(function (k) {
      var S = KANVA_STICKERS[k];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn sm';
      b.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 8px;text-align:left';
      b.innerHTML = '<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:' + (S.bg || '#DC2626') + ';flex-shrink:0"></span>' +
        '<span style="flex:1;font-weight:700;font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + kanvaEsc(S.f === 'calendario' ? S.sup + ' ' + S.t : S.t) + '</span>';
      b.addEventListener('click', function () {
        kanvaAgregarElemento(l, {sticker: k, pos: 'arriba-der'});
      });
      gridS.appendChild(b);
    });
    lib.appendChild(gridS);
  } else if (kanvaSubTab === 'texto') {
    var btnTxt = document.createElement('button');
    btnTxt.type = 'button';
    btnTxt.className = 'btn primary';
    btnTxt.textContent = '+ Agregar texto libre en la lámina';
    btnTxt.addEventListener('click', function () {
      kanvaAgregarElemento(l, {texto: '¡Guárdalo!', fuente: 'marker', pos: 'abajo', tam: 60, color: 'marino', rot: -3});
    });
    lib.appendChild(btnTxt);
  } else if (kanvaSubTab === 'panoramico') {
    var gridP = document.createElement('div');
    gridP.style.cssText = 'display:grid;grid-template-columns:repeat(2,1fr);gap:5px';
    KANVA_PANORAMICOS.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn sm';
      b.textContent = '+ ' + p.nombre;
      b.addEventListener('click', function () {
        if (!Array.isArray(data.panoramico)) data.panoramico = data.panoramico ? [data.panoramico] : [];
        data.panoramico.push(JSON.parse(JSON.stringify(p.def)));
        if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
        if (typeof carrEdPintarInspector === 'function') carrEdPintarInspector();
      });
      gridP.appendChild(b);
    });
    lib.appendChild(gridP);

    var labSin = document.createElement('label');
    labSin.className = 'note voz-toggle';
    var chkSin = document.createElement('input');
    chkSin.type = 'checkbox';
    chkSin.checked = !!l.sinPanoramico;
    chkSin.addEventListener('change', function (ev) {
      l.sinPanoramico = ev.target.checked || undefined;
      if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
    });
    labSin.append(chkSin, ' Excluir esta lámina del panorámico');
    lib.appendChild(labSin);

    var panos = Array.isArray(data.panoramico) ? data.panoramico : (data.panoramico ? [data.panoramico] : []);
    if (panos.length) {
      var titP = document.createElement('div');
      titP.className = 'small';
      titP.style.fontWeight = '700';
      titP.textContent = 'Panorámicos activos en el carrusel (' + panos.length + ')';
      lib.appendChild(titP);
      panos.forEach(function (p, pi) {
        var card = document.createElement('div');
        card.style.cssText = 'border:1px solid var(--line,#cbd5e1);border-radius:8px;padding:6px;display:flex;flex-direction:column;gap:5px;background:#fff';
        var head = document.createElement('div');
        head.className = 'row';
        head.style.cssText = 'justify-content:space-between;align-items:center';
        var sp = document.createElement('strong');
        sp.style.fontSize = '12px';
        sp.textContent = (pi + 1) + '. ' + p.tipo;
        var del = document.createElement('button');
        del.type = 'button'; del.className = 'btn sm ghost'; del.textContent = '✕';
        del.addEventListener('click', function () {
          panos.splice(pi, 1);
          data.panoramico = panos.length ? panos : undefined;
          if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
          if (typeof carrEdPintarInspector === 'function') carrEdPintarInspector();
        });
        head.append(sp, del);
        card.appendChild(head);

        var rowC = document.createElement('div');
        rowC.className = 'row';
        rowC.style.cssText = 'gap:6px;align-items:center;flex-wrap:wrap';
        rowC.appendChild(kanvaSelColor(p.color, function (v) { p.color = v; }));
        var inY = document.createElement('input');
        inY.type = 'number'; inY.placeholder = 'Y'; inY.value = p.y != null ? p.y : '';
        inY.style.width = '74px';
        inY.addEventListener('input', function (ev) {
          p.y = ev.target.value ? Number(ev.target.value) : undefined;
          if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
        });
        rowC.appendChild(inY);
        var labDet = document.createElement('label');
        labDet.style.cssText = 'font-size:11px;display:inline-flex;align-items:center;gap:4px';
        var chkDet = document.createElement('input');
        chkDet.type = 'checkbox'; chkDet.checked = !!p.detras;
        chkDet.addEventListener('change', function (ev) {
          p.detras = ev.target.checked || undefined;
          if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
        });
        labDet.append(chkDet, 'Detrás');
        rowC.appendChild(labDet);
        card.appendChild(rowC);
        lib.appendChild(card);
      });
    }
  }

  // Lista de elementos activos en la lámina actual
  var els = l.elementos || [];
  var titE = document.createElement('div');
  titE.className = 'small';
  titE.style.cssText = 'font-weight:700;margin-top:4px';
  titE.textContent = 'Elementos en esta lámina (' + els.length + ')';
  box.appendChild(titE);

  if (!els.length) {
    var empty = document.createElement('div');
    empty.className = 'small';
    empty.style.color = 'var(--muted)';
    empty.textContent = 'Sin elementos libres en esta lámina todavía. Elige uno arriba para insertarlo.';
    box.appendChild(empty);
    return;
  }

  els.forEach(function (el, ei) {
    var card = document.createElement('div');
    card.style.cssText = 'border:1px solid var(--line,#cbd5e1);border-radius:8px;padding:7px;display:flex;flex-direction:column;gap:6px;background:#fff';

    var head = document.createElement('div');
    head.className = 'row';
    head.style.cssText = 'justify-content:space-between;align-items:center;gap:4px';
    var nom = document.createElement('strong');
    nom.style.cssText = 'font-size:12px;flex:1';
    nom.textContent = (ei + 1) + '. ' + kanvaNombreElemento(el);
    var bDel = document.createElement('button');
    bDel.type = 'button'; bDel.className = 'btn sm ghost'; bDel.textContent = '✕';
    bDel.addEventListener('click', function () {
      els.splice(ei, 1);
      if (!els.length) delete l.elementos;
      if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
      if (typeof carrEdPintarInspector === 'function') carrEdPintarInspector();
    });
    head.append(nom, bDel);
    card.appendChild(head);

    if (el.linea) {
      var rLin = document.createElement('div');
      rLin.className = 'row';
      rLin.style.cssText = 'gap:5px;flex-wrap:wrap;align-items:center';
      el.desde = el.desde || [180, 960];
      el.hasta = el.hasta || [900, 960];
      [['x1', el.desde, 0], ['y1', el.desde, 1], ['x2', el.hasta, 0], ['y2', el.hasta, 1]].forEach(function (pt) {
        var inpP = document.createElement('input');
        inpP.type = 'number'; inpP.title = pt[0]; inpP.value = pt[1][pt[2]];
        inpP.style.width = '64px';
        inpP.addEventListener('input', function (ev) {
          pt[1][pt[2]] = Number(ev.target.value) || 0;
          if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
        });
        rLin.appendChild(inpP);
      });
      rLin.appendChild(kanvaSelColor(el.color, function (v) { el.color = v; }));
      card.appendChild(rLin);
    } else {
      // Posición + tamaño + color
      var r1 = document.createElement('div');
      r1.className = 'row';
      r1.style.cssText = 'gap:5px;flex-wrap:wrap;align-items:center';
      var selPos = document.createElement('select');
      selPos.style.cssText = 'font-size:12px;padding:3px 6px';
      KANVA_POS_LISTA.forEach(function (o) {
        var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; selPos.appendChild(op);
      });
      selPos.value = el.pos && KANVA_POS_MAP[el.pos] ? el.pos : 'custom';
      selPos.addEventListener('change', function (ev) {
        if (ev.target.value === 'custom') {
          delete el.pos;
          if (el.x == null) el.x = 120;
          if (el.y == null) el.y = 220;
        } else {
          el.pos = ev.target.value;
          delete el.x; delete el.y;
        }
        if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
        if (typeof carrEdPintarInspector === 'function') carrEdPintarInspector();
      });
      r1.appendChild(selPos);

      if (!el.pos) {
        ['x', 'y'].forEach(function (ax) {
          var iAx = document.createElement('input');
          iAx.type = 'number'; iAx.placeholder = ax.toUpperCase(); iAx.value = el[ax] != null ? el[ax] : 0;
          iAx.style.width = '64px';
          iAx.addEventListener('input', function (ev) {
            el[ax] = Number(ev.target.value) || 0;
            if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
          });
          r1.appendChild(iAx);
        });
      }

      var keyTam = el.forma ? 'w' : 'tam';
      var iTam = document.createElement('input');
      iTam.type = 'number'; iTam.title = el.sticker ? 'Escala % (100 = normal)' : 'Tamaño (px)';
      iTam.placeholder = el.sticker ? '100%' : 'Tam';
      iTam.value = el[keyTam] != null ? el[keyTam] : (el.sticker ? 100 : el.forma ? 240 : 140);
      iTam.style.width = '68px';
      iTam.addEventListener('input', function (ev) {
        el[keyTam] = ev.target.value ? Number(ev.target.value) : undefined;
        if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
      });
      r1.appendChild(iTam);
      r1.appendChild(kanvaSelColor(el.color, function (v) { el.color = v; }));
      card.appendChild(r1);
    }

    // Campos específicos de texto/sticker/forma
    if (el.sticker || el.texto !== undefined || el.forma) {
      var r2 = document.createElement('div');
      r2.className = 'row';
      r2.style.cssText = 'gap:5px;flex-wrap:wrap;align-items:center';
      if (el.sticker || el.texto !== undefined || el.forma) {
        var iTxt = document.createElement('input');
        iTxt.type = 'text';
        iTxt.placeholder = el.sticker ? 'Texto del sticker (opcional)' : el.forma ? 'Texto dentro de la forma (opcional)' : 'Texto';
        iTxt.value = el.texto || '';
        iTxt.style.flex = '1';
        iTxt.addEventListener('input', function (ev) {
          el.texto = ev.target.value || undefined;
          if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
        });
        r2.appendChild(iTxt);
      }
      if (el.forma) {
        var selRell = document.createElement('select');
        selRell.style.cssText = 'font-size:12px;padding:3px 6px';
        [['solido', 'Sólido'], ['contorno', 'Contorno'], ['degradado', 'Degradado'], ['puntos', 'Puntos'], ['rayas', 'Rayas']].forEach(function (o) {
          var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; selRell.appendChild(op);
        });
        selRell.value = el.relleno || 'solido';
        selRell.addEventListener('change', function (ev) {
          el.relleno = ev.target.value === 'solido' ? undefined : ev.target.value;
          if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
        });
        r2.appendChild(selRell);
      }
      if (!el.sticker && !el.forma && el.texto !== undefined) {
        var selFnt = document.createElement('select');
        selFnt.style.cssText = 'font-size:12px;padding:3px 6px';
        KANVA_FUENTES_LISTA.forEach(function (o) {
          var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; selFnt.appendChild(op);
        });
        selFnt.value = el.fuente || 'jakarta';
        selFnt.addEventListener('change', function (ev) {
          el.fuente = ev.target.value;
          if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
        });
        r2.appendChild(selFnt);
      }
      card.appendChild(r2);
    }

    // Rotación, opacidad y detrás
    var r3 = document.createElement('div');
    r3.className = 'row';
    r3.style.cssText = 'gap:6px;flex-wrap:wrap;align-items:center;font-size:11px';
    var iRot = document.createElement('input');
    iRot.type = 'number'; iRot.placeholder = 'Rot°'; iRot.title = 'Rotación en grados';
    iRot.value = el.rot != null ? el.rot : '';
    iRot.style.width = '58px';
    iRot.addEventListener('input', function (ev) {
      el.rot = ev.target.value !== '' ? Number(ev.target.value) : undefined;
      if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
    });
    var iOp = document.createElement('input');
    iOp.type = 'number'; iOp.step = '0.05'; iOp.min = '0.05'; iOp.max = '1'; iOp.placeholder = 'Opac.'; iOp.title = 'Opacidad (0.05 a 1)';
    iOp.value = el.opacidad != null ? el.opacidad : '';
    iOp.style.width = '60px';
    iOp.addEventListener('input', function (ev) {
      el.opacidad = ev.target.value !== '' ? Number(ev.target.value) : undefined;
      if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
    });
    var lDet = document.createElement('label');
    lDet.style.cssText = 'display:inline-flex;align-items:center;gap:4px';
    var cDet = document.createElement('input');
    cDet.type = 'checkbox'; cDet.checked = !!el.detras;
    cDet.addEventListener('change', function (ev) {
      el.detras = ev.target.checked || undefined;
      if (typeof carrEdPintarPreview === 'function') carrEdPintarPreview();
    });
    lDet.append(cDet, 'Detrás');
    r3.append(iRot, iOp, lDet);
    card.appendChild(r3);

    box.appendChild(card);
  });
}
