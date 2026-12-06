// ===================== Categorías de formatos, descarte y plan de la semana =====================

// Categorías del selector "Tipo de vídeo" (Más formatos)
const F_CATEG = [
  ['Conversación (dos voces)', ['whatsapp', 'dialogo', 'podcast', 'audios', 'noticiero', 'debate', 'sketch', 'clase', 'consulta', 'reaccion', 'audiograma', 'seguidor', 'pantalla', 'titular']],
  ['Cálculos y números', ['bolsillo', 'conviene', 'calculadora', 'boleta', 'cascada', 'escalera', 'simulador', 'ejercicio', 'liquidacion', 'planilla', 'asiento', 'balance', 'adivina', 'grafico', 'carrera', 'wrapped', 'panel', 'perdidas']],
  ['Documentos, normas y leyes', ['semaforo', 'tabla', 'f29', 'rcv', 'anatomia', 'error', 'radiografia', 'letrachica', 'norma', 'ficha', 'ley', 'libro']],
  ['Trámites y fechas', ['tutorial', 'tramite', 'portal', 'plazo', 'agenda', 'calendario', 'rutina', 'carpeta', 'flujo']],
  ['Explicar un concepto', ['info', 'secuencia', 'recorrido', 'clip', 'analogia', 'glosario', 'ciclo', 'iceberg', 'piramide', 'truco', 'pizarron', 'tipos']],
  ['Comparar y decidir', ['comparar', 'antesdespues', 'balanza', 'sipero', 'dicevs', 'expectativa', 'envez', 'banderas', 'medidor', 'tablero', 'puntaje', 'top', 'niveles', 'escenario', 'arbol']],
  ['Juegos y humor', ['test', 'bingo', 'rafaga', 'expediente', 'notas', 'postits']],
];
const F_ETIQ = {}; // nombre largo de cada formato (el texto original de las opciones)
for (const o of $('fFormato').options) F_ETIQ[o.value] = o.textContent;
// los que no estén en ninguna categoría van a "Otros"
{
  const todos = new Set(F_CATEG.flatMap(([, xs]) => xs));
  const otros = Object.keys(F_ETIQ).filter((k) => !todos.has(k));
  if (otros.length) F_CATEG.push(['Otros', otros]);
  for (const [, xs] of F_CATEG) for (let i = xs.length - 1; i >= 0; i--) if (!F_ETIQ[xs[i]]) xs.splice(i, 1);
}
const catDe = (k) => (F_CATEG.find(([, xs]) => xs.includes(k)) || ['Otros'])[0];

// ---------- formatos ocultos (ronda de descarte) ----------
let fOcultos = new Set(store.get('cda-ocultos') || []);
const guardarOcultos = async () => {
  const lista = [...fOcultos];
  store.set('cda-ocultos', lista);
  if (db) { try { await db.collection('ajustes').doc('formatos').set({ocultos: lista, actualizado: Date.now()}); } catch {} }
};
const llenarSelectFormatos = () => {
  const sel = $('fFormato'); const actual = sel.value || fFmt;
  sel.textContent = '';
  for (const [nombre, xs] of F_CATEG) {
    const vis = xs.filter((k) => !fOcultos.has(k) || k === actual);
    if (!vis.length) continue;
    const g = h('optgroup', {label: nombre});
    for (const k of vis) g.append(h('option', {value: k}, F_ETIQ[k]));
    sel.append(g);
  }
  sel.value = actual;
  const total = Object.keys(F_ETIQ).length;
  $('fVisibles').textContent = `Ves ${total - [...fOcultos].filter((k) => F_ETIQ[k]).length} de ${total} formatos.`;
};
const pintarDescarte = () => {
  const box = $('fDescarteLista'); box.textContent = '';
  for (const [nombre, xs] of F_CATEG) {
    const grupo = h('fieldset', {class: 'cat'}, h('legend', {}, nombre));
    for (const k of xs) {
      const cb = h('input', {type: 'checkbox', id: 'vis-' + k});
      cb.checked = !fOcultos.has(k);
      cb.addEventListener('change', () => { if (cb.checked) fOcultos.delete(k); else fOcultos.add(k); guardarOcultos(); llenarSelectFormatos(); });
      grupo.append(h('label', {class: 'vis', for: 'vis-' + k, title: F_INFO[k] || ''}, cb, ' ', F_ETIQ[k]));
    }
    box.append(grupo);
  }
};
$('fMostrarTodos').addEventListener('click', () => { fOcultos.clear(); guardarOcultos(); pintarDescarte(); llenarSelectFormatos(); });
llenarSelectFormatos(); pintarDescarte();

