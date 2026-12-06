// Motor HyperFrames reutilizable ("Write HTML. Render video.")
// Lee cualquier guion JSON (con escenas tipo portada, cifras, comparativa o claves)
// y renderiza un MP4 1080×1920 a 30fps con físicas spring, inclinación 3D, micro-temblor,
// resaltador animado, sello con golpe, karaoke palabra por palabra, 12+ SFX sincronizados,
// voz chilena (Lorenzo o Catalina CL) y cierre orgánico de Creando Gestión.
//
// Uso: node generador/hyperframes.mjs hyperframes/mi-video.json [--validar]

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {spawn, execFileSync} from 'node:child_process';
import {pideAccion} from './organico.mjs';

const CHROME = [process.env.REMOTION_CHROME, '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => p && fs.existsSync(p));
const FPS = 30;
const W = 1080;
const H = 1920;

const VOCES_EDGE = {
  lorenzo: 'es-CL-LorenzoNeural',
  catalina_cl: 'es-CL-CatalinaNeural',
};

const rutaJson = process.argv[2];
if (!rutaJson || !fs.existsSync(rutaJson)) {
  console.error('Uso: node generador/hyperframes.mjs <archivo.json> [--validar]');
  process.exit(1);
}

const d = JSON.parse(fs.readFileSync(rutaJson, 'utf8'));

// Validación orgánica obligatoria (voz + pie)
const errOrg = pideAccion({
  escenas: (d.escenas || []).map((e) => ({voz: e.voz || ''})),
  cierre: {leccion: d.cierre?.leccion || '', voz: d.cierre?.voz || ''},
  pie: d.pie || '',
});
if (errOrg && !process.argv.includes('--permitir-llamados')) {
  console.error(`\n✖ ${rutaJson}: ${errOrg}`);
  process.exit(1);
}

if (!Array.isArray(d.escenas) || !d.escenas.length || !d.cierre?.leccion) {
  console.error('✖ El JSON debe tener "escenas" (array no vacío) y "cierre.leccion".');
  process.exit(1);
}

if (process.argv.includes('--validar')) {
  console.log(`✓ JSON HyperFrames válido y orgánico (${d.escenas.length} escenas + cierre).`);
  process.exit(0);
}

if (!CHROME) {
  console.error('✖ No se encontró Chrome/Chromium.');
  process.exit(1);
}

const slug = (s) =>
  String(s || 'video')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 50);

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const em = (s, color = '#d9480f') =>
  esc(s).replace(/\*([^*]+)\*/g, `<span style="color:${color}">$1</span>`);

const hl = (s, id) =>
  esc(s).replace(/\*([^*]+)\*/g, `<span class="hl">$1<span class="hl-bg" id="${id}"></span></span>`);

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hf-eng-'));
const t0All = Date.now();
const edgeVoice = VOCES_EDGE[d.hablante] || VOCES_EDGE.lorenzo;
const cuenta = d.cuenta || '@creandogestion_contabilidad';
const textosVoz = [...d.escenas.map((e) => e.voz || ''), d.cierre.voz || d.cierre.leccion.replace(/\*/g, '')];

// 1. Generar voz chilena con edge-tts
console.log(`▶ Generando voz (${d.hablante || 'lorenzo'} → ${edgeVoice})…`);
const durs = [];
const wavs = [];
for (let i = 0; i < textosVoz.length; i++) {
  const mp3 = path.join(tmpDir, `v${i}.mp3`);
  const wav = path.join(tmpDir, `v${i}.wav`);
  execFileSync('python3', ['-m', 'edge_tts', '--voice', edgeVoice, '--rate=+7%', '--text', textosVoz[i], '--write-media', mp3], {stdio: 'pipe'});
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', mp3, '-ar', '44100', '-ac', '1', wav], {stdio: 'pipe'});
  const dur = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav], {encoding: 'utf8'}).trim());
  durs.push(dur);
  wavs.push(wav);
}

const nEsc = d.escenas.length;
const tramos = [];
let curT = 0;
for (let i = 0; i < durs.length; i++) {
  const esCierre = i === durs.length - 1;
  const len = esCierre ? Math.max(4.6, durs[i] + 1.5) : durs[i] + 0.35;
  tramos.push({i, start: curT, dur: len, vozDur: durs[i], tipo: esCierre ? 'cierre' : (d.escenas[i].tipo || 'alerta')});
  curT += len;
}
const totalSec = curT;
const totalFrames = Math.ceil(totalSec * FPS);
console.log(`  Tramos: ${durs.map((x) => x.toFixed(1) + 's').join(' · ')} → total ${totalSec.toFixed(1)}s (${totalFrames} frames)`);

