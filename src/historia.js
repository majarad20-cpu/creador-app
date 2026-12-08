// ================= MODO HISTORIA (carrusel y vídeo animado) =================
const HT = window.Historieta;
const ICONOS_H = HT.iconos;
let modo = 'pizarra';
let hist = clone(EJEMPLO_H), hDocId = null, hEstado = 'ejemplo', hFormato = 'carrusel', hSel = 0, hTab = 'vineta';
let hVideoUrl = null, hLaminas = null, hLibDocs = [], hT = 0, hPlaying = false, hRaf = 0, hLast = 0, hHablada = -1, hCuenta = '';
const NOMBRES = {tipo: {hombre: 'Hombre', mujer: 'Mujer', nino: 'Niño', nina: 'Niña', abuelo: 'Abuelo', abuela: 'Abuela', objeto: 'Objeto con cara'},
  objeto: {boleta: 'Boleta', moneda: 'Moneda', calculadora: 'Calculadora', formulario: 'Formulario', billete: 'Billete', sobre: 'Sobre', carpeta: 'Carpeta', celular: 'Celular', reloj: 'Reloj despertador', alcancia: 'Alcancía', buho: 'Mascota: búho', gato: 'Mascota: gato', perro: 'Mascota: perro'},
  enMano: {maletin: 'Maletín', taza: 'Taza', celular: 'Celular', papeles: 'Papeles'}, encuadre: {cuerpo: 'Cuerpo entero', escritorio: 'Medio cuerpo en escritorio'}, molde: {clasico: 'Clásico', estilizado: 'Estilizado', manguera: 'Años 30 (goma)', linea: 'Línea continua', silueta: 'Silueta', corporativo: 'Plano corporativo', semirealista: 'Semi-realista', ojazos: 'Ojos grandes'},
  pelo: {corto: 'Corto', largo: 'Largo', calvo: 'Calvo', coleta: 'Coleta', rizado: 'Rizado', mono: 'Moño'},
  piel: {clara: 'Clara', media: 'Media', morena: 'Morena', oscura: 'Oscura'},
  expresion: {neutral: 'Neutral', feliz: 'Feliz', triste: 'Triste', enojado: 'Enojado', sorprendido: 'Sorprendido', pensativo: 'Pensativo', llorando: 'Llorando'},
  pose: {de_pie: 'De pie', brazos_cruzados: 'Brazos cruzados', senalando: 'Señalando', saludando: 'Saludando', manos_cintura: 'Manos en la cintura', pensativo: 'Pensativo', brazos_abiertos: 'Brazos abiertos', dando: 'Dando algo'},
  lugar: {hogar: 'Casa', cocina: 'Cocina', calle: 'Calle', oficina: 'Oficina', parque: 'Parque', escuela: 'Escuela', tienda: 'Tienda o negocio', banco: 'Banco', cafe: 'Café', bodega: 'Bodega', neutro: 'Sin fondo'},
  posicion: {izq: 'Izquierda', centro: 'Centro', der: 'Derecha', arriba: 'Arriba'},
  camara: {fija: 'Cámara fija', acercar: 'Acercar (emoción)', alejar: 'Alejar', paneo: 'Paneo suave'}};
NOMBRES.pose2 = NOMBRES.pose; NOMBRES.expresion2 = NOMBRES.expresion;
const selH = (opts, valor, onchange, label, vacio) => {
  const s = h('select', {class: 'mini-sel', 'aria-label': label, onchange: (e) => onchange(e.target.value || undefined)});
  if (vacio) s.append(h('option', {value: ''}, vacio));
  for (const o of opts) s.append(h('option', {value: o}, NOMBRES[label]?.[o] ?? o));
  s.value = valor ?? ''; return s;
};
const hAviso = (t, tipo) => { const m = $('hMsg'); m.hidden = false; m.className = 'msg' + (tipo ? ' ' + tipo : ''); m.textContent = t; };
const nLam = () => hist.vinetas.length + 1;
// página de cómic: 4 viñetas por lámina en el carrusel (el editor sigue yendo viñeta por viñeta)
const paginaActiva = () => hFormato === 'carrusel' && !!hist.pagina && !['tipografico', 'chat'].includes(hist.estilo || 'comic');
const lamDe = (i) => (paginaActiva() ? (i >= hist.vinetas.length ? HT.numLaminas(hist) - 1 : Math.floor(i / 4)) : i);
const totalLam = () => (hFormato === 'carrusel' ? HT.numLaminas(hist) : nLam());
const hDur = () => HT.duraciones(hist);