// ---------- plan de la semana ----------
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const fechaLarga = (d) => `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`;
// días hábiles de la semana a planificar: desde hoy (lun–jue) o desde el lunes siguiente (vie–dom)
const diasSemana = () => {
  const hoy = new Date(); hoy.setHours(12, 0, 0, 0);
  const d = new Date(hoy); const w = d.getDay();
  if (w === 5 || w === 6 || w === 0) d.setDate(d.getDate() + ((8 - w) % 7 || 7));
  const out = [];
  while (out.length < 5) { if (d.getDay() >= 1 && d.getDay() <= 5) out.push(new Date(d)); d.setDate(d.getDate() + 1); }
  return out;
};
let ESTILOS_H = [...$('hEstilo').options].map((o) => [o.value, o.textContent]);
let DIBUJOS_H = [...$('hDibujo').options].filter((o) => o.value && o.value !== 'personaje').map((o) => [o.value, o.textContent]);
// datos verificados en fuentes oficiales (actualizar cuando cambien)
const DATOS_VERIFICADOS = DATOS_VERIF.map((v) => `${v.texto} Fuente: ${v.fuente}.`);
// Aprendizajes de Metricool (Instagram @creandogestion_contabilidad, revisado el 13-11-2026). Actualizar con cada análisis.
const METRICAS = {
  revisado: '13-11-2026',
  // mejores horas según Metricool (hora de Chile), por día de la semana (0 = domingo)
  horas: {0: '18:00 o 20:00', 1: '16:00', 2: '16:00', 3: '13:00', 4: '15:00 o 20:00', 5: '21:00', 6: '20:00'},
  aprendizajes: [
    'Cuenta con ~110 seguidores; hasta ahora solo hay 11 carruseles (6–10 nov) y ningún reel: los vídeos son la gran oportunidad para llegar a gente que no te sigue.',
    'Los temas tributarios concretos rindieron algo mejor (IVA débito/crédito, revisar facturas, Operación Renta, PPM) que los generales de finanzas (caja, flujo, separar dinero).',
    'Ninguna publicación tuvo guardados, compartidos ni comentarios: hace falta un gancho más fuerte y un dato más útil (una cifra concreta o un plazo con su fuente) que dé ganas de guardarlo sin pedirlo.',
    'Publicar 6 piezas el mismo día (6-nov) reparte el alcance: mejor una por día, a la hora sugerida.',
  ],
};
let fPlan = store.get('cda-plan');
const recientes = () => {
  const xs = [];
  for (const d of (typeof fDocs !== 'undefined' ? fDocs : [])) { const x = d.data(); xs.push({cuando: x.actualizado || 0, que: `${F_NOMBRE[x.formato] || x.formato}: ${x.titulo || ''}`}); }
  for (const d of (typeof hLibDocs !== 'undefined' ? hLibDocs : [])) { const x = d.data(); xs.push({cuando: x.actualizado || 0, que: `${x.formato === 'video' ? 'Vídeo animado' : 'Carrusel'}${x.historia?.estilo ? ` (${x.historia.estilo})` : ''}: ${x.titulo || x.historia?.titulo || ''}`}); }
  for (const d of (typeof biblio !== 'undefined' ? biblio : [])) { const x = d.data(); xs.push({cuando: x.actualizado || 0, que: `Pizarra: ${x.titulo || x.guion?.titulo || ''}`}); }
  return xs.sort((a, b) => b.cuando - a.cuando).slice(0, 20).map((x) => x.que);
};
const validarPlan = (p, dias, visibles) => {
  if (!p || !Array.isArray(p.piezas) || p.piezas.length !== dias.length) return `Debe haber exactamente ${dias.length} piezas.`;
  const usados = new Set();
  for (const [i, x] of p.piezas.entries()) {
    if (!['formato', 'carrusel', 'video', 'pizarra'].includes(x.modulo)) return `La pieza ${i + 1} tiene un "modulo" no válido.`;
    if (x.modulo === 'formato' && !visibles.includes(x.formato)) return `La pieza ${i + 1} usa un formato que no está en la lista permitida.`;
    if (!x.tema || !x.porque) return `A la pieza ${i + 1} le falta "tema" o "porque".`;
    const k = x.modulo === 'formato' ? x.formato : x.modulo;
    if (usados.has(k)) return `Se repite ${k}: cada día debe ser distinto.`;
    usados.add(k);
    if (x.estilo && !ESTILOS_H.some(([v]) => v === x.estilo)) delete x.estilo;
    if (x.dibujo && !DIBUJOS_H.some(([v]) => v === x.dibujo)) delete x.dibujo;
  }
  return null;
};
const nombrePieza = (x) => x.modulo === 'formato' ? (F_ETIQ[x.formato] || x.formato) : x.modulo === 'pizarra' ? 'Pizarra con tu mano' : `${x.modulo === 'video' ? 'Vídeo animado' : 'Carrusel'}${x.estilo ? ' · ' + (ESTILOS_H.find(([v]) => v === x.estilo)?.[1] || x.estilo) : ''}${x.dibujo ? ' · ' + (DIBUJOS_H.find(([v]) => v === x.dibujo)?.[1] || x.dibujo) : ''}`;
const usarPieza = (x) => {
  if (x.modulo === 'formato') {
    ponerModo('formatos');
    if ($('fFormato').value !== x.formato) { $('fFormato').value = x.formato; $('fFormato').dispatchEvent(new Event('change')); }
    $('fTema').value = x.tema; $('fTema').focus();
    fAviso('Listo: formato y tema cargados. Pulsa «Escribir con Claude».', 'ok');
  } else if (x.modulo === 'pizarra') {
    ponerModo('pizarra'); $('inTema').value = x.tema; $('inTema').focus();
  } else {
    ponerModo(x.modulo); $('hTema').value = x.tema;
    if (x.estilo) { $('hEstilo').value = x.estilo; $('hEstilo').dispatchEvent(new Event('change')); }
    if (x.dibujo) { $('hDibujo').value = x.dibujo; $('hDibujo').dispatchEvent(new Event('change')); }
    $('hTema').focus();
  }
};
const pintarPlan = () => {
  const box = $('fPlan'); box.textContent = '';
  if (!fPlan?.piezas?.length) return box.append(h('div', {class: 'empty'}, 'Aún no hay plan. Pulsa «Armar plan de la semana».'));
  if (fPlan.semana) box.append(h('p', {class: 'note'}, fPlan.semana));
  for (const x of fPlan.piezas) {
    box.append(h('div', {class: 'plan-item'},
      h('div', {class: 'plan-dia'}, (x.dia || '') + (x.hora ? ' · ' + x.hora : '')),
      h('div', {class: 'plan-que'}, nombrePieza(x)),
      h('div', {class: 'plan-tema'}, x.tema),
      h('div', {class: 'note'}, x.porque),
      h('button', {class: 'btn sm', type: 'button', onclick: () => usarPieza(x)}, 'Usar')));
  }
  if (fPlan.ojo) box.append(h('p', {class: 'note'}, '⚠ ' + fPlan.ojo));
};
let planCtl = null;
$('fBtnPlan').addEventListener('click', async () => {
  if (!sample) return fAviso('Claude no está disponible en esta vista.', 'err');
  planCtl?.abort(); planCtl = new AbortController();
  const b = $('fBtnPlan'); b.disabled = true; b.textContent = 'Armando el plan…';
  const dias = diasSemana();
  const visibles = Object.keys(F_ETIQ).filter((k) => !fOcultos.has(k));
  const lista = F_CATEG.map(([n, xs]) => `${n}: ${xs.filter((k) => visibles.includes(k)).map((k) => `${k} (${F_ETIQ[k]})`).join('; ')}`).filter((l) => !l.endsWith(': ')).join('\n');
  const prompt = [
    `Eres el estratega de contenido de una cuenta de Instagram/TikTok de un contador chileno (@creandogestion_contabilidad), para emprendedores y pymes de Chile. Tono profesional y cercano, nada infantil.`,
    `Hoy es ${fechaLarga(new Date())}. Arma el plan de publicaciones para estos días: ${dias.map(fechaLarga).join(', ')} (una pieza por día).`,
    `Módulos disponibles:\n- "formato": uno de estos formatos (usa la clave exacta), agrupados por categoría:\n${lista}\n- "carrusel": historia ilustrada con personajes (personas). Puedes sugerir "estilo" (${ESTILOS_H.map(([v]) => v).join(', ')}) y "dibujo" (${DIBUJOS_H.map(([v]) => v).join(', ')}).\n- "video": la misma historia como vídeo animado con voz (mismas opciones de estilo y dibujo).\n- "pizarra": vídeo de pizarra con la mano real escribiendo.`,
    `Reglas de variedad:\n- Cada día un módulo o formato distinto, y nunca dos días seguidos de la misma categoría.\n- Incluye al menos: un formato de conversación a dos voces, uno de cálculos y números, uno de documentos/normas o trámites y fechas, y un carrusel o un vídeo animado.\n- No repitas lo publicado hace poco. Últimas piezas (más reciente primero):\n${recientes().map((x) => '  - ' + x).join('\n') || '  (ninguna registrada)'}\n- Si sugieres estilo y dibujo, que no coincidan con los de piezas recientes.`,
    `Lo que dicen las estadísticas de la cuenta (Metricool, ${METRICAS.revisado}):\n${METRICAS.aprendizajes.map((x) => '- ' + x).join('\n')}\nAplícalo: prioriza vídeos (reels) y temas tributarios concretos con un ejemplo en pesos, y termina cada pieza con una pregunta o un motivo claro para guardarla. Para cada día usa la hora sugerida: ${Object.entries(METRICAS.horas).map(([d, h]) => `${DIAS[d]} ${h}`).join('; ')}.`,
    `Calendario: si en esos días vence algo tributario, aprovéchalo el día anterior o ese mismo día. Datos verificados que puedes usar:\n${DATOS_VERIFICADOS.map((x) => '- ' + x).join('\n')}\nCualquier otra fecha, tasa o monto que no esté en esta lista NO la afirmes: escribe "[VERIFICAR]" junto a ella y menciónala en "ojo".`,
    `Cada "tema" debe ser concreto y listo para pedir (1–2 frases: qué se cuenta y con qué ejemplo o cifra). "porque": máx. 15 palabras.`,
    `Responde SOLO con JSON: {"semana": string (una frase con el enfoque de la semana), "piezas": [{"dia": "Lunes 16", "modulo": "formato"|"carrusel"|"video"|"pizarra", "formato"?: string, "estilo"?: string, "dibujo"?: string, "hora": string, "tema": string, "porque": string}], "ojo"?: string}`,
  ].join('\n\n');
  try {
    let p = await sample.json(prompt, {signal: planCtl.signal, cache: false, modelTier: 'complex'});
    let err = validarPlan(p, dias, visibles);
    if (err) {
      p = await sample.json(`${prompt}\n\nTu respuesta anterior tenía este problema: ${err} Corrígelo y responde de nuevo SOLO con el JSON completo.`, {signal: planCtl.signal, cache: false, modelTier: 'complex'});
      err = validarPlan(p, dias, visibles);
      if (err) throw Object.assign(new Error(err), {code: 'invalid_json'});
    }
    p.creado = Date.now();
    fPlan = p; store.set('cda-plan', p); pintarPlan();
    if (db) { try { await db.collection('planes').add(p); } catch {} }
  } catch (e) {
    fAviso(e?.code === 'invalid_json' ? 'El plan no vino completo. Pulsa de nuevo.' : errTexto(e), e?.code === 'cancelled' ? '' : 'err');
  } finally { b.disabled = false; b.textContent = 'Armar plan de la semana'; }
});
pintarPlan();

