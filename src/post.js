// ---------- Creador de Posts Pro (Lotes 1 + 2: IA, 9 plantillas, 9:16, foto, íconos, 5 estilos Canva, S/M/L, alineación, Ctrl+Z, copiar imagen, PNG/JPG e historial guardado) ----------
// Usa var + function para evitar TDZ al concatenarse con historia.js y formatos.js.
var POST_PALETAS = {
  marino:    {nombre: 'Azul Marino', oscuro: true,  g0: '#1e3054', g1: '#131f36', g2: '#0b1324', fg: '#ffffff', muted: '#cbd5e1', ac: '#F8B028', pillBg: 'rgba(248,176,40,0.18)', pillBd: 'rgba(248,176,40,0.42)', cardBg: 'rgba(255,255,255,0.09)', swatch: '#131f36'},
  crema:     {nombre: 'Crema Marca', oscuro: false, g0: '#fffaf0', g1: '#fef0c7', g2: '#fde6ad', fg: '#131f36', muted: '#475569', ac: '#d9480f', pillBg: 'rgba(30,42,68,0.08)',  pillBd: 'rgba(30,42,68,0.15)',  cardBg: '#ffffff',                swatch: '#fde6ad'},
  esmeralda: {nombre: 'Esmeralda',   oscuro: true,  g0: '#14532d', g1: '#0b3b24', g2: '#052014', fg: '#ffffff', muted: '#bbf7d0', ac: '#F8B028', pillBg: 'rgba(248,176,40,0.18)', pillBd: 'rgba(248,176,40,0.45)', cardBg: 'rgba(255,255,255,0.09)', swatch: '#0b3b24'},
  grafito:   {nombre: 'Grafito',     oscuro: true,  g0: '#27272a', g1: '#18181b', g2: '#09090b', fg: '#ffffff', muted: '#d4d4d8', ac: '#fb923c', pillBg: 'rgba(251,146,60,0.18)', pillBd: 'rgba(251,146,60,0.42)', cardBg: 'rgba(255,255,255,0.08)', swatch: '#18181b'},
  terracota: {nombre: 'Terracota',   oscuro: true,  g0: '#9a3412', g1: '#7c2d12', g2: '#431407', fg: '#ffffff', muted: '#fed7aa', ac: '#fde68a', pillBg: 'rgba(253,230,138,0.18)',pillBd: 'rgba(253,230,138,0.45)',cardBg: 'rgba(255,255,255,0.10)', swatch: '#7c2d12'},
};

var POST_ICONOS = [
  {id: '', nombre: 'Sin ícono'},
  {id: 'alerta', nombre: '⚠ Alerta'},
  {id: 'calc', nombre: '🧮 Calculadora'},
  {id: 'cal', nombre: '📅 Calendario'},
  {id: 'check', nombre: '✅ Checklist'},
  {id: 'billete', nombre: '💵 Caja / Dinero'},
  {id: 'balanza', nombre: '⚖ Comparativa'},
  {id: 'chat', nombre: '💬 Consulta / Chat'},
  {id: 'cita', nombre: '❝ Cita'},
];