// ---------- modo / formato ----------
let ultimoModoCrear = 'formatos';
if (window.LOGO_MARCA && $('brandLogo')) { $('brandLogo').src = window.LOGO_MARCA; $('brandLogo').hidden = false; }
const ponerModo = (m) => {
  modo = m; store.set('cda-modo', m);
  if (m !== 'videos') ultimoModoCrear = m;
  for (const b of document.querySelectorAll('#tabsFormato button')) b.setAttribute('aria-selected', String(b.dataset.modo === m));
  if ($('navBiblio')) $('navBiblio').setAttribute('aria-selected', String(m === 'videos'));
  if ($('navCrear')) $('navCrear').setAttribute('aria-selected', String(m !== 'videos'));
  if ($('barraCrear')) $('barraCrear').hidden = m === 'videos';
  $('modoPizarra').hidden = m !== 'pizarra'; $('modoHistoria').hidden = m !== 'carrusel' && m !== 'video'; $('modoFormatos').hidden = m !== 'formatos';
  if ($('modoPost')) $('modoPost').hidden = m !== 'post';
  if ($('modoHyper')) $('modoHyper').hidden = m !== 'hyperframes';
  $('modoVideos').hidden = m !== 'videos'; $('topActions').hidden = m === 'videos' || m === 'post' || m === 'hyperframes'; $('saltos').hidden = m === 'videos';
  $('btnOrder').textContent = m === 'carrusel' ? 'Pedir láminas' : 'Pedir vídeo';
  if (m === 'carrusel' || m === 'video') {
    if (hFormato !== m) { hFormato = m; hStop(); hT = m === 'video' ? 1.2 : 0; }
    if ($('hPaginaWrap')) $('hPaginaWrap').hidden = m === 'video';
    if ($('hOptSoloCarr')) $('hOptSoloCarr').hidden = m === 'video';
    if ($('carrPlantillasBox')) $('carrPlantillasBox').hidden = m !== 'carrusel';
    if (typeof carrEdInit === 'function') carrEdInit();
    if (m === 'video' && typeof carrEdToggleUI === 'function') carrEdToggleUI(false);
    else if (m === 'carrusel' && typeof carrEdToggleUI === 'function') {
      carrEdToggleUI(typeof carrEdActivo !== 'undefined' && carrEdActivo);
      if (typeof carrEdActivo !== 'undefined' && carrEdActivo && typeof carrEdRender === 'function') carrEdRender();
    }
    hRender();
  }
  else hStop();
  if (m === 'formatos') fRender(); else fStop();
  if (m === 'post' && typeof postRender === 'function') postRender();
  if (m === 'hyperframes' && typeof hfRender === 'function') hfRender(); else if (typeof hfStop === 'function') hfStop();
  if (m === 'videos' && typeof vRender === 'function') vRender();
};
document.querySelectorAll('#tabsFormato button').forEach((b) => b.addEventListener('click', () => ponerModo(b.dataset.modo)));
$('navBiblio')?.addEventListener('click', () => ponerModo('videos'));
$('navCrear')?.addEventListener('click', () => ponerModo(ultimoModoCrear || 'formatos'));

// ---------- vista previa ----------
const hPintar = () => {
  const v = $('hView');
  if (hFormato === 'carrusel') HT.pintarLamina(v, hist, lamDe(Math.min(hSel, nLam() - 1)));
  else HT.pintarFotograma(v, hist, hT);
  const d = hDur(); const total = d.reduce((a, x) => a + x.len, 0);
  if (hFormato === 'video') {
    const cur = Math.max(0, d.findIndex((x) => hT >= x.inicio && hT < x.inicio + x.len));
    $('hBadge').textContent = `${cur + 1} / ${d.length}`;
    $('hTime').textContent = `${fmt(hT)} / ${fmt(total)}`; $('hBarFill').style.width = (100 * hT / total) + '%';
  } else { const l = lamDe(hSel) + 1; $('hBadge').textContent = `${l} / ${totalLam()}`; $('hNum').textContent = paginaActiva() ? `Viñeta ${Math.min(hSel + 1, hist.vinetas.length)} · lámina ${l} de ${totalLam()}` : `Lámina ${l} de ${totalLam()}`; }
};
const hFacts = () => {
  const d = hDur();
  $('hfLam').textContent = totalLam(); $('hfLamL').textContent = hFormato === 'carrusel' ? 'láminas' : 'escenas';
  $('hfPer').textContent = hist.personajes.length;
  $('hfDur').textContent = Math.round(d.reduce((a, x) => a + x.len, 0)) + ' s';
  $('hfPal').textContent = d.reduce((a, x) => a + words(x.voz), 0);
  $('hNota').textContent = notaEstilo() + (hFormato === 'carrusel'
    ? 'Láminas de 1080×1350 listas para Instagram. Lo que ves aquí es exactamente lo que se exporta.'
    : 'Vista previa con tiempos estimados. El vídeo final lleva la voz chilena elegida, la boca sincronizada con el audio y los sonidos de transición.');
};
const hStrip = () => {
  const s = $('hStrip'); s.textContent = '';
  $('hStripTitle').textContent = hFormato === 'carrusel' ? 'Láminas' : 'Escenas';
  const d = hDur();
  for (let i = 0; i < nLam(); i++) {
    const box = h('div', {class: 'tv'});
    const b = h('button', {class: 'thumb' + (hFormato === 'carrusel' ? ' carr' : '') + (i === hSel ? ' sel' : ''), type: 'button', 'aria-label': i === nLam() - 1 ? 'Cierre' : `Viñeta ${i + 1}`,
      onclick: () => { hStop(); hSel = i; hT = d[i].inicio + d[i].len * 0.85; hRender(); }},
      box, h('span', {class: 'n'}, i === nLam() - 1 ? '★' : String(i + 1)), hFormato === 'video' ? h('span', {class: 'd'}, Math.round(d[i].len) + 's') : null);
    s.append(b);
    if (hFormato === 'carrusel') HT.pintarLamina(box, hist, lamDe(i)); else HT.pintarFotograma(box, hist, d[i].inicio + d[i].len * 0.85);
  }
  s.append(h('button', {class: 'thumb add', type: 'button', onclick: () => {
    hist.vinetas.push({texto: 'Nueva viñeta', voz: '', lugar: 'neutro', personajes: hist.personajes[0] ? [{id: hist.personajes[0].id, expresion: 'neutral', pose: 'de_pie'}] : [], objetos: []});
    hSel = hist.vinetas.length - 1; hTab = 'vineta'; hChanged();
  }}, '+ Viñeta'));
};
const hHead = () => {
  $('hTitulo').value = hist.titulo || '';
  $('hEstilo').value = hist.estilo || 'comic'; $('hDibujo').value = hist.dibujo || ''; $('hPagina').checked = !!hist.pagina; $('hNarrador').value = hist.narrador || 'manuel'; $('hSubtitulos').value = hist.subtitulos || 'manuscrito';
  const map = {ejemplo: ['ejemplo', 'Ejemplo'], borrador: ['borrador', hDocId ? 'Borrador guardado' : 'Sin guardar'], pedido: ['pedido', hFormato === 'video' ? 'Vídeo pedido' : 'Láminas pedidas'], listo: ['listo', 'Listo']};
  const [c, t] = map[hEstado] || map.borrador;
  $('hChip').replaceChildren(h('span', {class: 'chip ' + c}, t));
  $('hPhone').classList.toggle('carr', hFormato === 'carrusel');
  $('hCtrlCarr').hidden = hFormato !== 'carrusel'; $('hCtrlVid').hidden = hFormato !== 'video';
  const ban = $('hBanner');
  if (hEstado === 'pedido') { ban.hidden = false; ban.replaceChildren(h('div', {class: 'banner'}, h('div', {}, 'Pedido. Para generarlo, escríbele a Claude en el chat: ', h('code', {}, 'Renderiza mis pedidos'), '.'))); } else ban.hidden = true;
  const fin = $('hFinal');
  if (hEstado === 'listo' && hFormato === 'video' && hVideoUrl) { fin.hidden = false; fin.replaceChildren(h('h2', {}, 'Vídeo final'), h('video', {class: 'final', src: hVideoUrl, controls: '', playsinline: ''})); }
  else if (hEstado === 'listo' && hFormato === 'carrusel' && hLaminas?.length) {
    fin.hidden = false;
    const g = h('div', {style: 'display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px'});
    hLaminas.forEach((u) => g.append(h('a', {href: u, target: '_blank', rel: 'noopener'}, h('img', {src: u, alt: 'Lámina', style: 'width:100%;border-radius:6px;border:1px solid var(--line)'}))));
    fin.replaceChildren(h('h2', {}, 'Láminas finales (PNG)'), g, h('p', {class: 'note'}, 'Abre cada lámina y guárdala para subirla a Instagram.'));
  } else fin.hidden = true;
};
const hRender = () => { hHead(); hPintar(); hFacts(); hStrip(); hInspector(); };
let hTimer = 0;
const hChanged = (soft) => {
  if (hEstado !== 'borrador') hEstado = 'borrador';
  store.set('cda-historia', {hist, hDocId, hFormato});
  hHead();
  clearTimeout(hTimer);
  if (soft) hTimer = setTimeout(() => { hPintar(); hFacts(); hStrip(); }, 400);
  else hRender();
};
$('hTitulo').addEventListener('input', (e) => { hist.titulo = e.target.value; store.set('cda-historia', {hist, hDocId, hFormato}); });
$('hPrev').addEventListener('click', () => { hSel = Math.max(0, hSel - 1); hRender(); });
$('hNext').addEventListener('click', () => { hSel = Math.min(nLam() - 1, hSel + 1); hRender(); });