// al conectar la biblioteca: carga los formatos ocultos y el último plan guardados
const planCapacidades = () => {
  if (!sample) $('fBtnPlan').disabled = true;
  if (!db) return;
  db.collection('ajustes').onSnapshot((snap) => {
    const d = snap.docs.find((x) => x.id === 'formatos'); const x = d ? d.data() : null;
    if (x && Array.isArray(x.ocultos)) { fOcultos = new Set(x.ocultos); store.set('cda-ocultos', x.ocultos); pintarDescarte(); llenarSelectFormatos(); }
    else if (!d && fOcultos.size) guardarOcultos(); // primera vez: sube lo que estaba guardado solo en este navegador
  }, () => {});
  db.collection('planes').orderBy('creado', 'desc').onSnapshot((snap) => {
    const d = snap.docs[0]; if (d && (!fPlan || (d.data().creado || 0) >= (fPlan.creado || 0))) { fPlan = d.data(); store.set('cda-plan', fPlan); pintarPlan(); }
  }, () => {});
};


// ===================== Música de fondo (original, sintetizada para esta app) =====================
const MUSICAS = [['suave', 'Suave (lo-fi tranquilo) · sugerida'], ['animada', 'Animada (alegre, ritmo pop)'], ['reflexiva', 'Reflexiva (ambiente, sin batería)'], ['tension', 'Tensión (pulso grave, para errores y casos)'], ['ninguna', 'Sin música']];
let audioMusica = null;
const escuchar = (m, btn) => {
  if (audioMusica) { audioMusica.pause(); const era = audioMusica.dataset.m; audioMusica = null; document.querySelectorAll('.btn-escuchar').forEach((b) => (b.textContent = '▶ Escuchar')); if (era === m) return; }
  const src = MUSICA_APP[m] || (typeof VOCES_APP !== 'undefined' && VOCES_APP[m]);
  if (!src) return;
  audioMusica = new Audio(src); audioMusica.dataset.m = m; audioMusica.volume = MUSICA_APP[m] ? 0.7 : 0.95;
  audioMusica.play().catch(() => {}); btn.textContent = '■ Detener';
  audioMusica.addEventListener('ended', () => { btn.textContent = '▶ Escuchar'; audioMusica = null; });
};
// un selector por módulo; obtener/poner leen y escriben "musica" en el guion, la historia o la pieza abierta
const selectorMusica = (caja, id, obtener, poner) => {
  const sel = h('select', {id}); for (const [v, t] of MUSICAS) sel.append(h('option', {value: v}, t));
  const btn = h('button', {class: 'btn sm btn-escuchar', type: 'button'}, '▶ Escuchar');
  sel.addEventListener('change', () => { poner(sel.value === 'suave' ? undefined : sel.value); });
  btn.addEventListener('click', () => escuchar(sel.value, btn));
  $(caja).append(h('label', {class: 'f', for: id}, 'Música de fondo (bajo la voz)', h('div', {class: 'row'}, sel, btn)));
  const sync = () => { const v = obtener() || 'suave'; if (document.activeElement !== sel && sel.value !== v) sel.value = v; };
  setInterval(sync, 700); sync();
};
selectorMusica('pMusicaBox', 'pMusica', () => guion?.musica, (v) => { if (v) guion.musica = v; else delete guion.musica; changed(true); });
selectorMusica('hMusicaBox', 'hMusica', () => hist?.musica, (v) => { if (v) hist.musica = v; else delete hist.musica; hChanged(true); });
selectorMusica('fMusicaBox', 'fMusica', () => fDatos?.musica, (v) => { if (v) fDatos.musica = v; else delete fDatos.musica; fCambio(true); });