var POST_PRESETS = [
  {
    id: 'alerta', nombre: 'Dato / Alerta', paleta: 'marino', formato: '4:5', icono: 'alerta',
    etiqueta: 'HONORARIOS 2027 · SII', dato: '15,25% → 16%',
    titulo: 'Desde el 1 de enero de 2027 *sube la retención* de boletas.',
    bajada: 'Por cada $1.000.000 bruto recibirás $840.000 líquidos (en vez de $847.500 en 2026). Para cobrar líquido exacto, divide por 0,84.',
    fuente: 'Fuente: Ley N° 21.133 · Servicio de Impuestos Internos (sii.cl)',
    pie: 'Desde el 1 de enero de 2027 la retención de boletas de honorarios en Chile sube de 15,25% a 16%.\n\n• Sobre $1.000.000 bruto (ejemplo): recibes $840.000 líquidos.\n• Para cobrar un monto líquido exacto en 2027: divide el líquido por 0,84.\n\nContenido educativo y general.\n\nDato: la escala gradual de retención fija 15,25% en 2026, 16% en 2027 y 17% en 2028 (Ley N° 21.133, SII).\n\n#BoletaDeHonorarios #Retencion2027 #SII #IndependientesChile #CreandoGestion',
  },
  {
    id: 'formula', nombre: 'Fórmula rápida', paleta: 'crema', formato: '4:5', icono: 'calc',
    etiqueta: 'CÁLCULO RÁPIDO · IVA CHILE', dato: 'TOTAL ÷ 1,19 = NETO',
    titulo: 'Cómo sacar el *IVA exacto* de una compra con IVA incluido.',
    bajada: 'Ejemplo: compra de $59.500 total → $59.500 ÷ 1,19 = $50.000 neto → IVA 19% = $9.500. Nunca saques el 19% directo sobre el total.',
    fuente: 'Fuente: D.L. N° 825 (tasa general de IVA 19% y art. 23 crédito fiscal)',
    pie: 'Fórmula exacta para desglosar una compra con IVA incluido ($59.500 de ejemplo):\n\n1. Total ÷ 1,19 = Neto ($50.000)\n2. Total − Neto = IVA 19% ($9.500)\n\nDato: el crédito fiscal corresponde al IVA recargado en facturas de compras del giro (D.L. N° 825, art. 23).\n\n#IVAChile #CreditoFiscal #PymesChile #ContabilidadChile #CreandoGestion',
  },
  {
    id: 'semaforo', nombre: 'Semáforo (3 claves)', paleta: 'crema', formato: '4:5', icono: 'alerta',
    etiqueta: 'GASTOS DE DICIEMBRE · SII', dato: 'VERDE · AMARILLO · ROJO',
    titulo: 'Aguinaldos, regalos y cenas: *¿qué acepta el SII?*',
    bajada: 'Aguinaldo a trabajadores con criterio general en liquidación de sueldo.\nCena de equipo o regalos a clientes: exige documento, razonabilidad y vínculo al giro.\nRegalos familiares o compras personales con factura: gasto rechazado (40% art. 21).',
    fuente: 'Fuente: Ley sobre Impuesto a la Renta, arts. 21 y 31 · SII',
    pie: 'Semáforo de gastos de diciembre frente al SII:\n\n• Verde: aguinaldo con criterio general en liquidación de sueldo.\n• Amarillo: cena de equipo o atenciones de fin de año con respaldo y razonabilidad.\n• Rojo: regalos familiares o compras personales con factura de la empresa.\n\nDato: solo se aceptan gastos necesarios para producir la renta debidamente acreditados (art. 31 LIR); los gastos rechazados en régimen 14 A se afectan con impuesto único de 40% (art. 21 LIR).\n\n#GastosRechazados #CierreContable #PymesChile #SII #CreandoGestion',
  },
  {
    id: 'comparativa', nombre: 'Antes vs. Después', paleta: 'crema', formato: '4:5', icono: 'balanza',
    etiqueta: 'COMPARATIVA · HONORARIOS', dato: 'BOLETA DE $1.000.000',
    titulo: 'Misma boleta bruta, *distinto líquido* en enero.',
    bajada: 'AÑO 2026 (15,25%) | $847.500 líquidos · te retienen $152.500\nAÑO 2027 (16,00%) | $840.000 líquidos · te retienen $160.000',
    fuente: 'Fuente: Ley N° 21.133 (escala gradual de retención) · SII',
    pie: 'Comparativa sobre una boleta bruta de ejemplo de $1.000.000:\n\n• 2026 (15,25%): recibes $847.500 líquidos.\n• 2027 (16,00%): recibes $840.000 líquidos ($7.500 menos por millón).\n\nDato: desde el 1 de enero de 2027 rige la tasa de retención de 16% (Ley N° 21.133, SII).\n\n#BoletaDeHonorarios #Retencion2027 #IndependientesChile #SII #CreandoGestion',
  },
  {
    id: 'checklist', nombre: 'Checklist numerado', paleta: 'crema', formato: '4:5', icono: 'check',
    etiqueta: 'CIERRE ANUAL 2026 · PYME', dato: 'ANTES DEL 31 DE DICIEMBRE',
    titulo: '4 cosas que definen tu *Operación Renta* este mes.',
    bajada: 'Facturas de compra del giro efectivamente pagadas (clave en Pro Pyme).\nCartolas bancarias de enero a diciembre conciliadas.\nInventario valorizado al 31 de diciembre si vendes mercadería.\nNóminas de sueldos y honorarios listas para DJ 1887 y 1879.',
    fuente: 'Fuente: LIR art. 14 D N° 3 · Res. Ex. SII N° 135 de 2026',
    pie: 'Checklist rápido antes del 31 de diciembre para pymes en Chile:\n\n1. Facturas de compra del giro pagadas al 31/12 (Pro Pyme).\n2. Cartolas bancarias del año conciliadas.\n3. Inventario valorizado al cierre.\n4. Sueldos y honorarios completos para las DJ 1887 y 1879.\n\nDato: el año comercial cierra el 31 de diciembre (LIR) y las DJ 1887 y 1879 del AT 2027 vencen el 29 de marzo de 2027 (Res. Ex. SII N° 135 de 2026).\n\n#CierreAnual2026 #OperacionRenta2027 #PymesChile #ContabilidadChile #CreandoGestion',
  },
  {
    id: 'chat', nombre: 'Chat WhatsApp', paleta: 'crema', formato: '4:5', icono: 'chat',
    etiqueta: 'CONSULTA FRECUENTE · PYME', dato: 'PRO PYME GENERAL',
    titulo: '«Compré en diciembre, *¿bajo mi impuesto* si pago en enero?»',
    bajada: 'CLIENTE: Emitieron mi factura el 28 de diciembre, pero voy a transferir el 3 de enero. ¿Me sirve para bajar la Renta 2026?\nCONTADOR: En Pro Pyme General (art. 14 D N° 3) manda la fecha del pago efectivo al 31 de diciembre. Si pagas en enero, ese gasto recién entra en 2027.',
    fuente: 'Fuente: Ley sobre Impuesto a la Renta, art. 14 D N° 3 · Ley N° 21.755',
    pie: 'Consulta real típica de diciembre en Pro Pyme General:\n\nSi la factura es de diciembre pero el pago se realiza en enero, ese gasto no rebaja la base imponible del año comercial 2026 sino la del ejercicio siguiente.\n\nDato: en Pro Pyme General (art. 14 D N° 3 LIR) la base imponible se determina por ingresos percibidos menos gastos efectivamente pagados al 31 de diciembre; la tasa de IDPC AT 2027 es 12,5% (Ley N° 21.755).\n\n#ProPyme #OperacionRenta2027 #ContabilidadChile #PymesChile #CreandoGestion',
  },
  {
    id: 'cita', nombre: 'Cita editorial', paleta: 'esmeralda', formato: '4:5', icono: 'cita',
    etiqueta: 'FINANZAS PYME · CLAVE', dato: '',
    titulo: 'Facturar mucho y *quedarte sin plata* en el banco no es mala suerte: es confundir utilidad con flujo de caja.',
    bajada: 'Vender a 60 días y pagar IVA, sueldos y proveedores al contado ahoga hasta al negocio más rentable.',
    fuente: 'Creando Gestión · Educación financiera para pymes en Chile',
    pie: 'Facturar bien no garantiza tener caja disponible: cuando cobras a plazo largo y pagas IVA, proveedores e imposiciones al contado, la utilidad en el papel puede convivir con falta de liquidez en el banco.\n\nDato: el IVA recaudado en ventas corresponde a débito fiscal que debe declararse y enterarse en el F29 (D.L. N° 825, art. 64).\n\n#FlujoDeCaja #FinanzasPyme #PymesChile #ContabilidadChile #CreandoGestion',
  },
  {
    id: 'mito', nombre: 'Mito vs. Realidad', paleta: 'grafito', formato: '4:5', icono: 'balanza',
    etiqueta: 'MITO VS. REALIDAD · PRO PYME', dato: 'CIERRE 31 DE DICIEMBRE',
    titulo: '«Basta la factura de diciembre para *bajar mi Renta*».',
    bajada: 'MITO: la fecha de emisión de la factura rebaja el impuesto del mismo año.\nREALIDAD: en Pro Pyme General manda la fecha de pago efectivo al 31 de diciembre.\nCLAVE: si transfieres en enero, ese gasto pasa al ejercicio siguiente.',
    fuente: 'Fuente: Ley sobre Impuesto a la Renta, art. 14 D N° 3 · Ley N° 21.755',
    pie: 'Mito frecuente de fin de año en pymes chilenas:\n\n• Mito: basta tener la factura emitida en diciembre para bajar el impuesto de este año.\n• Realidad: en Pro Pyme General (art. 14 D N° 3), la base imponible se calcula como regla general con ingresos percibidos y gastos efectivamente pagados al 31 de diciembre.\n\nDato: la tasa de IDPC para Pro Pyme General en el AT 2027 es 12,5% (Ley N° 21.755).\n\n#ProPyme #OperacionRenta2027 #ContabilidadChile #PymesChile #CreandoGestion',
  },
  {
    id: 'fecha', nombre: 'Fecha límite', paleta: 'terracota', formato: '4:5', icono: 'cal',
    etiqueta: 'CALENDARIO TRIBUTARIO · SII', dato: '29 DE MARZO 2027',
    titulo: 'Vencimiento de *DJ 1887 y DJ 1879* para la Operación Renta AT 2027.',
    bajada: 'Las declaraciones juradas de sueldos (1887) y honorarios (1879) se construyen con tu cierre al 31 de diciembre. Revisar tus nóminas ahora evita multas en marzo.',
    fuente: 'Fuente: Resolución Exenta SII N° 135, del 2 de octubre de 2026',
    pie: 'Fechas clave para llegar ordenado a la Operación Renta AT 2027:\n\n• 31 de diciembre de 2026: cierre del año comercial.\n• 29 de marzo de 2027: vencimiento de DJ 1887 (sueldos) y DJ 1879 (honorarios).\n\nDato: calendario oficial de declaraciones juradas fijado por la Resolución Exenta SII N° 135 del 2 de octubre de 2026.\n\n#OperacionRenta2027 #DJ1887 #DJ1879 #SII #PymesChile #CreandoGestion',
  },
];

var postEstado = Object.assign({fotoOsc: 62, escala: 'M', alinear: 'left', hechoConIa: true, docId: null}, POST_PRESETS[0]);
var postLogoImg = null;
var postFotoImg = null;
var postIniciado = false;
var postUndoStack = [];
var postGuardados = [];

function postPushUndo() {
  var snap = JSON.stringify(postEstado);
  if (postUndoStack.length && postUndoStack[postUndoStack.length - 1] === snap) return;
  postUndoStack.push(snap);
  if (postUndoStack.length > 30) postUndoStack.shift();
  if ($('postDeshacer')) $('postDeshacer').disabled = postUndoStack.length < 2;
}

function postDeshacer() {
  if (postUndoStack.length < 2) return;
  postUndoStack.pop();
  var prev = postUndoStack[postUndoStack.length - 1];
  try { postEstado = JSON.parse(prev); } catch { return; }
  postSyncInputs(true);
}

