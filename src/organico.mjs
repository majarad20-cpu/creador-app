// Cierre orgánico: la voz nunca pide nada; el pie permite Síguenos/Guárdalo/Compártelo/Escríbenos.
// Misma regla que fPideAccion en interfaz/formatos.js (la app); aquí la usa generar.mjs antes de renderizar.
// Los botones «Síguenos» (verde), «Guardar» y «Compartir» en pantalla sí están permitidos (no pasan por aquí).
export const PIDE_ACCION = /(^|[^a-záéíóúñü])(s[ií]guenos|sigue a|gu[aá]rdal[oa]s?|guarda est[eao]|comp[aá]rte(lo|la|los|las)?|comparte con|com[eé]nta(lo|la|nos|me)?|en (?:los )?comentarios|dale like|me gusta|escr[ií]beme|escr[ií]benos|cu[eé]ntame|cu[eé]ntanos|etiqueta a|d[eé]jal[oa] en|d[eé]janos|env[ií]aselo|m[aá]ndaselo)(?![a-záéíóúñü])/i;
export const PIDE_ACCION_PIE = /(^|[^a-záéíóúñü])(escr[ií]beme|com[eé]nta(lo|la|nos|me)?|en (?:los )?comentarios|cu[eé]ntame|cu[eé]ntanos|d[eé]jal[oa] en)(?![a-záéíóúñü])/i;

export const textosVoz = (d) => {
  const out = [];
  const walk = (x, clave, ruta) => {
    if (typeof x === 'string') { if (/^voz(Extra)?$/.test(clave)) out.push([ruta, x]); return; }
    if (Array.isArray(x)) return x.forEach((v, i) => walk(v, clave, `${ruta} ${i + 1}`));
    if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) if (k !== 'pie') walk(v, k, k === 'escenas' ? 'escena' : k === 'paradas' ? 'parada' : k === 'lineas' ? 'línea' : ruta || k);
  };
  walk(d, '', '');
  if (d.cierre && typeof d.cierre.leccion === 'string' && !d.cierre.voz) out.push(['cierre', d.cierre.leccion]);
  if (d.gancho && typeof d.gancho.texto === 'string' && !d.gancho.voz) out.push(['gancho', d.gancho.texto]);
  (Array.isArray(d.lineas) ? d.lineas : []).forEach((l, i) => { if (l && typeof l.texto === 'string') out.push([`línea ${i + 1}`, l.texto]); });
  for (const k of ['pregunta', 'respuesta']) if (typeof d[k] === 'string') out.push([k, d[k]]);
  return out;
};

export const pideAccion = (d) => {
  if (!d || typeof d !== 'object') return null;
  for (const [donde, txt] of textosVoz(d)) {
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