// ---------- reproductor del vídeo ----------
const hTick = (ts) => {
  if (!hPlaying) return;
  const dt = hLast ? (ts - hLast) / 1000 : 0; hLast = ts; hT += dt;
  const d = hDur(); const total = d.reduce((a, x) => a + x.len, 0);
  if (hT >= total) { hT = total - 0.01; hStop(); }
  const cur = d.findIndex((x) => hT >= x.inicio && hT < x.inicio + x.len);
  if (cur >= 0 && cur !== hHablada) { hHablada = cur; if ($('hVoz').checked) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(d[cur].voz); u.lang = 'es-MX'; speechSynthesis.speak(u); } catch {} } if (cur !== hSel) { hSel = cur; hStrip(); hInspector(); } }
  hPintar();
  if (hPlaying) hRaf = requestAnimationFrame(hTick);
};
const hStop = () => { hPlaying = false; cancelAnimationFrame(hRaf); const b = $('hPlay'); if (b) b.textContent = '▶ Reproducir'; try { speechSynthesis.cancel(); } catch {} };
$('hPlay').addEventListener('click', () => {
  if (hPlaying) return hStop();
  const total = hDur().reduce((a, x) => a + x.len, 0); if (hT >= total - 0.1) hT = 0;
  hPlaying = true; hLast = 0; hHablada = -1; $('hPlay').textContent = '❚❚ Pausa'; hRaf = requestAnimationFrame(hTick);
});
$('hBar').addEventListener('click', (e) => { const r = e.currentTarget.getBoundingClientRect(); hT = ((e.clientX - r.left) / r.width) * hDur().reduce((a, x) => a + x.len, 0); hPintar(); });

// ---------- arrastrar y soltar sobre la vista previa ----------
// Réplica de la geometría de Escena.tsx para saber qué hay bajo el puntero
const geo = () => hFormato === 'carrusel' ? {H: 1350, suelo: 1235, escala: 1.12, objY: 1235 - 420, arriba: 560} : {H: 1920, suelo: 1410, escala: 1.22, objY: 1410 - 520, arriba: 700};
const XS = {izq: 290, centro: 540, der: 790};
let arrastre = null;
const aLienzo = (e) => { const r = $('hView').getBoundingClientRect(); const g = geo(); return {x: ((e.clientX - r.left) / r.width) * 1080, y: ((e.clientY - r.top) / r.height) * g.H}; };
const elementoEn = (pt) => {
  const v = hist.vinetas[hSel]; if (!v) return null; const g = geo();
  const objs = (v.objetos || []).map((o) => { const pos = o.posicion || 'centro'; return {tipo: 'obj', ref: o,
    x: o.x ?? (pos === 'arriba' ? 540 : pos === 'izq' ? 170 : pos === 'der' ? 910 : 540), y: o.y ?? (pos === 'arriba' ? g.arriba : g.objY)}; });
  for (const o of objs) if (Math.hypot(pt.x - o.x, pt.y - o.y) < 120) return o;
  const lista = v.personajes || []; const auto = lista.length === 1 ? ['centro'] : lista.length === 2 ? ['izq', 'der'] : ['izq', 'centro', 'der'];
  let mejor = null;
  lista.forEach((p, i) => { const x = p.x ?? XS[p.posicion || auto[i]]; const d = Math.abs(pt.x - x);
    if (d < 140 && pt.y > g.suelo - 720 * g.escala && pt.y < g.suelo + 30 && (!mejor || d < mejor.d)) mejor = {tipo: 'pj', ref: p, x, d}; });
  return mejor;
};
$('hView').addEventListener('pointerdown', (e) => {
  if (hPlaying || hSel >= hist.vinetas.length) return;
  const pt = aLienzo(e); const el0 = elementoEn(pt); if (!el0) return;
  arrastre = {el: el0, dx: el0.x - pt.x, dy: (el0.y ?? 0) - pt.y}; $('hView').setPointerCapture(e.pointerId); $('hView').style.cursor = 'grabbing'; e.preventDefault();
});
let rafDrag = 0;
$('hView').addEventListener('pointermove', (e) => {
  const pt = aLienzo(e);
  if (!arrastre) { $('hView').style.cursor = !hPlaying && elementoEn(pt) ? 'grab' : 'default'; return; }
  const g = geo();
  if (arrastre.el.tipo === 'pj') arrastre.el.ref.x = Math.round(Math.max(80, Math.min(1000, pt.x + arrastre.dx)));
  else { arrastre.el.ref.x = Math.round(Math.max(60, Math.min(1020, pt.x + arrastre.dx))); arrastre.el.ref.y = Math.round(Math.max(120, Math.min(g.suelo, pt.y + arrastre.dy))); }
  cancelAnimationFrame(rafDrag); rafDrag = requestAnimationFrame(hPintar);
});
const soltar = () => { if (!arrastre) return; arrastre = null; $('hView').style.cursor = 'default'; hChanged(); };
$('hView').addEventListener('pointerup', soltar); $('hView').addEventListener('pointercancel', soltar);