// ===================== Selector de Voces Chilenas con muestra de audio =====================
const VOCES_ESTUDIO = [
  ['lorenzo', 'Lorenzo · Chileno natural (rápida)'],
  ['catalina_cl', 'Catalina CL · Chilena natural (rápida)'],
  ['manuel', 'Manuel · Tu voz real clonada'],
  ['catalina', 'Catalina · Voz real clonada'],
  ['gonzalo', 'Gonzalo · Hombre neutro'],
  ['salome', 'Salomé · Mujer neutra'],
  ['sofia', 'Sofía · Chilena diseñada'],
  ['alex', 'Alex'],
  ['dora', 'Dora'],
  ['santa', 'Santa'],
  ['tomas', 'Tomás'],
  ['sofia_anterior', 'Sofía anterior'],
];

const crearFilaVoz = (etiqueta, obtener, poner) => {
  const sel = h('select', {});
  const llenar = (actual) => {
    sel.textContent = '';
    let ocultosVoz = new Set();
    try { if (OCULTOS?.voces) ocultosVoz = OCULTOS.voces; } catch {}
    for (const [v, t] of VOCES_ESTUDIO) {
      if (!ocultosVoz.has(v) || v === actual) sel.append(h('option', {value: v}, t));
    }
    if (actual && ![...sel.options].some((o) => o.value === actual)) sel.append(h('option', {value: actual}, actual));
    sel.value = actual || 'lorenzo';
  };
  const nota = h('span', {class: 'voz-nota', hidden: ''});
  const actNota = (v) => {
    if (v === 'manuel' || v === 'catalina') {
      nota.hidden = false;
      nota.textContent = 'Voz clonada propia (se genera al renderizar el vídeo final).';
    } else {
      nota.hidden = true;
    }
  };
  const inicial = obtener() || 'lorenzo';
  llenar(inicial);
  actNota(sel.value);
  const btn = h('button', {class: 'btn sm btn-escuchar', type: 'button'}, '▶ Escuchar');
  sel.addEventListener('change', () => {
    actNota(sel.value);
    poner(sel.value);
  });
  btn.addEventListener('click', () => {
    const v = sel.value;
    if (typeof VOCES_APP !== 'undefined' && VOCES_APP[v]) {
      escuchar(v, btn);
    } else {
      nota.hidden = false;
      nota.textContent = v === 'manuel' || v === 'catalina'
        ? 'Tu voz real clonada está resguardada en privado y se aplica al renderizar.'
        : 'Muestra no disponible en el navegador; se genera al renderizar.';
    }
  });
  const wrap = h('label', {class: 'f'}, etiqueta, h('div', {class: 'row', style: 'flex-wrap:nowrap'}, sel, btn), nota);
  return { wrap, sel, sync: () => { const v = obtener(); if (v && document.activeElement !== sel && sel.value !== v) { llenar(v); actNota(v); } } };
};

