// ===================== Galería de formatos (elegir viendo) y galería de descarte =====================
// Miniaturas: interfaz/miniaturas/<formato>.webp (se regeneran con interfaz/hacer-miniaturas.cjs).

// Familias de formatos que se parecen entre sí: para el descarte conviene quedarse con 1 o 2 por familia.
const F_FAMILIAS = [
  ['Contraste en dos columnas', 'Dos lados frente a frente: elige los que más te gusten.', ['comparar', 'antesdespues', 'expectativa', 'envez', 'dicevs', 'sipero', 'balanza', 'conviene']],
  ['Rankings y orden', 'Ordenar opciones de mejor a peor.', ['top', 'niveles', 'puntaje', 'piramide']],
  ['Cálculo paso a paso', 'Una cuenta que se arma en pantalla.', ['bolsillo', 'calculadora', 'escalera', 'cascada', 'boleta', 'ejercicio', 'planilla', 'liquidacion', 'simulador']],
  ['Fechas y plazos', 'Calendarios, vencimientos y rutinas.', ['plazo', 'calendario', 'agenda', 'rutina', 'ciclo']],
  ['Normas y leyes', 'Explicar una norma o un artículo.', ['norma', 'ficha', 'ley', 'libro', 'seguidor', 'whatsapp']],
  ['Conversación a dos voces', 'Dos personas hablando.', ['dialogo', 'sketch', 'consulta', 'podcast', 'audios', 'clase', 'noticiero', 'debate', 'pantalla']],
  ['Documentos en pantalla', 'Mostrar y revisar un documento real (con datos de ejemplo).', ['anatomia', 'error', 'radiografia', 'f29', 'rcv', 'letrachica']],
  ['Explicar con una imagen', 'Una metáfora para entender un concepto.', ['analogia', 'iceberg', 'truco', 'glosario', 'tipos', 'carpeta']],
  ['Riesgo y alertas', 'Semáforos, tableros y banderas.', ['semaforo', 'medidor', 'tablero', 'banderas', 'perdidas']],
  ['Juego y humor', 'Dinámicas de juego para entretener.', ['test', 'expediente', 'bingo', 'rafaga', 'adivina', 'escenario', 'arbol']],
  ['Texto y notas', 'Frases, notas, estudio de audio y reacciones.', ['clip', 'notas', 'postits', 'titular', 'reaccion', 'audiograma', 'pizarron']],
  ['Gráficos y resúmenes', 'Datos que se animan.', ['grafico', 'carrera', 'wrapped', 'panel', 'info', 'secuencia', 'recorrido']],
  ['Contabilidad en acción', 'Asientos y balances.', ['asiento', 'balance']],
  ['Procesos y trámites', 'Paso a paso: en una oficina, en línea o como diagrama.', ['tutorial', 'tramite', 'portal', 'flujo']],
  ['Comparaciones en tabla', 'Dos o tres opciones lado a lado, criterio por criterio.', ['tabla']],
];
{
  const todos = new Set(F_FAMILIAS.flatMap(([, , xs]) => xs));
  const otros = Object.keys(F_ETIQ).filter((k) => !todos.has(k));
  if (otros.length) F_FAMILIAS.push(['Otros', '', otros]);
  for (const [, , xs] of F_FAMILIAS) for (let i = xs.length - 1; i >= 0; i--) if (!F_ETIQ[xs[i]]) xs.splice(i, 1);
}