// ---------- editor ----------
document.querySelectorAll('#modoHistoria [data-tab]').forEach((b) => b.addEventListener('click', () => { hTab = b.dataset.tab; hInspector(); }));
const campo = (label, id, valor, oninput, rows) => h('label', {class: 'f', for: id}, label, Object.assign(rows ? h('textarea', {id, rows, oninput}) : h('input', {id, type: 'text', oninput}), {value: valor ?? ''}));
const hInspector = () => {
  for (const b of document.querySelectorAll('#modoHistoria [data-tab]')) b.setAttribute('aria-selected', String(b.dataset.tab === hTab));
  const box = $('hInspector'); box.textContent = '';
  if (hTab === 'personajes') return inspPersonajes(box);
  if (hTab === 'cierre' || hSel >= hist.vinetas.length) { if (hTab !== 'cierre') { hTab = 'cierre'; for (const b of document.querySelectorAll('#modoHistoria [data-tab]')) b.setAttribute('aria-selected', String(b.dataset.tab === 'cierre')); } return inspCierre(box); }
  const v = hist.vinetas[hSel]; const n = hist.vinetas.length;
  box.append(h('div', {class: 'row'}, h('h2', {style: 'flex:1;margin:0'}, `Viñeta ${hSel + 1}${hSel === 0 ? ' · gancho' : ''}`),
    h('button', {class: 'btn sm', type: 'button', 'aria-label': 'Mover antes', disabled: hSel === 0 ? '' : null, onclick: () => { [hist.vinetas[hSel - 1], hist.vinetas[hSel]] = [hist.vinetas[hSel], hist.vinetas[hSel - 1]]; hSel--; hChanged(); }}, '←'),
    h('button', {class: 'btn sm', type: 'button', 'aria-label': 'Mover después', disabled: hSel >= n - 1 ? '' : null, onclick: () => { [hist.vinetas[hSel + 1], hist.vinetas[hSel]] = [hist.vinetas[hSel], hist.vinetas[hSel + 1]]; hSel++; hChanged(); }}, '→'),
    h('button', {class: 'btn sm', type: 'button', disabled: n <= 1 ? '' : null, onclick: () => { hist.vinetas.splice(hSel, 1); hSel = Math.max(0, hSel - 1); hChanged(); }}, 'Borrar')));
  box.append(h('p', {class: 'note'}, 'Consejo: arrastra personajes y objetos directamente sobre la vista previa para moverlos.'));
  if ((v.personajes || []).some((p) => p.x != null) || (v.objetos || []).some((o) => o.x != null)) box.append(h('button', {class: 'btn sm', type: 'button', onclick: () => { (v.personajes || []).forEach((p) => delete p.x); (v.objetos || []).forEach((o) => { delete o.x; delete o.y; }); hChanged(); }}, 'Volver a posiciones automáticas'));
  box.append(campo('Texto de la lámina (*palabra* = resaltada)', 'vTexto', v.texto, (e) => { v.texto = e.target.value; hChanged(true); }, 3));
  box.append(campo('Voz en off (vídeo)', 'vVoz', v.voz, (e) => { v.voz = e.target.value; hChanged(true); }, 3));
  box.append(h('div', {class: 'row'},
    h('label', {class: 'f', style: 'flex:1'}, 'Lugar', selH(OPC.lugares, v.lugar, (x) => { v.lugar = x; hChanged(); }, 'lugar')),
    h('label', {class: 'f', style: 'flex:1'}, 'Encuadre', selH(['cuerpo', 'escritorio'], v.encuadre ?? hist.encuadre ?? 'cuerpo', (x) => { v.encuadre = x; hChanged(); }, 'encuadre')),
    h('label', {class: 'f', style: 'flex:1'}, 'Cámara (vídeo)', selH(['fija', 'acercar', 'alejar', 'paneo'], v.camara || 'fija', (x) => { if (!x || x === 'fija') delete v.camara; else v.camara = x; hChanged(); }, 'camara'))));
  box.append(h('div', {class: 'row'},
    h('label', {class: 'f', style: 'flex:1'}, 'Cifra destacada', Object.assign(h('input', {type: 'text', placeholder: 'Ej.: $300', oninput: (e) => { v.destacado = e.target.value || undefined; hChanged(true); }}), {value: v.destacado ?? ''}))));
  if (hist.estilo === 'chat') return inspChat(box, v);
  // personajes en escena
  box.append(h('h2', {style: 'margin:6px 0 0'}, 'Personajes en escena'));
  (v.personajes || []).forEach((p, i) => {
    box.append(h('div', {class: 'el'}, h('div', {class: 'kind'}, hist.personajes.find((d) => d.id === p.id)?.nombre ?? p.id),
      h('div', {class: 'ops'}, h('button', {class: 'btn icon sm', type: 'button', 'aria-label': 'Quitar de la viñeta', onclick: () => { v.personajes.splice(i, 1); hChanged(); }}, '×')),
      h('div', {class: 'body'},
        selH(hist.personajes.map((d) => d.id), p.id, (x) => { p.id = x; hChanged(); }, 'personaje'),
        selH(OPC.expresiones, p.expresion, (x) => { p.expresion = x; hChanged(); }, 'expresion'),
        selH(OPC.poses, p.pose, (x) => { p.pose = x; hChanged(); }, 'pose'),
        selH(['izq', 'centro', 'der'], p.posicion, (x) => { p.posicion = x; delete p.x; hChanged(); }, 'posicion', 'Posición auto'),
        h('span', {class: 'note', style: 'flex:1 1 100%'}, 'Luego, en el vídeo, cambia a:'),
        selH(OPC.expresiones, p.expresion2, (x) => { if (x) p.expresion2 = x; else delete p.expresion2; hChanged(); }, 'expresion2', 'Misma expresión'),
        selH(OPC.poses, p.pose2, (x) => { if (x) p.pose2 = x; else delete p.pose2; hChanged(); }, 'pose2', 'Misma pose'),
        Object.assign(h('input', {type: 'text', placeholder: 'Globo: lo que dice (opcional)', oninput: (e) => { if (e.target.value) p.dice = e.target.value; else delete p.dice; hChanged(true); }}), {value: p.dice ?? '', style: 'flex:1 1 100%'}))));
  });
  if ((v.personajes || []).length < 3 && hist.personajes.length) box.append(h('button', {class: 'btn sm', type: 'button', onclick: () => { (v.personajes ||= []).push({id: hist.personajes[0].id, expresion: 'neutral', pose: 'de_pie'}); hChanged(); }}, '+ Personaje en escena'));
  box.append(h('label', {class: 'f'}, 'Quién mueve la boca con la voz', selH((v.personajes || []).map((p) => p.id), v.habla, (x) => { if (x) v.habla = x; else delete v.habla; hChanged(); }, 'habla', 'El que tiene globo')));
  // objetos
  box.append(h('h2', {style: 'margin:6px 0 0'}, 'Objetos'));
  (v.objetos || []).forEach((o, i) => {
    box.append(h('div', {class: 'el'}, h('div', {class: 'kind'}, 'Objeto'),
      h('div', {class: 'ops'}, h('button', {class: 'btn icon sm', type: 'button', 'aria-label': 'Quitar objeto', onclick: () => { v.objetos.splice(i, 1); hChanged(); }}, '×')),
      h('div', {class: 'body'},
        h('button', {class: 'icon-btn', type: 'button', onclick: () => abrirPicker((nm) => { o.icono = nm; hChanged(); }, {nombres: [...OBJETOS_H, ...Object.keys(ICONOS_H).filter((k) => !OBJETOS_H.includes(k))], data: ICONOS_H})}, iconSvg(o.icono, 24, ICONOS_H), o.icono),
        selH(['izq', 'centro', 'der', 'arriba'], o.posicion, (x) => { o.posicion = x; delete o.x; delete o.y; hChanged(); }, 'posicion'),
        Object.assign(h('input', {type: 'text', placeholder: 'Rótulo (opcional)', oninput: (e) => { o.texto = e.target.value || undefined; hChanged(true); }}), {value: o.texto ?? ''}))));
  });
  if ((v.objetos || []).length < 3) box.append(h('button', {class: 'btn sm', type: 'button', onclick: () => { (v.objetos ||= []).push({icono: 'gift', posicion: 'centro'}); hChanged(); }}, '+ Objeto'));
};
const inspChat = (box, v) => {
  v.chat ||= [];
  box.append(h('h2', {style: 'margin:6px 0 0'}, 'Mensajes nuevos en esta lámina'),
    h('p', {class: 'note'}, 'Los mensajes de láminas anteriores siguen visibles arriba, como en una conversación real.'));
  const quienes = [...hist.personajes.map((p) => p.id), 'sistema'];
  NOMBRES.de = Object.fromEntries([...hist.personajes.map((p) => [p.id, (p.id === hist.yo ? '➡ ' : '⬅ ') + (p.nombre || p.id)]), ['sistema', '📅 Separador de fecha']]);
  v.chat.forEach((m, i) => box.append(h('div', {class: 'el'}, h('div', {class: 'kind'}, m.de === 'sistema' ? 'Separador' : 'Mensaje'),
    h('div', {class: 'ops'},
      h('button', {class: 'btn icon sm', type: 'button', 'aria-label': 'Subir', onclick: () => { if (i) { [v.chat[i - 1], v.chat[i]] = [v.chat[i], v.chat[i - 1]]; hChanged(); } }}, '↑'),
      h('button', {class: 'btn icon sm', type: 'button', 'aria-label': 'Quitar', onclick: () => { v.chat.splice(i, 1); hChanged(); }}, '×')),
    h('div', {class: 'body'},
      selH(quienes, m.de, (x) => { m.de = x; hChanged(); }, 'de'),
      Object.assign(h('input', {type: 'text', placeholder: 'Hora (23:50)', style: 'flex:0 0 110px', oninput: (e) => { m.hora = e.target.value || undefined; hChanged(true); }}), {value: m.hora ?? ''}),
      Object.assign(h('textarea', {rows: 2, style: 'flex:1 1 100%', oninput: (e) => { m.texto = e.target.value; hChanged(true); }}), {value: m.texto ?? ''})))));
  box.append(h('div', {class: 'row'},
    h('button', {class: 'btn sm', type: 'button', onclick: () => { v.chat.push({de: hist.yo || hist.personajes[0]?.id, texto: 'Nuevo mensaje'}); hChanged(); }}, '+ Mensaje mío'),
    h('button', {class: 'btn sm', type: 'button', onclick: () => { v.chat.push({de: hist.personajes.find((p) => p.id !== hist.yo)?.id || hist.personajes[0]?.id, texto: 'Nuevo mensaje'}); hChanged(); }}, '+ Mensaje del otro'),
    h('button', {class: 'btn sm', type: 'button', onclick: () => { v.chat.push({de: 'sistema', texto: 'Hoy'}); hChanged(); }}, '+ Separador de fecha')));
};
const inspPersonajes = (box) => {
  if (hist.estilo === 'chat') box.append(h('label', {class: 'f'}, 'En el chat, yo soy (mensajes a la derecha)', selH(hist.personajes.map((p) => p.id), hist.yo, (x) => { hist.yo = x; hChanged(); }, 'yo')));
  box.append(h('p', {class: 'note'}, 'Cada personaje se ve igual en todas las viñetas. Si alguien aparece de niño y de adulto, crea dos personajes con el mismo pelo y piel.'));
  hist.personajes.forEach((d, i) => {
    const av = h('div', {class: 'av'});
    const set = (k) => (x) => { if (x === undefined || x === '') delete d[k]; else d[k] = x; HT.pintarPersonaje(av, d, undefined, undefined, hist.dibujo && hist.dibujo !== 'personaje' ? hist.dibujo : undefined); hChanged(true); };
    const color = (k, label, def) => h('label', {}, label, Object.assign(h('input', {type: 'color', oninput: (e) => set(k)(e.target.value)}), {value: d[k] || def}));
    const check = (k, label) => h('label', {}, Object.assign(h('input', {type: 'checkbox', onchange: (e) => set(k)(e.target.checked || undefined)}), {checked: !!d[k]}), label);
    box.append(h('div', {class: 'pj'}, av, h('div', {class: 'fields'},
      h('label', {class: 'full'}, 'Nombre', Object.assign(h('input', {type: 'text', oninput: (e) => { d.nombre = e.target.value; hChanged(true); }}), {value: d.nombre || d.id})),
      h('label', {}, 'Tipo', selH(OPC.tipos, d.tipo, (x) => { set('tipo')(x); hInspector(); }, 'tipo')),
      d.tipo === 'objeto'
        ? h('label', {}, 'Objeto', selH(OPC.objetos, d.objeto || 'boleta', set('objeto'), 'objeto'))
        : h('label', {}, 'Molde', selH(['clasico', 'estilizado', 'manguera', 'linea', 'silueta', 'corporativo', 'semirealista', 'ojazos'].filter((m) => !(typeof OCULTOS !== 'undefined' && OCULTOS.dibujos.has(m)) || m === (d.molde || 'clasico')), d.molde || 'clasico', (x) => set('molde')(x === 'clasico' ? undefined : x), 'molde')),
      d.tipo === 'objeto' ? h('label', {class: 'full'}, 'Etiqueta (ej. F29, IVA; escribe - para ninguna)', Object.assign(h('input', {type: 'text', maxlength: 8, oninput: (e) => set('etiqueta')(e.target.value)}), {value: d.etiqueta || ''})) : null,
      h('label', {}, 'Pelo', selH(OPC.pelos, d.pelo, set('pelo'), 'pelo', 'Automático')),
      h('label', {}, 'Piel', selH(OPC.pieles, d.piel || 'clara', set('piel'), 'piel')),
      color('colorPelo', 'Color de pelo', d.tipo === 'abuelo' || d.tipo === 'abuela' ? '#d8d6d2' : '#5a3a22'), color('ropa', 'Ropa', '#4f86c6'), color('pantalon', 'Pantalón', '#3e4f6b'),
      h('div', {class: 'checks full'}, check('barba', 'Barba'), check('bigote', 'Bigote'), check('lentes', 'Lentes'), check('sinRostro', 'Sin rostro'), check('traje', 'Traje'), check('corbata', 'Corbata')),
      d.tipo === 'objeto' ? null : h('label', {class: 'full'}, 'Lleva en la mano', selH(['maletin', 'taza', 'celular', 'papeles'], d.enMano, set('enMano'), 'enMano', 'Nada')),
      h('div', {class: 'checks full'}),
      h('div', {class: 'full'}, h('button', {class: 'btn sm', type: 'button', disabled: hist.personajes.length <= 1 ? '' : null, onclick: () => {
        hist.personajes.splice(i, 1); hist.vinetas.forEach((v) => { v.personajes = (v.personajes || []).filter((p) => p.id !== d.id); if (v.habla === d.id) delete v.habla; }); hChanged();
      }}, 'Eliminar personaje')))));
    HT.pintarPersonaje(av, d, undefined, undefined, hist.dibujo && hist.dibujo !== 'personaje' ? hist.dibujo : undefined);
  });
  box.append(h('button', {class: 'btn', type: 'button', onclick: () => { let k = hist.personajes.length + 1; while (hist.personajes.some((p) => p.id === 'p' + k)) k++; hist.personajes.push({id: 'p' + k, nombre: 'Personaje ' + k, tipo: 'mujer', piel: 'media'}); hChanged(); }}, '+ Nuevo personaje'));
};
const inspCierre = (box) => {
  const c = hist.cierre;
  const aviso = h('div', {class: 'msg', hidden: ''});
  const validarOrg = () => {
    if (typeof fPideAccion !== 'function') return;
    const err = fPideAccion({cierre: {leccion: c.leccion, voz: c.voz}, pie: hist.pie || ''});
    aviso.hidden = false;
    aviso.className = err ? 'msg err' : 'msg ok';
    aviso.textContent = err || '✓ Cierre y texto orgánicos validados (sin llamados a la acción ni 👇).';
  };
  box.append(h('h2', {}, 'Cierre orgánico'),
    h('p', {class: 'note', style: 'margin:0'}, 'Muestra logo, idea clave, tarjeta «+ Seguir → ✓ Siguiendo» y Guardar/Compartir. La voz cierra solo con la conclusión.'),
    campo('Idea clave (*palabra* = resaltada)', 'cLec', c.leccion, (e) => { c.leccion = e.target.value; hChanged(true); }, 3),
    campo('Bajada bajo la tarjeta (opcional)', 'cProm', c.promesa ?? 'Contabilidad, impuestos y gestión pyme, explicados simple', (e) => { c.promesa = e.target.value; hChanged(true); }),
    campo('Voz del cierre (conclusión, sin pedir acciones)', 'cVoz2', c.voz, (e) => { c.voz = e.target.value; hChanged(true); validarOrg(); }, 3),
    campo('Tu cuenta (aparece en la tarjeta)', 'cCuenta', hist.cuenta, (e) => { hist.cuenta = e.target.value || undefined; hCuenta = e.target.value; store.set('cda-cuenta', hCuenta); hChanged(true); }),
    h('h2', {style: 'margin:10px 0 0'}, 'Texto de publicación'),
    Object.assign(h('textarea', {rows: 5, 'aria-label': 'Texto de publicación', oninput: (e) => { hist.pie = e.target.value; hChanged(true); validarOrg(); }}), {value: hist.pie || ''}),
    aviso,
    h('div', {class: 'row'}, h('button', {class: 'btn sm', type: 'button', onclick: (e) => copiar(hist.pie || '', e.target)}, 'Copiar texto')));
  validarOrg();
};

