// Cierre orgánico: la voz y el texto de publicación nunca piden nada.
// Misma regla que fPideAccion en interfaz/formatos.js (la app); aquí la usa generar.mjs antes de renderizar.
// Los íconos de Compartir y Guardar en pantalla sí están permitidos (no pasan por aquí).
export const PIDE_ACCION = /(^|[^a-záéíóúñü])(s[ií]guenos|sigue a|gu[aá]rdal[oa]s?|guarda este|comp[aá]rte(lo|la|los|las)?|com[eé]nta(lo|la|nos|me)?|en los comentarios|dale like|me gusta)(?![a-záéíóúñü])/i;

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
    if (m) return `La voz (${donde || 'texto'}) pide una acción: «${m[2]}». El cierre es orgánico: termina con la conclusión, sin pedir que sigan, guarden, compartan ni comenten.`;
  }
  if (typeof d.pie === 'string') {
    const m = d.pie.match(PIDE_ACCION);
    if (m) return `El texto de publicación pide una acción: «${m[2]}». Termínalo con el dato y su fuente legal, sin pedir comentarios, guardados ni compartidos.`;
    if (d.pie.includes('👇')) return 'El texto de publicación tiene 👇. Termínalo con el dato y su fuente legal, sin invitar a comentar.';
  }
  return null;
};