function postAsegurarLogo() {
  if (postLogoImg || !window.LOGO_MARCA) return;
  postLogoImg = new Image();
  postLogoImg.onload = function () { postDibujar(); };
  postLogoImg.src = window.LOGO_MARCA;
}

function postRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function postDrawIcono(ctx, id, x, y, size, color) {
  if (!id) return;
  ctx.save();
  ctx.translate(x, y);
  var s = size / 24;
  ctx.scale(s, s);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  if (id === 'alerta') {
    ctx.moveTo(12, 3); ctx.lineTo(22, 20); ctx.lineTo(2, 20); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12, 9); ctx.lineTo(12, 14); ctx.stroke();
    ctx.beginPath(); ctx.arc(12, 17.2, 1, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'calc') {
    postRoundRect(ctx, 4, 2, 16, 20, 2); ctx.stroke();
    ctx.strokeRect(7, 5, 10, 4);
    for (var rx = 8; rx <= 16; rx += 4) for (var ry = 13; ry <= 18; ry += 4) { ctx.beginPath(); ctx.arc(rx, ry, 1, 0, Math.PI * 2); ctx.fill(); }
  } else if (id === 'cal') {
    postRoundRect(ctx, 3, 4, 18, 17, 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, 2); ctx.lineTo(8, 6); ctx.moveTo(16, 2); ctx.lineTo(16, 6); ctx.moveTo(3, 10); ctx.lineTo(21, 10); ctx.stroke();
  } else if (id === 'check') {
    ctx.arc(12, 12, 9, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, 12.5); ctx.lineTo(11, 15.5); ctx.lineTo(16.5, 9.5); ctx.stroke();
  } else if (id === 'billete') {
    postRoundRect(ctx, 2, 6, 20, 12, 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(12, 12, 3, 0, Math.PI * 2); ctx.stroke();
  } else if (id === 'balanza') {
    ctx.moveTo(12, 3); ctx.lineTo(12, 20); ctx.moveTo(7, 20); ctx.lineTo(17, 20); ctx.moveTo(4, 7); ctx.lineTo(20, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(4, 7); ctx.lineTo(2, 14); ctx.lineTo(7, 14); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(20, 7); ctx.lineTo(17, 14); ctx.lineTo(22, 14); ctx.closePath(); ctx.stroke();
  } else if (id === 'chat') {
    ctx.moveTo(21, 11.5); ctx.arc(12, 11.5, 8.5, 0, Math.PI * 1.65); ctx.lineTo(3, 21); ctx.lineTo(7.5, 19); ctx.stroke();
  } else if (id === 'cita') {
    ctx.font = '900 26px Georgia, serif'; ctx.textBaseline = 'top'; ctx.fillText('“', 4, -2);
  }
  ctx.restore();
}

function postWrapTokens(ctx, texto, maxW, font) {
  ctx.font = font;
  var segs = String(texto || '').split(/(\*[^*]+\*)/g).filter(Boolean);
  var tokens = [];
  for (var i = 0; i < segs.length; i++) {
    var s = segs[i];
    var hi = s.startsWith('*') && s.endsWith('*');
    var clean = hi ? s.slice(1, -1) : s;
    var words = clean.split(/(\s+)/).filter(Boolean);
    for (var j = 0; j < words.length; j++) tokens.push({t: words[j], hi: hi});
  }
  var lines = [[]];
  var curW = 0;
  for (var k = 0; k < tokens.length; k++) {
    var tk = tokens[k];
    var w = ctx.measureText(tk.t).width;
    if (curW > 0 && curW + w > maxW && tk.t.trim()) {
      lines.push([]);
      curW = 0;
    }
    if (curW === 0 && !tk.t.trim()) continue;
    lines[lines.length - 1].push({t: tk.t, hi: tk.hi, w: w});
    curW += w;
  }
  return lines;
}

function postDrawTokens(ctx, lines, x, y, lineH, fg, ac, centerW) {
  for (var i = 0; i < lines.length; i++) {
    var totalW = 0;
    for (var t = 0; t < lines[i].length; t++) totalW += lines[i][t].w;
    var cx = centerW ? x + Math.max(0, (centerW - totalW) / 2) : x;
    var ly = y + i * lineH;
    for (var j = 0; j < lines[i].length; j++) {
      var tk = lines[i][j];
      ctx.fillStyle = tk.hi ? ac : fg;
      ctx.fillText(tk.t, cx, ly);
      cx += tk.w;
    }
  }
  return y + lines.length * lineH;
}

function postDibujar() {
  var cv = $('postCanvas');
  if (!cv) return;
  postAsegurarLogo();
  var W = 1080;
  var H = postEstado.formato === '1:1' ? 1080 : postEstado.formato === '9:16' ? 1920 : 1350;
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  var ctx = cv.getContext('2d');
  var conFoto = !!(postFotoImg && postFotoImg.complete && postFotoImg.naturalWidth);
  var pal = POST_PALETAS[postEstado.paleta] || POST_PALETAS.marino;
  var dark = conFoto ? true : pal.oscuro;
  var fg = conFoto ? '#ffffff' : pal.fg;
  var muted = conFoto ? '#cbd5e1' : pal.muted;
  var ac = conFoto ? '#F8B028' : pal.ac;
  var kEsc = postEstado.escala === 'S' ? 0.88 : postEstado.escala === 'L' ? 1.12 : 1.0;
  var centrado = postEstado.alinear === 'center';
  var F = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

  if (conFoto) {
    var scale = Math.max(W / postFotoImg.naturalWidth, H / postFotoImg.naturalHeight);
    var dw = postFotoImg.naturalWidth * scale;
    var dh = postFotoImg.naturalHeight * scale;
    ctx.drawImage(postFotoImg, (W - dw) / 2, (H - dh) / 2, dw, dh);
    var op = Math.max(0.25, Math.min(0.92, (Number(postEstado.fotoOsc) || 62) / 100));
    var veil = ctx.createLinearGradient(0, 0, 0, H);
    veil.addColorStop(0, 'rgba(11,19,36,' + (op * 0.92).toFixed(2) + ')');
    veil.addColorStop(1, 'rgba(11,19,36,' + Math.min(0.95, op * 1.08).toFixed(2) + ')');
    ctx.fillStyle = veil;
    ctx.fillRect(0, 0, W, H);
  } else {
    var grad = ctx.createRadialGradient(W * 0.85, H * 0.14, 40, W * 0.5, H * 0.5, H * 0.95);
    grad.addColorStop(0, pal.g0);
    grad.addColorStop(0.55, pal.g1);
    grad.addColorStop(1, pal.g2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = dark ? 'rgba(248,176,40,0.08)' : 'rgba(30,42,68,0.07)';
    for (var gx = 36; gx < W; gx += 36) {
      for (var gy = 36; gy < H; gy += 36) {
        ctx.beginPath(); ctx.arc(gx, gy, 1.6, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  var padX = 72;
  var innerW = W - padX * 2;
  var y = H === 1920 ? 150 : H === 1080 ? 58 : 74;

  if (postEstado.etiqueta) {
    ctx.font = '800 21px ' + F;
    var etTxt = postEstado.etiqueta.toUpperCase();
    var etW = ctx.measureText(etTxt).width + 44;
    postRoundRect(ctx, padX, y, etW, 46, 23);
    ctx.fillStyle = conFoto ? 'rgba(248,176,40,0.18)' : pal.pillBg;
    ctx.fill();
    ctx.strokeStyle = conFoto ? 'rgba(248,176,40,0.42)' : pal.pillBd;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = dark ? ac : '#1E2A44';
    ctx.textBaseline = 'middle';
    ctx.fillText(etTxt, padX + 22, y + 24);
  }

  if (postLogoImg && postLogoImg.complete && postLogoImg.naturalWidth) {
    var lh = 56;
    var lw = (postLogoImg.naturalWidth / postLogoImg.naturalHeight) * lh;
    if (dark) {
      postRoundRect(ctx, W - padX - lw - 24, y - 6, lw + 24, lh + 12, 14);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.drawImage(postLogoImg, W - padX - lw - 12, y, lw, lh);
    } else {
      ctx.drawImage(postLogoImg, W - padX - lw, y - 4, lw, lh);
    }
  }

  y += H === 1920 ? 250 : H === 1080 ? 100 : 165;

  if (postEstado.tipoCatalogo) {
    postDibujarCatalogo(ctx, W, H, pal, dark, fg, muted, ac, kEsc, F, padX, innerW, y, H === 1920 ? H - 220 : H - 96);
    var fY = H === 1920 ? H - 220 : H - 96;
    ctx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(30,42,68,0.12)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(padX, fY); ctx.lineTo(W - padX, fY); ctx.stroke();
    ctx.font = '800 24px ' + F;
    ctx.fillStyle = fg;
    ctx.textBaseline = 'middle';
    ctx.fillText('@creandogestion_contabilidad', padX, fY + 46);
    ctx.font = '700 22px ' + F;
    ctx.fillStyle = muted;
    var accT = (postEstado.hechoConIa !== false ? 'Hecho con IA   ·   ' : '') + 'Guardar   ·   Compartir';
    ctx.fillText(accT, W - padX - ctx.measureText(accT).width, fY + 46);
    return;
  }

  // Fila de ícono + sello destacado (centrada o a la izquierda)
  var datoTxt = (postEstado.dato || '').trim();
  var datoFs = Math.round((postEstado.id === 'formula' ? 40 : 42) * kEsc);
  ctx.font = '900 ' + datoFs + 'px ' + F;
  var icW = postEstado.icono ? 76 : 0;
  var gapIc = postEstado.icono && datoTxt ? 18 : 0;
  var dW = datoTxt ? Math.min(innerW - icW - gapIc, ctx.measureText(datoTxt).width + 52) : 0;
  var totRowW = icW + gapIc + dW;
  if (totRowW > 0) {
    var xCur = centrado ? padX + Math.max(0, (innerW - totRowW) / 2) : padX;
    if (postEstado.icono) {
      postRoundRect(ctx, xCur, y, 76, 76, 22);
      ctx.fillStyle = dark ? 'rgba(248,176,40,0.2)' : '#1E2A44';
      ctx.fill();
      postDrawIcono(ctx, postEstado.icono, xCur + 18, y + 18, 40, '#F8B028');
      xCur += 76 + gapIc;
    }
    if (datoTxt) {
      postRoundRect(ctx, xCur, y, dW, 76, 20);
      ctx.fillStyle = postEstado.id === 'formula' ? '#1E2A44' : '#F8B028';
      ctx.fill();
      ctx.fillStyle = postEstado.id === 'formula' ? '#F8B028' : '#131f36';
      ctx.textBaseline = 'middle';
      ctx.fillText(datoTxt, xCur + 26, y + 39, dW - 52);
    }
    y += 108;
  }

  // Titular principal
  var baseTit = postEstado.id === 'cita' ? 54 : H === 1080 ? 48 : ((postEstado.titulo || '').length > 62 ? 50 : 58);
  var titFs = Math.round(baseTit * kEsc);
  var titFont = '900 ' + titFs + 'px ' + F;
  var titLines = postWrapTokens(ctx, postEstado.titulo || '', innerW, titFont);
  ctx.font = titFont;
  ctx.textBaseline = 'top';
  y = postDrawTokens(ctx, titLines, padX, y, Math.round(titFs * 1.16), fg, ac, centrado ? innerW : 0);
  y += H === 1080 ? 24 : 34;

  // Cuerpo según plantilla
  var bajadaRaw = (postEstado.bajada || '').trim();
  if (bajadaRaw) {
    var filas = bajadaRaw.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    var cardBg = conFoto ? 'rgba(255,255,255,0.1)' : pal.cardBg;
    var cardBd = dark ? 'rgba(255,255,255,0.16)' : 'rgba(30,42,68,0.1)';
    var bodyFs = Math.round(25 * kEsc);
    var bodyLh = Math.round(bodyFs * 1.36);

    if (postEstado.id === 'comparativa' && filas.length >= 2) {
      var colW = (innerW - 24) / 2;
      for (var c = 0; c < 2; c++) {
        var partes = filas[c].split('|');
        var cTit = (partes[0] || '').trim();
        var cDet = (partes.slice(1).join('|') || '').trim();
        var cx = padX + c * (colW + 24);
        var isB = c === 1;
        postRoundRect(ctx, cx, y, colW, 240, 26);
        ctx.fillStyle = dark ? (isB ? 'rgba(248,176,40,0.16)' : cardBg) : (isB ? '#fff7ed' : '#ffffff');
        ctx.fill();
        ctx.strokeStyle = isB ? ac : cardBd;
        ctx.lineWidth = isB ? 3 : 2;
        ctx.stroke();
        ctx.font = '800 22px ' + F;
        ctx.fillStyle = isB ? ac : muted;
        ctx.textBaseline = 'top';
        ctx.fillText(cTit.toUpperCase(), cx + 26, y + 26, colW - 52);
        var detFont = '800 ' + Math.round(27 * kEsc) + 'px ' + F;
        var detLines = postWrapTokens(ctx, cDet || cTit, colW - 52, detFont);
        ctx.font = detFont;
        postDrawTokens(ctx, detLines, cx + 26, y + 72, Math.round(37 * kEsc), fg, ac, 0);
      }
      y += 262;
    } else if (postEstado.id === 'checklist' && filas.length >= 2) {
      var chkFont = '700 ' + bodyFs + 'px ' + F;
      for (var q = 0; q < Math.min(filas.length, 4); q++) {
        var qLines = postWrapTokens(ctx, filas[q], innerW - 104, chkFont);
        var qH = Math.max(76, qLines.length * bodyLh + 30);
        postRoundRect(ctx, padX, y, innerW, qH, 20);
        ctx.fillStyle = cardBg; ctx.fill();
        ctx.strokeStyle = cardBd; ctx.lineWidth = 2; ctx.stroke();
        postRoundRect(ctx, padX + 20, y + (qH - 44) / 2, 44, 44, 13);
        ctx.fillStyle = '#1E2A44'; ctx.fill();
        ctx.font = '900 24px ' + F; ctx.fillStyle = '#F8B028';
        ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
        ctx.fillText(String(q + 1), padX + 42, y + qH / 2 + 1);
        ctx.textAlign = 'left'; ctx.font = chkFont; ctx.textBaseline = 'top';
        postDrawTokens(ctx, qLines, padX + 82, y + (qH - qLines.length * bodyLh) / 2 + 2, bodyLh, fg, ac, 0);
        y += qH + 14;
      }
    } else if (postEstado.id === 'chat' && filas.length >= 2) {
      var chatFont = '700 ' + bodyFs + 'px ' + F;
      for (var m = 0; m < Math.min(filas.length, 3); m++) {
        var esCon = m % 2 === 1;
        var bubW = Math.round(innerW * 0.86);
        var bx = esCon ? W - padX - bubW : padX;
        var mLines = postWrapTokens(ctx, filas[m], bubW - 56, chatFont);
        var bH = Math.max(88, mLines.length * bodyLh + 44);
        postRoundRect(ctx, bx, y, bubW, bH, 24);
        ctx.fillStyle = esCon ? '#1E2A44' : cardBg; ctx.fill();
        ctx.strokeStyle = esCon ? 'rgba(248,176,40,0.4)' : cardBd; ctx.lineWidth = 2; ctx.stroke();
        ctx.font = chatFont; ctx.textBaseline = 'top';
        postDrawTokens(ctx, mLines, bx + 28, y + 22, bodyLh, esCon ? '#ffffff' : fg, esCon ? '#F8B028' : ac, 0);
        y += bH + 18;
      }
    } else if ((postEstado.id === 'semaforo' || postEstado.id === 'mito') && filas.length >= 2) {
      var dotPal = postEstado.id === 'semaforo' ? ['#16a34a', '#eab308', '#dc2626'] : ['#dc2626', '#16a34a', '#F8B028'];
      var cardFont = '700 ' + bodyFs + 'px ' + F;
      for (var r = 0; r < Math.min(filas.length, 3); r++) {
        var rowLines = postWrapTokens(ctx, filas[r], innerW - 96, cardFont);
        var cardH = Math.max(82, rowLines.length * bodyLh + 34);
        postRoundRect(ctx, padX, y, innerW, cardH, 22);
        ctx.fillStyle = cardBg; ctx.fill();
        ctx.strokeStyle = cardBd; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = dotPal[r % dotPal.length];
        ctx.beginPath(); ctx.arc(padX + 34, y + cardH / 2, 13, 0, Math.PI * 2); ctx.fill();
        ctx.font = cardFont; ctx.textBaseline = 'top';
        postDrawTokens(ctx, rowLines, padX + 68, y + (cardH - rowLines.length * bodyLh) / 2 + 2, bodyLh, fg, ac, 0);
        y += cardH + 16;
      }
    } else {
      var boxFs = Math.round(28 * kEsc);
      var boxLh = Math.round(boxFs * 1.48);
      var bodyFont = '600 ' + boxFs + 'px ' + F;
      var bLines = postWrapTokens(ctx, bajadaRaw, innerW - 64, bodyFont);
      var boxH = Math.max(120, bLines.length * boxLh + 56);
      postRoundRect(ctx, padX, y, innerW, boxH, 26);
      ctx.fillStyle = cardBg; ctx.fill();
      ctx.strokeStyle = cardBd; ctx.lineWidth = 2; ctx.stroke();
      ctx.font = bodyFont; ctx.textBaseline = 'top';
      postDrawTokens(ctx, bLines, padX + 32, y + 28, boxLh, dark ? '#f1f5f9' : '#1e293b', ac, centrado ? innerW - 64 : 0);
      y += boxH + 22;
    }
  }

  var footY = H === 1920 ? H - 220 : H - 96;
  if (postEstado.fuente && postEstado.fuente.trim()) {
    ctx.font = '600 21px ' + F;
    ctx.fillStyle = muted;
    ctx.textBaseline = 'bottom';
    ctx.fillText(postEstado.fuente.trim(), padX, footY - 22, innerW);
  }
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(30,42,68,0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(padX, footY); ctx.lineTo(W - padX, footY); ctx.stroke();

  ctx.font = '800 24px ' + F;
  ctx.fillStyle = fg;
  ctx.textBaseline = 'middle';
  ctx.fillText('@creandogestion_contabilidad', padX, footY + 46);

  ctx.font = '700 22px ' + F;
  ctx.fillStyle = muted;
  var accTxt = (postEstado.hechoConIa !== false ? 'Hecho con IA   ·   ' : '') + 'Guardar   ·   Compartir';
  ctx.fillText(accTxt, W - padX - ctx.measureText(accTxt).width, footY + 46);
}

function postDrawFuentePill(ctx, txt, x, y, dark, F) {
  var t = String(txt || '').trim();
  if (!t) return y;
  if (!/^fuente:/i.test(t)) t = 'Fuente: ' + t;
  ctx.font = '800 21px ' + F;
  var w = Math.min(936, ctx.measureText(t).width + 40);
  postRoundRect(ctx, x, y, w, 46, 14);
  ctx.fillStyle = dark ? 'rgba(248,176,40,0.14)' : 'rgba(30,42,68,0.08)';
  ctx.fill();
  ctx.fillStyle = dark ? '#F8B028' : '#1E2A44';
  ctx.textBaseline = 'middle';
  ctx.fillText(t, x + 20, y + 24, w - 40);
  return y + 58;
}

function postDibujarCatalogo(ctx, W, H, pal, dark, fg, muted, ac, kEsc, F, padX, innerW, topY, footY) {
  var tipo = postEstado.tipoCatalogo;
  var filas = String(postEstado.bajada || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
  var y = H === 1080 ? Math.max(150, topY - 20) : topY;

  if (tipo === 'dato') {
    var antes = filas[0] || '';
    var resto = filas.slice(1).join(' ');
    if (antes) {
      var aFont = '800 ' + Math.round(32 * kEsc) + 'px ' + F;
      var aLines = postWrapTokens(ctx, antes, innerW, aFont);
      ctx.font = aFont; ctx.textBaseline = 'top';
      y = postDrawTokens(ctx, aLines, padX, y, Math.round(42 * kEsc), muted, ac, 0) + 18;
    }
    var numFs = Math.round((H === 1080 ? 140 : 176) * kEsc);
    ctx.font = '900 ' + numFs + 'px ' + F;
    ctx.fillStyle = dark ? '#F8B028' : '#d9480f';
    ctx.textBaseline = 'top';
    ctx.fillText(String(postEstado.dato || '').trim(), padX, y, innerW);
    y += Math.round(numFs * 1.02);
    var uFont = '900 ' + Math.round(42 * kEsc) + 'px ' + F;
    var uLines = postWrapTokens(ctx, postEstado.titulo || '', innerW, uFont);
    ctx.font = uFont; ctx.textBaseline = 'top';
    y = postDrawTokens(ctx, uLines, padX, y, Math.round(50 * kEsc), fg, dark ? '#F8B028' : '#d9480f', 0) + 24;
    if (resto) {
      var rFont = '600 ' + Math.round(28 * kEsc) + 'px ' + F;
      var rLines = postWrapTokens(ctx, resto, innerW, rFont);
      ctx.font = rFont; ctx.textBaseline = 'top';
      y = postDrawTokens(ctx, rLines, padX, y, Math.round(39 * kEsc), muted, ac, 0) + 24;
    }
    postDrawFuentePill(ctx, postEstado.fuente, padX, Math.min(y, footY - 68), dark, F);
    return;
  }

  if (tipo === 'fecha') {
    var tFont = '900 ' + Math.round(48 * kEsc) + 'px ' + F;
    var tLines = postWrapTokens(ctx, postEstado.titulo || '', innerW, tFont);
    ctx.font = tFont; ctx.textBaseline = 'top';
    y = postDrawTokens(ctx, tLines, padX, y, Math.round(56 * kEsc), fg, ac, 0) + 34;

    var calParts = String(postEstado.dato || 'Marzo | 29 | Lunes · 2027').split('|').map(function (s) { return s.trim(); });
    var mes = (calParts[0] || 'MARZO').toUpperCase();
    var dia = calParts[1] || '29';
    var sem = (calParts[2] || '').toUpperCase();
    var calW = 290, calH = 310;
    postRoundRect(ctx, padX, y, calW, calH, 28);
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.strokeStyle = 'rgba(30,42,68,0.12)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.save();
    postRoundRect(ctx, padX, y, calW, calH, 28);
    ctx.clip();
    ctx.fillStyle = '#d9480f';
    ctx.fillRect(padX, y, calW, 76);
    ctx.restore();
    ctx.font = '900 32px ' + F; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(mes, padX + calW / 2, y + 39, calW - 24);
    ctx.font = '900 138px ' + F; ctx.fillStyle = '#131f36';
    ctx.fillText(dia, padX + calW / 2, y + 174, calW - 24);
    ctx.font = '800 23px ' + F; ctx.fillStyle = '#475569';
    ctx.fillText(sem, padX + calW / 2, y + 274, calW - 24);
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';

    var rx = padX + calW + 34, rw = innerW - calW - 34, ry = y + 22;
    if (filas[0]) {
      var qFont = '900 ' + Math.round(36 * kEsc) + 'px ' + F;
      var qLines = postWrapTokens(ctx, filas[0], rw, qFont);
      ctx.font = qFont;
      ry = postDrawTokens(ctx, qLines, rx, ry, Math.round(44 * kEsc), fg, ac, 0) + 16;
    }
    if (filas.length > 1) {
      var dFont = '600 ' + Math.round(25 * kEsc) + 'px ' + F;
      var dLines = postWrapTokens(ctx, filas.slice(1).join(' '), rw, dFont);
      ctx.font = dFont;
      postDrawTokens(ctx, dLines, rx, ry, Math.round(35 * kEsc), muted, ac, 0);
    }
    postDrawFuentePill(ctx, postEstado.fuente, padX, Math.min(y + calH + 34, footY - 68), dark, F);
    return;
  }

  if (tipo === 'pregunta') {
    var qTxt = String(postEstado.titulo || '').replace(/^¿/, '');
    var qaFont = '900 ' + Math.round(52 * kEsc) + 'px ' + F;
    var qaLines = postWrapTokens(ctx, '*¿*' + qTxt, innerW, qaFont);
    ctx.font = qaFont; ctx.textBaseline = 'top';
    y = postDrawTokens(ctx, qaLines, padX, y + 24, Math.round(60 * kEsc), fg, dark ? '#F8B028' : '#d9480f', 0) + 32;

    var ansFont = '700 ' + Math.round(30 * kEsc) + 'px ' + F;
    var ansLh = Math.round(42 * kEsc);
    var ansLines = postWrapTokens(ctx, String(postEstado.bajada || '').trim(), innerW - 76, ansFont);
    var ansH = Math.max(120, ansLines.length * ansLh + 68);
    postRoundRect(ctx, padX, y, innerW, ansH, 28);
    ctx.fillStyle = '#1E2A44'; ctx.fill();
    ctx.font = ansFont; ctx.textBaseline = 'top';
    postDrawTokens(ctx, ansLines, padX + 38, y + 34, ansLh, '#ffffff', '#F8B028', 0);
    y += ansH + 28;
    postDrawFuentePill(ctx, postEstado.fuente, padX, Math.min(y, footY - 68), dark, F);
    return;
  }

  if (tipo === 'mito') {
    var mTitFont = '900 ' + Math.round(48 * kEsc) + 'px ' + F;
    var mTitLines = postWrapTokens(ctx, postEstado.titulo || '', innerW, mTitFont);
    ctx.font = mTitFont; ctx.textBaseline = 'top';
    y = postDrawTokens(ctx, mTitLines, padX, y, Math.round(56 * kEsc), fg, ac, 0) + 28;

    var cards = [
      {raw: filas[0] || '', tag: '✗ MITO', bg: '#fff6f5', bd: '#dc2626', pill: '#dc2626'},
      {raw: filas[1] || '', tag: '✓ REALIDAD', bg: '#f3fbf5', bd: '#16a34a', pill: '#16a34a'},
    ];
    for (var ci = 0; ci < cards.length; ci++) {
      var c = cards[ci];
      var parts = c.raw.split('|');
      var mainT = (parts[0] || '').trim();
      var subT = (parts.slice(1).join('|') || '').trim();
      var mainFont = '800 ' + Math.round(30 * kEsc) + 'px ' + F;
      var subFont = '600 ' + Math.round(23 * kEsc) + 'px ' + F;
      var mainLines = postWrapTokens(ctx, mainT, innerW - 68, mainFont);
      var subLines = subT ? postWrapTokens(ctx, subT, innerW - 68, subFont) : [];
      var mainLh = Math.round(40 * kEsc), subLh = Math.round(31 * kEsc);
      var cH = 30 + 44 + 18 + mainLines.length * mainLh + (subLines.length ? 12 + subLines.length * subLh : 0) + 28;
      postRoundRect(ctx, padX, y, innerW, cH, 26);
      ctx.fillStyle = c.bg; ctx.fill();
      ctx.strokeStyle = c.bd; ctx.lineWidth = 3; ctx.stroke();
      ctx.font = '900 20px ' + F;
      var pW = ctx.measureText(c.tag).width + 38;
      postRoundRect(ctx, padX + 34, y + 26, pW, 42, 21);
      ctx.fillStyle = c.pill; ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.textBaseline = 'middle';
      ctx.fillText(c.tag, padX + 53, y + 48);
      ctx.font = mainFont; ctx.textBaseline = 'top';
      var cy = postDrawTokens(ctx, mainLines, padX + 34, y + 86, mainLh, '#131f36', '#d9480f', 0);
      if (subLines.length) {
        ctx.font = subFont;
        postDrawTokens(ctx, subLines, padX + 34, cy + 10, subLh, '#475569', '#d9480f', 0);
      }
      y += cH + 22;
    }
    postDrawFuentePill(ctx, postEstado.fuente, padX, Math.min(y, footY - 68), dark, F);
    return;
  }

  if (tipo === 'cita') {
    var cy0 = y + (H === 1080 ? 20 : 80);
    ctx.font = '900 180px Georgia, serif';
    ctx.fillStyle = '#F8B028';
    ctx.textBaseline = 'top';
    ctx.fillText('“', padX, cy0 - 24);
    var cFont = '900 ' + Math.round(58 * kEsc) + 'px ' + F;
    var cLines = postWrapTokens(ctx, postEstado.titulo || '', innerW, cFont);
    ctx.font = cFont; ctx.textBaseline = 'top';
    var cy1 = postDrawTokens(ctx, cLines, padX, cy0 + 104, Math.round(68 * kEsc), fg, '#F8B028', 0) + 30;
    if (filas[0]) {
      ctx.font = '800 26px ' + F;
      ctx.fillStyle = muted;
      ctx.fillText('— ' + filas[0], padX, cy1, innerW);
    }
    return;
  }

  if (tipo === 'definicion') {
    var wFs = Math.round(80 * kEsc);
    ctx.font = '900 ' + wFs + 'px ' + F;
    ctx.fillStyle = fg; ctx.textBaseline = 'top';
    ctx.fillText(String(postEstado.titulo || '').trim(), padX, y + 20, innerW);
    y += Math.round(wFs * 1.15) + 20;
    if (postEstado.dato) {
      ctx.font = '800 24px ' + F;
      ctx.fillStyle = dark ? '#F8B028' : '#d9480f';
      ctx.fillText(String(postEstado.dato).toUpperCase(), padX, y, innerW);
      y += 46;
    }
    if (filas[0]) {
      var defFont = '700 ' + Math.round(33 * kEsc) + 'px ' + F;
      var defLines = postWrapTokens(ctx, filas[0], innerW, defFont);
      ctx.font = defFont;
      y = postDrawTokens(ctx, defLines, padX, y, Math.round(45 * kEsc), fg, ac, 0) + 28;
    }
    if (filas.length > 1) {
      var ejFont = '700 ' + Math.round(26 * kEsc) + 'px ' + F;
      var ejLh = Math.round(36 * kEsc);
      var ejLines = postWrapTokens(ctx, filas.slice(1).join(' '), innerW - 64, ejFont);
      var ejH = Math.max(88, ejLines.length * ejLh + 44);
      postRoundRect(ctx, padX, y, innerW, ejH, 20);
      ctx.fillStyle = dark ? 'rgba(255,255,255,0.1)' : '#ffffff'; ctx.fill();
      ctx.fillStyle = '#F8B028';
      ctx.fillRect(padX, y, 10, ejH);
      ctx.font = ejFont;
      postDrawTokens(ctx, ejLines, padX + 30, y + 22, ejLh, dark ? '#f1f5f9' : '#334155', ac, 0);
    }
  }
}

function postValidarPie() {
  var box = $('postPieAviso');
  if (!box) return;
  var txt = postEstado.pie || '';
  var err = typeof fPideAccion === 'function' ? fPideAccion({pie: txt}) : null;
  box.hidden = false;
  if (err) {
    box.className = 'msg err';
    box.textContent = err;
  } else {
    box.className = 'msg ok';
    box.textContent = '✓ Texto orgánico validado (sin llamados a la acción ni 👇).';
  }
}

function postCargarGuardados() {
  try {
    var raw = localStorage.getItem('cda-posts-guardados');
    postGuardados = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(postGuardados)) postGuardados = [];
  } catch { postGuardados = []; }
  postPintarGuardados();
}

function postPersistirGuardados() {
  try { localStorage.setItem('cda-posts-guardados', JSON.stringify(postGuardados)); } catch {}
  try {
    if (typeof db !== 'undefined' && db) {
      db.collection('ajustes').doc('posts_guardados').set({lista: postGuardados, actualizado: Date.now()});
    }
  } catch {}
  postPintarGuardados();
}

function postPintarGuardados() {
  var box = $('postListaGuardados');
  var cnt = $('postCountGuardados');
  if (cnt) cnt.textContent = String(postGuardados.length);
  if (!box) return;
  box.innerHTML = '';
  if (!postGuardados.length) {
    box.innerHTML = '<div class="small" style="color:var(--muted);padding:6px 0">Todavía no guardas ningún post. Pulsa «Guardar post» para tenerlo a mano aquí.</div>';
    return;
  }
  postGuardados.forEach(function (item) {
    var pal = POST_PALETAS[item.paleta] || POST_PALETAS.marino;
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;border:1px solid rgba(30,42,68,0.1);background:#fff';
    var dot = document.createElement('span');
    dot.style.cssText = 'width:14px;height:14px;border-radius:50%;flex-shrink:0;border:1px solid rgba(0,0,0,0.18);background:' + pal.swatch;
    var info = document.createElement('div');
    info.style.cssText = 'flex:1;min-width:0;cursor:pointer';
    info.innerHTML = '<div style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + (item.titulo || 'Sin título').replace(/\*/g, '').replace(/</g, '&lt;') + '</div>'
      + '<div style="font-size:11px;color:var(--muted)">' + (item.formato || '4:5') + ' · ' + (item.etiqueta || item.id || '') + '</div>';
    info.addEventListener('click', function () {
      postEstado = Object.assign({fotoOsc: 62, escala: 'M', alinear: 'left'}, item);
      postSyncInputs();
    });
    var btnDup = document.createElement('button');
    btnDup.type = 'button'; btnDup.className = 'btn sm ghost'; btnDup.title = 'Duplicar'; btnDup.textContent = '⧉';
    btnDup.addEventListener('click', function () {
      var copia = Object.assign({}, item, {docId: 'post_' + Date.now(), guardadoEn: Date.now()});
      postGuardados.unshift(copia);
      postPersistirGuardados();
    });
    var btnDel = document.createElement('button');
    btnDel.type = 'button'; btnDel.className = 'btn sm ghost'; btnDel.title = 'Eliminar'; btnDel.textContent = '✕';
    btnDel.addEventListener('click', function () {
      postGuardados = postGuardados.filter(function (x) { return x.docId !== item.docId; });
      postPersistirGuardados();
    });
    row.append(dot, info, btnDup, btnDel);
    box.appendChild(row);
  });
}

function postSyncInputs(sinUndo) {
  if (!sinUndo) postPushUndo();
  if ($('postFormato')) $('postFormato').value = postEstado.formato;
  if ($('postIcono')) $('postIcono').value = postEstado.icono || '';
  if ($('postFotoOsc')) $('postFotoOsc').value = String(postEstado.fotoOsc ?? 62);
  if ($('postEtiqueta')) $('postEtiqueta').value = postEstado.etiqueta;
  if ($('postDato')) $('postDato').value = postEstado.dato;
  if ($('postTitulo')) $('postTitulo').value = postEstado.titulo;
  if ($('postBajada')) $('postBajada').value = postEstado.bajada;
  if ($('postFuente')) $('postFuente').value = postEstado.fuente;
  if ($('postPie')) $('postPie').value = postEstado.pie;
  if ($('postHechoIa')) $('postHechoIa').checked = postEstado.hechoConIa !== false;
  if ($('postQuitarFoto')) $('postQuitarFoto').hidden = !postFotoImg;
  if ($('postFotoOscWrap')) $('postFotoOscWrap').hidden = !postFotoImg;
  if ($('postDeshacer')) $('postDeshacer').disabled = postUndoStack.length < 2;
  if ($('postPlantillaCatalogo')) $('postPlantillaCatalogo').value = postEstado.tipoCatalogo ? (postEstado.id || '') : '';
  document.querySelectorAll('#postPresets button').forEach(function (b) {
    b.classList.toggle('primary', !postEstado.tipoCatalogo && b.dataset.preset === postEstado.id);
  });
  document.querySelectorAll('#postPaletas button').forEach(function (b) {
    b.style.outline = b.dataset.paleta === postEstado.paleta ? '2.5px solid #d9480f' : 'none';
    b.style.outlineOffset = '2px';
  });
  document.querySelectorAll('#postEscalas button').forEach(function (b) {
    b.classList.toggle('primary', b.dataset.escala === (postEstado.escala || 'M'));
  });
  document.querySelectorAll('#postAlinear button').forEach(function (b) {
    b.classList.toggle('primary', b.dataset.alinear === (postEstado.alinear || 'left'));
  });
  postDibujar();
  postValidarPie();
}

async function postGenerarIA() {
  var tema = ($('postTemaIA')?.value || '').trim();
  var msg = $('postIAMsg');
  if (!tema) { if (msg) { msg.hidden = false; msg.className = 'msg err'; msg.textContent = 'Escribe un tema para generar el post.'; } return; }
  if (typeof sample === 'undefined' || !sample) {
    if (msg) { msg.hidden = false; msg.className = 'msg err'; msg.textContent = 'La generación con IA está disponible al abrir la app dentro del chat.'; }
    return;
  }
  var btn = $('postBtnIA');
  if (btn) btn.disabled = true;
  if (msg) { msg.hidden = false; msg.className = 'msg'; msg.textContent = 'Escribiendo post con IA…'; }
  var prompt = [
    'Eres contador chileno de @creandogestion_contabilidad. Genera un post educativo, claro y sobrio para pymes en Chile.',
    'Tema: ' + tema,
    'Plantilla actual: ' + postEstado.id + ' (' + postEstado.nombre + ').',
    'Responde SOLO con JSON con estas claves exactas: {"etiqueta": "2-4 palabras mayúsculas", "dato": "cifra o fecha corta", "titulo": "frase máx 14 palabras con *1-3 palabras* destacadas", "bajada": "explicación breve; si es semaforo/mito/checklist/chat usa 3 líneas separadas por \\n; si es comparativa usa 2 líneas con formato TÍTULO | detalle", "fuente": "Fuente: norma legal o SII (solo datos seguros)", "pie": "texto de publicación que termina con el dato y su fuente legal + 4-5 hashtags, SIN pedir seguir, guardar, compartir ni comentar, y SIN 👇"}.',
  ].join('\n');
  try {
    var r = await sample.json(prompt, {cache: false, modelTier: 'complex'});
    if (r && typeof r === 'object') {
      if (r.etiqueta) postEstado.etiqueta = String(r.etiqueta);
      if (r.dato !== undefined) postEstado.dato = String(r.dato);
      if (r.titulo) postEstado.titulo = String(r.titulo);
      if (r.bajada) postEstado.bajada = String(r.bajada);
      if (r.fuente) postEstado.fuente = String(r.fuente);
      if (r.pie) postEstado.pie = String(r.pie);
      postSyncInputs();
      if (msg) { msg.className = 'msg ok'; msg.textContent = 'Listo. Revisa las cifras y la fuente legal antes de descargar.'; }
    }
  } catch (e) {
    if (msg) { msg.className = 'msg err'; msg.textContent = 'No se pudo generar ahora. Intenta de nuevo.'; }
  } finally {
    if (btn) btn.disabled = false;
  }
}

function postDescargarArchivo(ext) {
  var cv = $('postCanvas');
  if (!cv) return;
  postDibujar();
  var nombre = (postEstado.titulo || 'post')
    .toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 42) || 'post';
  var a = document.createElement('a');
  a.download = 'post-' + postEstado.formato.replace(':', 'x') + '-' + nombre + '.' + ext;
  a.href = ext === 'jpg' ? cv.toDataURL('image/jpeg', 0.92) : cv.toDataURL('image/png');
  a.click();
}

function postRender() {
  if (!postIniciado) {
    postIniciado = true;
    var selCat = $('postPlantillaCatalogo');
    if (selCat && typeof POST_PLANTILLAS_CATALOGO !== 'undefined') {
      selCat.innerHTML = '';
      var optDef = document.createElement('option');
      optDef.value = ''; optDef.textContent = '— Elegir plantilla de post del catálogo —';
      selCat.appendChild(optDef);
      POST_PLANTILLAS_CATALOGO.forEach(function (cp) {
        var o = document.createElement('option');
        o.value = cp.id; o.textContent = cp.nombre;
        selCat.appendChild(o);
      });
      selCat.addEventListener('change', function (e) {
        var found = POST_PLANTILLAS_CATALOGO.find(function (x) { return x.id === e.target.value; });
        if (!found) return;
        postEstado = Object.assign({fotoOsc: postEstado.fotoOsc ?? 62, escala: postEstado.escala || 'M', alinear: 'left', docId: null}, found);
        postSyncInputs();
      });
    }
    var wrap = $('postPresets');
    if (wrap) {
      wrap.innerHTML = '';
      POST_PRESETS.forEach(function (pr) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'btn sm'; b.dataset.preset = pr.id; b.textContent = pr.nombre;
        b.addEventListener('click', function () {
          postEstado = Object.assign({fotoOsc: postEstado.fotoOsc ?? 62, escala: postEstado.escala || 'M', alinear: postEstado.alinear || 'left', docId: null, tipoCatalogo: ''}, pr);
          postSyncInputs();
        });
        wrap.appendChild(b);
      });
    }
    var palWrap = $('postPaletas');
    if (palWrap) {
      palWrap.innerHTML = '';
      Object.keys(POST_PALETAS).forEach(function (k) {
        var p = POST_PALETAS[k];
        var b = document.createElement('button');
        b.type = 'button'; b.dataset.paleta = k; b.title = p.nombre;
        b.style.cssText = 'display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;border:1px solid rgba(30,42,68,0.18);background:#fff;cursor:pointer;font-size:12px;font-weight:600;color:#131f36';
        b.innerHTML = '<span style="width:14px;height:14px;border-radius:50%;background:' + p.swatch + ';border:1px solid rgba(0,0,0,0.2)"></span>' + p.nombre;
        b.addEventListener('click', function () { postEstado.paleta = k; postSyncInputs(); });
        palWrap.appendChild(b);
      });
    }
    var selIc = $('postIcono');
    if (selIc) {
      selIc.innerHTML = '';
      POST_ICONOS.forEach(function (ic) {
        var opt = document.createElement('option'); opt.value = ic.id; opt.textContent = ic.nombre; selIc.appendChild(opt);
      });
    }
    document.querySelectorAll('#postEscalas button').forEach(function (b) {
      b.addEventListener('click', function () { postEstado.escala = b.dataset.escala; postSyncInputs(); });
    });
    document.querySelectorAll('#postAlinear button').forEach(function (b) {
      b.addEventListener('click', function () { postEstado.alinear = b.dataset.alinear; postSyncInputs(); });
    });
    var bind = function (id, key) {
      var el = $(id);
      if (!el) return;
      el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', function (e) {
        postEstado[key] = e.target.value;
        postPushUndo();
        postDibujar();
        if (key === 'pie') postValidarPie();
      });
    };
    bind('postFormato', 'formato');
    bind('postIcono', 'icono');
    bind('postFotoOsc', 'fotoOsc');
    bind('postEtiqueta', 'etiqueta');
    bind('postDato', 'dato');
    bind('postTitulo', 'titulo');
    bind('postBajada', 'bajada');
    bind('postFuente', 'fuente');
    bind('postPie', 'pie');
    $('postHechoIa')?.addEventListener('change', function (e) {
      postEstado.hechoConIa = !!e.target.checked;
      postPushUndo();
      postDibujar();
    });

    $('postFoto')?.addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        var img = new Image();
        img.onload = function () { postFotoImg = img; postSyncInputs(true); };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(f);
    });
    $('postQuitarFoto')?.addEventListener('click', function () {
      postFotoImg = null;
      if ($('postFoto')) $('postFoto').value = '';
      postSyncInputs(true);
    });
    $('postBtnIA')?.addEventListener('click', postGenerarIA);
    $('postDeshacer')?.addEventListener('click', postDeshacer);
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !$('modoPost')?.hidden && document.activeElement?.tagName !== 'TEXTAREA' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault(); postDeshacer();
      }
    });

    $('postDescargar')?.addEventListener('click', function () { postDescargarArchivo('png'); });
    $('postDescargarJpg')?.addEventListener('click', function () { postDescargarArchivo('jpg'); });
    $('postCopiarImg')?.addEventListener('click', function (e) {
      var cv = $('postCanvas');
      var btn = e.target;
      if (!cv || !navigator.clipboard || typeof ClipboardItem === 'undefined') {
        btn.textContent = 'Usa Descargar PNG'; setTimeout(function () { btn.textContent = '📋 Copiar imagen'; }, 1800);
        return;
      }
      cv.toBlob(function (blob) {
        if (!blob) return;
        navigator.clipboard.write([new ClipboardItem({'image/png': blob})]).then(function () {
          btn.textContent = '✓ Imagen copiada'; setTimeout(function () { btn.textContent = '📋 Copiar imagen'; }, 1800);
        }).catch(function () {
          btn.textContent = 'Usa Descargar PNG'; setTimeout(function () { btn.textContent = '📋 Copiar imagen'; }, 1800);
        });
      }, 'image/png');
    });

    $('postGuardar')?.addEventListener('click', function (e) {
      var id = postEstado.docId || ('post_' + Date.now());
      postEstado.docId = id;
      var copia = Object.assign({}, postEstado, {guardadoEn: Date.now()});
      var idx = postGuardados.findIndex(function (x) { return x.docId === id; });
      if (idx >= 0) postGuardados[idx] = copia;
      else postGuardados.unshift(copia);
      postPersistirGuardados();
      e.target.textContent = '✓ Guardado';
      setTimeout(function () { e.target.textContent = '💾 Guardar post'; }, 1500);
    });

    $('postCopiarPie')?.addEventListener('click', function (e) {
      if (typeof fPideAccion === 'function') {
        var err = fPideAccion({pie: postEstado.pie || ''});
        if (err) { postValidarPie(); return; }
      }
      copiar(postEstado.pie || '', e.target);
    });

    postCargarGuardados();
  }
  postSyncInputs();
}
