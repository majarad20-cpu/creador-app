// ---------- Pestaña HyperFrames (segundo motor: reels dinámicos 20-35 s con spring, 3D, karaoke y 12 SFX) ----------
// Usa var + function para evitar TDZ al concatenarse con historia.js y formatos.js.
var HF_PLANTILLAS = [
  {
    id: 'patente',
    nombre: 'Alerta / Plazo',
    datos: {
      slug: 'patente-municipal-enero',
      titulo: 'Patente municipal de enero: evita multas',
      hablante: 'lorenzo',
      musica: 'animada',
      cuenta: '@creandogestion_contabilidad',
      escenas: [
        {tipo: 'portada', capitulo: 'ALERTA CAJA', etiqueta: 'ALERTA CAJA · ENERO', dato: 'PATENTE\nMUNICIPAL', titulo: 'La cuota de *enero* llega justo después del cierre anual.', voz: 'En enero vence la segunda cuota de la patente municipal de tu pyme.'},
        {tipo: 'cifras', capitulo: 'CÁLCULO LEGAL', etiqueta: '¿CUÁNTO SE PAGA? · D.L. N° 3.063', titulo: 'Se calcula sobre tu *capital propio*', bajada: 'Valor anual (1 de julio al 30 de junio):', datos: [{valor: '2,5 a 5 ‰', etiqueta: 'Del capital propio tributario'}, {valor: '1 UTM', etiqueta: 'Mínimo legal anual (máx. 8.000 UTM)'}], voz: 'Su valor anual va entre dos coma cinco y cinco por mil del capital propio, con un mínimo de una UTM.'},
        {tipo: 'comparativa', capitulo: 'DOS CUOTAS', etiqueta: 'MODALIDAD DE PAGO · ART. 29', titulo: 'Al contado o en *2 cuotas iguales*', a: {etiqueta: 'CUOTA 1', valor: 'JULIO', detalle: 'Primer semestre'}, b: {etiqueta: 'CUOTA 2 · PRÓXIMA', valor: 'ENERO', detalle: 'Segundo semestre'}, sello: 'VENCE EN ENERO', voz: 'Puedes pagarla al contado o en dos cuotas iguales, en julio y enero, según la ley de rentas municipales.'},
      ],
      cierre: {leccion: 'Provisionar tu patente en diciembre *protege tu caja* en enero.', voz: 'Provisionar tu patente municipal en diciembre evita apretar tu caja en enero.'},
      pie: 'Recordatorio clave para pymes en Chile antes de enero: la patente municipal.\n\n• Valor anual: entre 2,5 y 5 por mil del capital propio (mínimo 1 UTM, máximo 8.000 UTM).\n• Pago: al contado o en dos cuotas iguales en julio y enero.\n\nDato: patente municipal regulada en el D.L. N° 3.063, arts. 24 y 29.\n\n#PatenteMunicipal #PymesChile #FlujoDeCaja #ContabilidadChile #CreandoGestion',
    },
  },
  {
    id: 'honorarios27',
    nombre: 'Cálculo / Cifras',
    datos: {
      slug: 'retencion-honorarios-16-2027-hf',
      titulo: 'Honorarios 2027: la retención sube al 16%',
      hablante: 'catalina_cl',
      musica: 'animada',
      cuenta: '@creandogestion_contabilidad',
      escenas: [
        {tipo: 'portada', capitulo: 'CAMBIO 2027', etiqueta: 'DESDE EL 1 DE ENERO 2027', dato: '15,25% → 16%', titulo: 'Tu boleta de honorarios *te deja menos líquido* en enero.', voz: 'Desde el primero de enero de dos mil veintisiete la retención de boletas de honorarios sube al dieciséis por ciento.'},
        {tipo: 'comparativa', capitulo: '2026 VS 2027', etiqueta: 'EJEMPLO SOBRE $1.000.000 BRUTO', titulo: 'Misma boleta, *distinto depósito*', a: {etiqueta: 'AÑO 2026 · 15,25%', valor: '$847.500', detalle: 'Retención $152.500'}, b: {etiqueta: 'AÑO 2027 · 16%', valor: '$840.000', detalle: 'Retención $160.000'}, sello: 'DESDE ENERO 2027', voz: 'Por una boleta de ejemplo de un millón bruto, en dos mil veintisiete recibes ochocientos cuarenta mil pesos líquidos.'},
        {tipo: 'cifras', capitulo: 'FÓRMULA 2027', etiqueta: 'PARA COBRAR LÍQUIDO EXACTO', titulo: 'Divide tu líquido por *0,84*', bajada: 'Ejemplo para recibir $1.000.000 líquidos:', datos: [{valor: '÷ 0,84', etiqueta: 'Factor exacto 2027'}, {valor: '$1.190.476', etiqueta: 'Boleta bruta necesaria'}], voz: 'Si necesitas recibir un millón líquido, divide por cero coma ochenta y cuatro: tu boleta bruta debe ser de un millón ciento noventa mil cuatrocientos setenta y seis pesos.'},
      ],
      cierre: {leccion: 'Para cobrar líquido en 2027, *divide por 0,84*.', voz: 'Ajusta tus cotizaciones de dos mil veintisiete dividiendo el líquido deseado por cero coma ochenta y cuatro.'},
      pie: 'Desde el 1 de enero de 2027 la retención de boletas de honorarios sube a 16%.\n\n• Sobre $1.000.000 bruto (ejemplo): recibes $840.000 líquidos.\n• Para cobrar $1.000.000 líquido: divide por 0,84 → $1.190.476 bruto.\n\nDato: escala gradual de retención fijada por la Ley N° 21.133 (15,25% en 2026, 16% en 2027 y 17% en 2028, SII).\n\n#BoletaDeHonorarios #Retencion2027 #SII #IndependientesChile #CreandoGestion',
    },
  },
  {
    id: 'propyme',
    nombre: 'Comparativa A vs. B',
    datos: {
      slug: 'propyme-pago-diciembre-vs-enero-hf',
      titulo: 'Pro Pyme: pagar en diciembre vs. enero',
      hablante: 'lorenzo',
      musica: 'suave',
      cuenta: '@creandogestion_contabilidad',
      escenas: [
        {tipo: 'portada', capitulo: 'CIERRE 31 DIC', etiqueta: 'PRO PYME GENERAL · AT 2027', dato: '31 DE\nDICIEMBRE', titulo: 'No basta la factura: manda *la fecha del pago*.', voz: 'En Pro Pyme General no basta tener la factura de diciembre: lo que define tu impuesto es cuándo la pagas.'},
        {tipo: 'comparativa', capitulo: 'EFECTO EN RENTA', etiqueta: 'FACTURA DE EJEMPLO $8.000.000', titulo: 'Misma compra, *distinto año tributario*', a: {etiqueta: 'PAGADA AL 31 DIC', valor: 'REBAJA 2026', detalle: 'Baja tu base imponible este año'}, b: {etiqueta: 'PAGADA EN ENERO', valor: 'PASA A 2027', detalle: 'No rebaja tu impuesto en abril'}, sello: 'MANDA EL PAGO', voz: 'Si transfieres al treinta y uno de diciembre rebajas tu base de este año; si pagas en enero, recién entra el próximo ejercicio.'},
      ],
      cierre: {leccion: 'En Pro Pyme manda *la fecha de pago efectivo* al 31 de diciembre.', voz: 'Revisar tus pagos pendientes antes del treinta y uno de diciembre define tu impuesto de abril.'},
      pie: 'En Pro Pyme General (art. 14 D N° 3), la base imponible se calcula como regla general con ingresos percibidos menos gastos efectivamente pagados al 31 de diciembre.\n\nDato: art. 14 D N° 3 de la Ley sobre Impuesto a la Renta y tasa IDPC Pro Pyme General de 12,5% para AT 2027 (Ley N° 21.755).\n\n#ProPyme #OperacionRenta2027 #PymesChile #ContabilidadChile #CreandoGestion',
    },
  },
  {
    id: 'res144',
    nombre: '3 Claves / Semáforo',
    datos: {
      slug: 'resolucion-144-sii-guias-despacho-hf',
      titulo: 'Resolución SII N° 144: traslado de bienes',
      hablante: 'catalina_cl',
      musica: 'tension',
      cuenta: '@creandogestion_contabilidad',
      escenas: [
        {tipo: 'portada', capitulo: 'NORMA SII', etiqueta: 'RESOLUCIÓN EX. SII N° 144', dato: '31 DE ENERO\n2027', titulo: 'Plazo para informar tu *modelo de transporte* de bienes.', voz: 'Si tu empresa despacha mercadería con guías de despacho o facturas, atención a la resolución ciento cuarenta y cuatro del SII.'},
        {tipo: 'claves', capitulo: '3 CLAVES', etiqueta: 'LO QUE EXIGE LA NORMA', titulo: '3 puntos clave de la *Res. Ex. N° 144*', items: [{luz: 'verde', titulo: 'Vigente desde el 1 de noviembre de 2026', detalle: 'Aplica a guías de despacho y facturas en traslado de bienes.'}, {luz: 'amarillo', titulo: 'Plazo límite: 31 de enero de 2027', detalle: 'Debes informar tu modelo de transporte al SII antes de esa fecha.'}, {luz: 'rojo', titulo: 'Evita observaciones en fiscalización', detalle: 'Revisa con tu contador si despachas con transporte propio o de terceros.'}], voz: 'Rige desde el primero de noviembre de dos mil veintiséis y da plazo hasta el treinta y uno de enero de dos mil veintisiete para informar tu modelo de transporte.'},
      ],
      cierre: {leccion: 'Si despachas mercadería, *informa tu modelo* antes del 31 de enero.', voz: 'Revisa tus guías de despacho e informa tu modelo de transporte antes del treinta y uno de enero de dos mil veintisiete.'},
      pie: 'Resolución Exenta SII N° 144 (23-10-2026): requisitos para guías de despacho y facturas en el traslado de bienes.\n\n• Vigencia: desde el 1 de noviembre de 2026.\n• Plazo para informar modelo de transporte: hasta el 31 de enero de 2027.\n\nDato: Resolución Exenta SII N° 144, de 23 de octubre de 2026 (sii.cl).\n\n#Res144SII #GuiasDeDespacho #SII #PymesChile #CreandoGestion',
    },
  },
];