// ---------- estilo visual ----------
$('hNarrador').addEventListener('change', (e) => { hist.narrador = e.target.value; hVideoUrl = null; hChanged(); });
$('hSubtitulos').addEventListener('change', (e) => { if (e.target.value === 'manuscrito') delete hist.subtitulos; else hist.subtitulos = e.target.value; hVideoUrl = null; hChanged(); });
$('hPagina').addEventListener('change', (e) => { if (e.target.checked) hist.pagina = true; else delete hist.pagina; hSel = 0; hChanged(); });
$('hDibujo').addEventListener('change', (e) => { const v = e.target.value; if (v) hist.dibujo = v; else delete hist.dibujo; hChanged(); });
$('hEstilo').addEventListener('change', (e) => { const v = e.target.value; if (v === 'comic') delete hist.estilo; else hist.estilo = v; if (v === 'chat' && !hist.yo) hist.yo = hist.personajes[0]?.id; hChanged(); });
const notaEstilo = () => (hFormato === 'video' && ['tipografico', 'chat', 'foto'].includes(hist.estilo) ? 'Este estilo es solo para carrusel: en vídeo animado se verá con el estilo cómic. ' : '');

// ---------- plantillas y generación ----------
cargarTexto('hDocFile', 'hDoc');
for (const p of PLANTILLAS) $('hPlantilla').append(h('option', {value: p.id}, p.nombre));
const infoPlantilla = () => { const p = PLANTILLAS.find((x) => x.id === $('hPlantilla').value); $('hPlantillaInfo').textContent = p ? `Ej.: «${p.ejemplo}»` : ''; };
$('hPlantilla').addEventListener('change', infoPlantilla); infoPlantilla();
let hCtl = null;
$('hBtnGen').addEventListener('click', async () => {
  const doc = $('hDoc').value.trim();
  const tema = $('hTema').value.trim() || (doc ? 'Lo más importante de este documento, contado como historia' : '');
  if (!tema) return hAviso('Escribe de qué trata la historia o pega un documento.', 'err');
  if (!sample) return hAviso('Claude no está disponible en esta vista.', 'err');
  hStop(); hCtl = new AbortController();
  $('hBtnGen').disabled = true; $('hBtnStop').hidden = false; $('hMsg').hidden = true;
  const pr = $('hProgress'); pr.hidden = false; pr.textContent = 'Pensando la historia…';
  const p = PLANTILLAS.find((x) => x.id === $('hPlantilla').value);
  const pedido = [`Tema: ${tema}`, `Nicho de la cuenta: ${$('hNicho').value}`, `Tono: ${$('hTono').value}`, p && `Plantilla "${p.nombre}". Estructura: ${p.estructura}`, `Número de viñetas (sin contar el cierre): ${$('hVinetas').value}`, `${REGLAS_ESTILO[$('hEstilo').value]} Pon "estilo": "${$('hEstilo').value}" en el JSON.`, doc && `Basa la historia en este documento (convierte su contenido en una historia con personajes; usa sus datos):\n<documento>\n${doc.slice(0, 60000)}\n</documento>`].filter(Boolean).join('\n');
  try {
    const g = await sample.json(`${REGLAS_H}\n\n${pedido}\n\nResponde SOLO con un objeto JSON con esta forma:\n${FORMA_H}`, {signal: hCtl.signal, cache: false, modelTier: 'complex', onText: ({text}) => { pr.textContent = `Escribiendo… ${text.length} caracteres`; }});
    const r = limpiarHistoria(g, Object.keys(ICONOS_H), OPC);
    hist = r.historia; if (hCuenta) hist.cuenta = hCuenta; if ($('hDibujo').value) hist.dibujo = $('hDibujo').value; else delete hist.dibujo;
    if ($('hNarrador').value !== 'manuel') hist.narrador = $('hNarrador').value; else delete hist.narrador;
    if ($('hSubtitulos').value !== 'manuscrito') hist.subtitulos = $('hSubtitulos').value; else delete hist.subtitulos;
    hDocId = null; hEstado = 'borrador'; hVideoUrl = null; hLaminas = null; hSel = 0; hT = 0; hTab = 'vineta';
    store.set('cda-historia', {hist, hDocId, hFormato}); hRender(); hLibRender();
    hAviso('Historia lista. Revísala viñeta por viñeta y pulsa Guardar.' + (r.avisos.length ? ` (Se corrigieron ${r.avisos.length} detalles.)` : ''), 'ok');
  } catch (e) {
    hAviso(e?.message && !e.code ? 'La respuesta no vino completa. Inténtalo de nuevo.' : errTexto(e), e?.code === 'cancelled' ? '' : 'err');
  } finally { $('hBtnGen').disabled = false; $('hBtnStop').hidden = true; pr.hidden = true; }
});
$('hBtnStop').addEventListener('click', () => hCtl?.abort());
$('hBtnNew').addEventListener('click', () => {
  hStop();
  hist = {titulo: 'Nueva historia', cuenta: hCuenta || undefined, personajes: [{id: 'yo', nombre: 'Yo', tipo: 'mujer', piel: 'media', ropa: '#d9657a'}],
    vinetas: [{texto: 'Tu *gancho* aquí', voz: '', lugar: 'hogar', personajes: [{id: 'yo', expresion: 'sorprendido', pose: 'brazos_abiertos'}], objetos: []}],
    cierre: {leccion: 'Tu *lección* aquí', cta: 'Guárdalo', voz: ''}, pie: ''};
  hDocId = null; hEstado = 'borrador'; hVideoUrl = null; hLaminas = null; hSel = 0; hT = 0; hRender(); hLibRender();
});