// ---------- secciones depurables de toda la app ----------
const ORIG = {}; // opciones originales de cada menú (antes de ocultar)
for (const id of ['hEstilo', 'hDibujo', 'hPlantilla', 'inColores', 'hSubtitulos', 'hNarrador']) ORIG[id] = [...$(id).options].map((o) => [o.value, o.textContent]);
const ponerSel = (id, v) => { const s = $(id); if (![...s.options].some((o) => o.value === v)) s.append(h('option', {value: v}, v)); s.value = v; s.dispatchEvent(new Event('change')); };
const GESTOS_TODOS = [['presentar', 'Presentar (palma)', 'Para mostrar una solución.'], ['borrar', 'Borrar la pizarra', 'Para pasar de un mito a la verdad en la misma pizarra.']];
const SECCIONES = [
  {id: 'formatos', nombre: 'Más formatos', ayuda: 'Vídeos de la pestaña «Más formatos».', aspecto: '9/16'},
  {id: 'estilos', nombre: 'Estilos de dibujo', ayuda: 'Cómo se dibuja el carrusel y el vídeo animado.', aspecto: '4/5', items: () => ORIG.hEstilo, mini: (v) => 'estilo-' + v, usar: (v) => { ponerModo('carrusel'); ponerSel('hEstilo', v); }},
  {id: 'dibujos', nombre: 'Dibujo de las personas', ayuda: 'El cuerpo y la cara de los personajes (siempre personas).', aspecto: '4/5', items: () => ORIG.hDibujo.filter(([v]) => v && v !== 'personaje'), mini: (v) => 'dibujo-' + v, usar: (v) => { ponerModo('carrusel'); ponerSel('hDibujo', v); }},
  {id: 'plantillas', nombre: 'Plantillas de historia', ayuda: 'La estructura del relato del carrusel o vídeo.', items: () => PLANTILLAS.map((p) => [p.id, p.nombre, `Ej.: «${p.ejemplo}»`]), icono: '📖', usar: (v) => { ponerModo('carrusel'); ponerSel('hPlantilla', v); }},
  {id: 'pizarra', nombre: 'Colores de la pizarra', ayuda: 'Fondo y tinta de los vídeos de pizarra.', aspecto: '9/16', items: () => ORIG.inColores, mini: (v) => 'pizarra-' + v, usar: (v) => { ponerModo('pizarra'); ponerSel('inColores', v); }},
  {id: 'gestos', nombre: 'Gestos de tu mano', ayuda: 'Las manos que entran en la pizarra.', aspecto: '4/5', items: () => GESTOS_TODOS, mini: (v) => 'gesto-' + v},
  {id: 'musica', nombre: 'Música de fondo', ayuda: 'Toca ▶ para escuchar.', items: () => MUSICAS.filter(([v]) => v !== 'ninguna'), icono: '🎵', sonido: true},
  {id: 'subtitulos', nombre: 'Subtítulos', ayuda: 'Cómo aparecen las palabras en el vídeo animado.', aspecto: '4/5', items: () => ORIG.hSubtitulos, mini: (v) => 'subtitulos-' + v, usar: (v) => { ponerModo('video'); ponerSel('hSubtitulos', v); }},
  {id: 'voces', nombre: 'Voces', ayuda: 'Quién narra o conversa. Toca ▶ para escuchar muestra.', sonido: true, items: () => [['manuel', 'Manuel', 'Su propia voz clonada: la voz principal.'], ['catalina', 'Catalina', 'Voz de mujer real clonada: la voz femenina principal.'], ['lorenzo', 'Lorenzo (Chileno natural)', 'Voz humana neuronal chilena de hombre, cálida e instantánea.'], ['catalina_cl', 'Catalina CL (Chilena natural)', 'Voz humana neuronal chilena de mujer, clara e instantánea.'], ['gonzalo', 'Gonzalo (Neutro)', 'Voz humana neuronal masculina latinoamericana neutra.'], ['salome', 'Salomé (Neutra)', 'Voz humana neuronal femenina latinoamericana neutra.'], ['sofia', 'Sofía', 'Mujer chilena, voz diseñada local.'], ['dora', 'Dora', 'Voz sintética ligera de mujer.'], ['alex', 'Alex', 'Voz sintética ligera de hombre.'], ['santa', 'Santa', 'Voz sintética ligera, más grave.'], ['tomas', 'Tomás', 'Voz sintética ligera, grave.'], ['sofia_anterior', 'Sofía anterior', 'Primera versión sintética.']], icono: '🎙️', usar: (v) => { ponerModo('video'); ponerSel('hNarrador', v); }},
];
const OCULTOS = Object.fromEntries(SECCIONES.filter((s) => s.id !== 'formatos').map((s) => [s.id, new Set()]));
{ const g = store.get('cda-ocultos2') || {}; for (const k in OCULTOS) for (const v of g[k] || []) OCULTOS[k].add(v); }
const setDe = (sec) => (sec === 'formatos' ? fOcultos : OCULTOS[sec]);
const guardarOcultos2 = async () => {
  const sec = Object.fromEntries(Object.entries(OCULTOS).map(([k, s]) => [k, [...s]]));
  store.set('cda-ocultos2', sec);
  if (db) { try { await db.collection('ajustes').doc('ocultos').set({secciones: sec, actualizado: Date.now()}); } catch {} }
};
// rehace un menú sin las opciones ocultas (conserva la elegida)
const filtrarSelect = (id, set, siempre = []) => {
  const s = $(id); const actual = s.value; s.textContent = '';
  for (const [v, t] of ORIG[id]) if (!set.has(v) || siempre.includes(v) || v === actual) s.append(h('option', {value: v}, t));
  s.value = actual;
};
const aplicarOcultos = () => {
  filtrarSelect('hEstilo', OCULTOS.estilos); filtrarSelect('hDibujo', OCULTOS.dibujos, ['', 'personaje']); filtrarSelect('hPlantilla', OCULTOS.plantillas);
  filtrarSelect('inColores', OCULTOS.pizarra); filtrarSelect('hSubtitulos', OCULTOS.subtitulos); filtrarSelect('hNarrador', OCULTOS.voces);
  for (const id of ['pMusica', 'hMusica', 'fMusica']) { const s = $(id); if (!s) continue; const actual = s.value; s.textContent = ''; for (const [v, t] of MUSICAS) if (v === 'ninguna' || !OCULTOS.musica.has(v) || v === actual) s.append(h('option', {value: v}, t)); s.value = actual; }
  GESTOS_WB.length = 0; for (const [g] of GESTOS_TODOS) if (!OCULTOS.gestos.has(g)) GESTOS_WB.push(g);
  ESTILOS_H = ORIG.hEstilo.filter(([v]) => !OCULTOS.estilos.has(v));
  DIBUJOS_H = ORIG.hDibujo.filter(([v]) => v && v !== 'personaje' && !OCULTOS.dibujos.has(v));
  if (typeof infoPlantilla === 'function') infoPlantilla();
};
// si el dibujo "automático" del estilo elegido está oculto, usa uno visible
setInterval(() => {
  if (typeof hist === 'undefined' || !hist || hist.dibujo || !OCULTOS.dibujos.size) return;
  const m = window.Historieta?.moldeDeEstilo?.(hist.estilo);
  const propios = (hist.personajes || []).map((p) => p.molde || 'clasico');
  if ((m && OCULTOS.dibujos.has(m)) || (!m && propios.some((x) => OCULTOS.dibujos.has(x)))) {
    const vis = DIBUJOS_H.map(([v]) => v); const alt = ['estilizado', 'clasico', ...vis].find((v) => vis.includes(v));
    if (alt) { hist.dibujo = alt; $('hDibujo').value = alt; hChanged(); }
  }
}, 1200);

