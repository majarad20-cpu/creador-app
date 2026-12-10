// Motor de Carrusel Editorial (1080×1350, formato 4:5 vertical para Instagram / TikTok / LinkedIn)
// Genera láminas PNG nítidas con HTML/CSS + Chrome headless en ~5 segundos, con cierre orgánico de marca
// y validación automática del texto de publicación (sin llamados a la acción ni 👇).
//
// Uso: node generador/carrusel-editorial.mjs carruseles/mi-carrusel.json

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
import {pideAccion} from './organico.mjs';
import {htmlTipografico} from './tipografico.mjs';
import {htmlManuscrita} from './manuscrita.mjs';
import {conElementos} from './elementos.mjs';

const CHROME = [
  process.env.REMOTION_CHROME,
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].find((p) => p && fs.existsSync(p));

if (!CHROME) {
  console.error('✖ No se encontró Chrome/Chromium para renderizar el carrusel.');
  process.exit(1);
}

const rutaJson = process.argv[2];
if (!rutaJson || !fs.existsSync(rutaJson)) {
  console.error('Uso: node generador/carrusel-editorial.mjs <archivo.json>');
  process.exit(1);
}

const d = JSON.parse(fs.readFileSync(rutaJson, 'utf8'));

// Validación orgánica del texto de publicación (pie)
const errOrg = pideAccion({pie: d.pie || ''});
if (errOrg && !process.argv.includes('--permitir-llamados')) {
  console.error(`\n✖ ${rutaJson}: ${errOrg}`);
  process.exit(1);
}

const slug = (s) =>
  String(s || 'carrusel')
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

// Resalta *palabras* en color acento
const em = (s, color = '#d9480f') =>
  esc(s).replace(/\*([^*]+)\*/g, `<span style="color:${color}">$1</span>`);

const logoPath = path.resolve('public/marca/logo.png');
const logoUri = fs.existsSync(logoPath)
  ? `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}`
  : '';

// ===== Elementos tomados de KANVA: íconos (Font Awesome 6 sólido), insignias y variantes =====
const faPath = path.resolve('public/marca/fuentes/FA6-solid.woff2');
const FA_FONT = fs.existsSync(faPath) ? `@font-face{font-family:'FA6';font-weight:900;src:url(data:font/woff2;base64,${fs.readFileSync(faPath).toString('base64')}) format('woff2')}` : '';
const FA_CODES = (() => { try { return JSON.parse(fs.readFileSync(path.resolve('generador/fa-codigos.json'), 'utf8')); } catch { return {}; } })();
const ico = (n, extra = '') => (FA_CODES[n] ? `<span class="fa" ${extra}>&#x${FA_CODES[n]};</span>` : '');
const INSIGNIAS = {
  alerta: {i: 'triangle-exclamation', t: 'Alerta SII', bg: '#DC2626', fg: '#FFFFFF'},
  propyme: {i: 'star', t: 'Pro Pyme', bg: '#F8B028', fg: '#131f36'},
  dato: {i: 'lightbulb', t: 'Dato clave', bg: '#1E2A44', fg: '#FCC03C'},
  laboral: {i: 'briefcase', t: 'Laboral', bg: '#0f766e', fg: '#FFFFFF'},
  plazo: {i: 'calendar-day', t: 'Plazo', bg: '#d9480f', fg: '#FFFFFF'},
};
const insignia = (k) => { const b = INSIGNIAS[k]; return b ? `<div style="margin-bottom:22px"><span class="insig" style="background:${b.bg};color:${b.fg}">${ico(b.i)} ${b.t}</span></div>` : ''; };
const numOf = (v) => typeof v === 'number' ? v : parseFloat(String(v ?? '').replace(/\./g, '').replace(',', '.').replace(/[^0-9.\-]/g, '')) || 0;

const cuenta = d.cuenta || '@creandogestion_contabilidad';
const categoria = d.categoria || 'CONTABILIDAD CHILE';
const laminas = d.laminas || [];
const total = laminas.length;