// 2. Plan automático de efectos de sonido (SFX) según tipo de cada escena
const sfxPlan = [];
for (let i = 0; i < nEsc; i++) {
  const tr = tramos[i];
  const e = d.escenas[i];
  sfxPlan.push({t: tr.start + 0.02, f: i === 0 ? 'whoosh.wav' : 'swoosh.wav', vol: 0.40});
  if (e.tipo === 'portada' || e.tipo === 'alerta') {
    sfxPlan.push({t: tr.start + 0.25, f: 'impacto.wav', vol: 0.38});
  } else if (e.tipo === 'cifras') {
    sfxPlan.push({t: tr.start + 0.38, f: 'pop.wav', vol: 0.44});
    sfxPlan.push({t: tr.start + 0.92, f: 'monedas.wav', vol: 0.40});
  } else if (e.tipo === 'comparativa') {
    sfxPlan.push({t: tr.start + 0.30, f: 'pop.wav', vol: 0.40});
    sfxPlan.push({t: tr.start + 0.80, f: 'pop.wav', vol: 0.44});
    if (e.sello) sfxPlan.push({t: tr.start + 1.42, f: 'sello.wav', vol: 0.55});
  } else if (e.tipo === 'claves') {
    const nIt = Math.min(3, (e.items || []).length);
    for (let k = 0; k < nIt; k++) sfxPlan.push({t: tr.start + 0.30 + k * 0.48, f: 'pop.wav', vol: 0.42});
  }
}
const trCierre = tramos[nEsc];
sfxPlan.push({t: trCierre.start + 0.02, f: 'whoosh.wav', vol: 0.36});
sfxPlan.push({t: trCierre.start + 1.15, f: 'clic.wav', vol: 0.55});
sfxPlan.push({t: trCierre.start + 1.24, f: 'brillo.wav', vol: 0.42});

const sfxValidos = sfxPlan.filter((x) => fs.existsSync(path.join('public/sfx', x.f)));
console.log(`▶ Mezclando audio (voz + música + ${sfxValidos.length} SFX)…`);
const audioOut = path.join(tmpDir, 'audio.m4a');
const inputs = [];
const filters = [];
let idxIn = 0;

for (let i = 0; i < wavs.length; i++) {
  inputs.push('-i', wavs[i]);
  const ms = Math.round((tramos[i].start + 0.1) * 1000);
  filters.push(`[${idxIn}:a]adelay=${ms}|${ms}[v${i}]`);
  idxIn++;
}
const musNombre = ['suave', 'animada', 'reflexiva', 'tension'].includes(d.musica) ? d.musica : 'animada';
const musPath = path.resolve('public/musica', `${musNombre}.mp3`);
const hasMus = d.musica !== 'ninguna' && fs.existsSync(musPath);
if (hasMus) {
  inputs.push('-stream_loop', '-1', '-i', musPath);
  filters.push(`[${idxIn}:a]volume=0.12,atrim=0:${totalSec.toFixed(3)},afade=t=out:st=${Math.max(0, totalSec - 1.2).toFixed(2)}:d=1.2[mus]`);
  idxIn++;
}
const sfxLabels = [];
for (let j = 0; j < sfxValidos.length; j++) {
  const s = sfxValidos[j];
  inputs.push('-i', path.resolve('public/sfx', s.f));
  const ms = Math.round(s.t * 1000);
  filters.push(`[${idxIn}:a]volume=${s.vol},adelay=${ms}|${ms}[sx${j}]`);
  sfxLabels.push(`[sx${j}]`);
  idxIn++;
}
const allLabels = wavs.map((_, i) => `[v${i}]`).join('') + (hasMus ? '[mus]' : '') + sfxLabels.join('');
const nMix = wavs.length + (hasMus ? 1 : 0) + sfxLabels.length;
filters.push(`${allLabels}amix=inputs=${nMix}:duration=longest:normalize=0,loudnorm=I=-16:TP=-1.5[outa]`);
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...inputs, '-filter_complex', filters.join(';'), '-map', '[outa]', '-t', totalSec.toFixed(3), '-c:a', 'aac', '-b:a', '192k', audioOut], {stdio: 'pipe'});

// 3. Construir HTML de cada escena dinámicamente
const logoUri = fs.existsSync('public/marca/logo.png')
  ? `data:image/png;base64,${fs.readFileSync('public/marca/logo.png').toString('base64')}`
  : '';