let galSec = 'formatos', galModo = 'elegir', galBusca = '', galVerOcultos = false;
const galeria = h('div', {class: 'galeria', id: 'galeria', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Galería y depuración', hidden: ''});
document.body.append(galeria);
const galCerrar = () => { galeria.hidden = true; document.body.classList.remove('sin-scroll'); if (audioMusica) { audioMusica.pause(); audioMusica = null; } };
const galAbrir = (modo, sec = 'formatos') => { galModo = modo; galSec = sec; galBusca = ''; galeria.hidden = false; document.body.classList.add('sin-scroll'); galPintar(); };
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !galeria.hidden) galCerrar(); });

const galToggle = (secId, k, total) => {
  const set = setDe(secId);
  if (!set.has(k) && total - set.size <= 1) { alertaGal('Debe quedar al menos una opción en esta sección.'); return; }
  if (set.has(k)) set.delete(k); else set.add(k);
  if (secId === 'formatos') { guardarOcultos(); pintarDescarte(); llenarSelectFormatos(); } else { guardarOcultos2(); aplicarOcultos(); }
  galPintar();
};
let galAviso = '';
const alertaGal = (t) => { galAviso = t; galPintar(); setTimeout(() => { galAviso = ''; if (!galeria.hidden) galPintar(); }, 2500); };