// 1. Pizarra
if ($('pVozBox')) {
  const pVoz = crearFilaVoz('Voz que narra la pizarra', () => guion?.hablante || 'manuel', (v) => {
    if (v === 'manuel') delete guion.hablante; else guion.hablante = v;
    changed(true);
  });
  $('pVozBox').append(pVoz.wrap);
  setInterval(pVoz.sync, 800);
}

// 2. Historia (botón ▶ Escuchar junto a #hNarrador)
if ($('hBtnVoz') && $('hNarrador')) {
  const actH = () => {
    const n = $('hVozNota');
    if (!n) return;
    const v = $('hNarrador').value;
    n.hidden = !(v === 'manuel' || v === 'catalina');
    if (!n.hidden) n.textContent = 'Voz clonada propia (se genera al renderizar el vídeo final).';
  };
  $('hNarrador').addEventListener('change', actH);
  $('hBtnVoz').addEventListener('click', () => {
    const v = $('hNarrador').value;
    if (typeof VOCES_APP !== 'undefined' && VOCES_APP[v]) escuchar(v, $('hBtnVoz'));
    else if ($('hVozNota')) { $('hVozNota').hidden = false; $('hVozNota').textContent = 'Tu voz real clonada está resguardada en privado y se aplica al renderizar.'; }
  });
  actH();
}

