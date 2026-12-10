// Elementos libres al estilo Canva/KANVA para TODAS las familias de carrusel (clásica, tipográfica y manuscrita).
// Se agregan sobre la lámina con el campo "elementos" (lista) y, a nivel de carrusel, con "panoramico".
//
// Tipos de elemento (cada objeto de "elementos" usa una sola clave principal):
//   {"icono": "piggy-bank", "estilo": "s"|"r"|"b"}       → 2.020 íconos Font Awesome 6.4 (1.390 sólidos, 163 contorno, 467 marcas)
//   {"forma": "estrella", "color": "#F8B028"}             → 40 formas (ver FORMAS); relleno: solido|contorno|degradado|puntos|rayas
//   {"linea": "flecha", "desde": [x,y], "hasta": [x,y]}   → 11 líneas (ver LINEAS)
//   {"sticker": "ojo"}                                   → 20 stickers contables (ver STICKERS); "texto" los personaliza
//   {"texto": "¡Ojo!", "fuente": "marker"}              → texto libre (anton, jakarta, caveat, marker, kalam, courier, playfair)
//   {"imagen": "public/marca/logo.png"}                  → imagen del repositorio (nunca fotos personales)
// Posición: "x","y" (esquina superior izquierda, px sobre 1080×1350) o "pos": arriba-izq|arriba|arriba-der|izq|centro|der|abajo-izq|abajo|abajo-der.
// Comunes: "w","h" o "tam", "rot" (grados), "opacidad" (0–1), "detras": true (bajo el contenido), "sombra": true.
//
// Panorámico (a nivel de carrusel, cruza de una lámina a la siguiente para invitar a deslizar):
//   "panoramico": [{"tipo": "flecha"|"circulo"|"hilo"|"foto"|"ola"|"cinta", ...}]

import fs from 'node:fs';
import path from 'node:path';

const W = 1080, H = 1350;
const MARCA = {amarillo: '#F8B028', marino: '#1E2A44', naranja: '#d9480f', verde: '#16A34A', rojo: '#DC2626', crema: '#FEF0C7', blanco: '#FFFFFF', negro: '#000000'};
const col = (c, def) => MARCA[c] || c || def;
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const b64 = (rel) => {
  const p = path.resolve(rel);
  return fs.existsSync(p) ? fs.readFileSync(p).toString('base64') : null;
};
const FUENTES = {
  fa_s: ['FA6S', 'public/marca/fuentes/FA6-solid.woff2', 900],
  fa_r: ['FA6R', 'public/marca/fuentes/FA6-regular.woff2', 400],
  fa_b: ['FA6B', 'public/marca/fuentes/FA6-brands.woff2', 400],
  anton: ['CE Anton', 'public/marca/fuentes/Anton-latin.woff2', 400],
  jakarta: ['CE Jakarta', 'public/marca/fuentes/PlusJakarta-latin.woff2', '200 900'],
  caveat: ['CE Caveat', 'public/marca/fuentes/Caveat-latin.woff2', '400 700'],
  marker: ['CE Marker', 'public/marca/fuentes/PermanentMarker-latin.woff2', 400],
  kalam: ['CE Kalam', 'public/marca/fuentes/Kalam700-latin.woff2', 700],
  courier: ['CE Courier', 'public/marca/fuentes/CourierPrime700-latin.woff2', 700],
  playfair: ['CE Playfair', 'public/marca/fuentes/Playfair-latin.woff2', '400 900'],
};
const cacheFuente = {};
const fontFace = (k) => {
  const [fam, rel, w] = FUENTES[k];
  if (!(k in cacheFuente)) cacheFuente[k] = b64(rel);
  return cacheFuente[k] ? `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${cacheFuente[k]}) format('woff2')}` : '';
};
const familia = (k) => `'${(FUENTES[k] || FUENTES.jakarta)[0]}'`;