const galTarjeta = (sec, k, nombre, info, total) => {
  const set = setDe(sec.id); const oculto = set.has(k);
  const esFormato = sec.id === 'formatos';
  const mini = esFormato ? MINIATURAS[k] : sec.mini ? MINIATURAS[sec.mini(k)] : null;
  const actual = esFormato && k === fFmt && galModo === 'elegir';
  const tieneSonido = sec.sonido && (sec.id !== 'voces' || (typeof VOCES_APP !== 'undefined' && !!VOCES_APP[k]));
  const img = h('div', {class: 'gal-img', style: sec.aspecto ? `aspect-ratio:${sec.aspecto}` : 'height:64px'},
    mini ? h('img', {src: mini, alt: '', loading: 'lazy'}) : h('span', {class: 'gal-icono' + (tieneSonido ? ' con-play' : '')}, sec.icono || '•'),
    galModo === 'descarte' ? h('span', {class: 'gal-badge ' + (oculto ? 'no' : 'si')}, oculto ? 'Oculto' : '✓ Lo uso') : null);
  if (tieneSonido) {
    const b = h('button', {type: 'button', class: 'btn sm gal-play btn-escuchar'}, '▶ Escuchar');
    b.addEventListener('click', (ev) => { ev.stopPropagation(); escuchar(k, b); });
    img.append(b);
  }
  const card = h('button', {type: 'button', class: 'gal-card' + (oculto ? ' oculto' : '') + (actual ? ' actual' : '') + (galModo === 'elegir' && !esFormato && !sec.usar ? ' solo-ver' : ''), title: info || ''},
    img, h('div', {class: 'gal-nombre'}, nombre), info ? h('div', {class: 'gal-info'}, info) : null);
  card.addEventListener('click', () => {
    if (galModo === 'descarte') return galToggle(sec.id, k, total);
    if (esFormato) { galCerrar(); ponerModo('formatos'); if ($('fFormato').value !== k) { $('fFormato').value = k; $('fFormato').dispatchEvent(new Event('change')); } $('fTema').focus(); return; }
    if (sec.usar) { galCerrar(); sec.usar(k); }
  });
  return card;
};

const galPintar = () => {
  galeria.textContent = '';
  const sec = SECCIONES.find((s) => s.id === galSec);
  const esF = sec.id === 'formatos';
  const lista = esF ? Object.keys(F_ETIQ).map((k) => [k, F_ETIQ[k], F_INFO[k] || '']) : sec.items();
  const total = lista.length; const set = setDe(sec.id);
  const usa = lista.filter(([k]) => !set.has(k)).length;
  const busca = h('input', {type: 'search', placeholder: 'Buscar…', value: galBusca, 'aria-label': 'Buscar'});
  busca.addEventListener('input', () => { galBusca = busca.value; const pos = busca.selectionStart; galPintar(); const b = galeria.querySelector('input[type=search]'); b.focus(); b.setSelectionRange(pos, pos); });
  const tab = (m, t) => { const b = h('button', {type: 'button', role: 'tab', 'aria-selected': String(galModo === m)}, t); b.addEventListener('click', () => { galModo = m; galPintar(); }); return b; };
  const cerrar = h('button', {type: 'button', class: 'btn sm gal-x', 'aria-label': 'Cerrar'}, '✕ Cerrar'); cerrar.addEventListener('click', galCerrar);
  const chips = h('div', {class: 'gal-secs', role: 'tablist', 'aria-label': 'Sección'}, ...SECCIONES.map((s) => {
    const n = s.id === 'formatos' ? Object.keys(F_ETIQ).length : s.items().length; const o = s.id === 'formatos' ? [...fOcultos].filter((k) => F_ETIQ[k]).length : OCULTOS[s.id].size;
    const b = h('button', {type: 'button', role: 'tab', class: 'gal-sec', 'aria-selected': String(s.id === galSec)}, s.nombre, h('span', {class: 'gal-n'}, `${n - o}/${n}`));
    b.addEventListener('click', () => { galSec = s.id; galBusca = ''; galPintar(); }); return b;
  }));
  galeria.append(h('div', {class: 'gal-cab'},
    h('div', {class: 'gal-fila'}, h('h2', {class: 'gal-t'}, galModo === 'elegir' ? 'Galería' : 'Depuración: elige qué se queda'), h('div', {class: 'tabs', role: 'tablist'}, tab('elegir', 'Ver y elegir'), tab('descarte', 'Depurar')), cerrar),
    chips,
    h('div', {class: 'gal-fila'}, busca,
      galModo === 'descarte' ? h('span', {class: 'gal-cuenta'}, `${sec.nombre}: te quedas con ${usa} de ${total}`)
        : esF ? (() => { const l = h('label', {class: 'note gal-check'}); const c = h('input', {type: 'checkbox'}); c.checked = galVerOcultos; c.addEventListener('change', () => { galVerOcultos = c.checked; galPintar(); }); l.append(c, ' Ver también los ocultos'); return l; })() : h('span', {class: 'note'}, sec.ayuda))));
  if (galAviso) galeria.append(h('div', {class: 'gal-aviso'}, galAviso));
  if (galModo === 'descarte') galeria.append(h('p', {class: 'note gal-ayuda'}, esF
    ? 'Agrupados por parecido: quédate con 1 o 2 por familia. Toca una tarjeta para ocultarla o volver a mostrarla.'
    : `${sec.ayuda} Toca una tarjeta para ocultarla o volver a mostrarla. Lo oculto desaparece de los menús de la app y Claude no lo propone.`));
  else if (!esF && !sec.usar) galeria.append(h('p', {class: 'note gal-ayuda'}, sec.id === 'gestos' ? 'Los gestos se agregan dentro de cada pizarra («+ Gesto»). Aquí puedes verlos y, en «Depurar», ocultar los que no quieras.' : 'Toca ▶ para escuchar cada pista. Se elige en «Música de fondo» de cada pestaña.'));
  const q = galBusca.trim().toLowerCase();
  const pasa = ([k, n, i]) => !q || `${k} ${n} ${i || ''}`.toLowerCase().includes(q);
  const visibleEnElegir = (k) => galModo === 'descarte' || (esF ? galVerOcultos : false) || !set.has(k);
  let alguno = false;
  if (esF) {
    const grupos = galModo === 'descarte' ? F_FAMILIAS : F_CATEG.map(([n, xs]) => [n, '', xs]);
    for (const [nombre, ayuda, xs] of grupos) {
      const ks = xs.filter((k) => pasa([k, F_ETIQ[k], F_INFO[k]]) && visibleEnElegir(k));
      if (!ks.length) continue; alguno = true;
      const u = xs.filter((k) => !fOcultos.has(k)).length;
      galeria.append(h('section', {class: 'gal-grupo'}, h('div', {class: 'gal-gcab'}, h('h3', {}, nombre), galModo === 'descarte' ? h('span', {class: 'note'}, `${u} de ${xs.length} en uso${ayuda ? ' · ' + ayuda : ''}`) : null),
        h('div', {class: 'gal-grid'}, ...ks.map((k) => galTarjeta(sec, k, F_ETIQ[k], F_INFO[k] || '', total)))));
    }
  } else {
    const ks = lista.filter((x) => pasa(x) && visibleEnElegir(x[0]));
    if (ks.length) { alguno = true; galeria.append(h('section', {class: 'gal-grupo'}, h('div', {class: 'gal-grid' + (sec.aspecto ? '' : ' texto')}, ...ks.map(([k, n, i]) => galTarjeta(sec, k, n, i, total))))); }
  }
  if (!alguno) galeria.append(h('div', {class: 'empty'}, 'No hay nada que coincida.'));
};