// 3. Formatos contables (se adapta automáticamente a 1 voz o 2 voces según el formato activo)
if ($('fVozBox')) {
  const DOS_VOCES_AB = new Set(['podcast', 'audios', 'noticiero', 'debate', 'sketch', 'clase', 'consulta']);
  let firmaVoz = '';
  let syncFns = [];
  const reconstruirFVoz = () => {
    if (typeof fDatos === 'undefined' || !fDatos) return;
    const tipo = DOS_VOCES_AB.has(fFmt)
      ? `ab:${fDatos.a?.nombre || 'A'}|${fDatos.b?.nombre || 'B'}`
      : fFmt === 'pantalla'
        ? 'pantalla'
        : fFmt === 'dialogo'
          ? `dialogo:${fDatos.personajes?.[0]?.nombre || '1'}|${fDatos.personajes?.[1]?.nombre || '2'}`
          : 'una';
    if (tipo === firmaVoz) { syncFns.forEach((fn) => fn()); return; }
    firmaVoz = tipo;
    syncFns = [];
    const box = $('fVozBox');
    box.replaceChildren();
    const cont = h('div', {class: 'stack', style: 'gap:8px'});
    if (DOS_VOCES_AB.has(fFmt)) {
      const f1 = crearFilaVoz(`Voz 1 · ${fDatos.a?.nombre || 'Quien pregunta / abre'}`, () => fDatos.a?.voz || 'catalina_cl', (v) => { (fDatos.a ||= {nombre: 'Cliente'}).voz = v; fCambio(true); });
      const f2 = crearFilaVoz(`Voz 2 · ${fDatos.b?.nombre || 'Contadora / Contador'}`, () => fDatos.b?.voz || 'lorenzo', (v) => { (fDatos.b ||= {nombre: 'Contador'}).voz = v; fCambio(true); });
      cont.append(f1.wrap, f2.wrap);
      syncFns.push(f1.sync, f2.sync);
    } else if (fFmt === 'pantalla') {
      const f1 = crearFilaVoz('Voz de la pregunta', () => fDatos.vozPregunta || 'catalina_cl', (v) => { fDatos.vozPregunta = v; fCambio(true); });
      const f2 = crearFilaVoz('Voz de la respuesta', () => fDatos.vozRespuesta || 'lorenzo', (v) => { fDatos.vozRespuesta = v; fCambio(true); });
      cont.append(f1.wrap, f2.wrap);
      syncFns.push(f1.sync, f2.sync);
    } else if (fFmt === 'dialogo' && Array.isArray(fDatos.personajes)) {
      fDatos.personajes.slice(0, 2).forEach((p, idx) => {
        const fi = crearFilaVoz(`Voz ${idx + 1} · ${p.nombre || p.id}`, () => p.voz || (p.tipo === 'mujer' ? 'catalina_cl' : 'lorenzo'), (v) => { p.voz = v; fCambio(true); });
        cont.append(fi.wrap);
        syncFns.push(fi.sync);
      });
    } else {
      const f1 = crearFilaVoz('Voz que narra el vídeo', () => fDatos.hablante || fDatos.gancho?.hablante || 'lorenzo', (v) => {
        fDatos.hablante = v;
        if (fDatos.gancho && typeof fDatos.gancho === 'object') fDatos.gancho.hablante = v;
        if (fDatos.cierre && typeof fDatos.cierre === 'object' && fDatos.cierre.hablante) fDatos.cierre.hablante = v;
        fCambio(true);
      });
      cont.append(f1.wrap);
      syncFns.push(f1.sync);
    }
    box.append(cont);
  };
  setInterval(reconstruirFVoz, 500);
  reconstruirFVoz();
}