// ---------- biblioteca ----------
const hLibRender = () => {
  const list = $('hLib'); list.textContent = '';
  if (!db) return list.append(h('div', {class: 'empty'}, 'Tu biblioteca no está disponible en esta vista. Puedes seguir editando y exportar el JSON.'));
  if (!hLibDocs.length) return list.append(h('div', {class: 'empty'}, 'Aún no tienes historias guardadas. Escribe una con Claude o edita el ejemplo y pulsa Guardar.'));
  for (const d of hLibDocs) {
    const x = d.data(); const st = x.estado || 'borrador';
    list.append(h('button', {class: 'lib-item' + (d.id === hDocId ? ' sel' : ''), type: 'button', onclick: () => hAbrir(d)},
      h('span', {class: 't'}, x.titulo || 'Sin título'),
      h('span', {class: 'm'}, h('span', {class: 'chip ' + st}, {borrador: 'Borrador', pedido: 'Pedido', listo: 'Listo'}[st] || st), x.formato === 'video' ? 'Vídeo' : 'Carrusel', x.actualizado ? new Date(x.actualizado).toLocaleDateString('es') : '')));
  }
};
const hAbrir = (d) => {
  const x = d.data(); hStop();
  hist = clone(x.historia); hDocId = d.id; hEstado = x.estado || 'borrador'; hVideoUrl = x.videoUrl || null; hLaminas = x.laminas || null; hSel = 0; hT = 0;
  if (x.formato && x.formato !== modo) ponerModo(x.formato); else hRender();
  hLibRender();
};
const hGuardar = async (nuevo) => {
  if (!db) { hAviso('No se puede guardar en esta vista. Usa Exportar JSON.', 'err'); return false; }
  const estado = nuevo || 'borrador';
  const body = {titulo: hist.titulo || 'Sin título', formato: hFormato, plantilla: $('hPlantilla').value, historia: clone(hist), estado, actualizado: Date.now(), videoUrl: null, laminas: null};
  try {
    if (hDocId) await db.collection('historias').doc(hDocId).set(body); else hDocId = (await db.collection('historias').add(body)).id;
    hEstado = estado; hVideoUrl = null; hLaminas = null; store.set('cda-historia', {hist, hDocId, hFormato}); hHead(); hLibRender(); return true;
  } catch (e) { hAviso(e?.code === 'quota_exceeded' ? 'La biblioteca está llena. Borra historias antiguas.' : 'No se pudo guardar. Inténtalo de nuevo.', 'err'); return false; }
};
// los botones de la cabecera actúan sobre el modo visible
const enHistoria = (fn) => (e) => { if (modo !== 'carrusel' && modo !== 'video') return; e.stopImmediatePropagation(); fn(e); };
$('btnSave').addEventListener('click', enHistoria(async () => { const b = $('btnSave'); b.disabled = true; if (await hGuardar()) { b.textContent = 'Guardado ✓'; setTimeout(() => (b.textContent = 'Guardar'), 1600); } b.disabled = false; }), {capture: true});
$('btnOrder').addEventListener('click', enHistoria(async () => { if (await hGuardar('pedido')) hAviso(`${hFormato === 'video' ? 'Vídeo' : 'Láminas'} pedido. Escríbele a Claude en el chat: «Renderiza mis pedidos».`, 'ok'); }), {capture: true});
$('btnExport').addEventListener('click', enHistoria(async () => {
  const json = JSON.stringify(hist, null, 2);
  if (downloads) { try { await downloads.save({filename: slug(hist.titulo) + '.json', data: json}); return; } catch (e) { if (e?.code === 'declined') return; } }
  copiar(json, $('btnExport'));
}), {capture: true});