// botones para abrir la galería y la depuración
{
  const bElegir = h('button', {class: 'btn sm', type: 'button'}, '▦ Ver galería de formatos');
  bElegir.addEventListener('click', () => galAbrir('elegir', 'formatos'));
  $('fFormato').closest('label').after(bElegir);
  const bDesc = h('button', {class: 'btn sm', type: 'button'}, '▦ Abrir la depuración (con imágenes)');
  bDesc.addEventListener('click', () => galAbrir('descarte', 'formatos'));
  $('fDescarte').querySelector('summary').after(bDesc);
  const bE = h('button', {class: 'btn sm', type: 'button'}, '▦ Ver estilos y dibujos');
  bE.addEventListener('click', () => galAbrir('elegir', 'estilos'));
  $('hDibujo').closest('label').after(bE);
  const top = h('button', {class: 'btn', type: 'button', id: 'btnDepurar', title: 'Ver todo lo que ofrece la app y ocultar lo que no usas'}, 'Depurar');
  top.addEventListener('click', () => galAbrir('descarte', 'formatos'));
  $('topActions').prepend(top);
}
aplicarOcultos();
// al conectar la biblioteca: carga lo oculto guardado
const galCapacidades = () => {
  if (!db) return;
  db.collection('ajustes').onSnapshot((snap) => {
    const d = snap.docs.find((x) => x.id === 'ocultos'); const x = d ? d.data() : null;
    if (x?.secciones) { for (const k in OCULTOS) { OCULTOS[k].clear(); for (const v of x.secciones[k] || []) OCULTOS[k].add(v); } store.set('cda-ocultos2', x.secciones); aplicarOcultos(); if (!galeria.hidden) galPintar(); }
    else if (!d && Object.values(OCULTOS).some((st) => st.size)) guardarOcultos2(); // primera vez: sube lo que estaba guardado solo en este navegador
  }, () => {});
};