// ===================== Revisión de datos antes de entregar =====================
// Marca cifras, tasas, plazos, fechas y normas que no están en la lista de datos verificados (generador/datos-verificados.json)
const cajaRevision = (cajaId, obtener) => {
  const caja = $(cajaId); let antes = '';
  const pintar = () => {
    const obj = obtener(); const js = JSON.stringify(obj ?? null);
    if (js === antes) return; antes = js;
    caja.textContent = '';
    if (!obj) return;
    const r = revisarPieza(obj, DATOS_VERIF);
    caja.className = 'revision ' + (r.pendientes.length ? 'pend' : 'ok');
    caja.dataset.pendientes = String(r.pendientes.length);
    if (!r.pendientes.length) {
      caja.append(h('div', {class: 'rev-t'}, '✓ Revisión: sin datos por verificar'));
      if (r.verificados.length) caja.append(h('div', {class: 'note'}, 'Verificados: ' + r.verificados.map((v) => `${v.dato} (${v.fuente})`).join(' · ')));
      return;
    }
    caja.append(h('div', {class: 'rev-t'}, `⚠ Revisión: ${r.pendientes.length} dato${r.pendientes.length > 1 ? 's' : ''} por verificar antes de publicar`));
    const ul = h('ul', {});
    for (const p of r.pendientes.slice(0, 12)) ul.append(h('li', {}, h('b', {}, p.dato), ' — ', h('span', {class: 'note'}, p.frase)));
    caja.append(ul, h('div', {class: 'note'}, 'Confírmalos en sii.cl, dt.gob.cl, bcn.cl o diariooficial.cl. Si ya los revisaste, puedes pedir el vídeo igual.'));
    if (r.verificados.length) caja.append(h('div', {class: 'note'}, 'Ya verificados: ' + r.verificados.map((v) => v.dato).join(' · ')));
  };
  setInterval(pintar, 900); pintar();
};
cajaRevision('pRevision', () => (typeof guion !== 'undefined' ? guion : null));
cajaRevision('hRevision', () => (typeof hist !== 'undefined' ? hist : null));
cajaRevision('fRevision', () => (typeof fDatos !== 'undefined' ? fDatos : null));
// al pedir el vídeo con datos pendientes, se muestra la revisión (no bloquea)
$('btnOrder').addEventListener('click', () => {
  const id = modo === 'pizarra' ? 'pRevision' : modo === 'formatos' ? 'fRevision' : 'hRevision';
  const c = $(id); if (Number(c.dataset.pendientes || 0) > 0) { c.scrollIntoView({behavior: 'smooth', block: 'center'}); c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash'); }
}, {capture: true});


// ===================== Celular: saltos rápidos entre crear, vista previa y editar =====================
for (const b of document.querySelectorAll('#saltos button')) {
  b.addEventListener('click', () => {
    const main = [...document.querySelectorAll('main.app')].find((m) => !m.hidden);
    if (!main) return;
    const secs = main.querySelectorAll(':scope > section');
    const destino = b.dataset.ir === 'lib' ? main.querySelector(':scope > section.lib') : b.dataset.ir === 'stage' ? main.querySelector(':scope > section.stage') : secs[secs.length - 1];
    destino?.scrollIntoView({behavior: 'smooth', block: 'start'});
  });
}
