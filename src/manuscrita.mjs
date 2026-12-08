// Familia «Manuscrita» para el motor de carruseles (1080×1350).
// Se activa con "estilo": "manuscrita". Soportes (campo "soporte", en el carrusel o por lámina):
//   cuaderno · cuadriculado · pizarra · pizarron · postit · ficha · recibo · libro
// Tipos: portada · nota · lista · paso · nuncadi · cuenta · cierre
// Marcas en el texto:  *resaltador*  {{resaltador verde}}  _subrayado_  ((círculo))  [[recuadro]]  ~tachado~  !!tinta roja!!
// Todo es HTML/CSS (sin IA): el texto queda editable y los datos legales salen de la bóveda.

import fs from 'node:fs';
import path from 'node:path';

const f64 = (f) => {
  const p = path.resolve('public/marca/fuentes', f);
  return fs.existsSync(p) ? `url(data:font/woff2;base64,${fs.readFileSync(p).toString('base64')}) format('woff2')` : 'local(serif)';
};
const FONTS = `
  @font-face{font-family:'Caveat';src:${f64('Caveat-latin.woff2')};font-weight:400 700}
  @font-face{font-family:'Kalam';src:${f64('Kalam700-latin.woff2')};font-weight:700}
  @font-face{font-family:'Marker';src:${f64('PermanentMarker-latin.woff2')}}
  @font-face{font-family:'Patrick';src:${f64('PatrickHand-latin.woff2')}}
  @font-face{font-family:'Courier Prime';src:${f64('CourierPrime400-latin.woff2')};font-weight:400}
  @font-face{font-family:'Courier Prime';src:${f64('CourierPrime700-latin.woff2')};font-weight:700}
  @font-face{font-family:'Plus Jakarta Sans';src:${f64('PlusJakarta-latin.woff2')};font-weight:200 900}
  @font-face{font-family:'Playfair';src:${f64('Playfair-latin.woff2')};font-weight:400 900}
`;

// Fondos fotográficos (generados con IA en Figma, sin personas identificables): mano sosteniendo el papel.
// Coordenadas del área en blanco en 1080×1350 y estilo de tinta.
export const FOTOS = {
  'mano-tarjeta': {x: 158, y: 225, w: 768, h: 869, pad: '50px 52px 96px 58px', ftIzq: 96, tinta: '#1b2545', marcador: false},
  'mano-libreta': {x: 132, y: 114, w: 836, h: 1120, pad: '58px 60px 34px 64px', ftIzq: 56, tinta: '#1d3a8a', marcador: false},
  'mano-pizarra': {x: 148, y: 174, w: 794, h: 995, pad: '62px 52px 34px 56px', ftIzq: 0, tinta: '#111827', marcador: true},
  'mano-jardin': {x: 144, y: 169, w: 793, h: 994, pad: '52px 54px 34px 76px', ftIzq: 0, tinta: '#1b2545', marcador: false},
};
const fotoUri = (n) => {
  const p = path.resolve('public/marca/fondos', n + '.jpg');
  return fs.existsSync(p) ? `data:image/jpeg;base64,${fs.readFileSync(p).toString('base64')}` : '';
};