var hfDatos = JSON.parse(JSON.stringify(HF_PLANTILLAS[0].datos));
var hfPlantillaId = HF_PLANTILLAS[0].id;
var hfEscSel = 0;
var hfIniciado = false;
var hfTimer = null;

function hfValidar() {
  var box = $('hfAviso');
  if (!box) return null;
  var err = typeof fPideAccion === 'function' ? fPideAccion({
    escenas: (hfDatos.escenas || []).map(function (e) { return {voz: e.voz || ''}; }),
    cierre: {leccion: hfDatos.cierre?.leccion || '', voz: hfDatos.cierre?.voz || ''},
    pie: hfDatos.pie || '',
  }) : null;
  box.hidden = false;
  box.className = err ? 'msg err' : 'msg ok';
  box.textContent = err || '✓ Guion y texto orgánicos validados (sin llamados a la acción ni 👇).';
  return err;
}

function hfEscHtml(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function hfEm(s, col) {
  return hfEscHtml(s).replace(/\*([^*]+)\*/g, '<span style="color:' + (col || '#d9480f') + '">$1</span>');
}

function hfPintarPreview() {
  var box = $('hfPhone');
  var nav = $('hfNavEsc');
  if (!box) return;
  var n = hfDatos.escenas.length;
  if (hfEscSel > n) hfEscSel = 0;
  var enCierre = hfEscSel === n;

  if (nav) {
    nav.innerHTML = '';
    for (var i = 0; i <= n; i++) {
      (function (idx) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn sm' + (idx === hfEscSel ? ' primary' : '');
        b.textContent = idx === n ? 'Cierre' : ('Escena ' + (idx + 1));
        b.addEventListener('click', function () { hfStop(); hfEscSel = idx; hfPintarPreview(); hfPintarEditor(); });
        nav.appendChild(b);
      })(i);
    }
  }

  var logo = window.LOGO_MARCA ? '<img src="' + window.LOGO_MARCA + '" style="height:22px">' : '';
  var inner = '';
  if (enCierre) {
    inner = '<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:12px;padding:14px">'
      + (window.LOGO_MARCA ? '<img src="' + window.LOGO_MARCA + '" style="width:130px">' : '')
      + '<div style="font-weight:900;font-size:18px;line-height:1.15;text-transform:uppercase">' + hfEm(hfDatos.cierre.leccion) + '</div>'
      + '<div style="width:100%;background:#fff;border:2px solid #16a34a;border-radius:14px;padding:8px 10px;display:flex;align-items:center;justify-content:space-between;gap:6px">'
      + '<div style="text-align:left;font-size:10px"><b style="display:block;font-size:11px">' + hfEscHtml(hfDatos.cuenta || '@creandogestion_contabilidad') + '</b>Contabilidad y caja pyme</div>'
      + '<span style="background:#16a34a;color:#fff;font-weight:800;font-size:10px;padding:4px 9px;border-radius:99px">✓ Siguiendo</span></div>'
      + '<div style="font-size:10px;font-weight:700;color:#334155">Contabilidad, impuestos y gestión pyme, explicados simple</div>'
      + '<div style="display:flex;gap:8px;font-size:10px;font-weight:800"><span style="background:#fff;padding:4px 10px;border-radius:99px;border:1px solid rgba(30,42,68,.15)">🔖 Guardar</span><span style="background:#fff;padding:4px 10px;border-radius:99px;border:1px solid rgba(30,42,68,.15)">✈ Compartir</span></div>'
      + '</div>';
  } else {
    var e = hfDatos.escenas[hfEscSel];
    var topBar = '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px"><span style="font-size:9px;font-weight:900;background:#1E2A44;color:#F8B028;padding:2px 7px;border-radius:99px">' + (hfEscSel + 1) + '/' + n + ' · ' + hfEscHtml(e.capitulo || e.etiqueta || '') + '</span>' + logo + '</div>'
      + '<div style="display:flex;gap:4px;margin-bottom:14px">' + hfDatos.escenas.map(function (_, q) { return '<span style="flex:1;height:3px;border-radius:99px;background:' + (q <= hfEscSel ? '#d9480f' : 'rgba(30,42,68,.15)') + '"></span>'; }).join('') + '</div>';
    var cuerpo = '';
    if (e.tipo === 'portada' || e.tipo === 'alerta') {
      cuerpo = '<div style="background:#131f36;color:#fff;border-radius:16px;padding:18px 16px;border:1.5px solid rgba(248,176,40,.45)">'
        + '<span style="display:inline-block;background:#F8B028;color:#131f36;font-size:9px;font-weight:900;padding:3px 9px;border-radius:99px;margin-bottom:8px">' + hfEscHtml(e.etiqueta || '') + '</span>'
        + '<div style="font-size:28px;font-weight:900;color:#F8B028;line-height:1.02;margin-bottom:10px">' + hfEscHtml(e.dato || '').replace(/\n/g, '<br>') + '</div>'
        + '<div style="font-size:15px;font-weight:800;line-height:1.2">' + hfEm(e.titulo || '', '#F8B028') + '</div></div>';
    } else if (e.tipo === 'cifras') {
      var ds = e.datos || [];
      cuerpo = '<div style="background:#fff;border-radius:16px;padding:14px;border:1px solid rgba(30,42,68,.1)">'
        + '<div style="font-size:15px;font-weight:900;margin-bottom:8px">' + hfEm(e.titulo || '') + '</div>'
        + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' + ds.slice(0, 2).map(function (it) { return '<div style="background:#fff9eb;border:1px solid rgba(217,72,15,.25);border-radius:12px;padding:10px"><div style="font-size:17px;font-weight:900;color:#d9480f">' + hfEscHtml(it.valor) + '</div><div style="font-size:9px;font-weight:700;color:#475569;margin-top:3px">' + hfEscHtml(it.etiqueta) + '</div></div>'; }).join('') + '</div></div>';
    } else if (e.tipo === 'comparativa') {
      cuerpo = '<div style="font-size:15px;font-weight:900;margin-bottom:10px">' + hfEm(e.titulo || '') + '</div>'
        + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'
        + '<div style="background:#fff;border:1.5px solid #1E2A44;border-radius:12px;padding:10px;text-align:center"><div style="font-size:8px;font-weight:900;background:#1E2A44;color:#fff;padding:2px 6px;border-radius:6px;display:inline-block;margin-bottom:6px">' + hfEscHtml(e.a?.etiqueta) + '</div><div style="font-size:16px;font-weight:900">' + hfEscHtml(e.a?.valor) + '</div><div style="font-size:9px;color:#475569">' + hfEscHtml(e.a?.detalle) + '</div></div>'
        + '<div style="background:#fff7ed;border:1.5px solid #d9480f;border-radius:12px;padding:10px;text-align:center;position:relative"><div style="font-size:8px;font-weight:900;background:#d9480f;color:#fff;padding:2px 6px;border-radius:6px;display:inline-block;margin-bottom:6px">' + hfEscHtml(e.b?.etiqueta) + '</div><div style="font-size:16px;font-weight:900;color:#d9480f">' + hfEscHtml(e.b?.valor) + '</div><div style="font-size:9px;color:#475569">' + hfEscHtml(e.b?.detalle) + '</div>'
        + (e.sello ? '<div style="margin-top:6px;display:inline-block;border:1.5px solid #dc2626;color:#dc2626;background:#fff;font-size:8px;font-weight:900;padding:2px 6px;border-radius:6px;transform:rotate(-5deg)">' + hfEscHtml(e.sello) + '</div>' : '')
        + '</div></div>';
    } else {
      cuerpo = '<div style="font-size:15px;font-weight:900;margin-bottom:8px">' + hfEm(e.titulo || '') + '</div>'
        + '<div style="display:flex;flex-direction:column;gap:6px">' + (e.items || []).slice(0, 3).map(function (it) {
          var col = it.luz === 'verde' ? '#16a34a' : it.luz === 'amarillo' ? '#eab308' : it.luz === 'rojo' ? '#dc2626' : '#1E2A44';
          return '<div style="background:#fff;border-radius:10px;padding:8px 10px;border-left:4px solid ' + col + '"><div style="font-size:11px;font-weight:800">' + hfEscHtml(it.titulo) + '</div><div style="font-size:9px;color:#475569">' + hfEscHtml(it.detalle || '') + '</div></div>';
        }).join('') + '</div>';
    }
    var sub = '<div style="margin-top:auto;background:#fff;border-radius:10px;padding:8px 10px;font-size:11px;font-weight:800;text-align:center;box-shadow:0 6px 14px rgba(19,31,54,.12)">' + hfEscHtml(e.voz || '') + '</div>';
    inner = topBar + '<div style="flex:1;display:flex;flex-direction:column;justify-content:center">' + cuerpo + '</div>' + sub;
  }

  box.innerHTML = '<div style="width:100%;height:100%;display:flex;flex-direction:column;padding:16px 14px;background:radial-gradient(circle at 82% 16%,#fff9e8 0%,#fef0c7 55%,#fde6ad 100%);color:#131f36;box-sizing:border-box">' + inner + '</div>';
}