// ---------- arranque ----------
function hCapacidades() {
  if (!sample) $('hBtnGen').disabled = true;
  if (!db) return hLibRender();
  let timer = setTimeout(() => { if (!hLibDocs.length) $('hLib').replaceChildren(h('div', {class: 'empty'}, 'No se puede conectar con tu biblioteca todavía.')); }, 10000);
  db.collection('historias').orderBy('actualizado', 'desc').onSnapshot((snap) => {
    if (!snap.metadata.fromCache) clearTimeout(timer);
    hLibDocs = snap.docs;
    const cur = hLibDocs.find((x) => x.id === hDocId);
    if (cur) { const x = cur.data(); if (x.estado !== hEstado || x.videoUrl !== hVideoUrl || JSON.stringify(x.laminas) !== JSON.stringify(hLaminas)) { hEstado = x.estado; hVideoUrl = x.videoUrl || null; hLaminas = x.laminas || null; hHead(); } }
    hLibRender();
    if (typeof vRender === 'function') vRender();
  }, () => { clearTimeout(timer); $('hLib').replaceChildren(h('div', {class: 'empty'}, 'Se perdió la conexión con tu biblioteca. Recarga la página para reintentar.')); });
}
(async () => {
  hCuenta = store.get('cda-cuenta') || '';
  const b = store.get('cda-historia');
  if (b?.hist?.vinetas?.length) { hist = b.hist; hDocId = b.hDocId || null; hFormato = b.hFormato || 'carrusel'; hEstado = 'borrador'; }
  try { await HT.cargarFuentes(FUENTES.hand, FUENTES.caveat); } catch {}
  hLibRender();
  const prev = store.get('cda-modo');
  if (['formatos', 'carrusel', 'video', 'pizarra'].includes(prev)) ultimoModoCrear = prev;
  ponerModo('videos');
})();