function renderEscenaHtml(e, i) {
  if (e.tipo === 'portada' || e.tipo === 'alerta') {
    return `
      <div class="scene" id="s${i}">
        <div class="hero-card">
          <div class="hero-shine" id="shine${i}"></div>
          <div class="pill" style="background:#F8B028;color:#131f36;margin-bottom:18px">${esc(e.etiqueta || 'ALERTA PYME')}</div>
          <div class="hero-big" id="big${i}">${esc(e.dato || '').replace(/\n/g, '<br>')}</div>
          <div class="hero-t">${em(e.titulo || '', '#F8B028')}</div>
        </div>
      </div>`;
  }
  if (e.tipo === 'cifras') {
    const a = (e.datos && e.datos[0]) || {valor: '', etiqueta: ''};
    const b = (e.datos && e.datos[1]) || {valor: '', etiqueta: ''};
    return `
      <div class="scene" id="s${i}">
        <div class="pill">${esc(e.etiqueta || 'DATOS CLAVE')}</div>
        <div class="card">
          <div style="font-size:48px;font-weight:900;line-height:1.12;margin-bottom:14px">${hl(e.titulo || '', `hl${i}`)}</div>
          ${e.bajada ? `<div style="font-size:27px;font-weight:600;color:#475569">${esc(e.bajada)}</div>` : ''}
          <div class="stat-row">
            <div class="stat" id="stA${i}"><div class="stat-v">${esc(a.valor)}</div><div class="stat-l">${esc(a.etiqueta)}</div></div>
            <div class="stat" id="stB${i}"><div class="stat-v">${esc(b.valor)}</div><div class="stat-l">${esc(b.etiqueta)}</div></div>
          </div>
        </div>
      </div>`;
  }
  if (e.tipo === 'comparativa') {
    const a = e.a || {etiqueta: 'Opción A', valor: '', detalle: ''};
    const b = e.b || {etiqueta: 'Opción B', valor: '', detalle: ''};
    return `
      <div class="scene" id="s${i}">
        <div class="pill">${esc(e.etiqueta || 'COMPARATIVA')}</div>
        <div style="font-size:50px;font-weight:900;line-height:1.12;margin-bottom:12px">${hl(e.titulo || '', `hl${i}`)}</div>
        <div class="cal-grid">
          <div class="cal" id="cA${i}"><div class="cal-m">${esc(a.etiqueta)}</div><div class="cal-v">${esc(a.valor)}</div><div class="cal-s">${esc(a.detalle)}</div></div>
          <div class="cal hi" id="cB${i}">
            <div class="cal-m">${esc(b.etiqueta)}</div>
            <div class="cal-v" style="color:#d9480f">${esc(b.valor)}</div>
            <div class="cal-s">${esc(b.detalle)}</div>
            ${e.sello ? `<div class="sello" id="sello${i}">${esc(e.sello)}</div>` : ''}
          </div>
        </div>
      </div>`;
  }
  // claves / semáforo
  const items = (e.items || []).slice(0, 3);
  return `
    <div class="scene" id="s${i}">
      <div class="pill">${esc(e.etiqueta || 'CLAVES')}</div>
      <div style="font-size:48px;font-weight:900;line-height:1.12;margin-bottom:24px">${hl(e.titulo || '', `hl${i}`)}</div>
      <div class="claves">
        ${items.map((it, k) => `
          <div class="clave-row ${esc(it.luz || '')}" id="cl${i}_${k}">
            <div class="clave-dot ${esc(it.luz || '')}">${it.luz ? '' : (k + 1)}</div>
            <div>
              <div style="font-size:30px;font-weight:900;color:#131f36">${esc(it.titulo)}</div>
              ${it.detalle ? `<div style="font-size:24px;font-weight:600;color:#475569;margin-top:4px">${esc(it.detalle)}</div>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>`;
}

const bajadaCierre = d.cierre.promesa !== undefined ? d.cierre.promesa.trim() : 'Contabilidad, impuestos y gestión pyme, explicados simple';
const htmlPath = path.join(tmpDir, 'comp.html');
const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800;900&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1080px; height: 1920px; overflow: hidden; font-family: 'Plus Jakarta Sans', -apple-system, sans-serif; }
  .stage { width: 1080px; height: 1920px; position: relative; overflow: hidden; background: radial-gradient(circle at 82% 16%, #fff9e8 0%, #fef0c7 55%, #fde6ad 100%); color: #131f36; perspective: 1400px; }
  .cam { width: 100%; height: 100%; position: relative; transform-origin: center center; }
  .grid-bg { position: absolute; inset: -60px; pointer-events: none; opacity: 0.14; background-image: radial-gradient(#1E2A44 2px, transparent 2px); background-size: 38px 38px; }
  .orb { position: absolute; border-radius: 50%; filter: blur(90px); opacity: 0.48; pointer-events: none; }
  .orb1 { width: 560px; height: 560px; background: #F8B028; top: -140px; right: -140px; }
  .orb2 { width: 480px; height: 480px; background: #fb923c; bottom: -140px; left: -120px; opacity: 0.30; }
  .caps { position: absolute; top: 88px; left: 72px; right: 72px; z-index: 10; }
  .cap-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
  .cap-badge { display: inline-flex; align-items: center; gap: 10px; }
  .cap-num { background: #1E2A44; color: #F8B028; font-weight: 900; font-size: 20px; padding: 4px 14px; border-radius: 999px; }
  .cap-lbl { font-weight: 900; font-size: 21px; letter-spacing: 1.4px; text-transform: uppercase; color: #1E2A44; }
  .cap-logo { height: 54px; }
  .cap-bars { display: flex; gap: 10px; }
  .cap-seg { flex: 1; height: 8px; border-radius: 99px; background: rgba(30,42,68,0.16); overflow: hidden; }
  .cap-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #d9480f, #F8B028); border-radius: 99px; }
  .scene { position: absolute; inset: 0; padding: 180px 72px 320px; display: flex; flex-direction: column; justify-content: center; opacity: 0; pointer-events: none; transform-style: preserve-3d; }
  .pill { display: inline-flex; align-self: flex-start; background: #1E2A44; color: #F8B028; font-weight: 900; font-size: 23px; letter-spacing: 1.8px; text-transform: uppercase; padding: 12px 26px; border-radius: 999px; margin-bottom: 26px; box-shadow: 0 10px 26px rgba(19,31,54,0.18); }
  .hero-card { background: linear-gradient(155deg, #1b2c4d 0%, #0f192d 100%); color: #fff; border-radius: 40px; padding: 54px 50px; box-shadow: 0 36px 90px rgba(19,31,54,0.34); border: 3px solid rgba(248,176,40,0.45); position: relative; overflow: hidden; }
  .hero-shine { position: absolute; inset: 0; background: linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.14) 50%, transparent 65%); pointer-events: none; }
  .hero-big { font-size: 92px; font-weight: 900; color: #F8B028; line-height: 1; letter-spacing: -2.2px; margin: 16px 0 26px; }
  .hero-t { font-size: 50px; font-weight: 900; line-height: 1.14; }
  .hl { position: relative; display: inline-block; padding: 0 8px; z-index: 1; }
  .hl-bg { position: absolute; left: 0; bottom: 4px; height: 22px; background: #F8B028; border-radius: 6px; z-index: -1; width: 0%; }
  .card { background: #fff; border-radius: 36px; padding: 44px 46px; box-shadow: 0 28px 68px rgba(19,31,54,0.14); border: 2px solid rgba(30,42,68,0.1); }
  .stat-row { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; margin-top: 28px; }
  .stat { background: #fff9eb; border: 2.5px solid rgba(217,72,15,0.28); border-radius: 28px; padding: 32px 26px; box-shadow: 0 14px 32px rgba(217,72,15,0.08); }
  .stat-v { font-size: 56px; font-weight: 900; color: #d9480f; letter-spacing: -1.5px; font-variant-numeric: tabular-nums; }
  .stat-l { font-size: 24px; font-weight: 700; color: #334155; margin-top: 8px; line-height: 1.25; }
  .cal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; margin-top: 28px; }
  .cal { background: #fff; border-radius: 32px; padding: 38px 30px; border: 3px solid #1E2A44; text-align: center; box-shadow: 0 22px 48px rgba(19,31,54,0.12); position: relative; }
  .cal.hi { border-color: #d9480f; background: #fff7ed; box-shadow: 0 26px 56px rgba(217,72,15,0.18); }
  .cal-m { font-size: 22px; font-weight: 900; letter-spacing: 1.5px; color: #fff; background: #1E2A44; padding: 10px 20px; border-radius: 14px; display: inline-block; margin-bottom: 20px; }
  .cal.hi .cal-m { background: #d9480f; }
  .cal-v { font-size: 48px; font-weight: 900; color: #131f36; }
  .cal-s { font-size: 24px; font-weight: 700; color: #475569; margin-top: 10px; }
  .sello { position: absolute; right: 20px; bottom: -26px; padding: 12px 24px; border-radius: 16px; border: 5px solid #dc2626; color: #dc2626; background: rgba(255,255,255,0.96); font-weight: 900; font-size: 25px; letter-spacing: 1.8px; text-transform: uppercase; box-shadow: 0 14px 30px rgba(220,38,38,0.22); opacity: 0; }
  .claves { display: flex; flex-direction: column; gap: 20px; }
  .clave-row { display: flex; align-items: center; gap: 24px; background: #fff; border-radius: 28px; padding: 28px 32px; box-shadow: 0 16px 36px rgba(19,31,54,0.1); border-left: 12px solid #1E2A44; }
  .clave-row.verde { border-left-color: #16a34a; }
  .clave-row.amarillo { border-left-color: #eab308; }
  .clave-row.rojo { border-left-color: #dc2626; }
  .clave-dot { width: 48px; height: 48px; border-radius: 16px; background: #1E2A44; color: #F8B028; font-weight: 900; font-size: 26px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .clave-dot.verde { border-radius: 50%; background: #16a34a; width: 34px; height: 34px; }
  .clave-dot.amarillo { border-radius: 50%; background: #eab308; width: 34px; height: 34px; }
  .clave-dot.rojo { border-radius: 50%; background: #dc2626; width: 34px; height: 34px; }
  .sub-zone { position: absolute; left: 64px; right: 64px; bottom: 170px; display: flex; flex-direction: column; align-items: center; gap: 16px; z-index: 8; }
  .wave { display: flex; align-items: center; gap: 6px; height: 28px; }
  .wave span { width: 6px; border-radius: 99px; background: #d9480f; opacity: 0.7; }
  .sub-pill { background: #ffffff; color: #131f36; font-weight: 900; font-size: 40px; line-height: 1.25; padding: 18px 30px; border-radius: 24px; box-shadow: 0 16px 40px rgba(19,31,54,0.18); text-align: center; max-width: 920px; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
  .sub-w { padding: 2px 6px; border-radius: 10px; }
  .sub-w.act { background: #F8B028; color: #131f36; transform: scale(1.08); }
  .sub-w.past { color: #131f36; }
  .sub-w.fut { color: #94a3b8; }
  .brand-foot { position: absolute; left: 72px; bottom: 104px; font-weight: 800; font-size: 25px; color: #334155; opacity: 0.85; z-index: 6; }
  .cierre-box { display: flex; flex-direction: column; align-items: center; text-align: center; position: relative; }
  .perfil { width: 920px; display: flex; align-items: center; justify-content: space-between; background: #fff; border: 4px solid #1E2A44; border-radius: 34px; padding: 24px 28px; box-shadow: 0 22px 48px rgba(30,42,68,0.16); margin-top: 46px; position: relative; }
  .perfil.ok { border-color: #16a34a; box-shadow: 0 22px 52px rgba(22,163,74,0.22); }
  .av { width: 78px; height: 78px; border-radius: 50%; background: #1E2A44; border: 4px solid #F8B028; color: #F8B028; font-weight: 900; font-size: 30px; display: flex; align-items: center; justify-content: center; }
  .btn-seg { background: #2563eb; color: #fff; font-weight: 900; font-size: 27px; padding: 14px 28px; border-radius: 999px; box-shadow: 0 8px 22px rgba(37,99,235,0.35); }
  .btn-seg.ok { background: #16a34a; box-shadow: 0 8px 22px rgba(22,163,74,0.38); }
  .org-pills { display: flex; gap: 26px; margin-top: 32px; }
  .org-pill { display: inline-flex; align-items: center; gap: 14px; padding: 14px 30px; border-radius: 999px; background: rgba(255,255,255,0.92); border: 2px solid rgba(30,42,68,0.16); box-shadow: 0 8px 20px rgba(30,42,68,0.08); font-weight: 800; font-size: 26px; color: #131f36; }
  .spark { position: absolute; width: 14px; height: 14px; border-radius: 50%; background: #F8B028; pointer-events: none; opacity: 0; }
</style>
</head>
<body>
<div class="stage">
  <div class="cam" id="cam">
    <div class="grid-bg" id="gridBg"></div>
    <div class="orb orb1" id="orb1"></div>
    <div class="orb orb2" id="orb2"></div>
    <div class="caps" id="caps">
      <div class="cap-head">
        <div class="cap-badge"><span class="cap-num" id="capNum">1/${nEsc}</span><span class="cap-lbl" id="capLbl"></span></div>
        ${logoUri ? `<img src="${logoUri}" class="cap-logo" />` : ''}
      </div>
      <div class="cap-bars">${d.escenas.map((_, k) => `<div class="cap-seg"><div class="cap-fill" id="cf${k}"></div></div>`).join('')}</div>
    </div>
    ${d.escenas.map((e, i) => renderEscenaHtml(e, i)).join('')}
    <div class="scene" id="s${nEsc}" style="padding-top:150px">
      <div class="cierre-box">
        ${logoUri ? `<img src="${logoUri}" style="width:410px;margin-bottom:50px" />` : ''}
        <div style="font-size:56px;font-weight:900;line-height:1.14;text-transform:uppercase;max-width:880px">${em(d.cierre.leccion)}</div>
        <div class="perfil" id="perfilCard">
          <div style="display:flex;align-items:center;gap:18px;text-align:left">
            <div class="av">CG</div>
            <div>
              <div style="font-weight:900;font-size:26px;color:#0f172a">${esc(cuenta)}</div>
              <div style="font-weight:700;font-size:22px;color:#475569;margin-top:4px">Contabilidad, impuestos y caja pyme</div>
            </div>
          </div>
          <div class="btn-seg" id="btnSeg">+ Seguir</div>
          <div id="sparks"></div>
        </div>
        ${bajadaCierre ? `<div style="margin-top:26px;font-weight:700;font-size:30px;color:#1e293b;max-width:820px">${esc(bajadaCierre)}</div>` : ''}
        <div class="org-pills" id="cPills">
          <div class="org-pill">🔖 Guardar</div>
          <div class="org-pill">✈ Compartir</div>
        </div>
      </div>
    </div>
    <div class="sub-zone" id="subZone">
      <div class="wave" id="wave"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
      <div class="sub-pill" id="subPill"></div>
    </div>
    <div class="brand-foot" id="brandFoot">${esc(cuenta)}</div>
  </div>
</div>
<script>
const TRAMOS = ${JSON.stringify(tramos)};
const VOCES = ${JSON.stringify(textosVoz)};
const ESCENAS = ${JSON.stringify(d.escenas)};
const N_ESC = ${nEsc};
const spring = (t) => (t <= 0 ? 0 : t >= 1.2 ? 1 : 1 - Math.exp(-7.5 * t) * Math.cos(12.5 * t));
const clamp = (x) => Math.max(0, Math.min(1, x));
const sparksBox = document.getElementById('sparks');
const sparkEls = [];
for (let i = 0; i < 10; i++) {
  const sp = document.createElement('div');
  sp.className = 'spark';
  sparksBox.appendChild(sp);
  sparkEls.push({el: sp, ang: (i / 10) * Math.PI * 2, dist: 58 + (i % 3) * 26});
}
window.__seek = (t) => {
  document.getElementById('orb1').style.transform = 'translate(' + (Math.sin(t * 0.85) * 42).toFixed(1) + 'px,' + (Math.cos(t * 0.7) * 32).toFixed(1) + 'px)';
  document.getElementById('orb2').style.transform = 'translate(' + (Math.cos(t * 0.65) * 36).toFixed(1) + 'px,' + (Math.sin(t * 0.75) * 28).toFixed(1) + 'px)';
  document.getElementById('gridBg').style.transform = 'translate(' + ((t * 10) % 38).toFixed(1) + 'px,' + ((t * 6) % 38).toFixed(1) + 'px)';
  let active = TRAMOS.length - 1;
  for (let i = 0; i < TRAMOS.length; i++) {
    if (t >= TRAMOS[i].start && t < TRAMOS[i].start + TRAMOS[i].dur) { active = i; break; }
  }
  const tr = TRAMOS[active];
  const lt = Math.max(0, t - tr.start);
  const enCierre = active === N_ESC;
  const eAct = enCierre ? null : ESCENAS[active];
  let shakeX = 0, shakeY = 0;
  if (!enCierre && (eAct.tipo === 'portada' || eAct.tipo === 'alerta') && lt > 0.24 && lt < 0.52) {
    const k = Math.exp(-14 * (lt - 0.24)); shakeX = Math.sin(lt * 90) * 9 * k; shakeY = Math.cos(lt * 80) * 7 * k;
  } else if (!enCierre && eAct.tipo === 'comparativa' && eAct.sello && lt > 1.42 && lt < 1.78) {
    const k = Math.exp(-12 * (lt - 1.42)); shakeX = Math.sin(lt * 95) * 12 * k; shakeY = Math.cos(lt * 85) * 10 * k;
  }
  const zoomCam = enCierre ? 1 : (1 + 0.028 * clamp(lt / tr.dur));
  document.getElementById('cam').style.transform = 'translate(' + shakeX.toFixed(1) + 'px,' + shakeY.toFixed(1) + 'px) scale(' + zoomCam.toFixed(4) + ')';
  document.getElementById('caps').style.opacity = enCierre ? '0' : '1';
  if (!enCierre) {
    document.getElementById('capNum').textContent = (active + 1) + '/' + N_ESC;
    document.getElementById('capLbl').textContent = (eAct.capitulo || eAct.etiqueta || 'CLAVE').slice(0, 22);
    for (let c = 0; c < N_ESC; c++) {
      const pct = c < active ? 100 : c === active ? clamp(lt / tr.dur) * 100 : 0;
      document.getElementById('cf' + c).style.width = pct.toFixed(1) + '%';
    }
  }
  for (let i = 0; i <= N_ESC; i++) {
    const el = document.getElementById('s' + i);
    if (i === active) {
      const sp = spring(lt);
      el.style.opacity = String(clamp(lt / 0.18));
      el.style.transform = 'translateY(' + ((1 - sp) * 65).toFixed(1) + 'px) rotateX(' + ((1 - sp) * 10).toFixed(2) + 'deg) scale(' + (0.92 + 0.08 * sp).toFixed(4) + ')';
    } else {
      el.style.opacity = '0';
    }
  }
  if (!enCierre) {
    const hlEl = document.getElementById('hl' + active);
    if (hlEl) hlEl.style.width = (clamp((lt - 0.22) / 0.55) * 100).toFixed(1) + '%';
    if (eAct.tipo === 'portada' || eAct.tipo === 'alerta') {
      const sh = document.getElementById('shine' + active);
      if (sh) sh.style.transform = 'translateX(' + (-120 + clamp((lt - 0.35) / 0.9) * 260).toFixed(1) + '%)';
      const big = document.getElementById('big' + active);
      if (big) big.style.transform = 'scale(' + (0.86 + 0.14 * spring(lt - 0.16)).toFixed(4) + ')';
    } else if (eAct.tipo === 'cifras') {
      const a = document.getElementById('stA' + active), b = document.getElementById('stB' + active);
      const spA = spring(lt - 0.35), spB = spring(lt - 0.90);
      if (a) { a.style.opacity = String(clamp((lt - 0.35) / 0.2)); a.style.transform = 'translateY(' + ((1 - spA) * 44).toFixed(1) + 'px)'; }
      if (b) { b.style.opacity = String(clamp((lt - 0.90) / 0.2)); b.style.transform = 'translateY(' + ((1 - spB) * 44).toFixed(1) + 'px)'; }
    } else if (eAct.tipo === 'comparativa') {
      const a = document.getElementById('cA' + active), b = document.getElementById('cB' + active), sel = document.getElementById('sello' + active);
      const spA = spring(lt - 0.28), spB = spring(lt - 0.78);
      if (a) { a.style.opacity = String(clamp((lt - 0.28) / 0.2)); a.style.transform = 'translateX(' + ((1 - spA) * -46).toFixed(1) + 'px)'; }
      if (b) { b.style.opacity = String(clamp((lt - 0.78) / 0.2)); b.style.transform = 'translateX(' + ((1 - spB) * 46).toFixed(1) + 'px) scale(' + (0.92 + 0.08 * spB).toFixed(4) + ')'; }
      if (sel) { const kSel = clamp((lt - 1.42) / 0.14); sel.style.opacity = String(kSel); sel.style.transform = 'rotate(-9deg) scale(' + (2.3 - 1.3 * kSel).toFixed(3) + ')'; }
    } else if (eAct.tipo === 'claves') {
      for (let k = 0; k < 3; k++) {
        const cl = document.getElementById('cl' + active + '_' + k);
        if (!cl) continue;
        const dt = lt - (0.28 + k * 0.46);
        const sp = spring(dt);
        cl.style.opacity = String(clamp(dt / 0.2));
        cl.style.transform = 'translateX(' + ((1 - sp) * 56).toFixed(1) + 'px)';
      }
    }
  }
  document.getElementById('subZone').style.opacity = enCierre ? '0' : '1';
  document.getElementById('brandFoot').style.opacity = enCierre ? '0' : '0.85';
  if (!enCierre) {
    const words = VOCES[active].split(/\\s+/).filter(Boolean);
    const prog = clamp((lt - 0.08) / Math.max(0.5, tr.vozDur - 0.1));
    const idxW = Math.min(words.length - 1, Math.floor(prog * words.length));
    const winStart = Math.floor(idxW / 5) * 5;
    const chunk = words.slice(winStart, winStart + 5);
    document.getElementById('subPill').innerHTML = chunk.map((w, k) => {
      const gi = winStart + k;
      const cls = gi === idxW ? 'act' : gi < idxW ? 'past' : 'fut';
      return '<span class="sub-w ' + cls + '">' + w + '</span>';
    }).join('');
    document.querySelectorAll('#wave span').forEach((b, k) => {
      b.style.height = (8 + Math.abs(Math.sin(t * 14 + k * 0.9)) * 20).toFixed(1) + 'px';
    });
  } else {
    const sig = lt >= 1.18;
    const pulso = lt >= 1.08 && lt <= 1.30 ? 1 - 0.12 * Math.sin(((lt - 1.08) / 0.22) * Math.PI) : 1;
    document.getElementById('perfilCard').className = 'perfil' + (sig ? ' ok' : '');
    const btn = document.getElementById('btnSeg');
    btn.className = 'btn-seg' + (sig ? ' ok' : '');
    btn.textContent = sig ? '✓ Siguiendo' : '+ Seguir';
    btn.style.transform = 'scale(' + pulso.toFixed(3) + ')';
    const kSp = clamp((lt - 1.18) / 0.55);
    sparkEls.forEach((s) => {
      if (lt < 1.18 || kSp >= 1) { s.el.style.opacity = '0'; return; }
      const r = s.dist * kSp;
      s.el.style.left = (800 + Math.cos(s.ang) * r).toFixed(1) + 'px';
      s.el.style.top = (62 + Math.sin(s.ang) * r).toFixed(1) + 'px';
      s.el.style.opacity = String((1 - kSp).toFixed(2));
    });
    const spPills = spring(lt - 0.75);
    document.getElementById('cPills').style.opacity = String(clamp((lt - 0.75) / 0.25));
    document.getElementById('cPills').style.transform = 'translateY(' + ((1 - spPills) * 24).toFixed(1) + 'px)';
  }
};
window.__seek(0);
</script>
</body>
</html>`;
fs.writeFileSync(htmlPath, html, 'utf8');

// 4. Renderizar frames vía Chrome CDP + FFmpeg
console.log('▶ Renderizando frames vía Chrome CDP + FFmpeg…');
const port = 9247;
const ch = spawn(CHROME, ['--headless=new', '--no-sandbox', '--disable-gpu', `--remote-debugging-port=${port}`, `--window-size=${W},${H}`, '--hide-scrollbars', `file://${htmlPath}`], {stdio: 'ignore'});
await new Promise((r) => setTimeout(r, 1800));
const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const ws = new WebSocket(tabs[0].webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let reqId = 0;
const send = (method, params = {}) => new Promise((res) => {
  const id = ++reqId;
  const fn = (ev) => { const m = JSON.parse(ev.data); if (m.id === id) { ws.removeEventListener('message', fn); res(m.result); } };
  ws.addEventListener('message', fn);
  ws.send(JSON.stringify({id, method, params}));
});
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', {width: W, height: H, deviceScaleFactor: 1, mobile: false});

const nombreOut = 'hyperframes-' + slug(d.slug || d.titulo || path.basename(rutaJson, '.json')).replace(/^hyperframes-/, '');
const outMp4 = path.join('salida', `${nombreOut}.mp4`);
const outPortada = path.join('salida', `${nombreOut}-portada.png`);
const ff = spawn('ffmpeg', [
  '-loglevel', 'error', '-y',
  '-f', 'image2pipe', '-vcodec', 'mjpeg', '-r', String(FPS), '-i', '-',
  '-i', audioOut,
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '21', '-preset', 'veryfast',
  '-c:a', 'copy', '-shortest', outMp4,
], {stdio: ['pipe', 'inherit', 'inherit']});

for (let f = 0; f < totalFrames; f++) {
  const t = f / FPS;
  await send('Runtime.evaluate', {expression: `window.__seek(${t.toFixed(4)})`});
  const shot = await send('Page.captureScreenshot', {format: 'jpeg', quality: 90});
  const buf = Buffer.from(shot.data, 'base64');
  if (f === Math.round(0.8 * FPS)) fs.writeFileSync(outPortada, buf);
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
}
ff.stdin.end();
await new Promise((r) => ff.on('close', r));
ws.close();
ch.kill();

execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', outPortada, outPortada + '.png'], {stdio: 'pipe'});
fs.renameSync(outPortada + '.png', outPortada);
if (d.pie) fs.writeFileSync(path.join('salida', `${nombreOut}.txt`), d.pie.trim() + '\n', 'utf8');
fs.rmSync(tmpDir, {recursive: true, force: true});

const elapsed = ((Date.now() - t0All) / 1000).toFixed(1);
console.log(`✅ Video HyperFrames listo en ${elapsed}s: ${outMp4}`);