const CSS_BASE = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800;900&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1080px; height: 1350px; overflow: hidden; font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; -webkit-font-smoothing: antialiased; }
  .slide {
    width: 1080px; height: 1350px; position: relative; display: flex; flex-direction: column;
    background: radial-gradient(circle at 85% 15%, #fff9e8 0%, #fef0c7 55%, #fde6ad 100%);
    color: #131f36; padding: 58px 66px 52px;
  }
  .slide.dark {
    background: radial-gradient(circle at 85% 15%, #1d2d4e 0%, #131f36 60%, #0b1324 100%);
    color: #ffffff;
  }
  .dots {
    position: absolute; inset: 0; pointer-events: none; opacity: 0.22;
    background-image: radial-gradient(#1E2A44 1.5px, transparent 1.5px);
    background-size: 32px 32px;
  }
  .slide.dark .dots {
    opacity: 0.14;
    background-image: radial-gradient(#F8B028 1.5px, transparent 1.5px);
  }
  .top {
    position: relative; z-index: 2; display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 36px;
  }
  .pill {
    display: inline-flex; align-items: center; gap: 10px;
    background: rgba(30, 42, 68, 0.08); color: #1E2A44;
    font-weight: 800; font-size: 20px; letter-spacing: 1.4px; text-transform: uppercase;
    padding: 10px 22px; border-radius: 999px; border: 1.5px solid rgba(30, 42, 68, 0.14);
  }
  .slide.dark .pill {
    background: rgba(248, 176, 40, 0.16); color: #F8B028; border-color: rgba(248, 176, 40, 0.35);
  }
  .prog { display: flex; align-items: center; gap: 14px; font-weight: 800; font-size: 20px; color: #475569; }
  .slide.dark .prog { color: #cbd5e1; }
  .prog-bar { width: 130px; height: 8px; border-radius: 99px; background: rgba(30,42,68,0.14); overflow: hidden; }
  .slide.dark .prog-bar { background: rgba(255,255,255,0.16); }
  .prog-fill { height: 100%; background: #d9480f; border-radius: 99px; }
  .slide.dark .prog-fill { background: #F8B028; }
  .body { position: relative; z-index: 2; flex: 1; display: flex; flex-direction: column; justify-content: center; }
  .foot {
    position: relative; z-index: 2; display: flex; align-items: center; justify-content: space-between;
    padding-top: 26px; margin-top: 24px; border-top: 2px solid rgba(30, 42, 68, 0.1);
    font-size: 22px; font-weight: 700; color: #334155;
  }
  .slide.dark .foot { border-top-color: rgba(255, 255, 255, 0.14); color: #cbd5e1; }
  .cuenta { display: flex; align-items: center; gap: 10px; }
  .cue {
    display: inline-flex; align-items: center; gap: 8px;
    color: #d9480f; font-weight: 800;
  }
  .slide.dark .cue { color: #F8B028; }
  .h1 { font-size: 64px; font-weight: 900; line-height: 1.08; letter-spacing: -1.4px; }
  .h2 { font-size: 50px; font-weight: 900; line-height: 1.12; letter-spacing: -1px; margin-bottom: 24px; }
  .lead { font-size: 29px; font-weight: 600; line-height: 1.38; color: #334155; }
  .slide.dark .lead { color: #cbd5e1; }
  .card {
    background: #ffffff; border-radius: 30px; padding: 34px 38px;
    border: 2px solid rgba(30, 42, 68, 0.1); box-shadow: 0 20px 48px rgba(30, 42, 68, 0.1);
  }
  .badge-num {
    display: inline-block; background: #F8B028; color: #131f36;
    font-weight: 900; font-size: 46px; padding: 14px 30px; border-radius: 22px;
    letter-spacing: -0.5px; margin-bottom: 28px; box-shadow: 0 12px 30px rgba(248,176,40,0.32);
  }
  .nota-pie {
    margin-top: 22px; font-size: 22px; font-weight: 600; color: #475569; line-height: 1.35;
  }
  /* Comparativa */
  .comp-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; margin-top: 10px; }
  .comp-col {
    background: #ffffff; border-radius: 28px; padding: 34px 30px;
    border: 2.5px solid rgba(30, 42, 68, 0.1); box-shadow: 0 16px 38px rgba(30, 42, 68, 0.08);
    display: flex; flex-direction: column; justify-content: space-between;
  }
  .comp-col.dest { border-color: #d9480f; background: #fff9f5; box-shadow: 0 20px 44px rgba(217, 72, 15, 0.14); }
  .comp-tag {
    display: inline-block; align-self: flex-start; font-size: 20px; font-weight: 800; letter-spacing: 1px;
    text-transform: uppercase; padding: 8px 18px; border-radius: 999px;
    background: #e2e8f0; color: #1E2A44; margin-bottom: 20px;
  }
  .comp-col.dest .comp-tag { background: #d9480f; color: #ffffff; }
  .comp-val { font-size: 62px; font-weight: 900; letter-spacing: -1.5px; color: #131f36; margin: 10px 0 14px; font-variant-numeric: tabular-nums; }
  .comp-col.dest .comp-val { color: #d9480f; }
  .comp-sub { font-size: 25px; font-weight: 600; color: #475569; line-height: 1.35; }
  .comp-diff {
    margin-top: 26px; background: #1E2A44; color: #ffffff; border-radius: 24px;
    padding: 24px 32px; font-size: 27px; font-weight: 700; line-height: 1.32;
    display: flex; align-items: center; gap: 18px;
  }
  .comp-diff strong { color: #F8B028; font-weight: 900; }
  /* Fórmula */
  .eq-box {
    background: #131f36; color: #ffffff; border-radius: 30px; padding: 40px 42px;
    text-align: center; box-shadow: 0 22px 50px rgba(19, 31, 54, 0.24); margin-bottom: 26px;
  }
  .eq-label { font-size: 21px; font-weight: 800; letter-spacing: 1.6px; text-transform: uppercase; color: #F8B028; margin-bottom: 16px; }
  .eq-main { font-size: 56px; font-weight: 900; letter-spacing: -1px; font-variant-numeric: tabular-nums; line-height: 1.15; }
  .eq-res { font-size: 32px; font-weight: 700; color: #cbd5e1; margin-top: 16px; }
  /* Tabla */
  table.tb { width: 100%; border-collapse: separate; border-spacing: 0; background: #ffffff; border-radius: 26px; overflow: hidden; border: 2px solid rgba(30,42,68,0.12); box-shadow: 0 18px 42px rgba(30,42,68,0.09); }
  table.tb th {
    background: #1E2A44; color: #ffffff; font-size: 22px; font-weight: 800;
    text-transform: uppercase; letter-spacing: 0.8px; padding: 22px 24px; text-align: left;
  }
  table.tb th.num, table.tb td.num { text-align: right; font-variant-numeric: tabular-nums; }
  table.tb td { font-size: 27px; font-weight: 700; padding: 22px 24px; border-bottom: 1.5px solid #e2e8f0; color: #1e293b; }
  table.tb tr:last-child td { border-bottom: none; }
  table.tb tr:nth-child(even) td { background: #f8fafc; }
  table.tb td.hi { color: #d9480f; font-weight: 900; }
  /* Checklist / pasos */
  .list { display: flex; flex-direction: column; gap: 18px; }
  .item {
    display: flex; align-items: flex-start; gap: 22px; background: #ffffff;
    border-radius: 24px; padding: 24px 28px; border: 2px solid rgba(30,42,68,0.09);
    box-shadow: 0 12px 28px rgba(30,42,68,0.06);
  }
  .item-num {
    width: 52px; height: 52px; border-radius: 16px; background: #1E2A44; color: #F8B028;
    font-weight: 900; font-size: 26px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .item-t { font-size: 28px; font-weight: 800; color: #131f36; line-height: 1.2; }
  .item-d { font-size: 23px; font-weight: 600; color: #475569; margin-top: 6px; line-height: 1.32; }
  /* Semáforo */
  .sem { display: flex; flex-direction: column; gap: 20px; }
  .sem-row {
    display: flex; align-items: center; gap: 24px; background: #ffffff; border-radius: 26px;
    padding: 26px 30px; border-left: 12px solid #16a34a; box-shadow: 0 14px 32px rgba(30,42,68,0.08);
  }
  .sem-row.amarillo { border-left-color: #eab308; }
  .sem-row.rojo { border-left-color: #dc2626; }
  .sem-dot { width: 34px; height: 34px; border-radius: 50%; background: #16a34a; flex-shrink: 0; }
  .sem-row.amarillo .sem-dot { background: #eab308; }
  .sem-row.rojo .sem-dot { background: #dc2626; }
  /* Chat / Caso real ficticio */
  .chat-wrap { display: flex; flex-direction: column; gap: 20px; }
  .bub {
    max-width: 84%; border-radius: 26px; padding: 24px 30px; font-size: 27px; font-weight: 700; line-height: 1.35;
    box-shadow: 0 12px 28px rgba(30,42,68,0.08);
  }
  .bub.cli { align-self: flex-start; background: #ffffff; color: #131f36; border: 2px solid rgba(30,42,68,0.1); border-bottom-left-radius: 8px; }
  .bub.con { align-self: flex-end; background: #1E2A44; color: #ffffff; border-bottom-right-radius: 8px; }
  .bub-who { font-size: 18px; font-weight: 800; letter-spacing: 0.9px; text-transform: uppercase; margin-bottom: 8px; opacity: 0.72; }
  .bub.con .bub-who { color: #F8B028; opacity: 1; }
  /* ===== Plantillas nuevas (propuesta Claude) ===== */
  .duo { display: flex; flex-direction: column; gap: 22px; }
  .duo-card { border-radius: 28px; padding: 30px 34px; background: #ffffff; box-shadow: 0 16px 36px rgba(30,42,68,0.09); border: 2.5px solid rgba(30,42,68,0.1); }
  .duo-card.no { border-color: #dc2626; background: #fff6f5; }
  .duo-card.si { border-color: #16a34a; background: #f3fbf5; }
  .duo-tag { display: inline-flex; align-items: center; gap: 12px; font-size: 22px; font-weight: 900; letter-spacing: 1.4px; text-transform: uppercase; padding: 8px 20px; border-radius: 999px; margin-bottom: 16px; color: #ffffff; }
  .duo-card.no .duo-tag { background: #dc2626; }
  .duo-card.si .duo-tag { background: #16a34a; }
  .duo-txt { font-size: 32px; font-weight: 800; line-height: 1.28; color: #131f36; }
  .duo-sub { font-size: 24px; font-weight: 600; color: #475569; margin-top: 10px; line-height: 1.35; }
  .hero-num { font-size: 190px; font-weight: 900; letter-spacing: -6px; line-height: 0.95; color: #d9480f; font-variant-numeric: tabular-nums; }
  .slide.dark .hero-num { color: #F8B028; }
  .hero-unit { font-size: 44px; font-weight: 900; color: #131f36; margin-top: 14px; line-height: 1.15; }
  .slide.dark .hero-unit { color: #ffffff; }
  .fuente { display: inline-flex; margin-top: 28px; font-size: 21px; font-weight: 800; letter-spacing: 0.6px; color: #1E2A44; background: rgba(30,42,68,0.08); padding: 10px 20px; border-radius: 14px; }
  .slide.dark .fuente { color: #F8B028; background: rgba(248,176,40,0.14); }
  .qa-q { font-size: 54px; font-weight: 900; line-height: 1.12; letter-spacing: -1px; color: #131f36; }
  .qa-q::before { content: '¿'; color: #d9480f; }
  .qa-a { margin-top: 30px; background: #1E2A44; color: #ffffff; border-radius: 28px; padding: 34px 38px; font-size: 31px; font-weight: 700; line-height: 1.35; }
  .qa-a b { color: #F8B028; }
  .cal { display: flex; gap: 34px; align-items: center; }
  .cal-hoja { width: 300px; flex-shrink: 0; border-radius: 30px; overflow: hidden; background: #ffffff; box-shadow: 0 22px 48px rgba(30,42,68,0.16); text-align: center; }
  .cal-mes { background: #d9480f; color: #ffffff; font-size: 34px; font-weight: 900; letter-spacing: 3px; padding: 18px 0; text-transform: uppercase; }
  .cal-dia { font-size: 150px; font-weight: 900; color: #131f36; line-height: 1.1; padding: 10px 0 4px; }
  .cal-sem { font-size: 26px; font-weight: 800; color: #475569; padding-bottom: 22px; text-transform: uppercase; letter-spacing: 1.5px; }
  .cal-que { font-size: 38px; font-weight: 900; line-height: 1.2; color: #131f36; }
  .cal-det { font-size: 26px; font-weight: 600; color: #475569; margin-top: 14px; line-height: 1.35; }
  .tl { position: relative; display: flex; flex-direction: column; gap: 24px; padding-left: 8px; }
  .tl::before { content: ''; position: absolute; left: 39px; top: 30px; bottom: 30px; width: 5px; background: rgba(217,72,15,0.3); border-radius: 4px; }
  .tl-row { position: relative; display: flex; gap: 26px; align-items: flex-start; }
  .tl-num { width: 64px; height: 64px; border-radius: 50%; background: #d9480f; color: #ffffff; font-weight: 900; font-size: 30px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; border: 6px solid #fef0c7; position: relative; z-index: 1; }
  .tl-box { background: #ffffff; border-radius: 22px; padding: 20px 26px; flex: 1; box-shadow: 0 10px 26px rgba(30,42,68,0.07); }
  .cita-wrap { flex: 1; display: flex; flex-direction: column; justify-content: center; }
  .cita-marca { font-size: 200px; line-height: 0.6; color: #F8B028; font-weight: 900; height: 100px; }
  .cita-txt { font-size: 62px; font-weight: 900; line-height: 1.14; letter-spacing: -1.2px; }
  .cita-autor { margin-top: 30px; font-size: 26px; font-weight: 800; color: #475569; letter-spacing: 0.5px; }
  .slide.dark .cita-autor { color: #cbd5e1; }
  .def-palabra { font-size: 84px; font-weight: 900; letter-spacing: -2px; color: #131f36; line-height: 1; }
  .def-tipo { font-size: 24px; font-weight: 800; color: #d9480f; letter-spacing: 1.4px; text-transform: uppercase; margin: 16px 0 26px; }
  .def-txt { font-size: 34px; font-weight: 700; line-height: 1.36; color: #1e293b; }
  .def-ej { margin-top: 28px; border-left: 8px solid #F8B028; background: #ffffff; border-radius: 0 22px 22px 0; padding: 22px 28px; font-size: 27px; font-weight: 700; color: #334155; line-height: 1.35; }
  .tips-n { font-size: 150px; font-weight: 900; color: #F8B028; line-height: 0.9; letter-spacing: -4px; }

  ${FA_FONT}
  .fa{font-family:'FA6';font-weight:900;font-style:normal;line-height:1;display:inline-block}
  .insig{display:inline-flex;align-items:center;gap:12px;font-weight:900;font-size:24px;letter-spacing:1px;text-transform:uppercase;padding:10px 22px;border-radius:999px;box-shadow:0 8px 18px rgba(0,0,0,.12)}
  .tile{width:120px;height:120px;border-radius:30px;background:#1E2A44;color:#F8B028;display:flex;align-items:center;justify-content:center;font-size:58px;box-shadow:0 14px 30px rgba(30,42,68,.22);margin-bottom:30px}
  .slide.dark .tile{background:#F8B028;color:#131f36}
  /* Variantes decorativas (KANVA) */
  .v-banda{position:absolute;left:0;right:0;top:0;height:150px;background:#1E2A44;z-index:1}
  .slide.dark .v-banda{background:#F8B028}
  .v-lateral{position:absolute;left:0;top:0;bottom:0;width:34px;background:#F8B028;z-index:1}
  .v-marco{position:absolute;inset:18px;border:14px solid #1E2A44;border-radius:28px;z-index:1;pointer-events:none}
  .slide.dark .v-marco{border-color:#F8B028}
  .v-geo1{position:absolute;right:-90px;top:-90px;width:300px;height:300px;border-radius:50%;background:#F8B028;opacity:.9;z-index:1}
  .v-geo2{position:absolute;left:-60px;bottom:120px;width:180px;height:180px;background:#d9480f;transform:rotate(18deg);border-radius:28px;opacity:.85;z-index:1}
  .v-geo3{position:absolute;right:120px;bottom:-70px;width:160px;height:160px;border-radius:50%;border:22px solid #1E2A44;opacity:.25;z-index:1}
  .v-num{position:absolute;right:30px;bottom:60px;font-size:520px;font-weight:900;line-height:.8;color:#1E2A44;opacity:.07;z-index:1;letter-spacing:-20px}
  .slide.dark .v-num{color:#F8B028;opacity:.12}
  .v-degradado{position:absolute;inset:0;background:linear-gradient(160deg,rgba(248,176,40,.35),rgba(217,72,15,.12) 50%,transparent 75%);z-index:0}
  .slide.v-banda-on .top .pill{background:rgba(255,255,255,.14);color:#F8B028;border-color:rgba(248,176,40,.4)}
  .slide.v-banda-on .top .prog{color:#cbd5e1}
  /* Íconos en grilla */
  .ico-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:8px}
  .ico-grid.c3{grid-template-columns:1fr 1fr 1fr}
  .ico-cell{background:#fff;border-radius:28px;padding:40px 26px;text-align:center;box-shadow:0 12px 28px rgba(30,42,68,.08);border:2px solid rgba(30,42,68,.08)}
  .ico-cell .fa{font-size:84px;color:#d9480f;margin-bottom:16px}
  .ico-cell .t{font-size:33px;font-weight:800;line-height:1.25;color:#131f36}
  .ico-cell .d{font-size:24px;font-weight:600;line-height:1.3;color:#475569;margin-top:6px}
  /* Gráfico de barras */
  .bars{display:flex;flex-direction:column;gap:22px;margin-top:10px}
  .bar-row{display:grid;grid-template-columns:200px 1fr 190px;align-items:center;gap:18px}
  .bar-lab{font-size:32px;font-weight:800;text-align:right;color:#131f36}
  .bar-track{height:70px;border-radius:14px;background:rgba(30,42,68,.08);overflow:hidden}
  .bar-fill{height:100%;border-radius:14px;background:#1E2A44;opacity:.8}
  .bar-fill.max{background:#d9480f;opacity:1}
  .bar-val{font-size:34px;font-weight:900;color:#131f36}
  .slide.dark .bar-lab,.slide.dark .bar-val{color:#fff}
  .slide.dark .bar-track{background:rgba(255,255,255,.12)}
  .slide.dark .bar-fill{background:#94A3B8}
  .slide.dark .bar-fill.max{background:#F8B028}
  /* Medidor */
  .meter-top{display:flex;justify-content:space-between;align-items:flex-end;margin:10px 0 18px}
  .meter-lvl{font-size:32px;font-weight:900;letter-spacing:1px}
  .meter-pct{font-size:90px;font-weight:900;line-height:1}
  .meter-track{height:58px;border-radius:30px;background:rgba(30,42,68,.1);border:2px solid rgba(30,42,68,.12);overflow:hidden}
  .meter-fill{height:100%;border-radius:30px}
  .meter-lbls{display:flex;justify-content:space-between;font-size:25px;font-weight:800;letter-spacing:2px;opacity:.6;margin-top:12px}
  /* Línea de tiempo */
  .tline{position:relative;display:flex;flex-direction:column;gap:22px;padding-left:40px;margin-top:10px}
  .tline::before{content:'';position:absolute;left:14px;top:12px;bottom:12px;width:5px;background:#F8B028;border-radius:3px}
  .tl-it{position:relative;background:#fff;border-radius:22px;padding:20px 26px;box-shadow:0 10px 24px rgba(30,42,68,.07)}
  .tl-it::before{content:'';position:absolute;left:-36px;top:26px;width:22px;height:22px;border-radius:50%;background:#d9480f;border:5px solid #fef0c7}
  .tl-f{font-size:25px;font-weight:900;letter-spacing:1.5px;color:#d9480f;text-transform:uppercase}
  .tl-q{font-size:33px;font-weight:700;color:#131f36;margin-top:4px;line-height:1.3}
  /* Cálculo */
  .calc{background:#fff;border-radius:28px;padding:26px 34px;box-shadow:0 16px 36px rgba(30,42,68,.1);border:2px solid rgba(30,42,68,.08)}
  .calc-r{display:flex;justify-content:space-between;gap:20px;font-size:36px;font-weight:700;padding:14px 0;border-bottom:2px dashed #e2e8f0;color:#131f36}
  .calc-r .op{display:inline-block;width:44px;font-weight:900;color:#d9480f}
  .calc-r.tot{border-bottom:none;border-top:4px solid #1E2A44;margin-top:8px;padding-top:20px;font-size:46px;font-weight:900}
  .calc-r.tot .v{color:#d9480f}
  /* Quiz */
  .quiz{display:flex;flex-direction:column;gap:18px;margin-top:8px}
  .qopt{display:flex;align-items:center;gap:24px;background:#fff;border-radius:26px;padding:28px 30px;font-size:35px;font-weight:800;color:#131f36;border:3px solid rgba(30,42,68,.1);box-shadow:0 10px 24px rgba(30,42,68,.06)}
  .qopt .l{width:58px;height:58px;border-radius:50%;background:#1E2A44;color:#F8B028;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:28px;flex-shrink:0}
  .qopt.ok{border-color:#16a34a;background:#f0fdf4}
  .qopt.ok .l{background:#16a34a;color:#fff}
  .qopt.no{opacity:.45}
  /* Mini caso */
  .caso{display:flex;flex-direction:column;gap:18px}
  .caso-it{display:grid;grid-template-columns:200px 1fr;border-radius:24px;overflow:hidden;box-shadow:0 12px 28px rgba(30,42,68,.08)}
  .caso-e{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;font-weight:900;font-size:23px;letter-spacing:1.5px;color:#fff;text-transform:uppercase;padding:16px}
  .caso-e .fa{font-size:40px}
  .caso-t{background:#fff;padding:30px 30px;font-size:32px;font-weight:700;line-height:1.35;color:#131f36}
  /* Cierre orgánico */
  .cierre-wrap {
    flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
  }
  .perfil-card {
    width: 910px; display: flex; align-items: center; justify-content: space-between; gap: 16px;
    background: #ffffff; border: 4px solid #16a34a; border-radius: 34px; padding: 24px 28px;
    box-shadow: 0 20px 44px rgba(30,42,68,0.14); margin-top: 42px;
  }
  .cg-av {
    width: 78px; height: 78px; border-radius: 50%; background: #1E2A44; border: 4px solid #F8B028;
    color: #F8B028; font-weight: 900; font-size: 30px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .btn-sig {
    background: #16a34a; color: #ffffff; font-weight: 900; font-size: 26px;
    padding: 14px 28px; border-radius: 999px; box-shadow: 0 8px 22px rgba(22,163,74,0.32); white-space: nowrap;
  }
  .org-pills { display: flex; justify-content: center; gap: 26px; margin-top: 32px; }
  .org-pill {
    display: inline-flex; align-items: center; gap: 14px; padding: 14px 30px; border-radius: 999px;
    background: rgba(255,255,255,0.9); border: 2px solid rgba(30,42,68,0.16);
    box-shadow: 0 8px 20px rgba(30,42,68,0.08); font-weight: 800; font-size: 26px; color: #131f36;
  }
`;

const IG_SVG = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`;
const MARCADOR_SVG = `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/></svg>`;
const AVION_SVG = `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4Z"/></svg>`;

function renderCuerpo(l, idx) {
  const cab = `${insignia(l.insignia)}${l.icono ? `<div class="tile">${ico(l.icono)}</div>` : ''}`;
  if (l.tipo === 'iconos') {
    const it = l.items || [];
    return `${cab}<div class="h2">${em(l.titulo)}</div>
      <div class="ico-grid ${it.length > 4 && it.length % 3 === 0 ? 'c3' : ''}">${it.map((x) => `<div class="ico-cell">${ico(x.icono)}<div class="t">${em(x.texto || x.t)}</div>${x.detalle ? `<div class="d">${em(x.detalle)}</div>` : ''}</div>`).join('')}</div>
      ${l.nota ? `<div class="nota-pie">${em(l.nota)}</div>` : ''}${l.fuente ? `<div><span class="fuente">Fuente: ${esc(l.fuente)}</span></div>` : ''}`;
  }
  if (l.tipo === 'grafico') {
    const rows = (l.items || []).map((r) => [r[0], r[1], numOf(r[2] ?? r[1])]);
    const max = Math.max(1, ...rows.map((r) => r[2]));
    return `${cab}<div class="h2">${em(l.titulo)}</div>
      <div class="bars">${rows.map((r) => `<div class="bar-row"><div class="bar-lab">${esc(r[0])}</div><div class="bar-track"><div class="bar-fill ${r[2] === max ? 'max' : ''}" style="width:${Math.max(3, (100 * r[2]) / max)}%"></div></div><div class="bar-val">${esc(r[1])}</div></div>`).join('')}</div>
      ${l.texto ? `<div class="lead" style="margin-top:28px">${em(l.texto)}</div>` : ''}${l.fuente ? `<div><span class="fuente">Fuente: ${esc(l.fuente)}</span></div>` : ''}`;
  }
  if (l.tipo === 'medidor') {
    const pct = Math.min(100, Math.max(0, numOf(l.valor)));
    const col = pct < 40 ? '#16A34A' : pct < 70 ? '#F8B028' : '#DC2626';
    return `${cab}<div class="h2">${em(l.titulo)}</div>
      <div class="meter-top"><div class="meter-lvl" style="color:${col}">${esc(l.nivel || '')}</div><div class="meter-pct" style="color:${col}">${pct}%</div></div>
      <div class="meter-track"><div class="meter-fill" style="width:${Math.max(6, pct)}%;background:${col}"></div></div>
      <div class="meter-lbls"><span>BAJO</span><span>MEDIO</span><span>ALTO</span></div>
      ${l.texto ? `<div class="lead" style="margin-top:30px">${em(l.texto)}</div>` : ''}${l.fuente ? `<div><span class="fuente">Fuente: ${esc(l.fuente)}</span></div>` : ''}`;
  }
  if (l.tipo === 'linea') {
    return `${cab}<div class="h2">${em(l.titulo)}</div>
      <div class="tline">${(l.items || []).map((x) => `<div class="tl-it"><div class="tl-f">${esc(x[0])}</div><div class="tl-q">${em(x[1])}</div></div>`).join('')}</div>
      ${l.fuente ? `<div><span class="fuente">Fuente: ${esc(l.fuente)}</span></div>` : ''}`;
  }
  if (l.tipo === 'calculo') {
    return `${cab}<div class="h2">${em(l.titulo)}</div>
      <div class="calc">${(l.items || []).map((x) => `<div class="calc-r"><span><span class="op">${esc(x[0])}</span>${esc(x[1])}</span><span>${esc(x[2])}</span></div>`).join('')}
      ${l.total ? `<div class="calc-r tot"><span>${esc(l.total[0])}</span><span class="v">${esc(l.total[1])}</span></div>` : ''}</div>
      ${l.texto ? `<div class="nota-pie">${em(l.texto)}</div>` : ''}${l.fuente ? `<div><span class="fuente">Fuente: ${esc(l.fuente)}</span></div>` : ''}`;
  }
  if (l.tipo === 'quiz' || l.tipo === 'quizrespuesta') {
    const resp = l.tipo === 'quizrespuesta';
    return `${cab}${resp ? `<div style="margin-bottom:18px"><span class="insig" style="background:#16a34a;color:#fff">${ico('square-check')} Respuesta</span></div>` : `<div style="margin-bottom:18px"><span class="insig" style="background:#1E2A44;color:#F8B028">${ico('circle-question')} Quiz</span></div>`}
      <div class="h2">${em(l.pregunta)}</div>
      <div class="quiz">${(l.opciones || []).map((o, j) => `<div class="qopt ${resp ? (j === l.correcta ? 'ok' : 'no') : ''}"><span class="l">${resp && j === l.correcta ? ico('check') : 'ABCD'[j]}</span><span>${em(o)}</span></div>`).join('')}</div>
      ${resp && l.explicacion ? `<div class="lead" style="margin-top:26px">${em(l.explicacion)}</div>` : ''}${!resp && l.texto ? `<div class="nota-pie">${em(l.texto)}</div>` : ''}${resp && l.fuente ? `<div><span class="fuente">Fuente: ${esc(l.fuente)}</span></div>` : ''}`;
  }
  if (l.tipo === 'caso') {
    const cols = ['#64748b', '#DC2626', '#16a34a', '#1E2A44'];
    const icos = ['user', 'triangle-exclamation', 'circle-check', 'flag-checkered'];
    return `${cab}<div class="h2">${em(l.titulo)}</div>
      <div class="caso">${(l.etapas || []).map((x, j) => `<div class="caso-it"><div class="caso-e" style="background:${x.color || cols[j % 4]}">${ico(x.icono || icos[j % 4])}${esc(x.etapa)}</div><div class="caso-t">${em(x.texto)}</div></div>`).join('')}</div>
      ${l.nota ? `<div class="nota-pie">${em(l.nota)}</div>` : ''}`;
  }
  const base = renderCuerpoBase(l, idx);
  if (!cab) return base;
  if (l.tipo === 'portada') return base.replace('<div class="h1"', cab + '<div class="h1"');
  return base.replace(/^\s*/, cab);
}

function renderCuerpoBase(l, idx) {
  if (l.tipo === 'portada') {
    const dark = l.fondo !== 'claro';
    return `
      <div style="display:flex;flex-direction:column;justify-content:center;flex:1">
        ${logoUri ? `<div style="margin-bottom:44px;display:inline-flex;align-self:flex-start;background:${dark ? '#ffffff' : 'transparent'};padding:${dark ? '12px 24px' : '0'};border-radius:18px"><img src="${logoUri}" style="height:74px" /></div>` : ''}
        ${l.dato ? `<div><span class="badge-num">${esc(l.dato)}</span></div>` : ''}
        <div class="h1" style="font-size:${(l.titulo || '').length > 52 ? 58 : 68}px">${em(l.titulo, dark ? '#F8B028' : '#d9480f')}</div>
        ${l.bajada ? `<div class="lead" style="margin-top:30px;max-width:860px">${esc(l.bajada)}</div>` : ''}
      </div>
    `;
  }

  if (l.tipo === 'alerta') {
    return `
      <div class="h2">${em(l.titulo)}</div>
      <div class="card">
        ${l.destacado ? `<div style="font-size:36px;font-weight:900;color:#d9480f;line-height:1.2;margin-bottom:22px">${esc(l.destacado)}</div>` : ''}
        <div class="lead" style="color:#1e293b">${em(l.texto)}</div>
        ${(l.puntos || []).length ? `<div style="margin-top:26px;display:flex;flex-direction:column;gap:14px">${l.puntos.map((p) => `<div style="display:flex;gap:14px;align-items:flex-start;font-size:26px;font-weight:700;color:#131f36"><span style="color:#d9480f;font-weight:900">•</span><span>${em(p)}</span></div>`).join('')}</div>` : ''}
      </div>
      ${l.nota ? `<div class="nota-pie">${esc(l.nota)}</div>` : ''}
    `;
  }

  if (l.tipo === 'comparativa') {
    const a = l.a || {};
    const b = l.b || {};
    return `
      <div class="h2">${em(l.titulo)}</div>
      ${l.bajada ? `<div class="lead" style="margin-bottom:26px">${esc(l.bajada)}</div>` : ''}
      <div class="comp-grid">
        <div class="comp-col">
          <div class="comp-tag">${esc(a.etiqueta)}</div>
          <div class="comp-val">${esc(a.valor)}</div>
          <div class="comp-sub">${em(a.detalle)}</div>
        </div>
        <div class="comp-col dest">
          <div class="comp-tag">${esc(b.etiqueta)}</div>
          <div class="comp-val">${esc(b.valor)}</div>
          <div class="comp-sub">${em(b.detalle)}</div>
        </div>
      </div>
      ${l.resumen ? `<div class="comp-diff"><span>${em(l.resumen, '#F8B028')}</span></div>` : ''}
      ${l.nota ? `<div class="nota-pie">${esc(l.nota)}</div>` : ''}
    `;
  }

  if (l.tipo === 'formula') {
    return `
      <div class="h2">${em(l.titulo)}</div>
      <div class="eq-box">
        ${l.etiqueta ? `<div class="eq-label">${esc(l.etiqueta)}</div>` : ''}
        <div class="eq-main">${em(l.formula, '#F8B028')}</div>
        ${l.resultado ? `<div class="eq-res">${em(l.resultado, '#F8B028')}</div>` : ''}
      </div>
      ${l.ejemplo ? `
        <div class="card">
          <div style="font-size:20px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:#d9480f;margin-bottom:12px">EJEMPLO PRÁCTICO</div>
          <div style="font-size:30px;font-weight:800;color:#131f36;line-height:1.3">${em(l.ejemplo)}</div>
          ${l.detalle ? `<div style="margin-top:12px;font-size:24px;font-weight:600;color:#475569;line-height:1.35">${esc(l.detalle)}</div>` : ''}
        </div>
      ` : ''}
      ${l.nota ? `<div class="nota-pie">${esc(l.nota)}</div>` : ''}
    `;
  }

  if (l.tipo === 'tabla') {
    const cols = l.columnas || [];
    const filas = l.filas || [];
    return `
      <div class="h2">${em(l.titulo)}</div>
      ${l.bajada ? `<div class="lead" style="margin-bottom:22px">${esc(l.bajada)}</div>` : ''}
      <table class="tb">
        <thead>
          <tr>${cols.map((c, j) => `<th class="${j > 0 ? 'num' : ''}">${esc(c)}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${filas.map((r) => `<tr>${r.map((cel, j) => `<td class="${j > 0 ? 'num' : ''} ${j === r.length - 1 ? 'hi' : ''}">${esc(cel)}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
      ${l.nota ? `<div class="nota-pie">${esc(l.nota)}</div>` : ''}
    `;
  }

  if (l.tipo === 'semaforo') {
    return `
      <div class="h2">${em(l.titulo)}</div>
      <div class="sem">
        ${(l.items || []).map((it) => `
          <div class="sem-row ${esc(it.luz || 'verde')}">
            <div class="sem-dot"></div>
            <div>
              <div class="item-t">${esc(it.titulo)}</div>
              <div class="item-d">${esc(it.detalle)}</div>
            </div>
          </div>
        `).join('')}
      </div>
      ${l.nota ? `<div class="nota-pie">${esc(l.nota)}</div>` : ''}
    `;
  }

  if (l.tipo === 'checklist') {
    return `
      <div class="h2">${em(l.titulo)}</div>
      <div class="list">
        ${(l.items || []).map((it, j) => `
          <div class="item">
            <div class="item-num">${j + 1}</div>
            <div>
              <div class="item-t">${esc(it.titulo)}</div>
              ${it.detalle ? `<div class="item-d">${esc(it.detalle)}</div>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
      ${l.nota ? `<div class="nota-pie">${esc(l.nota)}</div>` : ''}
    `;
  }

  // ===== Plantillas nuevas (propuesta Claude) =====
  if (l.tipo === 'mito' || l.tipo === 'asisi') {
    const esMito = l.tipo === 'mito';
    const tagNo = esMito ? '✗ Mito' : '✗ Así no';
    const tagSi = esMito ? '✓ Realidad' : '✓ Así sí';
    return `
      <div class="h2">${em(l.titulo)}</div>
      <div class="duo">
        <div class="duo-card no"><div class="duo-tag">${tagNo}</div><div class="duo-txt">${em(l.no)}</div>${l.noDetalle ? `<div class="duo-sub">${esc(l.noDetalle)}</div>` : ''}</div>
        <div class="duo-card si"><div class="duo-tag">${tagSi}</div><div class="duo-txt">${em(l.si)}</div>${l.siDetalle ? `<div class="duo-sub">${esc(l.siDetalle)}</div>` : ''}</div>
      </div>
      ${l.fuente ? `<div><span class="fuente">Fuente: ${esc(l.fuente)}</span></div>` : ''}
    `;
  }

  if (l.tipo === 'dato') {
    return `
      <div style="flex:1;display:flex;flex-direction:column;justify-content:center">
        ${l.antes ? `<div class="lead" style="font-size:34px;font-weight:800;margin-bottom:18px">${em(l.antes)}</div>` : ''}
        <div class="hero-num">${esc(l.numero)}</div>
        <div class="hero-unit">${em(l.unidad, '#d9480f')}</div>
        ${l.texto ? `<div class="lead" style="margin-top:26px;max-width:880px">${em(l.texto)}</div>` : ''}
        ${l.fuente ? `<div><span class="fuente">Fuente: ${esc(l.fuente)}</span></div>` : ''}
      </div>
    `;
  }

  if (l.tipo === 'pregunta') {
    return `
      <div style="flex:1;display:flex;flex-direction:column;justify-content:center">
        <div class="qa-q">${esc(l.pregunta)}</div>
        <div class="qa-a">${esc(l.respuesta).replace(/\*([^*]+)\*/g, '<b>$1</b>')}</div>
        ${l.fuente ? `<div><span class="fuente">Fuente: ${esc(l.fuente)}</span></div>` : ''}
      </div>
    `;
  }

  if (l.tipo === 'fecha') {
    return `
      <div class="h2">${em(l.titulo)}</div>
      <div class="cal">
        <div class="cal-hoja"><div class="cal-mes">${esc(l.mes)}</div><div class="cal-dia">${esc(l.dia)}</div><div class="cal-sem">${esc(l.semana || '')}</div></div>
        <div><div class="cal-que">${em(l.que)}</div>${l.detalle ? `<div class="cal-det">${em(l.detalle)}</div>` : ''}</div>
      </div>
      ${l.fuente ? `<div><span class="fuente">Fuente: ${esc(l.fuente)}</span></div>` : ''}
    `;
  }

  if (l.tipo === 'pasos') {
    return `
      <div class="h2">${em(l.titulo)}</div>
      <div class="tl">
        ${(l.items || []).map((it, j) => `
          <div class="tl-row"><div class="tl-num">${j + 1}</div>
            <div class="tl-box"><div class="item-t">${esc(it.titulo)}</div>${it.detalle ? `<div class="item-d">${esc(it.detalle)}</div>` : ''}</div>
          </div>`).join('')}
      </div>
      ${l.nota ? `<div class="nota-pie">${esc(l.nota)}</div>` : ''}
    `;
  }

  if (l.tipo === 'cita') {
    return `
      <div class="cita-wrap">
        <div class="cita-marca">“</div>
        <div class="cita-txt">${em(l.texto, '#F8B028')}</div>
        ${l.autor ? `<div class="cita-autor">— ${esc(l.autor)}</div>` : ''}
      </div>
    `;
  }

  if (l.tipo === 'definicion') {
    return `
      <div style="flex:1;display:flex;flex-direction:column;justify-content:center">
        <div class="def-palabra">${esc(l.palabra)}</div>
        <div class="def-tipo">${esc(l.categoria || 'Glosario contable')}</div>
        <div class="def-txt">${em(l.texto)}</div>
        ${l.ejemplo ? `<div class="def-ej">${em(l.ejemplo)}</div>` : ''}
      </div>
    `;
  }

  if (l.tipo === 'tip') {
    return `
      <div style="flex:1;display:flex;flex-direction:column;justify-content:center">
        <div class="tips-n">${String(l.n).padStart(2, '0')}</div>
        <div class="h2" style="margin-top:20px">${em(l.titulo)}</div>
        <div class="lead">${em(l.texto)}</div>
        ${l.fuente ? `<div><span class="fuente">Fuente: ${esc(l.fuente)}</span></div>` : ''}
      </div>
    `;
  }

  if (l.tipo === 'chat') {
    return `
      <div class="h2">${em(l.titulo)}</div>
      <div class="chat-wrap">
        ${(l.mensajes || []).map((m) => `
          <div class="bub ${m.rol === 'contador' ? 'con' : 'cli'}">
            <div class="bub-who">${esc(m.quien || (m.rol === 'contador' ? 'Contador · Creando Gestión' : 'Cliente pyme (ejemplo)'))}</div>
            <div>${em(m.texto, m.rol === 'contador' ? '#F8B028' : '#d9480f')}</div>
          </div>
        `).join('')}
      </div>
      ${l.nota ? `<div class="nota-pie">${esc(l.nota)}</div>` : ''}
    `;
  }

  if (l.tipo === 'cierre') {
    const bajada = l.promesa !== undefined ? l.promesa.trim() : 'Contabilidad, impuestos y gestión pyme, explicados simple';
    return `
      <div class="cierre-wrap">
        ${logoUri ? `<img src="${logoUri}" style="width:420px;margin-bottom:46px" />` : ''}
        <div style="font-size:56px;font-weight:900;line-height:1.14;letter-spacing:-1px;max-width:880px;text-transform:uppercase">${em(l.leccion)}</div>
        <div class="perfil-card">
          <div style="display:flex;align-items:center;gap:18px;text-align:left">
            <div class="cg-av">CG</div>
            <div>
              <div style="font-weight:900;font-size:26px;color:#0f172a">${esc(cuenta)}</div>
              <div style="font-weight:700;font-size:22px;color:#475569;margin-top:4px">Contabilidad, impuestos y caja pyme</div>
            </div>
          </div>
          <div class="btn-sig">Síguenos</div>
        </div>
        ${bajada ? `<div style="margin-top:26px;max-width:800px;font-weight:700;font-size:29px;line-height:1.28;color:#1e293b">${esc(bajada)}</div>` : ''}
        <div class="org-pills">
          <div class="org-pill">${MARCADOR_SVG}<span>Guardar</span></div>
          <div class="org-pill">${AVION_SVG}<span>Compartir</span></div>
        </div>
      </div>
    `;
  }

  return `<div class="h2">${em(l.titulo || '')}</div><div class="lead">${em(l.texto || '')}</div>`;
}

function htmlLamina(l, idx) {
  const esPortada = l.tipo === 'portada';
  const esCierre = l.tipo === 'cierre';
  const dark = (esPortada && l.fondo !== 'claro') || l.fondo === 'oscuro';
  const pct = Math.round(((idx + 1) / total) * 100);
  const numStr = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  const cue = l.siguiente || (idx < total - 1 ? 'Desliza →' : '');

  return `<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><style>${CSS_BASE}</style></head>
<body>
  <div class="slide ${dark ? 'dark' : ''} ${l.variante === 'banda' ? 'v-banda-on' : ''}">
    <div class="dots"></div>
    ${l.variante === 'banda' ? '<div class="v-banda"></div>' : ''}${l.variante === 'lateral' ? '<div class="v-lateral"></div>' : ''}${l.variante === 'marco' ? '<div class="v-marco"></div>' : ''}${l.variante === 'geometrico' ? '<div class="v-geo1"></div><div class="v-geo2"></div><div class="v-geo3"></div>' : ''}${l.variante === 'degradado' ? '<div class="v-degradado"></div>' : ''}${l.marca ? `<div class="v-num">${esc(l.marca)}</div>` : ''}
    ${!esCierre ? `
      <div class="top">
        <span class="pill">${esc(l.etiquetaTop || categoria)}</span>
        <div class="prog">
          <span>${numStr}</span>
          <div class="prog-bar"><div class="prog-fill" style="width:${pct}%"></div></div>
        </div>
      </div>
    ` : ''}
    <div class="body">${renderCuerpo(l, idx)}</div>
    ${!esCierre ? `
      <div class="foot">
        <div class="cuenta">${IG_SVG}<span>${esc(cuenta)}</span></div>
        ${cue ? `<div class="cue">${esc(cue)}</div>` : ''}
      </div>
    ` : ''}
  </div>
</body>
</html>`;
}

const nombreSlug = slug(d.slug || d.titulo || path.basename(rutaJson, '.json'));
const dirOut = path.join('salida', `${nombreSlug}-carrusel`);
fs.mkdirSync(dirOut, {recursive: true});

// Limpia láminas anteriores si había más
for (const f of fs.readdirSync(dirOut)) {
  if (f.endsWith('.png')) fs.unlinkSync(path.join(dirOut, f));
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'carrusel-ed-'));
try {
  for (let i = 0; i < total; i++) {
    const fHtml = path.join(tmpDir, `lamina-${i + 1}.html`);
    const fPng = path.join(dirOut, `lamina-${i + 1}.png`);
    const lam = laminas[i];
    const estilo = lam.estilo || d.estilo;
    const html = estilo === 'tipografico'
      ? htmlTipografico(lam, i, total, {cuenta, categoria, serie: d.serie, logoUri})
      : estilo === 'manuscrita'
        ? htmlManuscrita(lam, i, total, {cuenta, serie: d.serie, soporte: d.soporte, logoUri})
        : htmlLamina(lam, i);
    fs.writeFileSync(fHtml, conElementos(html, lam, i, total, d), 'utf8');
    execFileSync(
      CHROME,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--hide-scrollbars',
        '--virtual-time-budget=4000',
        '--window-size=1080,1350',
        `--screenshot=${path.resolve(fPng)}`,
        `file://${fHtml}`,
      ],
      {stdio: 'pipe'}
    );
  }
} finally {
  fs.rmSync(tmpDir, {recursive: true, force: true});
}

if (d.pie) {
  fs.writeFileSync(path.join('salida', `${nombreSlug}-carrusel.txt`), d.pie.trim() + '\n', 'utf8');
}

console.log(`✅ Carrusel editorial listo: ${dirOut} (${total} láminas 1080×1350)`);