let ICONOS = null;
const iconos = () => {
  if (!ICONOS) {
    try { ICONOS = JSON.parse(fs.readFileSync(path.resolve('generador/fa-iconos.json'), 'utf8')); } catch { ICONOS = {s: {}, r: {}, b: {}}; }
  }
  return ICONOS;
};
// Devuelve [estilo, código] buscando el ícono en el estilo pedido y, si no está, en los demás.
const buscaIcono = (n, est = 's') => {
  const I = iconos();
  for (const e of [est, 's', 'r', 'b']) if (I[e] && I[e][n]) return [e, I[e][n]];
  return null;
};
export const totalIconos = () => {
  const I = iconos();
  return Object.fromEntries(Object.entries(I).map(([k, v]) => [k, {nombres: Object.keys(v).length, dibujos: new Set(Object.values(v)).size}]));
};

// ===== 40 formas (SVG). vb = viewBox; d = path; o el dibujo especial =====
const poli = (n, rOut, rIn = null, rot = -90) => {
  const pts = [];
  const tot = rIn ? n * 2 : n;
  for (let i = 0; i < tot; i++) {
    const r = rIn && i % 2 ? rIn : rOut;
    const a = ((rot + (360 / tot) * i) * Math.PI) / 180;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join(' L')} Z`;
};
export const FORMAS = {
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
  pentagono: {d: poli(5, 50)},
  hexagono: {d: poli(6, 50, null, 0)},
  octagono: {d: poli(8, 50, null, -67.5)},
  estrella: {d: poli(5, 50, 20)},
  'estrella-4': {d: poli(4, 50, 14)},
  'estrella-6': {d: poli(6, 50, 28)},
  sello: {d: poli(16, 50, 42)},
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

// ===== 11 líneas =====
export const LINEAS = ['recta', 'punteada', 'puntos', 'flecha', 'doble-flecha', 'curva', 'curva-flecha', 'zigzag', 'ondas', 'mano', 'mano-flecha'];

// ===== 20 stickers contables (los 9 de KANVA + 11 nuevos) =====
export const STICKERS = {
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

const POS = {
  'arriba-izq': [70, 150], arriba: [null, 150], 'arriba-der': [-70, 150],
  izq: [70, null], centro: [null, null], der: [-70, null],
  'abajo-izq': [70, -140], abajo: [null, -140], 'abajo-der': [-70, -140],
};
// Caja final {x,y,w,h} a partir de x/y o pos.
const caja = (e, w, h) => {
  let x = e.x, y = e.y;
  if (e.pos && POS[e.pos]) {
    const [px, py] = POS[e.pos];
    x = px == null ? (W - w) / 2 : px < 0 ? W + px - w : px;
    y = py == null ? (H - h) / 2 : py < 0 ? H + py - h : py;
  }
  return {x: x ?? (W - w) / 2, y: y ?? (H - h) / 2, w, h};
};
const estiloComun = (e, c, z) => `position:absolute;left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px;z-index:${e.detras ? 1 : z};${e.rot ? `transform:rotate(${e.rot}deg);` : ''}${e.opacidad != null ? `opacity:${e.opacidad};` : ''}${e.sombra ? 'filter:drop-shadow(0 10px 18px rgba(0,0,0,.28));' : ''}`;

let uid = 0;
function svgForma(e, w, h) {
  const F = FORMAS[e.forma];
  if (!F) return '';
  const vb = F.vb || '0 0 100 100';
  const c1 = col(e.color, MARCA.amarillo), c2 = col(e.color2, MARCA.naranja);
  const estilo = F.trazo ? 'contorno' : (e.relleno || 'solido');
  const id = `ce${++uid}`;
  let defs = '', fill = c1;
  if (estilo === 'degradado') { defs = `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`; fill = `url(#${id})`; }
  if (estilo === 'puntos') { defs = `<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="${c1}"/><circle cx="4" cy="4" r="1.6" fill="${c2}"/></pattern>`; fill = `url(#${id})`; }
  if (estilo === 'rayas') { defs = `<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="${c1}"/><rect width="3" height="8" fill="${c2}"/></pattern>`; fill = `url(#${id})`; }
  const g = e.grosor || (F.trazo ? 6 : 4);
  const attrs = estilo === 'contorno'
    ? `fill="none" stroke="${col(e.borde, c1)}" stroke-width="${g}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" ${F.guion ? `stroke-dasharray="${F.guion}"` : ''}`
    : `fill="${fill}" ${F.evenodd ? 'fill-rule="evenodd"' : ''} ${e.borde ? `stroke="${col(e.borde)}" stroke-width="${g}" vector-effect="non-scaling-stroke"` : ''}`;
  const par = e.estirar ? 'none' : 'xMidYMid meet';
  return `<svg viewBox="${vb}" width="${w}" height="${h}" preserveAspectRatio="${par}" style="overflow:visible;display:block"><defs>${defs}</defs><path d="${F.d}" ${attrs}/></svg>`;
}

const glifo = (n, est, tam, color) => {
  const r = buscaIcono(n, est);
  if (!r) return '';
  const fam = {s: 'FA6S', r: 'FA6R', b: 'FA6B'}[r[0]];
  return `<span style="font-family:'${fam}';font-weight:${r[0] === 's' ? 900 : 400};font-size:${tam}px;line-height:1;color:${color};display:inline-block">&#x${r[1]};</span>`;
};

function htmlSticker(e, z, usa) {
  const S = STICKERS[e.sticker] || {t: 'TEXTO', bg: MARCA.marino, fg: '#fff'};
  const t = esc(e.texto || S.t), bg = col(e.color, S.bg), fg = col(e.colorTexto, S.fg);
  const k = e.tam ? e.tam / 100 : 1;
  usa.add('anton'); usa.add('fa_s');
  const rot = e.rot ?? S.rot ?? 0;
  if (S.f === 'calendario') {
    const w = 230 * k, h = 250 * k, c = caja(e, w, h);
    return `<div style="${estiloComun({...e, rot}, c, z)}"><div style="width:100%;height:100%;background:#fff;border:${5 * k}px solid #1E2A44;border-radius:${24 * k}px;overflow:hidden;box-shadow:0 14px 28px rgba(0,0,0,.25);display:flex;flex-direction:column">
      <div style="background:#DC2626;color:#fff;font-family:${familia('anton')};font-size:${34 * k}px;letter-spacing:${3 * k}px;text-align:center;padding:${8 * k}px 0">${esc(e.sup || S.sup)}</div>
      <div style="flex:1;display:flex;align-items:center;justify-content:center;font-family:${familia('anton')};font-size:${120 * k}px;color:#1E2A44;line-height:1">${t}</div></div></div>`;
  }
  if (S.f === 'sello') {
    const d = 260 * k, c = caja(e, d, d);
    return `<div style="${estiloComun({...e, rot}, c, z)}"><div style="position:relative;width:100%;height:100%">${svgForma({forma: 'sello', color: bg}, d, d)}
      <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:${fg};font-family:${familia('anton')};font-size:${(t.length > 6 ? 44 : 64) * k}px;letter-spacing:${2 * k}px;text-align:center;line-height:1;padding:${40 * k}px">${S.i && !e.sinIcono ? `<div style="margin-bottom:${8 * k}px">${glifo(S.i, 's', 40 * k, fg)}</div>` : ''}${t}</div></div></div>`;
  }
  if (S.f === 'caja') {
    const w = Math.max(220, t.length * 30 + 80) * k, h = 92 * k, c = caja(e, w, h);
    return `<div style="${estiloComun({...e, rot}, c, z)}width:max-content;"><div style="width:max-content;min-width:100%;height:100%;padding:0 ${30 * k}px;background:${bg};color:${fg};border-radius:${12 * k}px;display:flex;align-items:center;justify-content:center;font-family:${familia('anton')};font-size:${44 * k}px;letter-spacing:${4 * k}px;box-shadow:0 10px 22px rgba(0,0,0,.22)">${t}</div></div>`;
  }
  const w = (t.length * 25 + (S.i ? 130 : 80)) * k, h = 84 * k, c = caja(e, w, h);
  return `<div style="${estiloComun({...e, rot}, c, z)}width:max-content;"><div style="width:max-content;height:100%;padding:0 ${36 * k}px;background:${bg};color:${fg};border-radius:${42 * k}px;display:flex;align-items:center;justify-content:center;gap:${14 * k}px;font-family:${familia('anton')};font-size:${36 * k}px;letter-spacing:${3 * k}px;white-space:nowrap;${S.sombra || e.sombra ? 'box-shadow:0 10px 22px rgba(0,0,0,.28);' : ''}">${S.i ? glifo(S.i, 's', 34 * k, fg) : ''}<span>${t}</span></div></div>`;
}

function svgLinea(e, z) {
  const [x1, y1] = e.desde || [200, 700], [x2, y2] = e.hasta || [880, 700];
  const c = col(e.color, MARCA.naranja), g = e.grosor || 8, t = e.linea;
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  const id = `ce${++uid}`;
  let d = `M${x1} ${y1}L${x2} ${y2}`, dash = '';
  if (t === 'punteada') dash = `stroke-dasharray="${g * 3} ${g * 2.2}"`;
  if (t === 'puntos') dash = `stroke-dasharray="0.1 ${g * 2.4}"`;
  if (t === 'curva' || t === 'curva-flecha') {
    const k = (e.curvatura ?? 0.3) * L, cx = (x1 + x2) / 2 + nx * k, cy = (y1 + y2) / 2 + ny * k;
    d = `M${x1} ${y1}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`;
  }
  if (t === 'zigzag' || t === 'ondas') {
    const n = Math.max(4, Math.round(L / (e.paso || 50))), a = e.amplitud || 18, pts = [];
    for (let i = 0; i <= n; i++) {
      const f = i / n, s = i === 0 || i === n ? 0 : (i % 2 ? 1 : -1) * a;
      pts.push([x1 + dx * f + nx * s, y1 + dy * f + ny * s]);
    }
    d = t === 'zigzag'
      ? `M${pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}`
      : `M${x1} ${y1}` + pts.slice(1).map((p, i) => { const q = pts[i]; return `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${((q[0] + p[0]) / 2).toFixed(1)} ${((q[1] + p[1]) / 2).toFixed(1)}`; }).join('') + `L${x2} ${y2}`;
  }
  if (t === 'mano' || t === 'mano-flecha') {
    const n = Math.max(6, Math.round(L / 40)), pts = [];
    for (let i = 0; i <= n; i++) { const f = i / n, s = i === 0 || i === n ? 0 : Math.sin(i * 2.3) * 5; pts.push(`${(x1 + dx * f + nx * s).toFixed(1)} ${(y1 + dy * f + ny * s).toFixed(1)}`); }
    d = `M${pts.join('L')}`;
  }
  const fin = ['flecha', 'doble-flecha', 'curva-flecha', 'mano-flecha'].includes(t), ini = t === 'doble-flecha';
  const mk = `<marker id="${id}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="${e.punta || 4}" markerHeight="${e.punta || 4}" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="${c}"/></marker>`;
  return `<svg width="${W}" height="${H}" style="position:absolute;left:0;top:0;z-index:${e.detras ? 1 : z};overflow:visible;${e.opacidad != null ? `opacity:${e.opacidad};` : ''}"><defs>${mk}</defs><path d="${d}" fill="none" stroke="${c}" stroke-width="${g}" stroke-linecap="round" stroke-linejoin="round" ${dash} ${fin ? `marker-end="url(#${id})"` : ''} ${ini ? `marker-start="url(#${id})"` : ''}/></svg>`;
}

function htmlElemento(e, z, usa) {
  if (e.sticker) return htmlSticker(e, z, usa);
  if (e.linea) return svgLinea(e, z);
  if (e.forma) {
    const F = FORMAS[e.forma];
    if (!F) return '';
    const [vw, vh] = (F.vb || '0 0 100 100').split(' ').slice(2).map(Number);
    const w = e.w || e.tam || 220, h = e.h || (e.tam ? e.tam * vh / vw : w * vh / vw), c = caja(e, w, h);
    let txt = '';
    if (e.texto) {
      const f = e.fuente || 'anton'; usa.add(f);
      txt = `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:12%;font-family:${familia(f)};font-weight:800;font-size:${e.tamTexto || 40}px;line-height:1.05;color:${col(e.colorTexto, '#fff')}">${esc(e.texto)}</div>`;
    }
    return `<div style="${estiloComun(e, c, z)}">${svgForma(e, w, h)}${txt}</div>`;
  }
  if (e.icono) {
    const r = buscaIcono(e.icono, e.estilo || 's');
    if (!r) return '';
    usa.add({s: 'fa_s', r: 'fa_r', b: 'fa_b'}[r[0]]);
    const tam = e.tam || 140, c = caja(e, tam, tam);
    const fondo = e.fondo ? `background:${col(e.fondo)};border-radius:${e.fondoForma === 'cuadrado' ? '22%' : '50%'};` : '';
    const ti = e.fondo ? tam * 0.55 : tam;
    return `<div style="${estiloComun(e, c, z)}display:flex;align-items:center;justify-content:center;${fondo}">${glifo(e.icono, r[0], ti, col(e.color, MARCA.marino))}</div>`;
  }
  if (e.texto) {
    const f = e.fuente || 'jakarta'; usa.add(f);
    const w = e.w || 600, h = e.h || (e.tam || 56) * 1.4, c = caja(e, w, h);
    return `<div style="${estiloComun(e, c, z)}font-family:${familia(f)};font-weight:${e.peso || 800};font-size:${e.tam || 56}px;line-height:1.1;color:${col(e.color, MARCA.marino)};text-align:${e.alinear || 'left'};${e.fondo ? `background:${col(e.fondo)};padding:10px 18px;border-radius:14px;` : ''}">${esc(e.texto)}</div>`;
  }
  if (e.imagen) {
    const p = path.resolve(e.imagen);
    if (!fs.existsSync(p)) return '';
    const ext = path.extname(p).slice(1).toLowerCase().replace('jpg', 'jpeg');
    const w = e.w || e.tam || 300, h = e.h || w, c = caja(e, w, h);
    return `<div style="${estiloComun(e, c, z)}${e.redondo ? 'border-radius:50%;overflow:hidden;' : ''}"><img src="data:image/${ext === 'svg' ? 'svg+xml' : ext};base64,${fs.readFileSync(p).toString('base64')}" style="width:100%;height:100%;object-fit:${e.ajuste || 'contain'}"></div>`;
  }
  return '';
}

// Capa panorámica: se dibuja en un lienzo de N×1080 y cada lámina muestra su tramo.
function htmlPanoramico(pano, idx, total, usa) {
  const lista = Array.isArray(pano) ? pano : [pano];
  const Wt = W * total;
  let svg = '', extra = '';
  for (const p of lista) {
    const c = col(p.color, MARCA.amarillo);
    const z = p.detras ? 1 : 40;
    if (p.tipo === 'flecha') {
      const y = p.y || 1180, bordes = p.bordes || [...Array(total - 1).keys()].map((i) => i + 1);
      for (const b of bordes) {
        const x = b * W, id = `ce${++uid}`;
        svg += `<g style="z-index:${z}"><defs><marker id="${id}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${c}"/></marker></defs><path d="M${x - (p.largo || 300)} ${y}L${x + (p.largo || 300)} ${y}" stroke="${c}" stroke-width="${p.grosor || 14}" stroke-linecap="round" marker-end="url(#${id})"/></g>`;
      }
    }
    if (p.tipo === 'circulo') {
      const y = p.y || H / 2, r = p.radio || 260, bordes = p.bordes || [1];
      for (const b of bordes) svg += `<circle cx="${b * W}" cy="${y}" r="${r}" fill="${p.relleno === 'contorno' ? 'none' : c}" stroke="${c}" stroke-width="${p.grosor || 0}" opacity="${p.opacidad ?? 1}"/>`;
    }
    if (p.tipo === 'hilo') {
      const y = p.y || H - 190, fg = col(p.colorLinea, MARCA.marino);
      svg += `<path d="M${W / 2} ${y}L${(total - 1) * W + W / 2} ${y}" stroke="${fg}" stroke-width="4" stroke-dasharray="16 14" opacity=".5"/>`;
      usa.add('jakarta');
      for (let i = 0; i < total; i++) svg += `<circle cx="${i * W + W / 2}" cy="${y}" r="24" fill="${c}" stroke="${fg}" stroke-width="4"/><text x="${i * W + W / 2}" y="${y + 8}" text-anchor="middle" font-family="CE Jakarta" font-weight="900" font-size="22" fill="#000">${i + 1}</text>`;
    }
    if (p.tipo === 'ola') {
      const y = p.y || H - 260, a = p.amplitud || 40, n = total * 4;
      let d = `M0 ${y}`;
      for (let i = 0; i < n; i++) { const x0 = i * (Wt / n), x1 = x0 + Wt / n; d += `Q${x0 + Wt / n / 2} ${y + (i % 2 ? a : -a)} ${x1} ${y}`; }
      svg += `<path d="${d}V${H}H0Z" fill="${c}" opacity="${p.opacidad ?? 0.9}"/>`;
    }
    if (p.tipo === 'cinta') {
      const y = p.y || 1040, a = p.alto || 90;
      svg += `<path d="M0 ${y}C${Wt * 0.25} ${y - 120} ${Wt * 0.5} ${y + 120} ${Wt * 0.75} ${y - 60}S${Wt} ${y + 40} ${Wt} ${y}" stroke="${c}" stroke-width="${a}" fill="none" stroke-linecap="round" opacity="${p.opacidad ?? 0.85}"/>`;
    }
    if (p.tipo === 'foto' && p.src) {
      const f = path.resolve(p.src);
      if (fs.existsSync(f)) {
        const ext = path.extname(f).slice(1).toLowerCase().replace('jpg', 'jpeg');
        extra += `<div style="position:absolute;left:${-idx * W}px;top:0;width:${Wt}px;height:${H}px;z-index:0;background:url(data:image/${ext};base64,${fs.readFileSync(f).toString('base64')}) center/cover;opacity:${p.opacidad ?? 0.35}"></div>`;
      }
    }
  }
  const zSvg = lista.some((p) => p.detras) ? 1 : 40;
  return `${extra}${svg ? `<svg width="${Wt}" height="${H}" style="position:absolute;left:${-idx * W}px;top:0;z-index:${zSvg};overflow:visible">${svg}</svg>` : ''}`;
}

// Inserta la capa de elementos en el HTML ya generado de una lámina (cualquier familia).
// Dos capas: «detrás» (z-index 1, bajo el texto de la lámina) y «encima» (z-index 30).
export function conElementos(html, lam, idx, total, carrusel = {}) {
  const els = lam.elementos || [];
  const pano = carrusel.panoramico && !lam.sinPanoramico ? carrusel.panoramico : null;
  if (!els.length && !pano) return html;
  const usa = new Set();
  const atras = [], frente = [];
  els.forEach((e, i) => (e.detras ? atras : frente).push(htmlElemento({...e, detras: false}, i + 1, usa)));
  if (pano) {
    const lista = Array.isArray(pano) ? pano : [pano];
    const det = lista.filter((p) => p.detras || (p.tipo === 'foto' && p.detras !== false));
    const enc = lista.filter((p) => !det.includes(p));
    if (det.length) atras.unshift(htmlPanoramico(det.map((p) => ({...p, detras: false})), idx, total, usa));
    if (enc.length) frente.unshift(htmlPanoramico(enc.map((p) => ({...p, detras: false})), idx, total, usa));
  }
  const css = `<style>${[...usa].map(fontFace).join('')}.ce-capa{position:fixed;left:0;top:0;width:${W}px;height:${H}px;pointer-events:none;overflow:hidden}</style>`;
  const bloque = `${css}${atras.length ? `<div class="ce-capa" style="z-index:1">${atras.join('')}</div>` : ''}${frente.length ? `<div class="ce-capa" style="z-index:30">${frente.join('')}</div>` : ''}`;
  return html.includes('</body>') ? html.replace(/<\/body>(?![\s\S]*<\/body>)/, `${bloque}</body>`) : html + bloque;
}
