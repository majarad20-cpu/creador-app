// Familia «Editorial tipográfica» para el motor de carruseles (1080×1350).
// Se activa con "estilo": "tipografico" en el JSON del carrusel (o en una lámina).
// Letra condensada gigante (Anton) + Plus Jakarta Sans, tres fondos de marca
// (crema, marino, ámbar), un solo acento y pie de serie con número de lámina.
// Tipos: titular, indice, numerada, lista, versus, antesdespues, cifra, frase, cierre.

import fs from 'node:fs';
import path from 'node:path';

const fuente = (f) => {
  const p = path.resolve('public/marca/fuentes', f);
  return fs.existsSync(p) ? `url(data:font/woff2;base64,${fs.readFileSync(p).toString('base64')}) format('woff2')` : null;
};
const ANTON = fuente('Anton-latin.woff2');
const JAKARTA = fuente('PlusJakarta-latin.woff2');

const C = {crema: '#F6EFE2', marino: '#1E2A44', ambar: '#F8B028', tinta: '#141c2e', gris: '#5b6478', verde: '#16a34a'};

export const TIPOS_TIPO = ['titular', 'indice', 'numerada', 'lista', 'versus', 'antesdespues', 'cifra', 'frase', 'cierre'];

const esc = (s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// *palabra* → acento (el estilo depende del fondo, vía CSS .k)
const em = (s) => esc(s).replace(/\*([^*]+)\*/g, '<span class="k">$1</span>');

const FONDO_DEF = {titular: 'marino', frase: 'ambar', cifra: 'marino', cierre: 'crema'};
const fondoDe = (l) => {
  const f = l.fondo;
  if (f === 'oscuro' || f === 'marino') return 'marino';
  if (f === 'claro' || f === 'crema') return 'crema';
  if (f === 'ambar') return 'ambar';
  return FONDO_DEF[l.tipo] || 'crema';
};

const CSS = `
  ${ANTON ? `@font-face{font-family:'Anton';src:${ANTON};font-weight:400;}` : `@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');`}
  ${JAKARTA ? `@font-face{font-family:'Plus Jakarta Sans';src:${JAKARTA};font-weight:200 900;}` : `@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap');`}
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:1080px;height:1350px;overflow:hidden;font-family:'Plus Jakarta Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
  .s{width:1080px;height:1350px;position:relative;display:flex;flex-direction:column;padding:56px 66px 50px;overflow:hidden}
  .s.crema{background:${C.crema};color:${C.marino}}
  .s.marino{background:${C.marino};color:${C.crema}}
  .s.ambar{background:${C.ambar};color:${C.marino}}
  /* grano de papel sutil */
  .s::after{content:'';position:absolute;inset:0;pointer-events:none;opacity:.05;
    background-image:radial-gradient(currentColor 1px,transparent 1px);background-size:6px 6px}
  .A{font-family:'Anton',Impact,'Arial Narrow',sans-serif;font-weight:400;text-transform:uppercase;letter-spacing:.2px}
  /* acento: ámbar sobre marino; marcador ámbar sobre crema; caja marina sobre ámbar */
  .marino .k{color:${C.ambar}}
  .crema .k{background:${C.ambar};color:${C.marino};padding:0 .1em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
  .ambar .k{background:${C.marino};color:${C.ambar};padding:0 .1em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
  .hd,.ft{position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between}
  .hd{padding-bottom:22px;border-bottom:3px solid currentColor;margin-bottom:34px}
  .ft{padding-top:20px;border-top:3px solid currentColor;margin-top:28px;font-weight:800;font-size:22px}
  .serie{font-weight:800;font-size:21px;letter-spacing:3px;text-transform:uppercase}
  .num{font-family:'Anton',Impact,sans-serif;font-size:34px;letter-spacing:1px}
  .num b{font-weight:400;opacity:.45}
  .cue{font-weight:900}
  .marino .cue{color:${C.ambar}}
  .b{position:relative;z-index:2;flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
  .kick{font-weight:800;font-size:24px;letter-spacing:3px;text-transform:uppercase;margin-bottom:26px;display:flex;align-items:center;gap:16px}
  .kick::before{content:'';width:46px;height:6px;background:${C.ambar};display:inline-block}
  .ambar .kick::before{background:${C.marino}}
  .mega{line-height:1.06}
  .mega .k{display:inline-block;line-height:1;padding:.05em .1em 0;margin:.03em 0}
  .marino .mega .k,.half.mr .mega .k{padding-left:0;padding-right:0}
  .baj{font-size:32px;font-weight:600;line-height:1.36;margin-top:34px;max-width:900px;opacity:.88}
  .txt{font-size:31px;font-weight:600;line-height:1.4;margin-top:28px;opacity:.9}
  .txt b,.baj b{font-weight:800}
  .rows{display:flex;flex-direction:column;margin-top:34px}
  .row{display:flex;align-items:baseline;gap:26px;padding:22px 0;border-top:2px solid currentColor}
  .row:last-child{border-bottom:2px solid currentColor}
  .row .rn{font-family:'Anton',Impact,sans-serif;font-size:44px;min-width:70px;line-height:1}
  .marino .row .rn{color:${C.ambar}}
  .row .rt{font-size:32px;font-weight:700;line-height:1.3}
  .row .rd{font-size:24px;font-weight:600;opacity:.75;margin-top:6px;line-height:1.35}
  .flecha{font-weight:900;font-size:34px;line-height:1.2}
  .marino .flecha{color:${C.ambar}}
  .outline{font-family:'Anton',Impact,sans-serif;line-height:.8;color:transparent;-webkit-text-stroke:4px ${C.marino}}
  .marino .outline{-webkit-text-stroke-color:${C.ambar}}
  .ambar .outline{-webkit-text-stroke-color:${C.marino}}
  .fuente{display:inline-block;margin-top:30px;font-size:21px;font-weight:800;letter-spacing:.5px;border:2px solid currentColor;padding:8px 18px;border-radius:999px;opacity:.85}
  /* mitades a sangre (versus / antes-después) */
  .half{position:absolute;z-index:1;display:flex;flex-direction:column;overflow:hidden}
  .half.cr{background:${C.crema};color:${C.marino}}
  .half.mr{background:${C.marino};color:${C.crema}}
  .half .etq{display:inline-block;align-self:flex-start;font-weight:900;font-size:21px;letter-spacing:2.5px;text-transform:uppercase;padding:9px 18px;margin-bottom:22px}
  .half.cr .etq{background:${C.marino};color:${C.crema}}
  .half.mr .etq{background:${C.ambar};color:${C.marino}}
  .half.cr .k{background:${C.ambar};color:${C.marino};padding:0 .1em}
  .half.mr .k{color:${C.ambar};background:none}
  .half ul{list-style:none;margin-top:26px;display:flex;flex-direction:column;gap:14px}
  .half li{font-size:27px;font-weight:700;line-height:1.3;display:flex;gap:14px}
  .half li::before{content:'—';font-weight:900}
  .half.mr li::before{color:${C.ambar}}
  .half.tachado li{text-decoration:line-through;text-decoration-thickness:2px;opacity:.75}
  .half.check li::before{content:'✓';color:${C.ambar}}
  .ov{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;justify-content:space-between;padding:56px 66px 50px;pointer-events:none}
  .ov .hd,.ov .ft{border-color:transparent}
  .c-l{color:${C.marino}} .c-r{color:${C.crema}}
  /* cierre */
  .cz{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
  .logo-box{display:inline-flex;padding:14px 26px;border-radius:18px;margin-bottom:46px}
  .marino .logo-box{background:#fff}
  .perfil{width:910px;display:flex;align-items:center;justify-content:space-between;gap:16px;background:#fff;color:${C.tinta};
    border:4px solid ${C.verde};border-radius:30px;padding:22px 26px;margin-top:46px;box-shadow:0 18px 40px rgba(20,28,46,.16)}
  .av{width:76px;height:76px;border-radius:50%;background:${C.marino};border:4px solid ${C.ambar};color:${C.ambar};
    font-family:'Anton',Impact,sans-serif;font-size:30px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
  .btn{background:${C.verde};color:#fff;font-weight:900;font-size:26px;padding:14px 30px;border-radius:999px;white-space:nowrap}
  .pills{display:flex;gap:24px;justify-content:center;margin-top:30px}
  .pl{display:inline-flex;align-items:center;gap:12px;padding:13px 28px;border-radius:999px;border:3px solid currentColor;font-weight:800;font-size:26px}
`;

// Ajuste automático del tamaño de letra: achica los .fit hasta que nada desborde.
const FIT_JS = `
<script>
(function(){
  function fits(){
    var bs=document.querySelectorAll('.b,.half');
    for(var i=0;i<bs.length;i++){ if(bs[i].scrollHeight>bs[i].clientHeight+1) return false; }
    var fs=document.querySelectorAll('.fit');
    for(var j=0;j<fs.length;j++){ if(fs[j].scrollWidth>fs[j].clientWidth+1) return false; }
    return true;
  }
  function run(){
    var fs=[].slice.call(document.querySelectorAll('.fit')); var g=0;
    while(!fits() && g++<160){
      var any=false;
      fs.forEach(function(e){ var s=parseFloat(e.style.fontSize), m=+e.dataset.min||40; if(s>m){ e.style.fontSize=(s*0.965).toFixed(1)+'px'; any=true; } });
      if(!any) break;
    }
    document.body.setAttribute('data-ok','1');
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(run);
})();
</script>`;

const fit = (txt, max, min = 48, extra = '') =>
  `<div class="A mega fit" style="font-size:${max}px${extra ? ';' + extra : ''}" data-min="${min}">${em(txt)}</div>`;

const IG = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-5px;margin-right:10px"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`;
const MARC = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/></svg>`;
const AVION = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4Z"/></svg>`;

function cuerpo(l, ctx) {
  const t = l.tipo;
  if (t === 'titular') {
    return `
      ${l.kicker ? `<div class="kick">${esc(l.kicker)}</div>` : ''}
      ${fit(l.titulo, l.tam || 172, 70)}
      ${l.bajada ? `<div class="baj">${em(l.bajada)}</div>` : ''}`;
  }
  if (t === 'indice') {
    return `
      ${l.kicker ? `<div class="kick">${esc(l.kicker)}</div>` : ''}
      ${fit(l.titulo, l.tam || 104, 56)}
      <div class="rows">${(l.items || []).map((it, j) => `
        <div class="row"><div class="rn">${String(j + 1).padStart(2, '0')}</div><div class="rt">${em(it)}</div></div>`).join('')}
      </div>`;
  }
  if (t === 'numerada') {
    return `
      <div class="outline" style="font-size:${l.tamNum || 250}px">${esc(String(l.n).padStart(2, '0'))}</div>
      <div style="height:40px"></div>
      ${fit(l.titulo, l.tam || 112, 54)}
      ${l.texto ? `<div class="txt">${em(l.texto).replace(/\n/g, '<br>')}</div>` : ''}
      ${l.fuente ? `<div><span class="fuente">Fuente: ${esc(l.fuente)}</span></div>` : ''}`;
  }
  if (t === 'lista') {
    return `
      ${l.kicker ? `<div class="kick">${esc(l.kicker)}</div>` : ''}
      ${fit(l.titulo, l.tam || 118, 56)}
      <div class="rows">${(l.items || []).map((it) => {
        const o = typeof it === 'string' ? {t: it} : it;
        return `<div class="row"><div class="flecha">→</div><div><div class="rt">${em(o.t || o.titulo)}</div>${o.d || o.detalle ? `<div class="rd">${em(o.d || o.detalle)}</div>` : ''}</div></div>`;
      }).join('')}</div>`;
  }
  if (t === 'cifra') {
    return `
      ${l.antes ? `<div class="kick">${esc(l.antes)}</div>` : ''}
      ${fit(l.numero, l.tam || 330, 120, 'line-height:.9;white-space:nowrap')}
      ${l.unidad ? `<div class="A" style="font-size:64px;line-height:1.05;margin-top:18px">${em(l.unidad)}</div>` : ''}
      ${l.texto ? `<div class="txt">${em(l.texto)}</div>` : ''}
      ${l.fuente ? `<div><span class="fuente">Fuente: ${esc(l.fuente)}</span></div>` : ''}`;
  }
  if (t === 'frase') {
    return `
      ${fit(l.texto, l.tam || 150, 64)}
      ${l.firma ? `<div style="margin-top:40px;font-weight:800;font-size:26px;letter-spacing:2px;text-transform:uppercase">— ${esc(l.firma)}</div>` : ''}`;
  }
  if (t === 'cierre') {
    const prom = l.promesa !== undefined ? l.promesa.trim() : 'Contabilidad, impuestos y gestión pyme, explicados simple';
    return `
      <div class="cz">
        ${ctx.logoUri ? `<div class="logo-box"><img src="${ctx.logoUri}" style="height:${ctx.fondo === 'marino' ? 70 : 96}px" /></div>` : ''}
        ${fit(l.leccion, l.tam || 104, 52, 'text-align:center;max-width:930px')}
        <div class="perfil">
          <div style="display:flex;align-items:center;gap:18px;text-align:left">
            <div class="av">CG</div>
            <div><div style="font-weight:900;font-size:26px">${esc(ctx.cuenta)}</div>
              <div style="font-weight:700;font-size:21px;color:${C.gris};margin-top:4px">Contabilidad, impuestos y caja pyme</div></div>
          </div>
          <div class="btn">Síguenos</div>
        </div>
        ${prom ? `<div style="margin-top:26px;font-weight:700;font-size:29px;line-height:1.3;max-width:820px">${esc(prom)}</div>` : ''}
        <div class="pills"><div class="pl">${MARC}<span>Guardar</span></div><div class="pl">${AVION}<span>Compartir</span></div></div>
      </div>`;
  }
  return `${l.kicker ? `<div class="kick">${esc(l.kicker)}</div>` : ''}${fit(l.titulo || '', 120, 56)}${l.texto ? `<div class="txt">${em(l.texto)}</div>` : ''}`;
}

const bloqueMitad = (o, clase) => `
  <div class="etq">${esc(o.etiqueta || '')}</div>
  ${o.titulo ? fit(o.titulo, o.tam || 84, 44) : ''}
  ${o.items && o.items.length ? `<ul>${o.items.map((x) => `<li><span>${em(x)}</span></li>`).join('')}</ul>` : ''}
  ${o.texto ? `<div class="txt" style="font-size:27px;margin-top:18px">${em(o.texto)}</div>` : ''}`;

export function htmlTipografico(l, idx, total, ctx) {
  const fondo = fondoDe(l);
  const numStr = `${String(idx + 1).padStart(2, '0')}<b>/${String(total).padStart(2, '0')}</b>`;
  const serie = l.serie || ctx.serie || ctx.categoria;
  const cue = l.siguiente || (idx < total - 1 ? 'Desliza →' : '');
  const hd = (cl = '', cr = '') =>
    `<div class="hd"><span class="serie ${cl}">${esc(serie)}</span><span class="num ${cr}">${numStr}</span></div>`;
  const ft = (cl = '', cr = '') =>
    `<div class="ft"><span class="${cl}">${IG}${esc(ctx.cuenta)}</span>${cue ? `<span class="cue ${cr}">${esc(cue)}</span>` : ''}</div>`;

  let inner;
  if (l.tipo === 'versus') {
    // dos columnas a sangre: izquierda crema, derecha marino
    inner = `
      <div class="half cr" style="left:0;top:0;bottom:0;width:540px;padding:150px 34px 130px 66px;justify-content:center">${bloqueMitad(l.izq || {}, 'cr')}</div>
      <div class="half mr" style="right:0;top:0;bottom:0;width:540px;padding:150px 66px 130px 34px;justify-content:center">${bloqueMitad(l.der || {}, 'mr')}</div>
      <div class="ov">
        <div class="hd" style="border:none"><span class="serie c-l">${esc(serie)}</span><span class="num c-r">${numStr}</span></div>
        ${l.titulo ? `<div style="position:absolute;left:0;right:0;top:112px;text-align:center"><span class="A" style="background:${C.ambar};color:${C.marino};font-size:34px;padding:6px 18px">${em(l.titulo)}</span></div>` : ''}
        <div class="ft" style="border:none"><span class="c-l">${IG}${esc(ctx.cuenta)}</span>${cue ? `<span class="cue c-r" style="color:${C.ambar}">${esc(cue)}</span>` : ''}</div>
      </div>`;
    return pagina(`<div class="s crema">${inner}</div>`);
  }
  if (l.tipo === 'antesdespues') {
    const a = l.antes || {}, dsp = l.despues || {};
    inner = `
      <div class="half cr tachado" style="left:0;right:0;top:0;height:675px;padding:140px 66px 40px;justify-content:center">${bloqueMitad({etiqueta: 'Antes', ...a}, 'cr')}</div>
      <div class="half mr check" style="left:0;right:0;top:675px;height:675px;padding:44px 66px 130px;justify-content:center">${bloqueMitad({etiqueta: 'Después', ...dsp}, 'mr')}</div>
      <div class="ov">
        <div class="hd" style="border-color:${C.marino}"><span class="serie c-l">${esc(serie)}</span><span class="num c-l">${numStr}</span></div>
        <div class="ft" style="border-color:${C.crema}"><span class="c-r">${IG}${esc(ctx.cuenta)}</span>${cue ? `<span class="cue" style="color:${C.ambar}">${esc(cue)}</span>` : ''}</div>
      </div>`;
    return pagina(`<div class="s crema">${inner}</div>`);
  }

  const esCierre = l.tipo === 'cierre';
  inner = `
    ${esCierre ? '' : hd()}
    <div class="b">${cuerpo(l, {...ctx, fondo})}</div>
    ${esCierre ? '' : ft()}`;
  return pagina(`<div class="s ${fondo}">${inner}</div>`);
}

const pagina = (body) =>
  `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${body}${FIT_JS}</body></html>`;