// Fondos de Gemini (Nano Banana 3, 1790×2240 → 1080×1350). Áreas medidas en la vista de 1598×2000 (k = 1080/1598).
// a: [x1, y1, x2, y2, padArriba, padDerecha, padAbajo, padIzquierda] · fx: estilo de tinta · p: área principal (fondos con 2+ áreas)
const K = 1080 / 1598;
export const FOTOS2 = {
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
const px = (v) => Math.round(v * K);
const areaCss = (r) => `left:${px(r[0])}px;top:${px(r[1])}px;width:${px(r[2] - r[0])}px;height:${px(r[3] - r[1])}px;padding:${r[4]}px ${r[5]}px ${r[6]}px ${r[7]}px`;

export const SOPORTES = ['cuaderno', 'cuadriculado', 'pizarra', 'pizarron', 'postit', 'ficha', 'recibo', 'libro', ...Object.keys(FOTOS), ...Object.keys(FOTOS2)];

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const mk = (s) =>
  esc(s)
    .replace(/\(\(([^)]+)\)\)/g, '<span class="circ">$1</span>')
    .replace(/\[\[([^\]]+)\]\]/g, '<span class="caja">$1</span>')
    .replace(/\*([^*]+)\*/g, '<span class="hl">$1</span>')
    .replace(/\{\{([^}]+)\}\}/g, '<span class="hl v">$1</span>')
    .replace(/(^|[\s(«"¿¡])_([^_]+)_/g, '$1<span class="sub">$2</span>')
    .replace(/~([^~]+)~/g, '<span class="tach">$1</span>')
    .replace(/!!([^!]+)!!/g, '<span class="roja">$1</span>')
    .replace(/\n/g, '<br>');

// Subrayado a mano (onda) como imagen SVG
const ONDA = (c) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='60' height='14' viewBox='0 0 60 14'><path d='M0 8 Q 7 2 15 7 T 30 7 T 45 8 T 60 6' fill='none' stroke='${c}' stroke-width='3.4' stroke-linecap='round'/></svg>`)}")`;

const ESPIRAL = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='70' height='54'><ellipse cx='30' cy='27' rx='11' ry='11' fill='#3b3b3b'/><ellipse cx='30' cy='27' rx='7' ry='7' fill='#9a9488'/><path d='M30 20 C 60 14, 72 30, 42 34' fill='none' stroke='#5b5b5b' stroke-width='5' stroke-linecap='round'/><path d='M30 20 C 60 14, 72 30, 42 34' fill='none' stroke='#cfcfcf' stroke-width='1.6' stroke-linecap='round'/></svg>`)}")`;

const CSS = `
  ${FONTS}
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:1080px;height:1350px;overflow:hidden;-webkit-font-smoothing:antialiased}
  .s{width:1080px;height:1350px;position:relative;overflow:hidden}
  .papel{position:absolute;display:flex;flex-direction:column}
  .b{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;overflow:hidden;z-index:2}
  .tit{font-family:'Kalam',cursive;font-weight:700;line-height:1.12}
  .txt{font-family:'Caveat',cursive;font-weight:600;line-height:1.22;margin-top:26px}
  .peq{font-family:'Patrick',cursive}
  .hd,.ft{position:relative;z-index:3;display:flex;justify-content:space-between;align-items:center;font-family:'Patrick',cursive;font-size:30px}
  .ft .des{font-family:'Caveat',cursive;font-weight:700;font-size:44px}
  /* marcas */
  .hl{background:linear-gradient(100deg,transparent 1%,var(--hl) 3%,var(--hl) 96%,transparent 99%);background-size:100% 62%;background-position:0 78%;background-repeat:no-repeat;padding:0 .12em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
  .hl.v{--hl:rgba(140,230,90,.62)}
  .sub{background-image:${ONDA('#d6262b')};background-repeat:repeat-x;background-size:52px 14px;background-position:0 100%;padding-bottom:5px;white-space:nowrap}
  .circ{display:inline-block;border:4.5px solid #d6262b;border-radius:50%;padding:0 .3em;margin:0 -.05em;transform:rotate(-2deg);filter:url(#rugoso)}
  .caja{display:inline-block;border:5px solid #d6262b;padding:0 .14em;color:#d6262b;transform:rotate(-1.5deg);filter:url(#rugoso)}
  .tach{text-decoration:line-through;text-decoration-color:#d6262b;text-decoration-thickness:5px}
  .roja{color:#d6262b}
  .fuente{display:inline-block;margin-top:26px;font-family:'Patrick',cursive;font-size:28px;opacity:.8;border-top:2px dashed currentColor;padding-top:8px}
  ul.chk{list-style:none;margin-top:22px;display:flex;flex-direction:column;gap:6px}
  ul.chk li{font-family:'Caveat',cursive;font-weight:600;font-size:1em;line-height:1.15;display:flex;gap:18px;align-items:baseline}
  ul.chk li .m{font-family:'Marker',cursive;font-size:.8em;flex-shrink:0;width:.8em}
  .m.ok{color:#16a34a} .m.no{color:#d6262b} .m.pt{color:inherit}
  .flecha{font-family:'Caveat',cursive;font-weight:700;color:#d6262b}
  .etq{font-family:'Marker',cursive;letter-spacing:1px}

  /* ===== CUADERNO (rayado + margen + espiral) ===== */
  .cuaderno{background:#efe6d2}
  .cuaderno .papel{inset:26px 26px 26px 26px;background:
     linear-gradient(90deg,transparent 150px,#e7848a 150px,#e7848a 153px,transparent 153px),
     repeating-linear-gradient(180deg,transparent 0 62px,#a9c3df 62px 64px),#fbf8ef;
     background-position:0 0,0 22px,0 0;border-radius:6px 14px 14px 6px;box-shadow:0 18px 40px rgba(60,40,10,.25);padding:44px 70px 40px 190px;color:#1d3a8a}
  .cuaderno .papel::before{content:'';position:absolute;left:-14px;top:40px;bottom:40px;width:70px;background:${ESPIRAL} repeat-y;background-size:70px 64px;z-index:4}
  .cuaderno{--hl:rgba(255,224,60,.75)}
  /* ===== CUADRICULADO ===== */
  .cuadriculado{background:#dfe6ea}
  .cuadriculado .papel{inset:30px;background:
     repeating-linear-gradient(90deg,transparent 0 43px,#b9d3e6 43px 45px),
     repeating-linear-gradient(180deg,transparent 0 43px,#b9d3e6 43px 45px),#fdfdfb;
     box-shadow:0 18px 40px rgba(20,40,60,.2);padding:50px 70px 40px;color:#1f2937;--hl:rgba(255,224,60,.78)}
  /* ===== PIZARRA BLANCA ===== */
  .pizarra{background:linear-gradient(160deg,#d8d4cc,#b9b2a6)}
  .pizarra .papel{inset:40px 40px 110px 40px;background:radial-gradient(circle at 30% 20%,#ffffff 0%,#f3f4f4 55%,#e6e8e8 100%);
     border:22px solid #c8ccd0;border-image:linear-gradient(135deg,#eef0f2,#9aa1a8,#e3e6e9,#8c939a) 1;box-shadow:0 20px 40px rgba(0,0,0,.28);padding:50px 66px 34px;color:#111827;--hl:rgba(255,224,60,.7)}
  .pizarra .tit{font-family:'Marker',cursive;font-weight:400;letter-spacing:.5px}
  .pizarra .txt{font-family:'Kalam',cursive;font-weight:700;font-size:.85em}
  .pizarra .bandeja{position:absolute;left:60px;right:60px;bottom:58px;height:34px;background:linear-gradient(#aab0b6,#7f868d);border-radius:4px;box-shadow:0 8px 14px rgba(0,0,0,.25)}
  .pizarra .plumon{position:absolute;bottom:72px;height:26px;width:150px;border-radius:13px;z-index:2}
  /* ===== PIZARRÓN (tiza) ===== */
  .pizarron{background:linear-gradient(135deg,#8a5a2b,#5e3a19)}
  .pizarron .papel{inset:34px;background:radial-gradient(circle at 40% 30%,#3c5a48 0%,#2e4637 60%,#243a2d 100%);
     border:6px solid rgba(0,0,0,.25);box-shadow:inset 0 0 120px rgba(0,0,0,.45),0 14px 30px rgba(0,0,0,.35);padding:56px 70px 40px;color:#f4f1e8}
  .pizarron .papel::after{content:'';position:absolute;inset:0;pointer-events:none;opacity:.12;
     background-image:radial-gradient(rgba(255,255,255,.9) 1px,transparent 1.4px);background-size:7px 9px}
  .pizarron .tit,.pizarron .txt,.pizarron li{text-shadow:0 0 2px rgba(255,255,255,.55),1px 1px 0 rgba(255,255,255,.15)}
  .pizarron .tit{font-family:'Caveat',cursive;font-weight:700;line-height:1.02}
  .pizarron .hl{background:none;color:#f9e27d;border-bottom:4px solid #f9e27d}
  .pizarron .hl.v{color:#a6e3a1;border-color:#a6e3a1}
  .pizarron .circ,.pizarron .caja{border-color:#f7a6a6}
  .pizarron .caja,.pizarron .roja{color:#f7a6a6}
  .pizarron .sub{background-image:${ONDA('#f7a6a6')}}
  .pizarron .m.ok{color:#a6e3a1} .pizarron .m.no{color:#f7a6a6}
  /* ===== POST-IT sobre corcho ===== */
  .postit{background:#b98552;background-image:radial-gradient(rgba(70,40,10,.35) 1.2px,transparent 1.6px),radial-gradient(rgba(255,230,180,.25) 1px,transparent 1.5px);background-size:9px 11px,13px 7px}
  .postit .papel{left:120px;right:120px;top:150px;bottom:170px;background:linear-gradient(180deg,#fff27a 0%,#ffe94d 70%,#f7dc3c 100%);
     transform:rotate(-2.2deg);box-shadow:0 26px 30px -12px rgba(0,0,0,.45),0 2px 4px rgba(0,0,0,.15);padding:60px 56px 40px;color:#2a2a2a;--hl:rgba(255,140,170,.55)}
  .postit .pin{position:absolute;top:-22px;left:50%;width:46px;height:46px;margin-left:-23px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ff8a8a,#c81e1e 60%,#7a0d0d);box-shadow:0 6px 8px rgba(0,0,0,.4);z-index:5}
  .postit .hd,.postit .ft{position:absolute;left:60px;right:60px;color:#fff8ec;text-shadow:0 2px 4px rgba(0,0,0,.5)}
  .postit .hd{top:50px} .postit .ft{bottom:60px}
  /* ===== FICHA (tarjeta en escritorio) ===== */
  .ficha{background:linear-gradient(115deg,#cfd9d2 0%,#b7c6bc 45%,#a3b5aa 100%)}
  .ficha::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 80% 10%,rgba(255,255,230,.7),transparent 55%)}
  .ficha .papel{left:90px;right:90px;top:140px;bottom:160px;border-radius:26px;background:
     linear-gradient(180deg,transparent 150px,#e8646b 150px,#e8646b 153px,transparent 153px),
     repeating-linear-gradient(180deg,transparent 0 66px,#c6d7ea 66px 68px),#fefefe;background-position:0 0,0 150px,0 0;
     transform:rotate(1.4deg);box-shadow:0 30px 50px -10px rgba(20,40,30,.45);padding:56px 60px 40px;color:#1d2a52;--hl:rgba(255,215,70,.75)}
  .ficha .hd,.ficha .ft{position:absolute;left:70px;right:70px;color:#203528}
  .ficha .hd{top:56px} .ficha .ft{bottom:66px}
  /* ===== RECIBO / BOLETA TÉRMICA ===== */
  .recibo{background:#1E2A44}
  .recibo .papel{left:170px;right:170px;top:90px;bottom:110px;background:#fbfaf6;color:#222;padding:60px 48px 60px;
     font-family:'Courier Prime',monospace;box-shadow:0 30px 50px rgba(0,0,0,.45);
     -webkit-mask:linear-gradient(#000,#000) 0 22px/100% calc(100% - 44px) no-repeat,
       conic-gradient(from -45deg at 50% 100%,#000 90deg,#0000 0) 0 0/28px 22px repeat-x,
       conic-gradient(from 135deg at 50% 0,#000 90deg,#0000 0) 0 100%/28px 22px repeat-x;--hl:rgba(248,176,40,.55)}
  .recibo .tit{font-family:'Courier Prime',monospace;font-weight:700;text-align:center;text-transform:uppercase;letter-spacing:1px}
  .recibo .txt{font-family:'Courier Prime',monospace;font-weight:400;font-size:.62em;text-align:center}
  .recibo .hd,.recibo .ft{position:absolute;left:70px;right:70px;color:#F6EFE2;font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:24px}
  .recibo .hd{top:34px} .recibo .ft{bottom:44px} .recibo .ft .des{font-family:'Plus Jakarta Sans';font-size:26px;color:#F8B028}
  .sep{border-top:3px dashed #555;margin:22px 0}
  .fila{display:flex;justify-content:space-between;gap:20px;font-size:34px;line-height:1.5}
  .fila.tot{font-weight:700;font-size:42px}
  /* ===== LIBRO DE CAJA ===== */
  .libro{background:#3a2f25}
  .libro .papel{inset:30px;background:
     linear-gradient(90deg,transparent 175px,#d36a6a 175px 178px,transparent 178px 640px,#5f9e7a 640px 643px,transparent 643px 820px,#5f9e7a 820px 823px,transparent 823px),
     repeating-linear-gradient(180deg,transparent 0 58px,#9fc3ad 58px 60px),#f4f8ef;
     box-shadow:0 18px 40px rgba(0,0,0,.4);padding:44px 40px 36px;color:#1f3b2c;--hl:rgba(255,224,60,.75)}
  .tabla{width:100%;border-collapse:collapse;font-family:'Caveat',cursive;font-weight:600;font-size:46px;margin-top:20px}
  .tabla th{font-family:'Patrick',cursive;font-weight:400;font-size:26px;text-transform:uppercase;letter-spacing:1px;text-align:left;padding:4px 12px;color:#2e6b4b}
  .tabla td{padding:2px 12px;height:60px;vertical-align:bottom}
  .tabla td.n,.tabla th.n{text-align:right;font-variant-numeric:tabular-nums}
  /* ===== FOTOS (mano sosteniendo el papel) ===== */
  .foto{background-size:cover;background-position:center}
  .foto .papel{color:var(--tinta);--hl:rgba(255,224,60,.7)}
  .foto .papel .b,.foto .papel .hd,.foto .papel .ft{mix-blend-mode:multiply}
  .foto.marcador .tit{font-family:'Marker',cursive;font-weight:400}
  .foto.marcador .txt{font-family:'Kalam',cursive;font-weight:700;font-size:.85em}
  .foto .hd,.foto .ft{font-size:26px}
  .foto .ft .des{font-size:38px}
  /* ===== FONDOS GEMINI ===== */
  .fx{position:absolute;display:flex;flex-direction:column;z-index:2}
  .fx .b{mix-blend-mode:multiply}
  .fx-boli{color:#1d3a8a;--hl:rgba(255,224,60,.72)}
  .fx-negro{color:#1b1f2a;--hl:rgba(255,224,60,.72)}
  .fx-plumon{color:#111827;--hl:rgba(255,224,60,.65)}
  .fx-plumon .tit{font-family:'Marker',cursive;font-weight:400}
  .fx-plumon .txt{font-family:'Kalam',cursive;font-weight:700;font-size:.85em}
  .fx-maquina{color:#1f1f1f;--hl:rgba(248,176,40,.5)}
  .fx-maquina .tit,.fx-maquina .txt,.fx-maquina li,.fx-maquina .etq{font-family:'Courier Prime',monospace!important;font-weight:700}
  .fx-maquina .txt{font-weight:400;font-size:.72em;line-height:1.35}
  .fx-maquina .fila,.fx-maquina .sep{font-family:'Courier Prime',monospace}
  .fx-diario{color:#1c1c1c;--hl:rgba(248,176,40,.45)}
  .fx-diario .tit{font-family:'Playfair',serif;font-weight:900;line-height:1.05}
  .fx-diario .txt{font-family:'Playfair',serif;font-weight:400;font-size:.62em;line-height:1.4}
  .fx-diario .masthead{font-family:'Playfair',serif;font-weight:900;font-size:56px;text-align:center;border-bottom:4px double #1c1c1c;padding-bottom:8px;margin-bottom:6px;letter-spacing:1px}
  .fx-diario .fecha{font-family:'Courier Prime',monospace;font-size:20px;text-align:center;border-bottom:2px solid #1c1c1c;padding-bottom:6px;margin-bottom:20px}
  .fx-tiza,.fx-letras{color:#f4f1e8}
  .fx-tiza .b,.fx-letras .b{mix-blend-mode:normal}
  .fx-tiza .tit,.fx-tiza .txt,.fx-tiza li{text-shadow:0 0 2px rgba(255,255,255,.55),1px 1px 0 rgba(255,255,255,.12);font-family:'Caveat',cursive;font-weight:700}
  .fx-tiza .hl{background:none;color:#f9e27d;border-bottom:4px solid #f9e27d}
  .fx-tiza .circ,.fx-tiza .caja{border-color:#f7a6a6} .fx-tiza .caja,.fx-tiza .roja{color:#f7a6a6}
  .fx-letras{text-align:center;align-items:stretch}
  .fx-letras .tit,.fx-letras .txt,.fx-letras li{font-family:'Plus Jakarta Sans',sans-serif!important;font-weight:800;text-transform:uppercase;letter-spacing:4px;text-shadow:0 2px 3px rgba(0,0,0,.6)}
  .fx-letras .txt{font-weight:700;letter-spacing:3px;font-size:.6em}
  .fx-letras .hl{background:none;color:#F8B028}
  .fx-pantalla{color:#111827;font-family:'Plus Jakarta Sans',sans-serif}
  .fx-pantalla .b{mix-blend-mode:normal;justify-content:flex-start}
  .chip{position:absolute;z-index:5;font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:22px;color:#1E2A44;background:rgba(255,255,255,.9);padding:8px 16px;border-radius:999px;box-shadow:0 4px 10px rgba(0,0,0,.18)}
  .chip.des{background:#1E2A44;color:#F8B028}
  .etiq{display:inline-block;font-family:'Marker',cursive;font-size:30px;margin-bottom:8px;opacity:.85}
  .cal-mes{font-family:'Marker',cursive;font-size:66px;text-align:center;color:#1b1f2a;mix-blend-mode:multiply}
  .cal-wd{position:absolute;z-index:3;font-family:'Kalam',cursive;font-weight:700;font-size:20px;text-align:center;color:#5b6478;mix-blend-mode:multiply}
  .cal-c{position:absolute;z-index:3;mix-blend-mode:multiply;color:#1b1f2a}
  .cal-n{font-family:'Kalam',cursive;font-weight:700;font-size:26px;position:absolute;left:8px;top:2px}
  .cal-t{position:absolute;left:6px;right:6px;bottom:6px;font-family:'Caveat',cursive;font-weight:700;font-size:23px;line-height:1;color:#d6262b;text-align:center}
  .cal-circ{position:absolute;inset:6px;border:4px solid #d6262b;border-radius:50%;filter:url(#rugoso)}
  .cal-x{position:absolute;inset:0;background:linear-gradient(to top right,transparent 46%,#d6262b 47%,#d6262b 53%,transparent 54%);opacity:.85}
  .cal-nota{position:absolute;z-index:4;left:60px;right:60px;bottom:52px;text-align:center;font-family:'Caveat',cursive;font-weight:700;font-size:44px;color:#1b1f2a;mix-blend-mode:multiply}
  .wa{display:flex;flex-direction:column;gap:10px;height:100%}
  .wa-top{display:flex;align-items:center;gap:10px;padding:6px 4px 10px;border-bottom:1px solid #e5e7eb;margin-top:26px}
  .wa-av{width:38px;height:38px;border-radius:50%;background:#cbd5e1;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:16px;color:#475569}
  .wa-nm{font-weight:800;font-size:21px}
  .wa-bd{flex:1;display:flex;flex-direction:column;gap:10px;justify-content:center;background:#efeae2;border-radius:10px;padding:12px 8px;overflow:hidden}
  .wa-m{max-width:88%;padding:11px 14px;border-radius:14px;font-size:23px;line-height:1.3;font-weight:600;box-shadow:0 1px 1px rgba(0,0,0,.12)}
  .wa-m.cli{align-self:flex-start;background:#fff;border-top-left-radius:2px}
  .wa-m.con{align-self:flex-end;background:#d9fdd3;border-top-right-radius:2px}
  .wa-m b{color:#d6262b}
  /* cierre */
  .perfil{display:flex;align-items:center;justify-content:space-between;gap:16px;background:#fff;color:#141c2e;border:4px solid #16a34a;border-radius:28px;
     padding:18px 22px;margin-top:40px;box-shadow:0 14px 30px rgba(0,0,0,.18);transform:rotate(-1deg);font-family:'Plus Jakarta Sans',sans-serif}
  .av{width:70px;height:70px;border-radius:50%;background:#1E2A44;border:4px solid #F8B028;color:#F8B028;font-weight:900;font-size:26px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
  .btn{background:#16a34a;color:#fff;font-weight:900;font-size:26px;padding:12px 26px;border-radius:999px;white-space:nowrap}
  .pills{display:flex;gap:26px;justify-content:center;margin-top:30px}
  .pl{font-family:'Caveat',cursive;font-weight:700;font-size:46px;border:4px solid currentColor;border-radius:40px;padding:2px 30px;filter:url(#rugoso)}
`;

const FIT_JS = `<script>(function(){
 function ok(){var bs=document.querySelectorAll('.b');for(var k=0;k<bs.length;k++){if(bs[k].scrollHeight>bs[k].clientHeight+1)return false;}
   var f=document.querySelectorAll('.fit');for(var i=0;i<f.length;i++)if(f[i].scrollWidth>f[i].clientWidth+1)return false;return true;}
 function run(){var f=[].slice.call(document.querySelectorAll('.fit,.fitb'));var g=0;
   while(!ok()&&g++<160){var a=false;f.forEach(function(e){var s=parseFloat(e.style.fontSize),m=+e.dataset.min||30;if(s>m){e.style.fontSize=(s*.965).toFixed(1)+'px';a=true;}});if(!a)break;}}
 (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(run);})();</script>`;

const SVG_DEFS = `<svg width="0" height="0" style="position:absolute"><filter id="rugoso"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter></svg>`;

const tit = (t, max, min = 44, extra = '') => `<div class="tit fit" style="font-size:${max}px${extra ? ';' + extra : ''}" data-min="${min}">${mk(t)}</div>`;
const txt = (t, max = 58, min = 34) => (t ? `<div class="txt fitb" style="font-size:${max}px" data-min="${min}">${mk(t)}</div>` : '');
const fuente = (f) => (f ? `<div><span class="fuente">Fuente: ${esc(f)}</span></div>` : '');
const marca = (x) => (x === 'no' ? '✗' : x === 'pt' ? '•' : '✓');

function cuerpo(l, ctx) {
  const t = l.tipo;
  if (t === 'portada') {
    return `${l.kicker ? `<div class="peq" style="font-size:34px;margin-bottom:14px;opacity:.8">${esc(l.kicker)}</div>` : ''}
      ${tit(l.titulo, l.tam || 120, 56)}${txt(l.bajada, 62)}
      ${l.nota ? `<div style="margin-top:34px;align-self:flex-start;background:#fff27a;color:#2a2a2a;padding:18px 30px;font-family:'Caveat';font-weight:700;font-size:48px;transform:rotate(-3deg);box-shadow:0 12px 18px rgba(0,0,0,.2)">${mk(l.nota)}</div>` : ''}`;
  }
  if (t === 'nota') return `${tit(l.titulo, l.tam || 92, 44)}${txt(l.texto)}${fuente(l.fuente)}`;
  if (t === 'lista') {
    return `${tit(l.titulo, l.tam || 88, 44)}
      <ul class="chk fitb" style="font-size:${l.tamItems || 60}px" data-min="24">${(l.items || []).map((it) => {
        const o = typeof it === 'string' ? {t: it} : it;
        return `<li><span class="m ${o.m || 'ok'}">${marca(o.m)}</span><span>${mk(o.t)}</span></li>`;
      }).join('')}</ul>${txt(l.texto, 52)}${fuente(l.fuente)}`;
  }
  if (t === 'paso') {
    return `<div class="etq" style="font-size:64px;color:#d6262b;transform:rotate(-2deg);align-self:flex-start;margin-bottom:22px">${esc(l.etiqueta || `Paso ${l.n}/${l.de}`)}</div>
      ${tit(l.titulo, l.tam || 96, 46)}${txt(l.texto)}${fuente(l.fuente)}`;
  }
  if (t === 'nuncadi') {
    return `<div class="etq" style="font-size:48px">NUNCA DIGAS</div>
      <div class="txt" style="font-size:70px;margin-top:4px"><span class="tach">«${esc(l.no)}»</span></div>
      <div class="etq" style="font-size:48px;margin-top:34px">DI</div>
      <div class="txt" style="font-size:70px;margin-top:4px">«${mk(l.si)}»</div>
      ${l.porque ? `<div class="etq" style="font-size:40px;margin-top:34px;opacity:.85">POR QUÉ</div>${txt(l.porque, 54)}` : ''}${fuente(l.fuente)}`;
  }
  if (t === 'cuenta') {
    if (ctx.soporte === 'libro') {
      return `${tit(l.titulo, l.tam || 76, 40, 'padding-left:6px')}
        <table class="tabla"><tr><th>Fecha</th><th>Detalle</th><th class="n">Entra</th><th class="n">Sale</th></tr>
        ${(l.filas || []).map((r) => `<tr><td style="width:150px">${esc(r[0])}</td><td>${mk(r[1])}</td><td class="n" style="width:180px">${esc(r[2] || '')}</td><td class="n" style="width:180px">${esc(r[3] || '')}</td></tr>`).join('')}
        </table>${txt(l.texto, 52)}${fuente(l.fuente)}`;
    }
    return `${tit(l.titulo, l.tam || 58, 36)}${l.subtitulo ? `<div class="txt" style="font-size:30px;margin-top:8px">${esc(l.subtitulo)}</div>` : ''}<div class="sep"></div>
      ${(l.filas || []).map((r) => `<div class="fila"><span>${mk(r[0])}</span><span>${esc(r[1])}</span></div>`).join('')}
      <div class="sep"></div>${l.total ? `<div class="fila tot"><span>${esc(l.total[0])}</span><span>${mk(l.total[1])}</span></div>` : ''}
      ${l.texto ? `<div class="sep"></div><div style="font-size:30px;line-height:1.4;text-align:center">${mk(l.texto)}</div>` : ''}
      ${l.fuente ? `<div style="font-size:24px;text-align:center;margin-top:18px;opacity:.7">Fuente: ${esc(l.fuente)}</div>` : ''}`;
  }
  if (t === 'cierre') {
    const prom = l.promesa !== undefined ? l.promesa : 'Contabilidad, impuestos y gestión pyme, explicados simple';
    return `<div style="text-align:center;display:flex;flex-direction:column;align-items:center">
      ${ctx.logoUri ? `<div style="background:#fff;padding:12px 24px;border-radius:16px;margin-bottom:34px;transform:rotate(-2deg);box-shadow:0 8px 16px rgba(0,0,0,.15)"><img src="${ctx.logoUri}" style="height:70px"></div>` : ''}
      ${tit(l.leccion, l.tam || 96, 48, 'text-align:center')}
      <div class="perfil"><div style="display:flex;align-items:center;gap:16px;text-align:left"><div class="av">CG</div>
        <div><div style="font-weight:900;font-size:25px">${esc(ctx.cuenta)}</div><div style="font-weight:700;font-size:20px;color:#5b6478;margin-top:3px">Contabilidad, impuestos y caja pyme</div></div></div>
        <div class="btn">Síguenos</div></div>
      ${prom ? `<div class="txt" style="font-size:52px;margin-top:22px">${esc(prom)}</div>` : ''}
      <div class="pills"><span class="pl">Guardar</span><span class="pl">Compartir</span></div></div>`;
  }
  return `${tit(l.titulo || '', 92, 44)}${txt(l.texto)}`;
}

function bloque(o, max = 60) {
  if (!o) return '';
  if (typeof o === 'string') return txt(o, max);
  return `${o.etiqueta ? `<div class="etiq">${esc(o.etiqueta)}</div>` : ''}${o.titulo ? tit(o.titulo, o.tam || max + 10, 30) : ''}${o.texto ? txt(o.texto, max - 6, 24) : ''}${o.items ? `<ul class="chk fitb" style="font-size:${max - 8}px" data-min="22">${o.items.map((it) => {
    const q = typeof it === 'string' ? {t: it} : it;
    return `<li><span class="m ${q.m || 'ok'}">${marca(q.m)}</span><span>${mk(q.t)}</span></li>`;
  }).join('')}</ul>` : ''}${o.fuente ? fuente(o.fuente) : ''}`;
}

function htmlFoto2(l, idx, total, ctx, soporte) {
  const F = FOTOS2[soporte];
  const esCierre = l.tipo === 'cierre';
  const serie = l.serie || ctx.serie || '';
  const cue = l.siguiente || (idx < total - 1 ? 'Desliza →' : '');
  const chips = esCierre ? '' : `<div class="chip" style="left:24px;top:22px">${esc(serie)}${serie ? ' · ' : ''}${idx + 1}/${total}</div>
    <div class="chip" style="left:24px;bottom:22px">${esc(ctx.cuenta)}</div>${cue ? `<div class="chip des" style="right:24px;bottom:22px">${esc(cue)}</div>` : ''}`;
  const area = (r, html, cls = '') => `<div class="fx fx-${F.fx} ${cls}" style="${areaCss(r)}"><div class="b">${html}</div></div>`;
  let capas = '';
  const t = l.tipo;
  if (t === 'doble' && F.a.length >= 2) {
    capas = area(F.a[0], bloque(l.izq, l.tam || 56)) + area(F.a[1], bloque(l.der, l.tam || 56));
  } else if (t === 'fichas' && F.a.length >= 3) {
    const big = l.tam || (F.a.length > 3 ? 58 : 72);
    capas = (l.items || []).slice(0, F.a.length).map((it, i) => {
      const o = typeof it === 'string' ? {texto: it} : it;
      return area(F.a[i], `${o.etiqueta ? `<div class="tit fit" style="font-family:'Marker',cursive;font-weight:400;font-size:${big}px" data-min="26">${mk(o.etiqueta)}</div>` : ''}${o.texto ? txt(o.texto, big - 8, 22) : ''}`);
    }).join('');
    if (l.titulo) capas += `<div class="chip" style="left:50%;transform:translateX(-50%);top:${F.a.length > 3 ? 92 : 64}px;font-size:30px;padding:10px 26px;white-space:nowrap">${mk(l.titulo)}</div>`;
  } else if (t === 'calendario' && F.cal) {
    const c = F.cal, cw = (c.x2 - c.x1) / 7;
    const dias = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
    capas = area(F.a[0], `<div class="cal-mes">${mk(l.mes || '')}</div>`);
    capas += dias.map((d, i) => `<div class="cal-wd" style="left:${px(c.x1 + i * cw)}px;top:${px(c.y1) + 2}px;width:${px(cw)}px">${d}</div>`).join('');
    const celdas = {};
    for (let d = 1; d <= (l.dias || 31); d++) {
      let i = (l.inicio || 0) + d - 1;
      if (i >= 35) i -= 7;
      (celdas[i] = celdas[i] || []).push(d);
    }
    for (const [i, ds] of Object.entries(celdas)) {
      const col = i % 7, fila = Math.floor(i / 7);
      const x = px(c.x1 + col * cw), y = px(c.filas[fila]), w = px(cw), h = px(c.filas[fila + 1] - c.filas[fila]);
      const marcas = ds.map((d) => (l.marcas || {})[d]).filter(Boolean);
      const m = marcas[0];
      capas += `<div class="cal-c" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">
        ${m && m.m === 'circ' ? '<div class="cal-circ"></div>' : ''}${m && m.m === 'tach' ? '<div class="cal-x"></div>' : ''}
        <div class="cal-n">${ds.join('/')}</div>${m && m.t ? `<div class="cal-t">${esc(m.t)}</div>` : ''}</div>`;
    }
    if (l.nota) capas += `<div class="cal-nota">${mk(l.nota)}</div>`;
  } else if (t === 'chat' && F.fx === 'pantalla') {
    const nm = l.contacto || 'Cliente (ejemplo)';
    capas = area(F.a[0], `<div class="wa"><div class="wa-top"><div class="wa-av">${esc(nm[0])}</div><div class="wa-nm">${esc(nm)}</div></div>
      <div class="wa-bd">${(l.mensajes || []).map((m) => `<div class="wa-m ${m.rol === 'contador' ? 'con' : 'cli'}">${esc(m.texto).replace(/\*([^*]+)\*/g, '<b>$1</b>')}</div>`).join('')}</div></div>`);
  } else {
    const i = F.p || 0;
    const ctx2 = {...ctx, soporte};
    let html = cuerpo(l, ctx2);
    if (F.fx === 'diario' && l.tipo !== 'cierre') html = `<div class="masthead">${esc(l.cabecera || 'El Diario Pyme')}</div><div class="fecha">${esc(l.fecha || 'Edición especial · Creando Gestión')}</div>${html}`;
    capas = area(F.a[i], html);
    if (F.p === 1 && F.a[0] && (l.izq || l.margen)) capas += area(F.a[0], bloque(l.izq || l.margen, 50));
    if (soporte === 'foto-polaroid' && l.pie2) capas += area(F.a[1], `<div style="font-family:'Caveat';font-weight:700;font-size:40px;text-align:center">${mk(l.pie2)}</div>`);
  }
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${SVG_DEFS}<div class="s" style="background:url(${fotoUri(soporte)}) center/cover">${capas}${chips}</div>${FIT_JS}</body></html>`;
}

export function htmlManuscrita(l, idx, total, ctx) {
  const soporte = l.soporte || ctx.soporte || 'cuaderno';
  const esCierre = l.tipo === 'cierre';
  const num = `${idx + 1}/${total}`;
  const serie = l.serie || ctx.serie || '';
  const cue = l.siguiente || (idx < total - 1 ? 'Desliza →' : '');
  const fuera = ['postit', 'ficha', 'recibo'].includes(soporte); // encabezado y pie fuera del papel
  const hd = esCierre ? '' : `<div class="hd" ${fuera ? '' : 'style="margin-bottom:18px"'}><span>${esc(serie)}</span><span>${num}</span></div>`;
  const ft = esCierre ? '' : `<div class="ft" ${fuera ? '' : 'style="margin-top:14px"'}><span>${esc(ctx.cuenta)}</span>${cue ? `<span class="des">${esc(cue)}</span>` : ''}</div>`;
  const extra = soporte === 'pizarra'
    ? `<div class="bandeja"></div><div class="plumon" style="left:140px;background:linear-gradient(90deg,#1d3a8a 0 22%,#e5e7eb 22%)"></div><div class="plumon" style="left:320px;width:130px;background:linear-gradient(90deg,#d6262b 0 22%,#e5e7eb 22%)"></div>`
    : '';
  if (FOTOS2[soporte]) return htmlFoto2(l, idx, total, ctx, soporte);
  const foto = FOTOS[soporte];
  if (foto) {
    const hdF = esCierre ? '' : `<div class="hd" style="margin-bottom:14px"><span>${esc(serie)}</span><span>${num}</span></div>`;
    const ftF = esCierre ? '' : `<div class="ft" style="margin-top:12px;padding-left:${foto.ftIzq}px"><span>${esc(ctx.cuenta)}</span>${cue ? `<span class="des">${esc(cue)}</span>` : ''}</div>`;
    return `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${SVG_DEFS}<div class="s foto${foto.marcador ? ' marcador' : ''}" style="background-image:url(${fotoUri(soporte)});--tinta:${foto.tinta}">
      <div class="papel" style="left:${foto.x}px;top:${foto.y}px;width:${foto.w}px;height:${foto.h}px;padding:${foto.pad}">${hdF}<div class="b">${cuerpo(l, {...ctx, soporte})}</div>${ftF}</div></div>${FIT_JS}</body></html>`;
  }
  const pin = soporte === 'postit' ? '<div class="pin"></div>' : '';
  const body = fuera
    ? `${hd}<div class="papel">${pin}<div class="b">${cuerpo(l, {...ctx, soporte})}</div></div>${ft}`
    : `<div class="papel">${hd}<div class="b">${cuerpo(l, {...ctx, soporte})}</div>${ft}</div>${extra}`;
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${SVG_DEFS}<div class="s ${soporte}">${body}</div>${FIT_JS}</body></html>`;
}