function hfPintarEditor() {
  var box = $('hfEditorEsc');
  if (!box) return;
  box.innerHTML = '';
  var n = hfDatos.escenas.length;
  var mk = function (lbl, val, fn, rows) {
    var l = document.createElement('label'); l.className = 'f'; l.textContent = lbl;
    var el = document.createElement(rows ? 'textarea' : 'input');
    if (rows) el.rows = rows; else el.type = 'text';
    el.value = val || '';
    el.addEventListener('input', function (ev) { fn(ev.target.value); hfPintarPreview(); hfValidar(); });
    l.appendChild(el);
    return l;
  };
  if (hfEscSel === n) {
    box.appendChild(mk('Idea clave del cierre (*palabra* = en color)', hfDatos.cierre.leccion, function (v) { hfDatos.cierre.leccion = v; }, 2));
    box.appendChild(mk('Voz del cierre (conclusión, sin pedir acciones)', hfDatos.cierre.voz, function (v) { hfDatos.cierre.voz = v; }, 3));
  } else {
    var e = hfDatos.escenas[hfEscSel];
    box.appendChild(mk('Etiqueta superior', e.etiqueta, function (v) { e.etiqueta = v; }));
    if (e.tipo === 'portada' || e.tipo === 'alerta') box.appendChild(mk('Dato / titular grande', e.dato, function (v) { e.dato = v; }, 2));
    box.appendChild(mk('Titular (*palabra* = resaltada)', e.titulo, function (v) { e.titulo = v; }, 2));
    if (e.tipo === 'comparativa') box.appendChild(mk('Sello con golpe (opcional)', e.sello, function (v) { e.sello = v; }));
    box.appendChild(mk('Voz de esta escena (karaoke)', e.voz, function (v) { e.voz = v; }, 3));
  }
}

function hfStop() {
  if (hfTimer) { clearInterval(hfTimer); hfTimer = null; }
  if ($('hfPlay')) $('hfPlay').textContent = '▶ Reproducir';
}

function hfSyncAll() {
  if ($('hfVoz')) $('hfVoz').value = hfDatos.hablante || 'lorenzo';
  if ($('hfMusica')) $('hfMusica').value = hfDatos.musica || 'animada';
  if ($('hfPie')) $('hfPie').value = hfDatos.pie || '';
  document.querySelectorAll('#hfPresets button').forEach(function (b) {
    b.classList.toggle('primary', b.dataset.hf === hfPlantillaId);
  });
  hfPintarPreview();
  hfPintarEditor();
  hfValidar();
}

function hfRender() {
  if (!hfIniciado) {
    hfIniciado = true;
    var wrap = $('hfPresets');
    if (wrap) {
      wrap.innerHTML = '';
      HF_PLANTILLAS.forEach(function (pl) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'btn sm'; b.dataset.hf = pl.id; b.textContent = pl.nombre;
        b.addEventListener('click', function () {
          hfStop(); hfPlantillaId = pl.id; hfDatos = JSON.parse(JSON.stringify(pl.datos)); hfEscSel = 0; hfSyncAll();
        });
        wrap.appendChild(b);
      });
    }
    $('hfVoz')?.addEventListener('change', function (e) { hfDatos.hablante = e.target.value; });
    $('hfMusica')?.addEventListener('change', function (e) { hfDatos.musica = e.target.value; });
    $('hfPie')?.addEventListener('input', function (e) { hfDatos.pie = e.target.value; hfValidar(); });
    $('hfBtnVoz')?.addEventListener('click', function () {
      var v = $('hfVoz')?.value || 'lorenzo';
      if (typeof VOCES_APP !== 'undefined' && VOCES_APP[v]) {
        new Audio(VOCES_APP[v]).play().catch(function () {});
      }
    });
    $('hfPlay')?.addEventListener('click', function () {
      if (hfTimer) { hfStop(); return; }
      $('hfPlay').textContent = '⏹ Detener';
      hfTimer = setInterval(function () {
        hfEscSel = (hfEscSel + 1) % (hfDatos.escenas.length + 1);
        hfPintarPreview();
        hfPintarEditor();
      }, 2400);
    });
    $('hfCopiarPedido')?.addEventListener('click', function (e) {
      if (hfValidar()) return;
      var payload = JSON.stringify({motor: 'hyperframes', datos: hfDatos}, null, 2);
      copiar(payload, e.target);
    });
    $('hfCopiarPie')?.addEventListener('click', function (e) {
      if (hfValidar()) return;
      copiar(hfDatos.pie || '', e.target);
    });
  }
  hfSyncAll();
}
