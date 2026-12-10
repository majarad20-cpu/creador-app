// ---------- Catálogo de Plantillas Predeterminadas (10 Carruseles + 6 Posts) y Editor Editorial en vivo ----------
// Basado en «Catálogo de plantillas.md» (Creando Gestión · @creandogestion_contabilidad).
// Usa var + function para evitar TDZ al concatenarse en interfaz/creador.html.

var CARRUSEL_TIPOS = [
  {id: 'portada', nombre: 'Portada'},
  {id: 'mito', nombre: 'Mito o realidad'},
  {id: 'asisi', nombre: 'Así no / así sí'},
  {id: 'dato', nombre: 'Dato grande'},
  {id: 'pregunta', nombre: 'Pregunta frecuente'},
  {id: 'fecha', nombre: 'Fecha clave'},
  {id: 'pasos', nombre: 'Paso a paso'},
  {id: 'definicion', nombre: 'Glosario / definición'},
  {id: 'tip', nombre: 'Tip numerado'},
  {id: 'cita', nombre: 'Cita / regla de oro'},
  {id: 'alerta', nombre: 'Alerta / error típico'},
  {id: 'comparativa', nombre: 'Comparativa A vs B'},
  {id: 'formula', nombre: 'Fórmula + ejemplo'},
  {id: 'tabla', nombre: 'Tabla de cifras'},
  {id: 'semaforo', nombre: 'Semáforo (3 luces)'},
  {id: 'checklist', nombre: 'Checklist numerado'},
  {id: 'chat', nombre: 'Chat / consulta'},
  {id: 'iconos', nombre: 'Grilla de íconos (KANVA)'},
  {id: 'grafico', nombre: 'Gráfico de barras (KANVA)'},
  {id: 'medidor', nombre: 'Medidor / nivel (KANVA)'},
  {id: 'linea', nombre: 'Línea de tiempo (KANVA)'},
  {id: 'calculo', nombre: 'Cálculo paso a paso (KANVA)'},
  {id: 'quiz', nombre: 'Quiz · pregunta (KANVA)'},
  {id: 'quizrespuesta', nombre: 'Quiz · respuesta (KANVA)'},
  {id: 'caso', nombre: 'Mini caso en etapas (KANVA)'},
  {id: 'cierre', nombre: 'Cierre de marca'},
];

var CARRUSEL_TIPOS_TIPO = [
  {id: 'titular', nombre: 'Titular (portada)'},
  {id: 'indice', nombre: 'Índice numerado'},
  {id: 'numerada', nombre: 'Idea numerada'},
  {id: 'lista', nombre: 'Lista con flechas'},
  {id: 'versus', nombre: 'Versus (2 columnas)'},
  {id: 'antesdespues', nombre: 'Antes / Después'},
  {id: 'cifra', nombre: 'Cifra gigante'},
  {id: 'frase', nombre: 'Frase / manifiesto'},
  {id: 'cierre', nombre: 'Cierre de marca'},
];

var POST_PLANTILLAS_CATALOGO = [
  {
    id: 'cat_dato',
    tipoCatalogo: 'dato',
    nombre: '1. Dato del día',
    paleta: 'crema',
    formato: '4:5',
    icono: '',
    etiqueta: 'EL DATO',
    dato: '16 %',
    titulo: 'en cada boleta de *honorarios*',
    bajada: 'Desde el 1 de enero de 2027.\nEn una boleta de $1.000.000 recibes *$840.000* líquidos (en 2026: $847.500).',
    fuente: 'Fuente: Ley 21.133, art. 5° transitorio',
    pie: 'Desde el 1 de enero de 2027 la retención de boletas de honorarios en Chile sube a 16 %.\n\n• En una boleta bruta de $1.000.000 recibes $840.000 líquidos (en 2026 eran $847.500).\n• Fuente: Ley 21.133, art. 5° transitorio.\n\n¿Dudas con tu caso? Escríbenos.\n\n#BoletaDeHonorarios #Retencion2027 #SII #ContabilidadChile #CreandoGestion',
  },
  {
    id: 'cat_fecha',
    tipoCatalogo: 'fecha',
    nombre: '2. Fecha clave',
    paleta: 'crema',
    formato: '4:5',
    icono: '',
    etiqueta: 'FECHA CLAVE',
    dato: 'Marzo | 29 | Lunes · 2027',
    titulo: 'Agéndalo: *Operación Renta 2027*.',
    bajada: 'Vencen las DJ *1887* (sueldos) y *1879* (honorarios).\nEl F22 parte el 1 de abril (fecha esperada; el SII la confirma en marzo).',
    fuente: 'Fuente: Res. Ex. SII 135/2026',
    pie: 'El lunes 29 de marzo de 2027 vencen las Declaraciones Juradas 1887 (sueldos) y 1879 (honorarios) de la Operación Renta AT 2027.\n\nFuente: Res. Ex. SII N° 135 de 2026.\n\n¿Dudas con tu caso? Escríbenos.\n\n#OperacionRenta2027 #DJ1887 #DJ1879 #SII #CreandoGestion',
  },
  {
    id: 'cat_pregunta',
    tipoCatalogo: 'pregunta',
    nombre: '3. Pregunta de la semana',
    paleta: 'crema',
    formato: '4:5',
    icono: '',
    etiqueta: 'PREGUNTA FRECUENTE',
    dato: '',
    titulo: 'Cuánto dura el código provisorio del SII?',
    bajada: '*48 horas.* Si vence, tienes que pedir uno nuevo. Crea tu Clave Tributaria el mismo día que lo recibes.',
    fuente: 'Fuente: SII · Clave Tributaria',
    pie: 'El código provisorio del SII dura 48 horas desde su emisión. Si vence sin activarse, debes solicitar uno nuevo para crear tu Clave Tributaria.\n\nFuente: Servicio de Impuestos Internos (sii.cl).\n\n¿Dudas con tu caso? Escríbenos.\n\n#ClaveTributaria #SII #PymesChile #ContabilidadChile #CreandoGestion',
  },
  {
    id: 'cat_mito',
    tipoCatalogo: 'mito',
    nombre: '4. Mito',
    paleta: 'crema',
    formato: '4:5',
    icono: '',
    etiqueta: 'MITO O REALIDAD',
    dato: '',
    titulo: '«Si este mes no vendí, no declaro».',
    bajada: 'Sin ventas no tengo que presentar el F29.\nMientras tu empresa exista, el F29 se presenta *cada mes*, aunque sea sin movimiento. | Para cerrarla de verdad se hace término de giro.',
    fuente: 'Fuente: Art. 65 inc. 2 DL 825',
    pie: 'Mito: si mi empresa no tuvo ventas en el mes, no presento F29.\nRealidad: mientras la empresa siga vigente, el F29 debe presentarse cada mes aunque sea sin movimiento.\n\nFuente: Art. 65 inc. 2 del D.L. N° 825.\n\n¿Dudas con tu caso? Escríbenos.\n\n#Formulario29 #SII #PymesChile #ContabilidadChile #CreandoGestion',
  },
  {
    id: 'cat_cita',
    tipoCatalogo: 'cita',
    nombre: '5. Regla de oro',
    paleta: 'marino',
    formato: '4:5',
    icono: '',
    etiqueta: 'REGLA DE ORO',
    dato: '',
    titulo: 'Un gasto sin respaldo *no existe* para el SII.',
    bajada: 'Creando Gestión',
    fuente: 'Fuente: Art. 31 Ley sobre Impuesto a la Renta',
    pie: 'Un gasto sin documento tributario ni acreditación fehaciente no es aceptado como gasto necesario para producir la renta.\n\nFuente: Art. 31 de la Ley sobre Impuesto a la Renta.\n\n¿Dudas con tu caso? Escríbenos.\n\n#GastosAceptados #SII #PymesChile #ContabilidadChile #CreandoGestion',
  },
  {
    id: 'cat_definicion',
    tipoCatalogo: 'definicion',
    nombre: '6. Palabra del día',
    paleta: 'crema',
    formato: '4:5',
    icono: '',
    etiqueta: 'GLOSARIO EN 1 MINUTO',
    dato: 'IVA · Formulario 29',
    titulo: 'Remanente',
    bajada: 'Es el crédito fiscal que *sobra* cuando el IVA de tus compras supera al IVA de tus ventas del mes.\nSe arrastra al mes siguiente (código 77 del F29), reajustado por UTM.',
    fuente: 'Fuente: Art. 27 D.L. N° 825',
    pie: 'Remanente de crédito fiscal: es el crédito fiscal que sobra cuando el IVA de tus compras supera al IVA de tus ventas del mes. Se arrastra al período siguiente en el código 77 del F29, reajustado en UTM.\n\nFuente: Art. 27 del D.L. N° 825.\n\n¿Dudas con tu caso? Escríbenos.\n\n#GlosarioContable #IVAChile #Formulario29 #PymesChile #CreandoGestion',
  },
];

var CARRUSEL_PLANTILLAS = [
  {
    id: 'mito-o-realidad',
    nombre: '1. Mito o realidad',
    desc: 'portada → mito × 3 → cita → cierre',
    slug: 'mito-o-realidad-pyme',
    titulo: '3 mitos contables que cuestan caro',
    categoria: 'MITO O REALIDAD',
    cuenta: '@creandogestion_contabilidad',
    pie: '3 creencias frecuentes que generan multas o gastos rechazados en pymes chilenas (ejemplo: Comercial Cachapoal Ltda.).\n\nFuentes: Art. 65 inc. 2 D.L. 825 · Art. 31 y Art. 14 D N° 3 LIR.\n\n¿Dudas con tu caso? Escríbenos.\n\n#MitosContables #SII #PymesChile #ContabilidadChile #CreandoGestion',
    laminas: [
      {tipo: 'portada', etiquetaTop: 'MITO O REALIDAD', dato: '3 MITOS · SII', titulo: '3 creencias que te pueden *costar multas* en el SII.', bajada: 'Lo que muchos dueños de pyme dan por hecho y cómo funciona realmente la norma.'},
      {tipo: 'mito', etiquetaTop: 'MITO 1 DE 3', titulo: '«Si este mes no vendí, no declaro».', no: 'Sin ventas no tengo que presentar el F29.', si: 'Mientras tu empresa exista, el F29 se presenta *cada mes*, aunque sea sin movimiento.', siDetalle: 'Para cerrarla de verdad se hace término de giro.', fuente: 'Art. 65 inc. 2 DL 825'},
      {tipo: 'mito', etiquetaTop: 'MITO 2 DE 3', titulo: '«Con factura de diciembre bajo mi Renta».', no: 'Basta que la factura tenga fecha de diciembre.', noDetalle: 'Aunque la pague en enero.', si: 'En Pro Pyme General manda la *fecha de pago efectivo* al 31 de diciembre.', siDetalle: 'Si Comercial Cachapoal Ltda. transfiere en enero, el gasto pasa al año siguiente.', fuente: 'Art. 14 D N° 3 LIR'},
      {tipo: 'mito', etiquetaTop: 'MITO 3 DE 3', titulo: '«Si está con factura, el SII lo acepta».', no: 'Cualquier compra con factura de la empresa rebaja impuestos.', si: 'El gasto debe ser *necesario para el giro*, razonable y acreditado.', siDetalle: 'Compras personales con factura de la empresa son gasto rechazado.', fuente: 'Arts. 21 y 31 LIR'},
      {tipo: 'cita', fondo: 'oscuro', etiquetaTop: 'REGLA DE ORO', texto: 'Un gasto sin respaldo *no existe* para el SII.', autor: 'Creando Gestión'},
      {tipo: 'cierre', leccion: 'Conocer la *regla exacta* evita multas innecesarias.'},
    ],
  },
  {
    id: 'paso-a-paso',
    nombre: '2. Paso a paso',
    desc: 'portada → pasos → alerta → checklist → cierre',
    slug: 'paso-a-paso-termino-de-giro',
    titulo: 'Cerrar tu empresa en regla',
    categoria: 'PASO A PASO',
    cuenta: '@creandogestion_contabilidad',
    pie: 'Si dejaste de operar tu empresa (ejemplo: Comercial Cachapoal Ltda.), dejarla sin movimiento no la cierra: corresponde hacer término de giro dentro de los 2 meses del cese.\n\nFuente: Art. 69 del Código Tributario.\n\n¿Dudas con tu caso? Escríbenos.\n\n#TerminoDeGiro #SII #PymesChile #ContabilidadChile #CreandoGestion',
    laminas: [
      {tipo: 'portada', etiquetaTop: 'PASO A PASO', dato: 'ART. 69 CT', titulo: 'Cómo cerrar tu empresa *en regla* ante el SII.', bajada: 'Guía clara para hacer el término de giro sin dejar obligaciones abiertas.'},
      {tipo: 'pasos', etiquetaTop: 'EL PROCESO', titulo: 'Cerrar tu empresa *en regla*.', items: [{titulo: 'Último F29', detalle: 'Declara el mes del cese de actividades.'}, {titulo: 'Anula folios', detalle: 'Los documentos tributarios que no usaste.'}, {titulo: 'Deuda cero en TGR', detalle: 'Verifica certificados y pagos en Tesorería.'}, {titulo: 'Formulario 2121', detalle: 'Dentro de los 2 meses del cese (art. 69 CT).'}], nota: 'Fuente: Art. 69 del Código Tributario · SII'},
      {tipo: 'alerta', etiquetaTop: 'ERROR TÍPICO', titulo: 'Lo que *no* cierra tu empresa.', destacado: 'Dejar de declarar F29 no da término de giro.', texto: 'Si Comercial Cachapoal Ltda. deja de vender y no presenta el aviso, el SII sigue esperando declaraciones mensuales y anuales.', puntos: ['Se acumulan multas por F29 no presentados.', 'Siguen pendientes las declaraciones juradas y el F22.'], nota: 'Fuente: Art. 69 Código Tributario y Art. 65 DL 825'},
      {tipo: 'checklist', etiquetaTop: 'ANTES DE ENVIAR', titulo: 'Checklist *previo* al F2121.', items: [{titulo: 'Balance y renta de término', detalle: 'Determina utilidades o pérdidas hasta la fecha de cese.'}, {titulo: 'IVA del último período al día', detalle: 'Incluye el tratamiento de existencias o activo fijo.'}, {titulo: 'Respaldos digitales ordenados', detalle: 'Guarda libros, facturas y cartolas bancarias.'}]},
      {tipo: 'cierre', leccion: 'Un cierre *ordenado* te ahorra problemas futuros.'},
    ],
  },
  {
    id: 'fechas-del-mes',
    nombre: '3. Fechas del mes',
    desc: 'portada → fecha × 3 → checklist → cierre',
    slug: 'fechas-clave-renta-2027',
    titulo: 'Fechas clave de Operación Renta 2027',
    categoria: 'CALENDARIO TRIBUTARIO',
    cuenta: '@creandogestion_contabilidad',
    pie: 'Fechas clave para preparar la Operación Renta AT 2027 sin atrasos.\n\nFuentes: LIR · Res. Ex. SII N° 135 de 2026.\n\n¿Dudas con tu caso? Escríbenos.\n\n#CalendarioTributario #OperacionRenta2027 #SII #PymesChile #CreandoGestion',
    laminas: [
      {tipo: 'portada', etiquetaTop: 'CALENDARIO · SII', dato: 'AT 2027', titulo: '3 fechas clave para tu *Operación Renta 2027*.', bajada: 'Anota estos hitos para llegar ordenado al cierre y a las declaraciones juradas.'},
      {tipo: 'fecha', etiquetaTop: 'FECHA 1 DE 3', titulo: 'Cierre del *año comercial*.', mes: 'Diciembre', dia: '31', semana: 'Jueves · 2026', que: 'Cierra el ejercicio *2026* para ingresos y gastos.', detalle: 'En Pro Pyme General mandan los pagos efectivos realizados hasta este día.', fuente: 'Art. 14 D N° 3 LIR'},
      {tipo: 'fecha', etiquetaTop: 'FECHA 2 DE 3', titulo: 'Agéndalo: *Operación Renta 2027*.', mes: 'Marzo', dia: '29', semana: 'Lunes · 2027', que: 'Vencen las DJ *1887* (sueldos) y *1879* (honorarios).', detalle: 'El F22 parte el 1 de abril (fecha esperada; el SII la confirma en marzo).', fuente: 'Res. Ex. SII 135/2026'},
      {tipo: 'fecha', etiquetaTop: 'FECHA 3 DE 3', titulo: 'Inicio de *Formulario 22*.', mes: 'Abril', dia: '01', semana: 'Jueves · 2027', que: 'Abre el envío de la *Declaración de Renta* (F22).', detalle: 'Fecha esperada habitual; el calendario exacto de devoluciones lo confirma el SII en marzo.', fuente: 'SII · Operación Renta'},
      {tipo: 'checklist', etiquetaTop: 'PREPARACIÓN', titulo: 'Deja listo *hoy* en tu pyme.', items: [{titulo: 'Cartolas bancarias conciliadas', detalle: 'Enero a diciembre de Comercial Cachapoal Ltda.'}, {titulo: 'Nóminas de sueldos y honorarios', detalle: 'Cuadradas con tus F29 del año.'}, {titulo: 'Registro de compras y ventas', detalle: 'Facturas del giro respaldadas y pagadas.'}]},
      {tipo: 'cierre', leccion: 'La Renta se gana con *orden*, no a última hora.'},
    ],
  },
  {
    id: 'calculadora',
    nombre: '4. Calculadora',
    desc: 'portada → chat → fórmula → tabla → alerta → cierre',
    slug: 'calculadora-honorarios-2027',
    titulo: 'Bruto vs. líquido en honorarios 2027',
    categoria: 'CALCULADORA · HONORARIOS',
    cuenta: '@creandogestion_contabilidad',
    pie: 'Cómo calcular el monto bruto para recibir un líquido exacto en boletas de honorarios con la retención de 16 % desde el 1 de enero de 2027.\n\nFuente: Ley N° 21.133, art. 5° transitorio.\n\n¿Dudas con tu caso? Escríbenos.\n\n#BoletaDeHonorarios #Retencion2027 #Calculadora #SII #CreandoGestion',
    laminas: [
      {tipo: 'portada', etiquetaTop: 'CALCULADORA · 2027', dato: 'RETENCIÓN 16 %', titulo: '¿Cuánto *boletear* en 2027 para recibir tu líquido exacto?', bajada: 'La fórmula rápida y una tabla lista con la nueva tasa de 16 %.'},
      {tipo: 'chat', etiquetaTop: 'CONSULTA REAL', titulo: 'Lo que pasa al *pactar mal* una boleta.', mensajes: [{rol: 'cliente', quien: 'Independiente (ejemplo)', texto: 'Pacté *$500.000* con Comercial Cachapoal Ltda., pero me llegaron *$420.000*. ¿Por qué?'}, {rol: 'contador', quien: 'Contador · Creando Gestión', texto: 'Porque emitiste por $500.000 brutos y Comercial Cachapoal Ltda. te retiene el *16 %* para pagarlo al SII. Para recibir $500.000 líquidos, la boleta debe ser mayor.'}]},
      {tipo: 'formula', etiquetaTop: 'LA FÓRMULA 2027', titulo: 'De líquido a *bruto* en 1 paso.', etiqueta: 'RETENCIÓN 16 % (DESDE 01-01-2027)', formula: 'LÍQUIDO ÷ 0,84 = BRUTO', resultado: 'El 16 % retenido es un anticipo de tus impuestos y cotizaciones.', ejemplo: 'Si quieres recibir *$500.000* líquidos:', detalle: '$500.000 ÷ 0,84 = $595.238 brutos (retención: $95.238).', nota: 'Fuente: Ley 21.133, art. 5° transitorio'},
      {tipo: 'tabla', etiquetaTop: 'TABLA RÁPIDA 2027', titulo: 'Montos listos con *16 %*.', bajada: 'Ejemplos redondeados al peso chileno:', columnas: ['Quieres líquido', 'Retención 16 %', 'Boleta bruta'], filas: [['$300.000', '$57.143', '$357.143'], ['$500.000', '$95.238', '$595.238'], ['$840.000', '$160.000', '$1.000.000'], ['$1.000.000', '$190.476', '$1.190.476']], nota: 'Fuente: Ley 21.133 (en 2026 la tasa es 15,25 % y se divide por 0,8475).'},
      {tipo: 'alerta', etiquetaTop: 'OJO CON ESTO', titulo: 'No sumes *16 %* al líquido.', destacado: 'Multiplicar por 1,16 da un monto menor al correcto.', texto: 'Si a $500.000 le sumas 16 % obtienes $580.000, y al descontarle el 16 % recibirías solo *$487.200*.', nota: 'Siempre divide el líquido por 0,84 en 2027.'},
      {tipo: 'cierre', leccion: 'Pacta siempre si el monto es *bruto o líquido*.'},
    ],
  },
  {
    id: 'asi-no-asi-si',
    nombre: '5. Así no / así sí',
    desc: 'portada → asisi × 3 → cita → cierre',
    slug: 'asi-no-asi-si-pyme',
    titulo: '3 errores comunes de la pyme',
    categoria: 'ASÍ NO / ASÍ SÍ',
    cuenta: '@creandogestion_contabilidad',
    pie: '3 hábitos simples para ordenar cobros, IVA y respaldos en tu pyme (ejemplo: Comercial Cachapoal Ltda.).\n\nFuentes: D.L. N° 825 · Ley N° 21.133 · Art. 31 LIR.\n\n¿Dudas con tu caso? Escríbenos.\n\n#PymesChile #OrdenFinanciero #ContabilidadChile #SII #CreandoGestion',
    laminas: [
      {tipo: 'portada', etiquetaTop: 'ASÍ NO / ASÍ SÍ', dato: '3 HÁBITOS PYME', titulo: '3 errores de *caja y cobro* que se evitan fácil.', bajada: 'Pequeños cambios en cómo pactas, separas el IVA y guardas respaldos.'},
      {tipo: 'asisi', etiquetaTop: '1 DE 3', titulo: 'Cómo pactar tus *honorarios*.', no: '«Te cobro 500 lucas.»', noDetalle: 'Nadie sabe si son brutas o líquidas.', si: '«Son *$589.971 brutos*: recibo $500.000 líquidos.»', siDetalle: 'Con retención de 15,25 % (2026). En 2027 (16 %): $595.238 brutos.', fuente: 'Retención de 2da Categoría · Ley 21.133'},
      {tipo: 'asisi', etiquetaTop: '2 DE 3', titulo: 'Cómo calcular el *IVA* de una venta.', no: 'Multiplicar el total cobrado por 19 %.', noDetalle: 'Sobre $119.000 da $22.610 (error de cálculo).', si: 'Dividir el total por *1,19* para sacar el neto.', siDetalle: '$119.000 ÷ 1,19 = $100.000 neto → IVA 19 % = $19.000.', fuente: 'D.L. N° 825 (tasa general 19 %)'},
      {tipo: 'asisi', etiquetaTop: '3 DE 3', titulo: 'Cómo usar la *cuenta bancaria* de la empresa.', no: 'Pagar el supermercado personal desde la cuenta de la pyme.', noDetalle: 'Mezcla gastos y contamina tu contabilidad.', si: 'Cuenta exclusiva para *Comercial Cachapoal Ltda.* y retiros registrados.', siDetalle: 'Cada movimiento tiene respaldo y propósito del giro.', fuente: 'Art. 31 LIR'},
      {tipo: 'cita', fondo: 'oscuro', etiquetaTop: 'REGLA DE ORO', texto: 'Separar tu plata de la *plata del negocio* es el primer paso del orden.', autor: 'Creando Gestión'},
      {tipo: 'cierre', leccion: 'Pequeños hábitos mantienen tu *caja sana*.'},
    ],
  },
  {
    id: '5-tips',
    nombre: '6. 5 tips',
    desc: 'portada → tip × 5 → cierre',
    slug: '5-tips-orden-y-caja-pyme',
    titulo: '5 tips de orden y caja para pymes',
    categoria: '5 TIPS PYME',
    cuenta: '@creandogestion_contabilidad',
    pie: '5 hábitos concretos para llegar tranquilo al F29 y al cierre del año en tu negocio.\n\nFuentes: D.L. N° 825 · Art. 31 LIR.\n\n¿Dudas con tu caso? Escríbenos.\n\n#TipsPyme #FlujoDeCaja #ContabilidadChile #PymesChile #CreandoGestion',
    laminas: [
      {tipo: 'portada', etiquetaTop: '5 TIPS DE ORDEN', dato: 'CAJA PYME', titulo: '5 hábitos para que el *F29 no te sorprenda*.', bajada: 'Un consejo concreto por lámina para aplicar desde este mes.'},
      {tipo: 'tip', etiquetaTop: 'TIP 1 DE 5', n: 1, titulo: 'Separa la plata del *IVA* el mismo día.', texto: 'Del total que cobras, el 19 % no es tuyo: total ÷ 1,19 = neto.', fuente: 'D.L. N° 825'},
      {tipo: 'tip', etiquetaTop: 'TIP 2 DE 5', n: 2, titulo: 'Una cuenta *solo* para tu empresa.', texto: 'Evita mezclar compras personales con la cuenta de Comercial Cachapoal Ltda.', fuente: 'Art. 31 LIR'},
      {tipo: 'tip', etiquetaTop: 'TIP 3 DE 5', n: 3, titulo: 'Revisa tu *Registro de Compras* antes de declarar el F29.', texto: 'Confirma que las facturas estén correctamente aceptadas y vinculadas al giro.', fuente: 'SII · RCV'},
      {tipo: 'tip', etiquetaTop: 'TIP 4 DE 5', n: 4, titulo: 'Guarda *comprobantes* junto a cada factura.', texto: 'Factura + comprobante de transferencia acreditan el gasto y su pago efectivo.', fuente: 'Art. 14 D N° 3 LIR'},
      {tipo: 'tip', etiquetaTop: 'TIP 5 DE 5', n: 5, titulo: 'Fíjate un *sueldo* o retiro mensual ordenado.', texto: 'Sacar plata sin registro te impide saber si el negocio realmente gana.', fuente: 'Gestión financiera pyme'},
      {tipo: 'cierre', leccion: 'La *constancia mensual* vale más que correr en abril.'},
    ],
  },
  {
    id: 'el-dato-que-cambia',
    nombre: '7. El dato que cambia',
    desc: 'portada → dato → comparativa → tabla → checklist → cierre',
    slug: 'el-dato-que-cambia-honorarios-2027',
    titulo: 'Cambio en la retención de honorarios 2027',
    categoria: 'CAMBIO NORMATIVO',
    cuenta: '@creandogestion_contabilidad',
    pie: 'Desde el 1 de enero de 2027 sube la tasa de retención de boletas de honorarios a 16 % (y llega a 17 % en 2028).\n\nFuente: Ley N° 21.133, art. 5° transitorio.\n\n¿Dudas con tu caso? Escríbenos.\n\n#Retencion2027 #BoletaDeHonorarios #Ley21133 #SII #CreandoGestion',
    laminas: [
      {tipo: 'portada', etiquetaTop: 'CAMBIO NORMATIVO', dato: '01-01-2027', titulo: 'El cambio en *boletas de honorarios* que parte en enero.', bajada: 'Cuánto sube la retención, cómo impacta tu líquido y qué ajustar antes.'},
      {tipo: 'dato', etiquetaTop: 'EL DATO', antes: 'Desde el 1 de enero de 2027, la retención de honorarios sube a', numero: '16 %', unidad: 'en cada boleta de *honorarios*', texto: 'En una boleta de $1.000.000 recibes *$840.000* líquidos (en 2026: $847.500).', fuente: 'Ley 21.133, art. 5° transitorio'},
      {tipo: 'comparativa', etiquetaTop: 'ANTES VS. DESPUÉS', titulo: 'Misma boleta bruta de *$1.000.000*.', a: {etiqueta: 'Año 2026 (15,25 %)', valor: '$847.500', detalle: 'Te retienen *$152.500* por boleta.'}, b: {etiqueta: 'Año 2027 (16,00 %)', valor: '$840.000', detalle: 'Te retienen *$160.000* por boleta.'}, resumen: 'Diferencia: <strong>$7.500 menos líquidos</strong> por cada millón bruto.'},
      {tipo: 'tabla', etiquetaTop: 'ESCALA GRADUAL', titulo: 'Cómo evoluciona la *retención*.', columnas: ['Año', 'Tasa', 'Líquido por $1.000.000'], filas: [['2026', '15,25 %', '$847.500'], ['2027', '16,00 %', '$840.000'], ['2028', '17,00 %', '$830.000']], nota: 'Fuente: Ley N° 21.133, art. 5° transitorio'},
      {tipo: 'checklist', etiquetaTop: 'QUÉ HACER', titulo: '3 ajustes antes de *enero 2027*.', items: [{titulo: 'Actualiza tus cotizaciones', detalle: 'Si pactas montos líquidos, divide por 0,84.'}, {titulo: 'Avisa a tus clientes fijos', detalle: 'Aclara si el valor pactado es bruto o líquido.'}, {titulo: 'Revisa tus boletas recurrentes', detalle: 'Desde el 1 de enero el SII aplica 16 % automáticamente.'}]},
      {tipo: 'cierre', leccion: 'Anticipar el cambio protege tu *ingreso líquido*.'},
    ],
  },
  {
    id: 'preguntas-frecuentes',
    nombre: '8. Preguntas frecuentes',
    desc: 'portada → pregunta × 4 → cierre',
    slug: 'preguntas-frecuentes-sii-pyme',
    titulo: '4 preguntas frecuentes del SII',
    categoria: 'PREGUNTAS FRECUENTES',
    cuenta: '@creandogestion_contabilidad',
    pie: '4 dudas reales que se repiten cada mes sobre el SII, F29, Clave Tributaria y honorarios.\n\nFuentes: SII · D.L. N° 825 · Ley N° 21.133.\n\n¿Dudas con tu caso? Escríbenos.\n\n#PreguntasFrecuentes #SII #PymesChile #ContabilidadChile #CreandoGestion',
    laminas: [
      {tipo: 'portada', etiquetaTop: 'PREGUNTAS FRECUENTES', dato: '4 DUDAS · SII', titulo: '4 preguntas frecuentes sobre el *SII* en 1 minuto.', bajada: 'Respuestas directas a las dudas que más se repiten en pymes e independientes.'},
      {tipo: 'pregunta', etiquetaTop: 'PREGUNTA 1 DE 4', pregunta: 'Cuánto dura el código provisorio del SII?', respuesta: '*48 horas.* Si vence, tienes que pedir uno nuevo. Crea tu Clave Tributaria el mismo día que lo recibes.', fuente: 'SII · Clave Tributaria'},
      {tipo: 'pregunta', etiquetaTop: 'PREGUNTA 2 DE 4', pregunta: 'Si no tuve ventas este mes, debo presentar el F29?', respuesta: '*Sí, siempre.* Mientras tu empresa exista se declara F29 sin movimiento cada mes.', fuente: 'Art. 65 inc. 2 DL 825'},
      {tipo: 'pregunta', etiquetaTop: 'PREGUNTA 3 DE 4', pregunta: 'Puedo usar el IVA de cualquier compra con factura?', respuesta: '*Solo si la compra se relaciona con tu giro.* Las compras personales no dan derecho a crédito fiscal.', fuente: 'Art. 23 DL 825'},
      {tipo: 'pregunta', etiquetaTop: 'PREGUNTA 4 DE 4', pregunta: 'Cuál es la retención de honorarios en 2027?', respuesta: '*16 %* desde el 1 de enero de 2027. Para cobrar líquido exacto, divide el líquido por *0,84*.', fuente: 'Ley 21.133, art. 5° transitorio'},
      {tipo: 'cierre', leccion: 'Resolver las dudas a tiempo te da *tranquilidad*.'},
    ],
  },
  {
    id: 'semaforo',
    nombre: '9. Semáforo',
    desc: 'portada → semáforo → alerta → cierre',
    slug: 'semaforo-gastos-pyme-sii',
    titulo: 'Semáforo de gastos frente al SII',
    categoria: 'SEMÁFORO · GASTOS',
    cuenta: '@creandogestion_contabilidad',
    pie: 'Qué gastos acepta el SII, cuáles requieren cuidado adicional y cuáles se rechazan en una pyme (ejemplo: Comercial Cachapoal Ltda.).\n\nFuente: Arts. 21 y 31 de la Ley sobre Impuesto a la Renta.\n\n¿Dudas con tu caso? Escríbenos.\n\n#GastosRechazados #SII #PymesChile #ContabilidadChile #CreandoGestion',
    laminas: [
      {tipo: 'portada', etiquetaTop: 'SEMÁFORO · SII', dato: 'ARTS. 21 Y 31 LIR', titulo: 'Gastos de tu pyme: *¿qué acepta el SII?*', bajada: 'Verde, amarillo y rojo para distinguir gastos aceptados de gastos rechazados.'},
      {tipo: 'semaforo', etiquetaTop: 'EL SEMÁFORO', titulo: 'Clasificación frente al *SII*.', items: [{luz: 'verde', titulo: 'Aceptado (Verde)', detalle: 'Insumos del giro, arriendo de local y sueldos con contrato y respaldo.'}, {luz: 'amarillo', titulo: 'Con cuidado (Amarillo)', detalle: 'Atenciones a clientes o actividades de equipo: exige respaldo, razonabilidad y vínculo al giro.'}, {luz: 'rojo', titulo: 'Rechazado (Rojo)', detalle: 'Compras personales o familiares pagadas con factura de Comercial Cachapoal Ltda.'}], nota: 'Fuente: Art. 31 Ley sobre Impuesto a la Renta'},
      {tipo: 'alerta', etiquetaTop: 'CONSECUENCIA', titulo: 'Por qué importa el *artículo 21*.', destacado: 'Un gasto rechazado sale mucho más caro que pagarlo personal.', texto: 'No rebaja tu impuesto. Si benefició al dueño o socio, se suma a su impuesto personal con un recargo del *10 %*; si no, paga un impuesto único del *40 %* (art. 21 LIR).', nota: 'Fuente: Art. 21 Ley sobre Impuesto a la Renta'},
      {tipo: 'cierre', leccion: 'Pide factura *solo* para gastos reales de tu negocio.'},
    ],
  },
  {
    id: 'glosario',
    nombre: '10. Glosario',
    desc: 'portada → definicion × 3 → cierre',
    slug: 'glosario-contable-en-1-minuto',
    titulo: 'Glosario contable en 1 minuto',
    categoria: 'GLOSARIO EN 1 MINUTO',
    cuenta: '@creandogestion_contabilidad',
    pie: '3 conceptos que escuchas todos los meses en tu pyme explicados en lenguaje claro: Remanente, PPM y RLI.\n\nFuentes: D.L. N° 825 · Art. 84 y Ley sobre Impuesto a la Renta.\n\n¿Dudas con tu caso? Escríbenos.\n\n#GlosarioContable #PymesChile #ContabilidadChile #SII #CreandoGestion',
    laminas: [
      {tipo: 'portada', etiquetaTop: 'GLOSARIO EN 1 MINUTO', dato: '3 CONCEPTOS', titulo: '3 palabras contables explicadas *en simple*.', bajada: 'Remanente, PPM y RLI: qué significan y cómo afectan a tu negocio.'},
      {tipo: 'definicion', etiquetaTop: '1 DE 3', palabra: 'Remanente', categoria: 'IVA · Formulario 29', texto: 'Es el crédito fiscal que *sobra* cuando el IVA de tus compras supera al IVA de tus ventas del mes.', ejemplo: 'Se arrastra al mes siguiente (código 77 del F29), reajustado por UTM.', fuente: 'Art. 27 DL 825'},
      {tipo: 'definicion', etiquetaTop: '2 DE 3', palabra: 'PPM', categoria: 'Pago Provisional Mensual · F29', texto: 'Es un *abono mensual* a cuenta del Impuesto a la Renta que pagarás en abril.', ejemplo: 'Se calcula como un porcentaje de tus ingresos brutos del mes y se declara en el F29.', fuente: 'Art. 84 LIR'},
      {tipo: 'definicion', etiquetaTop: '3 DE 3', palabra: 'RLI', categoria: 'Renta Líquida Imponible · F22', texto: 'Es la *base tributaria* sobre la cual se calcula el Impuesto de Primera Categoría de tu empresa.', ejemplo: 'No siempre coincide con la plata en el banco: se ajusta según las reglas de la LIR.'},
      {tipo: 'cierre', leccion: 'Entender las siglas te ayuda a *decidir mejor*.'},
    ],
  },
  // ===== Recetas clásicas KANVA (Quiz, Cálculo, Caso) =====
  {
    id: 'kanva-quiz',
    nombre: 'Quiz (KANVA)',
    desc: 'portada → quiz → quizrespuesta → cierre',
    slug: 'quiz-f29-sin-movimiento',
    titulo: 'Quiz: ¿presentas el F29 si no vendiste?',
    categoria: 'QUIZ TRIBUTARIO',
    cuenta: '@creandogestion_contabilidad',
    pie: 'Pon a prueba lo que sabes sobre el Formulario 29 en Chile: aunque tu empresa no haya tenido ventas en el mes, la obligación sigue vigente.\n\nFuente: Art. 65 D.L. N° 825.\n\n¿Dudas con tu caso? Escríbenos.\n\n#QuizTributario #Formulario29 #SII #PymesChile #CreandoGestion',
    laminas: [
      {tipo: 'portada', fondo: 'oscuro', insignia: 'dato', icono: 'circle-question', titulo: 'Quiz rápido: ¿cuánto sabes del *F29*?', bajada: 'Responde antes de deslizar a la solución.', variante: 'geometrico'},
      {tipo: 'quiz', pregunta: 'Si no vendiste nada este mes, ¿presentas el F29?', opciones: ['No, solo si vendo', 'Sí, sin movimiento', 'Solo en abril'], variante: 'degradado'},
      {tipo: 'quizrespuesta', pregunta: 'Si no vendiste nada este mes, ¿presentas el F29?', opciones: ['No, solo si vendo', 'Sí, sin movimiento', 'Solo en abril'], correcta: 1, explicacion: 'Mientras la empresa exista, el F29 se presenta *cada mes*.', fuente: 'Art. 65 DL 825'},
      {tipo: 'cierre', leccion: 'Conocer las reglas te evita *multas innecesarias*.'},
    ],
  },
  {
    id: 'kanva-calculo',
    nombre: 'Cálculo (KANVA)',
    desc: 'portada → iconos → calculo → medidor → cierre',
    slug: 'calculo-tu-venta-por-dentro',
    titulo: 'Tu venta, por dentro (IVA 19 %)',
    categoria: 'CÁLCULO CONTABLE',
    cuenta: '@creandogestion_contabilidad',
    pie: 'Así se separa el neto y el IVA de una venta de $1.190.000, y qué documentos necesita tu contador para llevar tu cierre mensual en orden.\n\nFuente: D.L. N° 825 (IVA 19 %).\n\n¿Dudas con tu caso? Escríbenos.\n\n#IVA #CalculoContable #PymesChile #ContabilidadChile #CreandoGestion',
    laminas: [
      {tipo: 'portada', fondo: 'oscuro', insignia: 'propyme', icono: 'calculator', titulo: 'Tu venta, *por dentro*.', bajada: 'Cuánto es realmente tuyo y cuánto es IVA en una venta de $1.190.000.', variante: 'geometrico'},
      {tipo: 'iconos', insignia: 'dato', titulo: 'Lo que le entregas a tu *contador*', items: [{icono: 'file-invoice', texto: 'Facturas'}, {icono: 'receipt', texto: 'Boletas'}, {icono: 'building-columns', texto: 'Cartolas'}, {icono: 'users', texto: 'Sueldos'}], variante: 'banda'},
      {tipo: 'calculo', insignia: 'propyme', titulo: 'Tu venta, *por dentro*', items: [['', 'Total cobrado', '$1.190.000'], ['÷', '1,19', ''], ['−', 'IVA 19 %', '$190.000']], total: ['Neto (es tuyo)', '$1.000.000'], fuente: 'DL 825', marca: '19'},
      {tipo: 'medidor', insignia: 'alerta', titulo: 'Tu riesgo si mezclas *tu plata* con la de la empresa', valor: 80, nivel: 'NIVEL ALTO', texto: 'Gastos personales pagados por la empresa son gasto rechazado.', variante: 'marco'},
      {tipo: 'cierre', leccion: 'Separar el IVA desde el día 1 cuida tu *caja*.'},
    ],
  },
  {
    id: 'kanva-caso',
    nombre: 'Caso (KANVA)',
    desc: 'portada → linea → caso → cierre',
    slug: 'caso-ordenar-tu-ano-tributario',
    titulo: 'Caso: Comercial Cachapoal Ltda.',
    categoria: 'CASO PYME',
    cuenta: '@creandogestion_contabilidad',
    pie: 'Los 3 hitos clave de tu año tributario y el caso ficticio de Comercial Cachapoal Ltda. al iniciar actividades y ordenarse a tiempo.\n\nFuente: Res. Ex. SII N° 135 de 2026.\n\n¿Dudas con tu caso? Escríbenos.\n\n#CasoPyme #InicioDeActividades #OperacionRenta #SII #CreandoGestion',
    laminas: [
      {tipo: 'portada', fondo: 'oscuro', insignia: 'alerta', icono: 'file-invoice-dollar', titulo: '¿Vendiste sin *iniciar actividades*?', bajada: 'Cómo ordenarte sin miedo con el ejemplo de Comercial Cachapoal Ltda.', variante: 'geometrico'},
      {tipo: 'linea', insignia: 'plazo', titulo: 'Tu año tributario', items: [['31 dic', 'Cierre del año comercial'], ['29 mar', 'DJ 1887 y 1879'], ['abril', 'Declaración de Renta (F22)']], fuente: 'Res. Ex. SII 135/2026', variante: 'lateral'},
      {tipo: 'caso', titulo: 'Caso: Comercial Cachapoal Ltda. (ficticio)', etapas: [{etapa: 'Situación', texto: 'Vendía por redes sin boletas.'}, {etapa: 'Problema', texto: 'El SII detectó los depósitos.'}, {etapa: 'Solución', texto: 'Inició actividades y regularizó con su contador.'}]},
      {tipo: 'cierre', leccion: 'Ordenarte a tiempo te da *tranquilidad*.'},
    ],
  },
  // ===== Familia «Editorial tipográfica» (recetas 11 a 15) =====
  {
    id: 'titular-tipografico',
    estilo: 'tipografico',
    nombre: '11. Titular tipográfico',
    desc: 'titular → numerada × 3 → frase → cierre',
    slug: 'titular-tipografico-caja-pyme',
    titulo: '3 hábitos para cuidar la caja de tu pyme',
    serie: 'Serie · Pyme al día',
    categoria: 'PYME AL DÍA',
    cuenta: '@creandogestion_contabilidad',
    pie: '3 hábitos concretos para ordenar la caja de tu empresa mes a mes (ejemplo: Comercial Cachapoal Ltda.).\n\nFuentes: D.L. N° 825 · Art. 31 LIR.\n\n¿Dudas con tu caso? Escríbenos.\n\n#PymeAlDia #FlujoDeCaja #ContabilidadChile #PymesChile #CreandoGestion',
    laminas: [
      {tipo: 'titular', kicker: 'Orden mensual', titulo: 'El error que *vacía* la caja de tu pyme', bajada: '3 hábitos simples para saber cuánto gana de verdad tu negocio.'},
      {tipo: 'numerada', n: 1, titulo: 'Separa tu plata de la *empresa*', texto: 'Una cuenta para Comercial Cachapoal Ltda. y otra para ti. Así ves el resultado real sin ruido.'},
      {tipo: 'numerada', n: 2, fondo: 'marino', titulo: 'Aparta el *IVA* el mismo día', texto: 'El 19 % que cobras en tus ventas no es ganancia: es débito fiscal para el F29.', fuente: 'D.L. N° 825'},
      {tipo: 'numerada', n: 3, titulo: 'Revisa tus *compras* antes del F29', texto: 'Confirma que las facturas estén vinculadas al giro y respaldadas antes de declarar.', fuente: 'Art. 23 D.L. 825'},
      {tipo: 'frase', texto: 'Lo que no se *anota*, no se puede ordenar.', firma: 'Creando Gestión'},
      {tipo: 'cierre', fondo: 'marino', leccion: 'Ordenar tus números es *cuidar tu negocio*.', promesa: '¿Dudas con tu caso? Escríbenos.'},
    ],
  },
  {
    id: 'antes-de-contratar',
    estilo: 'tipografico',
    nombre: '12. Antes de contratar',
    desc: 'titular → indice → numerada × 5 → antesdespues → frase → cierre',
    slug: 'antes-de-contratar-un-contador',
    titulo: 'Antes de contratar un contador, pregúntale esto',
    serie: 'Serie · Contratar bien',
    categoria: 'CONTRATAR BIEN',
    cuenta: '@creandogestion_contabilidad',
    pie: 'Contratar un contador es una de las decisiones más importantes de tu pyme. Antes de firmar, haz estas 5 preguntas:\n\n1. ¿Me vas a explicar lo que declaras?\n2. ¿Cada cuánto revisamos mis números?\n3. ¿Qué te tengo que entregar y cuándo?\n4. ¿Qué incluye el servicio y qué se cobra aparte?\n5. ¿Qué pasa si me llega una notificación del SII?\n\nLas respuestas te dicen mucho más que el precio.\n\n¿Dudas con tu caso? Escríbenos.\n\n#EmprendedoresChile #Pyme #Contador #Contabilidad #CreandoGestion',
    laminas: [
      {tipo: 'titular', kicker: 'Para emprendedores', titulo: 'Antes de contratar un *contador*, pregúntale esto', tam: 150, bajada: '5 preguntas que te ahorran malos ratos (y sorpresas en abril).'},
      {tipo: 'indice', kicker: 'En este carrusel', titulo: 'Las 5 *preguntas*', items: ['¿Me vas a explicar lo que declaras?', '¿Cada cuánto revisamos mis números?', '¿Qué te entrego y cuándo?', '¿Qué incluye y qué se cobra aparte?', '¿Qué pasa si me notifica el SII?']},
      {tipo: 'numerada', n: 1, titulo: '¿Me vas a *explicar* lo que declaras?', texto: 'Las declaraciones van a tu nombre. Necesitas entender, en simple, qué se declaró y por qué.'},
      {tipo: 'numerada', n: 2, fondo: 'marino', titulo: '¿Cada cuánto revisamos mis *números*?', texto: 'Una conversación breve al mes o al trimestre evita sorpresas cuando llega la Operación Renta.'},
      {tipo: 'numerada', n: 3, titulo: '¿Qué te *entrego* y cuándo?', texto: 'Facturas, boletas, cartolas, sueldos: acuerden la lista y un día fijo del mes. El orden parte por ahí.'},
      {tipo: 'numerada', n: 4, fondo: 'marino', titulo: '¿Qué incluye y qué se cobra *aparte*?', texto: 'Remuneraciones, Operación Renta, trámites en el SII… Pide el detalle por escrito antes de partir.'},
      {tipo: 'numerada', n: 5, titulo: '¿Qué pasa si me *notifica* el SII?', texto: 'Pregunta cómo te avisa, quién responde y en qué plazo. Ahí se nota el acompañamiento.'},
      {tipo: 'antesdespues', antes: {titulo: 'Contabilidad *a ciegas*', items: ['Boletas en una bolsa', 'Te enteras del impuesto el día que vence', 'No sabes si el mes dejó plata']}, despues: {titulo: 'Contabilidad *acompañada*', items: ['Documentos ordenados cada mes', 'Sabes cuánto pagarás antes del plazo', 'Un resumen simple de tus números']}},
      {tipo: 'frase', texto: 'Un buen contador no solo declara: *te explica*.', firma: 'Creando Gestión'},
      {tipo: 'cierre', fondo: 'marino', leccion: 'Antes de firmar, *pregunta*.', promesa: '¿Dudas con tu caso? Escríbenos.'},
    ],
  },
  {
    id: 'como-trabajamos',
    estilo: 'tipografico',
    nombre: '13. Cómo trabajamos',
    desc: 'titular → lista (4 pasos) → antesdespues → frase → cierre',
    slug: 'como-trabajamos-creando-gestion',
    titulo: 'Cómo ordenamos tu pyme mes a mes',
    serie: 'Serie · Nuestro método',
    categoria: 'NUESTRO MÉTODO',
    cuenta: '@creandogestion_contabilidad',
    pie: 'Así trabajamos la contabilidad mensual en Creando Gestión: orden simple, revisión previa al F29 y comunicación clara.\n\n¿Dudas con tu caso? Escríbenos.\n\n#ContabilidadPyme #GestionMensual #PymesChile #CreandoGestion',
    laminas: [
      {tipo: 'titular', kicker: 'Nuestro método', titulo: 'Cómo ordenamos tu *pyme* en 4 pasos', bajada: 'Un proceso claro cada mes para que tus números trabajen a tu favor.'},
      {tipo: 'lista', kicker: 'Paso a paso', titulo: 'Tu mes contable *en orden*', items: [{t: 'Diagnóstico inicial', d: 'Revisamos tu régimen, situación SII y respaldos.'}, {t: 'Orden mensual', d: 'Conciliamos cartolas, compras, ventas y remuneraciones.'}, {t: 'Revisión antes del F29', d: 'Te avisamos el monto estimado antes del vencimiento.'}, {t: 'Acompañamiento continuo', d: 'Respondemos tus dudas tributarias y laborales en simple.'}]},
      {tipo: 'antesdespues', antes: {titulo: 'Sin *método*', items: ['Papeles perdidos a fin de mes', 'Sorpresas con el IVA el día 20', 'Estrés cada Operación Renta']}, despues: {titulo: 'Con *Creando Gestión*', items: ['Carpeta ordenada cada mes', 'Impuestos claros antes del plazo', 'Cierre anual preparado con tiempo']}},
      {tipo: 'frase', texto: 'Tu contabilidad no es un trámite: es tu *tablero de control*.', firma: 'Creando Gestión'},
      {tipo: 'cierre', fondo: 'marino', leccion: 'Trabajar con *método* te devuelve tranquilidad.', promesa: '¿Dudas con tu caso? Escríbenos.'},
    ],
  },
  {
    id: 'versus-pyme',
    estilo: 'tipografico',
    nombre: '14. Versus',
    desc: 'titular → versus × 2 → frase → cierre',
    slug: 'versus-decisiones-pyme',
    titulo: 'Comparativas clave para dueños de pyme',
    serie: 'Serie · Versus pyme',
    categoria: 'VERSUS PYME',
    cuenta: '@creandogestion_contabilidad',
    pie: 'Dos comparativas clave que todo dueño de pyme debe tener claras al organizar su empresa y su contabilidad.\n\nFuentes: LIR art. 14 D N° 3 · D.L. N° 825.\n\n¿Dudas con tu caso? Escríbenos.\n\n#VersusPyme #ContabilidadChile #PymesChile #SII #CreandoGestion',
    laminas: [
      {tipo: 'titular', kicker: 'Comparativa directa', titulo: 'Dos formas de llevar tu *contabilidad*', bajada: 'Lo que cambia cuando pasas de solo cumplir a decidir con números.'},
      {tipo: 'versus', titulo: 'Versus', izq: {etiqueta: 'Solo declara', titulo: 'Contador *a distancia*', items: ['Te pide papeles', 'Declara y listo', 'Lo ves en abril']}, der: {etiqueta: 'Te acompaña', titulo: 'Contador *cercano*', items: ['Te explica tus números', 'Te avisa antes del plazo', 'Responde tus dudas']}},
      {tipo: 'versus', titulo: 'Versus', izq: {etiqueta: 'Gasto personal', titulo: 'Sin vínculo *al giro*', items: ['No da crédito IVA', 'Gasto rechazado', 'Riesgo art. 21 LIR']}, der: {etiqueta: 'Gasto del giro', titulo: 'Acreditado *y necesario*', items: ['Respaldo con factura', 'Pagado por la empresa', 'Rebaja base imponible']}},
      {tipo: 'frase', texto: 'Elegir bien hoy evita *corregir caro* mañana.', firma: 'Creando Gestión'},
      {tipo: 'cierre', fondo: 'marino', leccion: 'Compara con *criterio* antes de decidir.', promesa: '¿Dudas con tu caso? Escríbenos.'},
    ],
  },
  {
    id: 'la-cifra',
    estilo: 'tipografico',
    nombre: '15. La cifra',
    desc: 'cifra → numerada × 2 → lista → cierre',
    slug: 'la-cifra-retencion-honorarios-2027',
    titulo: '16 %: nueva retención de honorarios 2027',
    serie: 'Serie · La cifra clave',
    categoria: 'LA CIFRA CLAVE',
    cuenta: '@creandogestion_contabilidad',
    pie: 'Desde el 1 de enero de 2027 sube la retención de boletas de honorarios a 16 % (y llega a 17 % en 2028).\n\nFuente: Ley N° 21.133, art. 5° transitorio.\n\n¿Dudas con tu caso? Escríbenos.\n\n#Retencion2027 #BoletaDeHonorarios #Ley21133 #SII #CreandoGestion',
    laminas: [
      {tipo: 'cifra', antes: 'Desde el 1 de enero de 2027', numero: '16 %', unidad: 'Retención en *boletas de honorarios*', texto: 'En una boleta bruta de $1.000.000 recibes $840.000 líquidos (en 2026: $847.500).', fuente: 'Ley 21.133, art. 5° transitorio'},
      {tipo: 'numerada', n: 1, titulo: 'Quién *retiene* ese 16 %', texto: 'Cuando emites boleta a una empresa como Comercial Cachapoal Ltda., ella retiene el 16 % y lo declara en su F29.'},
      {tipo: 'numerada', n: 2, fondo: 'marino', titulo: 'Cómo cobrar *líquido exacto*', texto: 'Divide el monto líquido que quieres recibir por 0,84. Ejemplo: $500.000 ÷ 0,84 = $595.238 brutos.', fuente: 'Ley 21.133'},
      {tipo: 'lista', kicker: 'Escala gradual', titulo: 'Así evoluciona la *tasa*', items: [{t: 'Año 2026: 15,25 %', d: '$847.500 líquidos por cada $1.000.000 bruto.'}, {t: 'Año 2027: 16,00 %', d: '$840.000 líquidos por cada $1.000.000 bruto.'}, {t: 'Año 2028: 17,00 %', d: '$830.000 líquidos por cada $1.000.000 bruto.'}]},
      {tipo: 'cierre', fondo: 'marino', leccion: 'Actualiza tus *cotizaciones* antes de enero.', promesa: '¿Dudas con tu caso? Escríbenos.'},
    ],
  },
];

// ---------- Motor de vista previa y editor del Carrusel Editorial (100% fiel a carrusel-editorial.mjs) ----------
var carrEdActivo = false;
var carrEdData = null;
var carrEdSel = 0;
var carrEdTab = 'lamina'; // 'lamina' | 'pie'
var carrEdIniciado = false;

function carrEdEsc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function carrEdEm(s, color) {
  return carrEdEsc(s).replace(/\*([^*]+)\*/g, '<span style="color:' + (color || '#d9480f') + '">$1</span>');
}

var CARR_ED_CSS = [
  '*{box-sizing:border-box;margin:0;padding:0;}',
  'html,body{width:1080px;height:1350px;overflow:hidden;font-family:"Plus Jakarta Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased;}',
  '.slide{width:1080px;height:1350px;position:relative;display:flex;flex-direction:column;background:radial-gradient(circle at 85% 15%,#fff9e8 0%,#fef0c7 55%,#fde6ad 100%);color:#131f36;padding:58px 66px 52px;}',
  '.slide.dark{background:radial-gradient(circle at 85% 15%,#1d2d4e 0%,#131f36 60%,#0b1324 100%);color:#ffffff;}',
  '.dots{position:absolute;inset:0;pointer-events:none;opacity:0.22;background-image:radial-gradient(#1E2A44 1.5px,transparent 1.5px);background-size:32px 32px;}',
  '.slide.dark .dots{opacity:0.14;background-image:radial-gradient(#F8B028 1.5px,transparent 1.5px);}',
  '.top{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;margin-bottom:36px;}',
  '.pill{display:inline-flex;align-items:center;gap:10px;background:rgba(30,42,68,0.08);color:#1E2A44;font-weight:800;font-size:20px;letter-spacing:1.4px;text-transform:uppercase;padding:10px 22px;border-radius:999px;border:1.5px solid rgba(30,42,68,0.14);}',
  '.slide.dark .pill{background:rgba(248,176,40,0.16);color:#F8B028;border-color:rgba(248,176,40,0.35);}',
  '.prog{display:flex;align-items:center;gap:14px;font-weight:800;font-size:20px;color:#475569;}',
  '.slide.dark .prog{color:#cbd5e1;}',
  '.prog-bar{width:130px;height:8px;border-radius:99px;background:rgba(30,42,68,0.14);overflow:hidden;}',
  '.slide.dark .prog-bar{background:rgba(255,255,255,0.16);}',
  '.prog-fill{height:100%;background:#d9480f;border-radius:99px;}',
  '.slide.dark .prog-fill{background:#F8B028;}',
  '.body{position:relative;z-index:2;flex:1;display:flex;flex-direction:column;justify-content:center;}',
  '.foot{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;padding-top:26px;margin-top:24px;border-top:2px solid rgba(30,42,68,0.1);font-size:22px;font-weight:700;color:#334155;}',
  '.slide.dark .foot{border-top-color:rgba(255,255,255,0.14);color:#cbd5e1;}',
  '.cuenta{display:flex;align-items:center;gap:10px;}',
  '.cue{display:inline-flex;align-items:center;gap:8px;color:#d9480f;font-weight:800;}',
  '.slide.dark .cue{color:#F8B028;}',
  '.h1{font-size:64px;font-weight:900;line-height:1.08;letter-spacing:-1.4px;}',
  '.h2{font-size:50px;font-weight:900;line-height:1.12;letter-spacing:-1px;margin-bottom:24px;}',
  '.lead{font-size:29px;font-weight:600;line-height:1.38;color:#334155;}',
  '.slide.dark .lead{color:#cbd5e1;}',
  '.card{background:#ffffff;border-radius:30px;padding:34px 38px;border:2px solid rgba(30,42,68,0.1);box-shadow:0 20px 48px rgba(30,42,68,0.1);}',
  '.badge-num{display:inline-block;background:#F8B028;color:#131f36;font-weight:900;font-size:46px;padding:14px 30px;border-radius:22px;letter-spacing:-0.5px;margin-bottom:28px;box-shadow:0 12px 30px rgba(248,176,40,0.32);}',
  '.nota-pie{margin-top:22px;font-size:22px;font-weight:600;color:#475569;line-height:1.35;}',
  '.slide.dark .nota-pie{color:#cbd5e1;}',
  '.comp-grid{display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-top:10px;}',
  '.comp-col{background:#ffffff;border-radius:28px;padding:34px 30px;border:2.5px solid rgba(30,42,68,0.1);box-shadow:0 16px 38px rgba(30,42,68,0.08);display:flex;flex-direction:column;justify-content:space-between;}',
  '.comp-col.dest{border-color:#d9480f;background:#fff9f5;box-shadow:0 20px 44px rgba(217,72,15,0.14);}',
  '.comp-tag{display:inline-block;align-self:flex-start;font-size:20px;font-weight:800;letter-spacing:1px;text-transform:uppercase;padding:8px 18px;border-radius:999px;background:#e2e8f0;color:#1E2A44;margin-bottom:20px;}',
  '.comp-col.dest .comp-tag{background:#d9480f;color:#ffffff;}',
  '.comp-val{font-size:62px;font-weight:900;letter-spacing:-1.5px;color:#131f36;margin:10px 0 14px;font-variant-numeric:tabular-nums;}',
  '.comp-col.dest .comp-val{color:#d9480f;}',
  '.comp-sub{font-size:25px;font-weight:600;color:#475569;line-height:1.35;}',
  '.comp-diff{margin-top:26px;background:#1E2A44;color:#ffffff;border-radius:24px;padding:24px 32px;font-size:27px;font-weight:700;line-height:1.32;display:flex;align-items:center;gap:18px;}',
  '.comp-diff strong{color:#F8B028;font-weight:900;}',
  '.eq-box{background:#131f36;color:#ffffff;border-radius:30px;padding:40px 42px;text-align:center;box-shadow:0 22px 50px rgba(19,31,54,0.24);margin-bottom:26px;}',
  '.eq-label{font-size:21px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase;color:#F8B028;margin-bottom:16px;}',
  '.eq-main{font-size:56px;font-weight:900;letter-spacing:-1px;font-variant-numeric:tabular-nums;line-height:1.15;}',
  '.eq-res{font-size:32px;font-weight:700;color:#cbd5e1;margin-top:16px;}',
  'table.tb{width:100%;border-collapse:separate;border-spacing:0;background:#ffffff;border-radius:26px;overflow:hidden;border:2px solid rgba(30,42,68,0.12);box-shadow:0 18px 42px rgba(30,42,68,0.09);}',
  'table.tb th{background:#1E2A44;color:#ffffff;font-size:22px;font-weight:800;text-transform:uppercase;letter-spacing:0.8px;padding:22px 24px;text-align:left;}',
  'table.tb th.num,table.tb td.num{text-align:right;font-variant-numeric:tabular-nums;}',
  'table.tb td{font-size:27px;font-weight:700;padding:22px 24px;border-bottom:1.5px solid #e2e8f0;color:#1e293b;}',
  'table.tb tr:last-child td{border-bottom:none;}',
  'table.tb tr:nth-child(even) td{background:#f8fafc;}',
  'table.tb td.hi{color:#d9480f;font-weight:900;}',
  '.list{display:flex;flex-direction:column;gap:18px;}',
  '.item{display:flex;align-items:flex-start;gap:22px;background:#ffffff;border-radius:24px;padding:24px 28px;border:2px solid rgba(30,42,68,0.09);box-shadow:0 12px 28px rgba(30,42,68,0.06);}',
  '.item-num{width:52px;height:52px;border-radius:16px;background:#1E2A44;color:#F8B028;font-weight:900;font-size:26px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}',
  '.item-t{font-size:28px;font-weight:800;color:#131f36;line-height:1.2;}',
  '.item-d{font-size:23px;font-weight:600;color:#475569;margin-top:6px;line-height:1.32;}',
  '.sem{display:flex;flex-direction:column;gap:20px;}',
  '.sem-row{display:flex;align-items:center;gap:24px;background:#ffffff;border-radius:26px;padding:26px 30px;border-left:12px solid #16a34a;box-shadow:0 14px 32px rgba(30,42,68,0.08);}',
  '.sem-row.amarillo{border-left-color:#eab308;}',
  '.sem-row.rojo{border-left-color:#dc2626;}',
  '.sem-dot{width:34px;height:34px;border-radius:50%;background:#16a34a;flex-shrink:0;}',
  '.sem-row.amarillo .sem-dot{background:#eab308;}',
  '.sem-row.rojo .sem-dot{background:#dc2626;}',
  '.chat-wrap{display:flex;flex-direction:column;gap:20px;}',
  '.bub{max-width:84%;border-radius:26px;padding:24px 30px;font-size:27px;font-weight:700;line-height:1.35;box-shadow:0 12px 28px rgba(30,42,68,0.08);}',
  '.bub.cli{align-self:flex-start;background:#ffffff;color:#131f36;border:2px solid rgba(30,42,68,0.1);border-bottom-left-radius:8px;}',
  '.bub.con{align-self:flex-end;background:#1E2A44;color:#ffffff;border-bottom-right-radius:8px;}',
  '.bub-who{font-size:18px;font-weight:800;letter-spacing:0.9px;text-transform:uppercase;margin-bottom:8px;opacity:0.72;}',
  '.bub.con .bub-who{color:#F8B028;opacity:1;}',
  '.duo{display:flex;flex-direction:column;gap:22px;}',
  '.duo-card{border-radius:28px;padding:30px 34px;background:#ffffff;box-shadow:0 16px 36px rgba(30,42,68,0.09);border:2.5px solid rgba(30,42,68,0.1);}',
  '.duo-card.no{border-color:#dc2626;background:#fff6f5;}',
  '.duo-card.si{border-color:#16a34a;background:#f3fbf5;}',
  '.duo-tag{display:inline-flex;align-items:center;gap:12px;font-size:22px;font-weight:900;letter-spacing:1.4px;text-transform:uppercase;padding:8px 20px;border-radius:999px;margin-bottom:16px;color:#ffffff;}',
  '.duo-card.no .duo-tag{background:#dc2626;}',
  '.duo-card.si .duo-tag{background:#16a34a;}',
  '.duo-txt{font-size:32px;font-weight:800;line-height:1.28;color:#131f36;}',
  '.duo-sub{font-size:24px;font-weight:600;color:#475569;margin-top:10px;line-height:1.35;}',
  '.hero-num{font-size:190px;font-weight:900;letter-spacing:-6px;line-height:0.95;color:#d9480f;font-variant-numeric:tabular-nums;}',
  '.slide.dark .hero-num{color:#F8B028;}',
  '.hero-unit{font-size:44px;font-weight:900;color:#131f36;margin-top:14px;line-height:1.15;}',
  '.slide.dark .hero-unit{color:#ffffff;}',
  '.fuente{display:inline-flex;margin-top:28px;font-size:21px;font-weight:800;letter-spacing:0.6px;color:#1E2A44;background:rgba(30,42,68,0.08);padding:10px 20px;border-radius:14px;}',
  '.slide.dark .fuente{color:#F8B028;background:rgba(248,176,40,0.14);}',
  '.qa-q{font-size:54px;font-weight:900;line-height:1.12;letter-spacing:-1px;color:#131f36;}',
  '.slide.dark .qa-q{color:#ffffff;}',
  '.qa-q::before{content:"¿";color:#d9480f;}',
  '.slide.dark .qa-q::before{color:#F8B028;}',
  '.qa-a{margin-top:30px;background:#1E2A44;color:#ffffff;border-radius:28px;padding:34px 38px;font-size:31px;font-weight:700;line-height:1.35;}',
  '.qa-a b{color:#F8B028;}',
  '.cal{display:flex;gap:34px;align-items:center;}',
  '.cal-hoja{width:300px;flex-shrink:0;border-radius:30px;overflow:hidden;background:#ffffff;box-shadow:0 22px 48px rgba(30,42,68,0.16);text-align:center;}',
  '.cal-mes{background:#d9480f;color:#ffffff;font-size:34px;font-weight:900;letter-spacing:3px;padding:18px 0;text-transform:uppercase;}',
  '.cal-dia{font-size:150px;font-weight:900;color:#131f36;line-height:1.1;padding:10px 0 4px;}',
  '.cal-sem{font-size:26px;font-weight:800;color:#475569;padding-bottom:22px;text-transform:uppercase;letter-spacing:1.5px;}',
  '.cal-que{font-size:38px;font-weight:900;line-height:1.2;color:#131f36;}',
  '.slide.dark .cal-que{color:#ffffff;}',
  '.cal-det{font-size:26px;font-weight:600;color:#475569;margin-top:14px;line-height:1.35;}',
  '.slide.dark .cal-det{color:#cbd5e1;}',
  '.tl{position:relative;display:flex;flex-direction:column;gap:24px;padding-left:8px;}',
  '.tl::before{content:"";position:absolute;left:39px;top:30px;bottom:30px;width:5px;background:rgba(217,72,15,0.3);border-radius:4px;}',
  '.tl-row{position:relative;display:flex;gap:26px;align-items:flex-start;}',
  '.tl-num{width:64px;height:64px;border-radius:50%;background:#d9480f;color:#ffffff;font-weight:900;font-size:30px;display:flex;align-items:center;justify-content:center;flex-shrink:0;border:6px solid #fef0c7;position:relative;z-index:1;}',
  '.tl-box{background:#ffffff;border-radius:22px;padding:20px 26px;flex:1;box-shadow:0 10px 26px rgba(30,42,68,0.07);}',
  '.cita-wrap{flex:1;display:flex;flex-direction:column;justify-content:center;}',
  '.cita-marca{font-size:200px;line-height:0.6;color:#F8B028;font-weight:900;height:100px;}',
  '.cita-txt{font-size:62px;font-weight:900;line-height:1.14;letter-spacing:-1.2px;}',
  '.cita-autor{margin-top:30px;font-size:26px;font-weight:800;color:#475569;letter-spacing:0.5px;}',
  '.slide.dark .cita-autor{color:#cbd5e1;}',
  '.def-palabra{font-size:84px;font-weight:900;letter-spacing:-2px;color:#131f36;line-height:1;}',
  '.slide.dark .def-palabra{color:#ffffff;}',
  '.def-tipo{font-size:24px;font-weight:800;color:#d9480f;letter-spacing:1.4px;text-transform:uppercase;margin:16px 0 26px;}',
  '.slide.dark .def-tipo{color:#F8B028;}',
  '.def-txt{font-size:34px;font-weight:700;line-height:1.36;color:#1e293b;}',
  '.slide.dark .def-txt{color:#e2e8f0;}',
  '.def-ej{margin-top:28px;border-left:8px solid #F8B028;background:#ffffff;border-radius:0 22px 22px 0;padding:22px 28px;font-size:27px;font-weight:700;color:#334155;line-height:1.35;}',
  '.tips-n{font-size:150px;font-weight:900;color:#F8B028;line-height:0.9;letter-spacing:-4px;}',
  '.fa{font-family:"FA6";font-weight:900;font-style:normal;line-height:1;display:inline-block}',
  '.insig{display:inline-flex;align-items:center;gap:12px;font-weight:900;font-size:24px;letter-spacing:1px;text-transform:uppercase;padding:10px 22px;border-radius:999px;box-shadow:0 8px 18px rgba(0,0,0,.12)}',
  '.tile{width:120px;height:120px;border-radius:30px;background:#1E2A44;color:#F8B028;display:flex;align-items:center;justify-content:center;font-size:58px;box-shadow:0 14px 30px rgba(30,42,68,.22);margin-bottom:30px}',
  '.slide.dark .tile{background:#F8B028;color:#131f36}',
  '.v-banda{position:absolute;left:0;right:0;top:0;height:150px;background:#1E2A44;z-index:1}',
  '.slide.dark .v-banda{background:#F8B028}',
  '.v-lateral{position:absolute;left:0;top:0;bottom:0;width:34px;background:#F8B028;z-index:1}',
  '.v-marco{position:absolute;inset:18px;border:14px solid #1E2A44;border-radius:28px;z-index:1;pointer-events:none}',
  '.slide.dark .v-marco{border-color:#F8B028}',
  '.v-geo1{position:absolute;right:-90px;top:-90px;width:300px;height:300px;border-radius:50%;background:#F8B028;opacity:.9;z-index:1}',
  '.v-geo2{position:absolute;left:-60px;bottom:120px;width:180px;height:180px;background:#d9480f;transform:rotate(18deg);border-radius:28px;opacity:.85;z-index:1}',
  '.v-geo3{position:absolute;right:120px;bottom:-70px;width:160px;height:160px;border-radius:50%;border:22px solid #1E2A44;opacity:.25;z-index:1}',
  '.v-num{position:absolute;right:30px;bottom:60px;font-size:520px;font-weight:900;line-height:.8;color:#1E2A44;opacity:.07;z-index:1;letter-spacing:-20px}',
  '.slide.dark .v-num{color:#F8B028;opacity:.12}',
  '.v-degradado{position:absolute;inset:0;background:linear-gradient(160deg,rgba(248,176,40,.35),rgba(217,72,15,.12) 50%,transparent 75%);z-index:0}',
  '.slide.v-banda-on .top .pill{background:rgba(255,255,255,.14);color:#F8B028;border-color:rgba(248,176,40,.4)}',
  '.slide.v-banda-on .top .prog{color:#cbd5e1}',
  '.ico-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:8px}',
  '.ico-grid.c3{grid-template-columns:1fr 1fr 1fr}',
  '.ico-cell{background:#fff;border-radius:28px;padding:40px 26px;text-align:center;box-shadow:0 12px 28px rgba(30,42,68,.08);border:2px solid rgba(30,42,68,.08)}',
  '.ico-cell .fa{font-size:84px;color:#d9480f;margin-bottom:16px}',
  '.ico-cell .t{font-size:33px;font-weight:800;line-height:1.25;color:#131f36}',
  '.ico-cell .d{font-size:24px;font-weight:600;line-height:1.3;color:#475569;margin-top:6px}',
  '.bars{display:flex;flex-direction:column;gap:22px;margin-top:10px}',
  '.bar-row{display:grid;grid-template-columns:200px 1fr 190px;align-items:center;gap:18px}',
  '.bar-lab{font-size:32px;font-weight:800;text-align:right;color:#131f36}',
  '.bar-track{height:70px;border-radius:14px;background:rgba(30,42,68,.08);overflow:hidden}',
  '.bar-fill{height:100%;border-radius:14px;background:#1E2A44;opacity:.8}',
  '.bar-fill.max{background:#d9480f;opacity:1}',
  '.bar-val{font-size:34px;font-weight:900;color:#131f36}',
  '.slide.dark .bar-lab,.slide.dark .bar-val{color:#fff}',
  '.slide.dark .bar-track{background:rgba(255,255,255,.12)}',
  '.slide.dark .bar-fill{background:#94A3B8}',
  '.slide.dark .bar-fill.max{background:#F8B028}',
  '.meter-top{display:flex;justify-content:space-between;align-items:flex-end;margin:10px 0 18px}',
  '.meter-lvl{font-size:32px;font-weight:900;letter-spacing:1px}',
  '.meter-pct{font-size:90px;font-weight:900;line-height:1}',
  '.meter-track{height:58px;border-radius:30px;background:rgba(30,42,68,.1);border:2px solid rgba(30,42,68,.12);overflow:hidden}',
  '.meter-fill{height:100%;border-radius:30px}',
  '.meter-lbls{display:flex;justify-content:space-between;font-size:25px;font-weight:800;letter-spacing:2px;opacity:.6;margin-top:12px}',
  '.tline{position:relative;display:flex;flex-direction:column;gap:22px;padding-left:40px;margin-top:10px}',
  '.tline::before{content:"";position:absolute;left:14px;top:12px;bottom:12px;width:5px;background:#F8B028;border-radius:3px}',
  '.tl-it{position:relative;background:#fff;border-radius:22px;padding:20px 26px;box-shadow:0 10px 24px rgba(30,42,68,.07)}',
  '.tl-it::before{content:"";position:absolute;left:-36px;top:26px;width:22px;height:22px;border-radius:50%;background:#d9480f;border:5px solid #fef0c7}',
  '.tl-f{font-size:25px;font-weight:900;letter-spacing:1.5px;color:#d9480f;text-transform:uppercase}',
  '.tl-q{font-size:33px;font-weight:700;color:#131f36;margin-top:4px;line-height:1.3}',
  '.calc{background:#fff;border-radius:28px;padding:26px 34px;box-shadow:0 16px 36px rgba(30,42,68,.1);border:2px solid rgba(30,42,68,.08)}',
  '.calc-r{display:flex;justify-content:space-between;gap:20px;font-size:36px;font-weight:700;padding:14px 0;border-bottom:2px dashed #e2e8f0;color:#131f36}',
  '.calc-r .op{display:inline-block;width:44px;font-weight:900;color:#d9480f}',
  '.calc-r.tot{border-bottom:none;border-top:4px solid #1E2A44;margin-top:8px;padding-top:20px;font-size:46px;font-weight:900}',
  '.calc-r.tot .v{color:#d9480f}',
  '.quiz{display:flex;flex-direction:column;gap:18px;margin-top:8px}',
  '.qopt{display:flex;align-items:center;gap:24px;background:#fff;border-radius:26px;padding:28px 30px;font-size:35px;font-weight:800;color:#131f36;border:3px solid rgba(30,42,68,.1);box-shadow:0 10px 24px rgba(30,42,68,.06)}',
  '.qopt .l{width:58px;height:58px;border-radius:50%;background:#1E2A44;color:#F8B028;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:28px;flex-shrink:0}',
  '.qopt.ok{border-color:#16a34a;background:#f0fdf4}',
  '.qopt.ok .l{background:#16a34a;color:#fff}',
  '.qopt.no{opacity:.45}',
  '.caso{display:flex;flex-direction:column;gap:18px}',
  '.caso-it{display:grid;grid-template-columns:200px 1fr;border-radius:24px;overflow:hidden;box-shadow:0 12px 28px rgba(30,42,68,.08)}',
  '.caso-e{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;font-weight:900;font-size:23px;letter-spacing:1.5px;color:#fff;text-transform:uppercase;padding:16px}',
  '.caso-e .fa{font-size:40px}',
  '.caso-t{background:#fff;padding:30px 30px;font-size:32px;font-weight:700;line-height:1.35;color:#131f36}',
  '.cierre-wrap{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;}',
  '.perfil-card{width:910px;display:flex;align-items:center;justify-content:space-between;gap:16px;background:#ffffff;border:4px solid #16a34a;border-radius:34px;padding:24px 28px;box-shadow:0 20px 44px rgba(30,42,68,0.14);margin-top:42px;}',
  '.cg-av{width:78px;height:78px;border-radius:50%;background:#1E2A44;border:4px solid #F8B028;color:#F8B028;font-weight:900;font-size:30px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}',
  '.btn-sig{background:#16a34a;color:#ffffff;font-weight:900;font-size:26px;padding:14px 28px;border-radius:999px;box-shadow:0 8px 22px rgba(22,163,74,0.32);white-space:nowrap;}',
  '.org-pills{display:flex;justify-content:center;gap:26px;margin-top:32px;}',
  '.org-pill{display:inline-flex;align-items:center;gap:14px;padding:14px 30px;border-radius:999px;background:rgba(255,255,255,0.9);border:2px solid rgba(30,42,68,0.16);box-shadow:0 8px 20px rgba(30,42,68,0.08);font-weight:800;font-size:26px;color:#131f36;}',
].join('');

var CARR_ED_IG_SVG = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
var CARR_ED_MARCADOR_SVG = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/></svg>';
var CARR_ED_AVION_SVG = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4Z"/></svg>';

var CARR_ED_INSIGNIAS = {
  alerta: {i: 'triangle-exclamation', t: 'Alerta SII', bg: '#DC2626', fg: '#FFFFFF'},
  propyme: {i: 'star', t: 'Pro Pyme', bg: '#F8B028', fg: '#131f36'},
  dato: {i: 'lightbulb', t: 'Dato clave', bg: '#1E2A44', fg: '#FCC03C'},
  laboral: {i: 'briefcase', t: 'Laboral', bg: '#0f766e', fg: '#FFFFFF'},
  plazo: {i: 'calendar-day', t: 'Plazo', bg: '#d9480f', fg: '#FFFFFF'},
};

function carrEdIco(n, extra) {
  var I = window.FA_ICONOS || {s: {}, r: {}, b: {}};
  var hex = (I.s && I.s[n]) || (I.r && I.r[n]) || (I.b && I.b[n]);
  return hex ? '<span class="fa" ' + (extra || '') + '>&#x' + hex + ';</span>' : '';
}

function carrEdInsignia(k) {
  var b = CARR_ED_INSIGNIAS[k];
  return b ? '<div style="margin-bottom:22px"><span class="insig" style="background:' + b.bg + ';color:' + b.fg + '">' + carrEdIco(b.i) + ' ' + b.t + '</span></div>' : '';
}

function carrEdNumOf(v) {
  if (typeof v === 'number') return v;
  return parseFloat(String(v == null ? '' : v).replace(/\./g, '').replace(',', '.').replace(/[^0-9.\-]/g, '')) || 0;
}

function carrEdHtmlCuerpo(l, cuenta) {
  var esc = carrEdEsc, em = carrEdEm;
  var cab = carrEdInsignia(l.insignia) + (l.icono ? '<div class="tile">' + carrEdIco(l.icono) + '</div>' : '');
  if (l.tipo === 'iconos') {
    var it = l.items || [];
    return cab + '<div class="h2">' + em(l.titulo) + '</div>' +
      '<div class="ico-grid ' + (it.length > 4 && it.length % 3 === 0 ? 'c3' : '') + '">' + it.map(function (x) {
        return '<div class="ico-cell">' + carrEdIco(x.icono) + '<div class="t">' + em(x.texto || x.t) + '</div>' + (x.detalle ? '<div class="d">' + em(x.detalle) + '</div>' : '') + '</div>';
      }).join('') + '</div>' +
      (l.nota ? '<div class="nota-pie">' + em(l.nota) + '</div>' : '') + (l.fuente ? '<div><span class="fuente">Fuente: ' + esc(l.fuente) + '</span></div>' : '');
  }
  if (l.tipo === 'grafico') {
    var rows = (l.items || []).map(function (r) { return [r[0], r[1], carrEdNumOf(r[2] != null ? r[2] : r[1])]; });
    var max = Math.max.apply(null, [1].concat(rows.map(function (r) { return r[2]; })));
    return cab + '<div class="h2">' + em(l.titulo) + '</div>' +
      '<div class="bars">' + rows.map(function (r) {
        return '<div class="bar-row"><div class="bar-lab">' + esc(r[0]) + '</div><div class="bar-track"><div class="bar-fill ' + (r[2] === max ? 'max' : '') + '" style="width:' + Math.max(3, (100 * r[2]) / max) + '%"></div></div><div class="bar-val">' + esc(r[1]) + '</div></div>';
      }).join('') + '</div>' +
      (l.texto ? '<div class="lead" style="margin-top:28px">' + em(l.texto) + '</div>' : '') + (l.fuente ? '<div><span class="fuente">Fuente: ' + esc(l.fuente) + '</span></div>' : '');
  }
  if (l.tipo === 'medidor') {
    var pct = Math.min(100, Math.max(0, carrEdNumOf(l.valor)));
    var col = pct < 40 ? '#16A34A' : pct < 70 ? '#F8B028' : '#DC2626';
    return cab + '<div class="h2">' + em(l.titulo) + '</div>' +
      '<div class="meter-top"><div class="meter-lvl" style="color:' + col + '">' + esc(l.nivel || '') + '</div><div class="meter-pct" style="color:' + col + '">' + pct + '%</div></div>' +
      '<div class="meter-track"><div class="meter-fill" style="width:' + Math.max(6, pct) + '%;background:' + col + '"></div></div>' +
      '<div class="meter-lbls"><span>BAJO</span><span>MEDIO</span><span>ALTO</span></div>' +
      (l.texto ? '<div class="lead" style="margin-top:30px">' + em(l.texto) + '</div>' : '') + (l.fuente ? '<div><span class="fuente">Fuente: ' + esc(l.fuente) + '</span></div>' : '');
  }
  if (l.tipo === 'linea') {
    return cab + '<div class="h2">' + em(l.titulo) + '</div>' +
      '<div class="tline">' + (l.items || []).map(function (x) {
        return '<div class="tl-it"><div class="tl-f">' + esc(x[0]) + '</div><div class="tl-q">' + em(x[1]) + '</div></div>';
      }).join('') + '</div>' +
      (l.fuente ? '<div><span class="fuente">Fuente: ' + esc(l.fuente) + '</span></div>' : '');
  }
  if (l.tipo === 'calculo') {
    return cab + '<div class="h2">' + em(l.titulo) + '</div>' +
      '<div class="calc">' + (l.items || []).map(function (x) {
        return '<div class="calc-r"><span><span class="op">' + esc(x[0]) + '</span>' + esc(x[1]) + '</span><span>' + esc(x[2]) + '</span></div>';
      }).join('') +
      (l.total ? '<div class="calc-r tot"><span>' + esc(l.total[0]) + '</span><span class="v">' + esc(l.total[1]) + '</span></div>' : '') + '</div>' +
      (l.texto ? '<div class="nota-pie">' + em(l.texto) + '</div>' : '') + (l.fuente ? '<div><span class="fuente">Fuente: ' + esc(l.fuente) + '</span></div>' : '');
  }
  if (l.tipo === 'quiz' || l.tipo === 'quizrespuesta') {
    var resp = l.tipo === 'quizrespuesta';
    return cab + (resp ? '<div style="margin-bottom:18px"><span class="insig" style="background:#16a34a;color:#fff">' + carrEdIco('square-check') + ' Respuesta</span></div>' : '<div style="margin-bottom:18px"><span class="insig" style="background:#1E2A44;color:#F8B028">' + carrEdIco('circle-question') + ' Quiz</span></div>') +
      '<div class="h2">' + em(l.pregunta) + '</div>' +
      '<div class="quiz">' + (l.opciones || []).map(function (o, j) {
        return '<div class="qopt ' + (resp ? (j === l.correcta ? 'ok' : 'no') : '') + '"><span class="l">' + (resp && j === l.correcta ? carrEdIco('check') : 'ABCD'[j]) + '</span><span>' + em(o) + '</span></div>';
      }).join('') + '</div>' +
      (resp && l.explicacion ? '<div class="lead" style="margin-top:26px">' + em(l.explicacion) + '</div>' : '') + (!resp && l.texto ? '<div class="nota-pie">' + em(l.texto) + '</div>' : '') + (resp && l.fuente ? '<div><span class="fuente">Fuente: ' + esc(l.fuente) + '</span></div>' : '');
  }
  if (l.tipo === 'caso') {
    var cols = ['#64748b', '#DC2626', '#16a34a', '#1E2A44'];
    var icos = ['user', 'triangle-exclamation', 'circle-check', 'flag-checkered'];
    return cab + '<div class="h2">' + em(l.titulo) + '</div>' +
      '<div class="caso">' + (l.etapas || []).map(function (x, j) {
        return '<div class="caso-it"><div class="caso-e" style="background:' + (x.color || cols[j % 4]) + '">' + carrEdIco(x.icono || icos[j % 4]) + esc(x.etapa) + '</div><div class="caso-t">' + em(x.texto) + '</div></div>';
      }).join('') + '</div>' +
      (l.nota ? '<div class="nota-pie">' + em(l.nota) + '</div>' : '');
  }
  var base = carrEdHtmlCuerpoBase(l, cuenta);
  if (!cab) return base;
  if (l.tipo === 'portada') return base.replace('<div class="h1"', cab + '<div class="h1"');
  return base.replace(/^\s*/, cab);
}

function carrEdHtmlCuerpoBase(l, cuenta) {
  var logoUri = window.LOGO_MARCA || '';
  var esc = carrEdEsc, em = carrEdEm;
  if (l.tipo === 'portada') {
    var dark = l.fondo !== 'claro';
    return '<div style="display:flex;flex-direction:column;justify-content:center;flex:1">' +
      (logoUri ? '<div style="margin-bottom:44px;display:inline-flex;align-self:flex-start;background:' + (dark ? '#ffffff' : 'transparent') + ';padding:' + (dark ? '12px 24px' : '0') + ';border-radius:18px"><img src="' + logoUri + '" style="height:74px"/></div>' : '') +
      (l.dato ? '<div><span class="badge-num">' + esc(l.dato) + '</span></div>' : '') +
      '<div class="h1" style="font-size:' + ((l.titulo || '').length > 52 ? 58 : 68) + 'px">' + em(l.titulo, dark ? '#F8B028' : '#d9480f') + '</div>' +
      (l.bajada ? '<div class="lead" style="margin-top:30px;max-width:860px">' + esc(l.bajada) + '</div>' : '') +
      '</div>';
  }
  if (l.tipo === 'alerta') {
    var pts = (l.puntos || []).map(function (p) {
      return '<div style="display:flex;gap:14px;align-items:flex-start;font-size:26px;font-weight:700;color:#131f36"><span style="color:#d9480f;font-weight:900">•</span><span>' + em(p) + '</span></div>';
    }).join('');
    return '<div class="h2">' + em(l.titulo) + '</div><div class="card">' +
      (l.destacado ? '<div style="font-size:36px;font-weight:900;color:#d9480f;line-height:1.2;margin-bottom:22px">' + esc(l.destacado) + '</div>' : '') +
      '<div class="lead" style="color:#1e293b">' + em(l.texto) + '</div>' +
      (pts ? '<div style="margin-top:26px;display:flex;flex-direction:column;gap:14px">' + pts + '</div>' : '') +
      '</div>' + (l.nota ? '<div class="nota-pie">' + esc(l.nota) + '</div>' : '');
  }
  if (l.tipo === 'comparativa') {
    var a = l.a || {}, b = l.b || {};
    return '<div class="h2">' + em(l.titulo) + '</div>' +
      (l.bajada ? '<div class="lead" style="margin-bottom:26px">' + esc(l.bajada) + '</div>' : '') +
      '<div class="comp-grid">' +
      '<div class="comp-col"><div class="comp-tag">' + esc(a.etiqueta) + '</div><div class="comp-val">' + esc(a.valor) + '</div><div class="comp-sub">' + em(a.detalle) + '</div></div>' +
      '<div class="comp-col dest"><div class="comp-tag">' + esc(b.etiqueta) + '</div><div class="comp-val">' + esc(b.valor) + '</div><div class="comp-sub">' + em(b.detalle) + '</div></div>' +
      '</div>' +
      (l.resumen ? '<div class="comp-diff"><span>' + em(l.resumen, '#F8B028') + '</span></div>' : '') +
      (l.nota ? '<div class="nota-pie">' + esc(l.nota) + '</div>' : '');
  }
  if (l.tipo === 'formula') {
    return '<div class="h2">' + em(l.titulo) + '</div>' +
      '<div class="eq-box">' +
      (l.etiqueta ? '<div class="eq-label">' + esc(l.etiqueta) + '</div>' : '') +
      '<div class="eq-main">' + em(l.formula, '#F8B028') + '</div>' +
      (l.resultado ? '<div class="eq-res">' + em(l.resultado, '#F8B028') + '</div>' : '') +
      '</div>' +
      (l.ejemplo ? '<div class="card"><div style="font-size:20px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:#d9480f;margin-bottom:12px">EJEMPLO PRÁCTICO</div><div style="font-size:30px;font-weight:800;color:#131f36;line-height:1.3">' + em(l.ejemplo) + '</div>' + (l.detalle ? '<div style="margin-top:12px;font-size:24px;font-weight:600;color:#475569;line-height:1.35">' + esc(l.detalle) + '</div>' : '') + '</div>' : '') +
      (l.nota ? '<div class="nota-pie">' + esc(l.nota) + '</div>' : '');
  }
  if (l.tipo === 'tabla') {
    var cols = l.columnas || [], filas = l.filas || [];
    return '<div class="h2">' + em(l.titulo) + '</div>' +
      (l.bajada ? '<div class="lead" style="margin-bottom:22px">' + esc(l.bajada) + '</div>' : '') +
      '<table class="tb"><thead><tr>' + cols.map(function (c, j) { return '<th class="' + (j > 0 ? 'num' : '') + '">' + esc(c) + '</th>'; }).join('') + '</tr></thead>' +
      '<tbody>' + filas.map(function (r) { return '<tr>' + r.map(function (cel, j) { return '<td class="' + (j > 0 ? 'num' : '') + ' ' + (j === r.length - 1 ? 'hi' : '') + '">' + esc(cel) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>' +
      (l.nota ? '<div class="nota-pie">' + esc(l.nota) + '</div>' : '');
  }
  if (l.tipo === 'semaforo') {
    return '<div class="h2">' + em(l.titulo) + '</div><div class="sem">' +
      (l.items || []).map(function (it) {
        return '<div class="sem-row ' + esc(it.luz || 'verde') + '"><div class="sem-dot"></div><div><div class="item-t">' + esc(it.titulo) + '</div><div class="item-d">' + esc(it.detalle) + '</div></div></div>';
      }).join('') + '</div>' + (l.nota ? '<div class="nota-pie">' + esc(l.nota) + '</div>' : '');
  }
  if (l.tipo === 'checklist') {
    return '<div class="h2">' + em(l.titulo) + '</div><div class="list">' +
      (l.items || []).map(function (it, j) {
        return '<div class="item"><div class="item-num">' + (j + 1) + '</div><div><div class="item-t">' + esc(it.titulo) + '</div>' + (it.detalle ? '<div class="item-d">' + esc(it.detalle) + '</div>' : '') + '</div></div>';
      }).join('') + '</div>' + (l.nota ? '<div class="nota-pie">' + esc(l.nota) + '</div>' : '');
  }
  if (l.tipo === 'mito' || l.tipo === 'asisi') {
    var esMito = l.tipo === 'mito';
    return '<div class="h2">' + em(l.titulo) + '</div><div class="duo">' +
      '<div class="duo-card no"><div class="duo-tag">' + (esMito ? '✗ Mito' : '✗ Así no') + '</div><div class="duo-txt">' + em(l.no) + '</div>' + (l.noDetalle ? '<div class="duo-sub">' + esc(l.noDetalle) + '</div>' : '') + '</div>' +
      '<div class="duo-card si"><div class="duo-tag">' + (esMito ? '✓ Realidad' : '✓ Así sí') + '</div><div class="duo-txt">' + em(l.si) + '</div>' + (l.siDetalle ? '<div class="duo-sub">' + esc(l.siDetalle) + '</div>' : '') + '</div>' +
      '</div>' + (l.fuente ? '<div><span class="fuente">Fuente: ' + esc(l.fuente) + '</span></div>' : '');
  }
  if (l.tipo === 'dato') {
    return '<div style="flex:1;display:flex;flex-direction:column;justify-content:center">' +
      (l.antes ? '<div class="lead" style="font-size:34px;font-weight:800;margin-bottom:18px">' + em(l.antes) + '</div>' : '') +
      '<div class="hero-num">' + esc(l.numero) + '</div>' +
      '<div class="hero-unit">' + em(l.unidad, '#d9480f') + '</div>' +
      (l.texto ? '<div class="lead" style="margin-top:26px;max-width:880px">' + em(l.texto) + '</div>' : '') +
      (l.fuente ? '<div><span class="fuente">Fuente: ' + esc(l.fuente) + '</span></div>' : '') + '</div>';
  }
  if (l.tipo === 'pregunta') {
    return '<div style="flex:1;display:flex;flex-direction:column;justify-content:center">' +
      '<div class="qa-q">' + esc(l.pregunta) + '</div>' +
      '<div class="qa-a">' + esc(l.respuesta).replace(/\*([^*]+)\*/g, '<b>$1</b>') + '</div>' +
      (l.fuente ? '<div><span class="fuente">Fuente: ' + esc(l.fuente) + '</span></div>' : '') + '</div>';
  }
  if (l.tipo === 'fecha') {
    return '<div class="h2">' + em(l.titulo) + '</div><div class="cal">' +
      '<div class="cal-hoja"><div class="cal-mes">' + esc(l.mes) + '</div><div class="cal-dia">' + esc(l.dia) + '</div><div class="cal-sem">' + esc(l.semana || '') + '</div></div>' +
      '<div><div class="cal-que">' + em(l.que) + '</div>' + (l.detalle ? '<div class="cal-det">' + em(l.detalle) + '</div>' : '') + '</div>' +
      '</div>' + (l.fuente ? '<div><span class="fuente">Fuente: ' + esc(l.fuente) + '</span></div>' : '');
  }
  if (l.tipo === 'pasos') {
    return '<div class="h2">' + em(l.titulo) + '</div><div class="tl">' +
      (l.items || []).map(function (it, j) {
        return '<div class="tl-row"><div class="tl-num">' + (j + 1) + '</div><div class="tl-box"><div class="item-t">' + esc(it.titulo) + '</div>' + (it.detalle ? '<div class="item-d">' + esc(it.detalle) + '</div>' : '') + '</div></div>';
      }).join('') + '</div>' + (l.nota ? '<div class="nota-pie">' + esc(l.nota) + '</div>' : '');
  }
  if (l.tipo === 'cita') {
    return '<div class="cita-wrap"><div class="cita-marca">“</div><div class="cita-txt">' + em(l.texto, '#F8B028') + '</div>' +
      (l.autor ? '<div class="cita-autor">— ' + esc(l.autor) + '</div>' : '') + '</div>';
  }
  if (l.tipo === 'definicion') {
    return '<div style="flex:1;display:flex;flex-direction:column;justify-content:center">' +
      '<div class="def-palabra">' + esc(l.palabra) + '</div>' +
      '<div class="def-tipo">' + esc(l.categoria || 'Glosario contable') + '</div>' +
      '<div class="def-txt">' + em(l.texto) + '</div>' +
      (l.ejemplo ? '<div class="def-ej">' + em(l.ejemplo) + '</div>' : '') +
      (l.fuente ? '<div><span class="fuente">Fuente: ' + esc(l.fuente) + '</span></div>' : '') + '</div>';
  }
  if (l.tipo === 'tip') {
    return '<div style="flex:1;display:flex;flex-direction:column;justify-content:center">' +
      '<div class="tips-n">' + String(l.n || 1).padStart(2, '0') + '</div>' +
      '<div class="h2" style="margin-top:20px">' + em(l.titulo) + '</div>' +
      '<div class="lead">' + em(l.texto) + '</div>' +
      (l.fuente ? '<div><span class="fuente">Fuente: ' + esc(l.fuente) + '</span></div>' : '') + '</div>';
  }
  if (l.tipo === 'chat') {
    return '<div class="h2">' + em(l.titulo) + '</div><div class="chat-wrap">' +
      (l.mensajes || []).map(function (m) {
        return '<div class="bub ' + (m.rol === 'contador' ? 'con' : 'cli') + '"><div class="bub-who">' + esc(m.quien || (m.rol === 'contador' ? 'Contador · Creando Gestión' : 'Cliente pyme (ejemplo)')) + '</div><div>' + em(m.texto, m.rol === 'contador' ? '#F8B028' : '#d9480f') + '</div></div>';
      }).join('') + '</div>' + (l.nota ? '<div class="nota-pie">' + esc(l.nota) + '</div>' : '');
  }
  if (l.tipo === 'cierre') {
    var baj = l.promesa !== undefined ? String(l.promesa).trim() : 'Contabilidad, impuestos y gestión pyme, explicados simple';
    return '<div class="cierre-wrap">' +
      (logoUri ? '<img src="' + logoUri + '" style="width:420px;margin-bottom:46px"/>' : '') +
      '<div style="font-size:56px;font-weight:900;line-height:1.14;letter-spacing:-1px;max-width:880px;text-transform:uppercase">' + em(l.leccion) + '</div>' +
      '<div class="perfil-card"><div style="display:flex;align-items:center;gap:18px;text-align:left"><div class="cg-av">CG</div><div><div style="font-weight:900;font-size:26px;color:#0f172a">' + esc(cuenta) + '</div><div style="font-weight:700;font-size:22px;color:#475569;margin-top:4px">Contabilidad, impuestos y caja pyme</div></div></div><div class="btn-sig">Síguenos</div></div>' +
      (baj ? '<div style="margin-top:26px;max-width:800px;font-weight:700;font-size:29px;line-height:1.28;color:#1e293b">' + esc(baj) + '</div>' : '') +
      '<div class="org-pills"><div class="org-pill"><span>Guardar</span></div><div class="org-pill"><span>Compartir</span></div></div></div>';
  }
  return '<div class="h2">' + em(l.titulo || '') + '</div><div class="lead">' + em(l.texto || '') + '</div>';
}

function carrEdTipoNombre(tipo) {
  if (typeof CARRUSEL_TIPOS_MAN !== 'undefined' && carrEdData && carrEdData.estilo === 'manuscrita') {
    var m = CARRUSEL_TIPOS_MAN.find(function (x) { return x.id === tipo; });
    if (m) return m.nombre;
  }
  var a = CARRUSEL_TIPOS_TIPO.find(function (x) { return x.id === tipo; });
  if (a) return a.nombre;
  var b = CARRUSEL_TIPOS.find(function (x) { return x.id === tipo; });
  return b ? b.nombre : tipo;
}

function carrEdEsManuscrita(data) {
  return !!(data && data.estilo === 'manuscrita');
}

function carrEdEsTipografico(data, l) {
  if (carrEdEsManuscrita(data)) return false;
  if (data && data.estilo === 'tipografico') return true;
  if (l && l.estilo === 'tipografico') return true;
  if (l && ['titular', 'indice', 'numerada', 'lista', 'versus', 'antesdespues', 'cifra', 'frase'].indexOf(l.tipo) >= 0) return true;
  return false;
}

function carrEdHtmlDocTipografico(data, idx) {
  var lams = data.laminas || [];
  var total = lams.length || 1;
  var l = lams[idx] || {};
  var esc = carrEdEsc;
  var em = function (s) { return esc(s).replace(/\*([^*]+)\*/g, '<span class="k">$1</span>'); };
  var C = {crema: '#F6EFE2', marino: '#1E2A44', ambar: '#F8B028', tinta: '#141c2e', gris: '#5b6478', verde: '#16a34a'};
  var FONDO_DEF = {titular: 'marino', frase: 'ambar', cifra: 'marino', cierre: 'crema'};
  var fRaw = l.fondo;
  var fondo = (fRaw === 'oscuro' || fRaw === 'marino') ? 'marino' : (fRaw === 'claro' || fRaw === 'crema') ? 'crema' : fRaw === 'ambar' ? 'ambar' : (FONDO_DEF[l.tipo] || 'crema');
  var numStr = String(idx + 1).padStart(2, '0') + '<b>/' + String(total).padStart(2, '0') + '</b>';
  var serie = l.serie || data.serie || data.categoria || 'CREANDO GESTIÓN';
  var cuenta = data.cuenta || '@creandogestion_contabilidad';
  var cue = l.siguiente || (idx < total - 1 ? 'Desliza →' : '');
  var logoUri = window.LOGO_MARCA || '';
  var ft = window.FUENTES_TIPO || {};
  var fontFaces = (ft.anton ? "@font-face{font-family:'Anton';src:url(" + ft.anton + ") format('woff2');font-weight:400;}" : '') +
    (ft.jakarta ? "@font-face{font-family:'Plus Jakarta Sans';src:url(" + ft.jakarta + ") format('woff2');font-weight:200 900;}" : '');
  var CSS = fontFaces +
    "*{box-sizing:border-box;margin:0;padding:0}" +
    "html,body{width:1080px;height:1350px;overflow:hidden;font-family:'Plus Jakarta Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased}" +
    ".s{width:1080px;height:1350px;position:relative;display:flex;flex-direction:column;padding:56px 66px 50px;overflow:hidden}" +
    ".s.crema{background:" + C.crema + ";color:" + C.marino + "}" +
    ".s.marino{background:" + C.marino + ";color:" + C.crema + "}" +
    ".s.ambar{background:" + C.ambar + ";color:" + C.marino + "}" +
    ".s::after{content:'';position:absolute;inset:0;pointer-events:none;opacity:.05;background-image:radial-gradient(currentColor 1px,transparent 1px);background-size:6px 6px}" +
    ".A{font-family:'Anton',Impact,'Arial Narrow',sans-serif;font-weight:400;text-transform:uppercase;letter-spacing:.2px}" +
    ".marino .k{color:" + C.ambar + "}" +
    ".crema .k{background:" + C.ambar + ";color:" + C.marino + ";padding:0 .1em;-webkit-box-decoration-break:clone;box-decoration-break:clone}" +
    ".ambar .k{background:" + C.marino + ";color:" + C.ambar + ";padding:0 .1em;-webkit-box-decoration-break:clone;box-decoration-break:clone}" +
    ".hd,.ft{position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between}" +
    ".hd{padding-bottom:22px;border-bottom:3px solid currentColor;margin-bottom:34px}" +
    ".ft{padding-top:20px;border-top:3px solid currentColor;margin-top:28px;font-weight:800;font-size:22px}" +
    ".serie{font-weight:800;font-size:21px;letter-spacing:3px;text-transform:uppercase}" +
    ".num{font-family:'Anton',Impact,sans-serif;font-size:34px;letter-spacing:1px}" +
    ".num b{font-weight:400;opacity:.45}" +
    ".cue{font-weight:900}.marino .cue{color:" + C.ambar + "}" +
    ".b{position:relative;z-index:2;flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;overflow:hidden}" +
    ".kick{font-weight:800;font-size:24px;letter-spacing:3px;text-transform:uppercase;margin-bottom:26px;display:flex;align-items:center;gap:16px}" +
    ".kick::before{content:'';width:46px;height:6px;background:" + C.ambar + ";display:inline-block}" +
    ".ambar .kick::before{background:" + C.marino + "}" +
    ".mega{line-height:1.06}.mega .k{display:inline-block;line-height:1;padding:.05em .1em 0;margin:.03em 0}" +
    ".marino .mega .k,.half.mr .mega .k{padding-left:0;padding-right:0}" +
    ".baj{font-size:32px;font-weight:600;line-height:1.36;margin-top:34px;max-width:900px;opacity:.88}" +
    ".txt{font-size:31px;font-weight:600;line-height:1.4;margin-top:28px;opacity:.9}" +
    ".rows{display:flex;flex-direction:column;margin-top:34px}" +
    ".row{display:flex;align-items:baseline;gap:26px;padding:22px 0;border-top:2px solid currentColor}" +
    ".row:last-child{border-bottom:2px solid currentColor}" +
    ".row .rn{font-family:'Anton',Impact,sans-serif;font-size:44px;min-width:70px;line-height:1}" +
    ".marino .row .rn{color:" + C.ambar + "}" +
    ".row .rt{font-size:32px;font-weight:700;line-height:1.3}" +
    ".row .rd{font-size:24px;font-weight:600;opacity:.75;margin-top:6px;line-height:1.35}" +
    ".flecha{font-weight:900;font-size:34px;line-height:1.2}.marino .flecha{color:" + C.ambar + "}" +
    ".outline{font-family:'Anton',Impact,sans-serif;line-height:.8;color:transparent;-webkit-text-stroke:4px " + C.marino + "}" +
    ".marino .outline{-webkit-text-stroke-color:" + C.ambar + "}.ambar .outline{-webkit-text-stroke-color:" + C.marino + "}" +
    ".fuente{display:inline-block;margin-top:30px;font-size:21px;font-weight:800;letter-spacing:.5px;border:2px solid currentColor;padding:8px 18px;border-radius:999px;opacity:.85}" +
    ".half{position:absolute;z-index:1;display:flex;flex-direction:column;overflow:hidden}" +
    ".half.cr{background:" + C.crema + ";color:" + C.marino + "}.half.mr{background:" + C.marino + ";color:" + C.crema + "}" +
    ".half .etq{display:inline-block;align-self:flex-start;font-weight:900;font-size:21px;letter-spacing:2.5px;text-transform:uppercase;padding:9px 18px;margin-bottom:22px}" +
    ".half.cr .etq{background:" + C.marino + ";color:" + C.crema + "}.half.mr .etq{background:" + C.ambar + ";color:" + C.marino + "}" +
    ".half.cr .k{background:" + C.ambar + ";color:" + C.marino + ";padding:0 .1em}.half.mr .k{color:" + C.ambar + ";background:none}" +
    ".half ul{list-style:none;margin-top:26px;display:flex;flex-direction:column;gap:14px}" +
    ".half li{font-size:27px;font-weight:700;line-height:1.3;display:flex;gap:14px}" +
    ".half li::before{content:'—';font-weight:900}.half.mr li::before{color:" + C.ambar + "}" +
    ".half.tachado li{text-decoration:line-through;text-decoration-thickness:2px;opacity:.75}" +
    ".half.check li::before{content:'✓';color:" + C.ambar + "}" +
    ".ov{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;justify-content:space-between;padding:56px 66px 50px;pointer-events:none}" +
    ".ov .hd,.ov .ft{border-color:transparent}.c-l{color:" + C.marino + "}.c-r{color:" + C.crema + "}" +
    ".cz{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}" +
    ".logo-box{display:inline-flex;padding:14px 26px;border-radius:18px;margin-bottom:46px}.marino .logo-box{background:#fff}" +
    ".perfil{width:910px;display:flex;align-items:center;justify-content:space-between;gap:16px;background:#fff;color:" + C.tinta + ";border:4px solid " + C.verde + ";border-radius:30px;padding:22px 26px;margin-top:46px;box-shadow:0 18px 40px rgba(20,28,46,.16)}" +
    ".av{width:76px;height:76px;border-radius:50%;background:" + C.marino + ";border:4px solid " + C.ambar + ";color:" + C.ambar + ";font-family:'Anton',Impact,sans-serif;font-size:30px;display:flex;align-items:center;justify-content:center;flex-shrink:0}" +
    ".btn{background:" + C.verde + ";color:#fff;font-weight:900;font-size:26px;padding:14px 30px;border-radius:999px;white-space:nowrap}" +
    ".pills{display:flex;gap:24px;justify-content:center;margin-top:30px}" +
    ".pl{display:inline-flex;align-items:center;gap:12px;padding:13px 28px;border-radius:999px;border:3px solid currentColor;font-weight:800;font-size:26px}";

  var fit = function (txt, max, min, extra) {
    return '<div class="A mega fit" style="font-size:' + max + 'px' + (extra ? ';' + extra : '') + '" data-min="' + (min || 48) + '">' + em(txt) + '</div>';
  };
  var bloqueMitad = function (o) {
    return '<div class="etq">' + esc(o.etiqueta || '') + '</div>' +
      (o.titulo ? fit(o.titulo, o.tam || 84, 44) : '') +
      (o.items && o.items.length ? '<ul>' + o.items.map(function (x) { return '<li><span>' + em(x) + '</span></li>'; }).join('') + '</ul>' : '') +
      (o.texto ? '<div class="txt" style="font-size:27px;margin-top:18px">' + em(o.texto) + '</div>' : '');
  };
  var FIT_JS = '<script>(function(){function fits(){var bs=document.querySelectorAll(".b,.half");for(var i=0;i<bs.length;i++){if(bs[i].scrollHeight>bs[i].clientHeight+1)return false;}var fs=document.querySelectorAll(".fit");for(var j=0;j<fs.length;j++){if(fs[j].scrollWidth>fs[j].clientWidth+1)return false;}return true;}function run(){var fs=[].slice.call(document.querySelectorAll(".fit"));var g=0;while(!fits()&&g++<160){var any=false;fs.forEach(function(e){var s=parseFloat(e.style.fontSize),m=+e.dataset.min||40;if(s>m){e.style.fontSize=(s*0.965).toFixed(1)+"px";any=true;}});if(!any)break;}}(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(run);})();<\\/script>';

  var bodyHtml = '';
  if (l.tipo === 'versus') {
    bodyHtml = '<div class="s crema">' +
      '<div class="half cr" style="left:0;top:0;bottom:0;width:540px;padding:150px 34px 130px 66px;justify-content:center">' + bloqueMitad(l.izq || {}) + '</div>' +
      '<div class="half mr" style="right:0;top:0;bottom:0;width:540px;padding:150px 66px 130px 34px;justify-content:center">' + bloqueMitad(l.der || {}) + '</div>' +
      '<div class="ov"><div class="hd" style="border:none"><span class="serie c-l">' + esc(serie) + '</span><span class="num c-r">' + numStr + '</span></div>' +
      (l.titulo ? '<div style="position:absolute;left:0;right:0;top:112px;text-align:center"><span class="A" style="background:' + C.ambar + ';color:' + C.marino + ';font-size:34px;padding:6px 18px">' + em(l.titulo) + '</span></div>' : '') +
      '<div class="ft" style="border:none"><span class="c-l">' + esc(cuenta) + '</span>' + (cue ? '<span class="cue c-r" style="color:' + C.ambar + '">' + esc(cue) + '</span>' : '') + '</div></div></div>';
  } else if (l.tipo === 'antesdespues') {
    var a = l.antes || {}, dsp = l.despues || {};
    bodyHtml = '<div class="s crema">' +
      '<div class="half cr tachado" style="left:0;right:0;top:0;height:675px;padding:140px 66px 40px;justify-content:center">' + bloqueMitad(Object.assign({etiqueta: 'Antes'}, a)) + '</div>' +
      '<div class="half mr check" style="left:0;right:0;top:675px;height:675px;padding:44px 66px 130px;justify-content:center">' + bloqueMitad(Object.assign({etiqueta: 'Después'}, dsp)) + '</div>' +
      '<div class="ov"><div class="hd" style="border-color:' + C.marino + '"><span class="serie c-l">' + esc(serie) + '</span><span class="num c-l">' + numStr + '</span></div>' +
      '<div class="ft" style="border-color:' + C.crema + '"><span class="c-r">' + esc(cuenta) + '</span>' + (cue ? '<span class="cue" style="color:' + C.ambar + '">' + esc(cue) + '</span>' : '') + '</div></div></div>';
  } else {
    var t = l.tipo, c = '';
    if (t === 'titular') c = (l.kicker ? '<div class="kick">' + esc(l.kicker) + '</div>' : '') + fit(l.titulo || '', l.tam || 172, 70) + (l.bajada ? '<div class="baj">' + em(l.bajada) + '</div>' : '');
    else if (t === 'indice') c = (l.kicker ? '<div class="kick">' + esc(l.kicker) + '</div>' : '') + fit(l.titulo || '', l.tam || 104, 56) + '<div class="rows">' + (l.items || []).map(function (it, j) { return '<div class="row"><div class="rn">' + String(j + 1).padStart(2, '0') + '</div><div class="rt">' + em(it) + '</div></div>'; }).join('') + '</div>';
    else if (t === 'numerada') c = '<div class="outline" style="font-size:' + (l.tamNum || 250) + 'px">' + esc(String(l.n || 1).padStart(2, '0')) + '</div><div style="height:40px"></div>' + fit(l.titulo || '', l.tam || 112, 54) + (l.texto ? '<div class="txt">' + em(l.texto).replace(/\n/g, '<br>') + '</div>' : '') + (l.fuente ? '<div><span class="fuente">Fuente: ' + esc(l.fuente) + '</span></div>' : '');
    else if (t === 'lista') c = (l.kicker ? '<div class="kick">' + esc(l.kicker) + '</div>' : '') + fit(l.titulo || '', l.tam || 118, 56) + '<div class="rows">' + (l.items || []).map(function (it) { var o = typeof it === 'string' ? {t: it} : it; return '<div class="row"><div class="flecha">→</div><div><div class="rt">' + em(o.t || o.titulo) + '</div>' + (o.d || o.detalle ? '<div class="rd">' + em(o.d || o.detalle) + '</div>' : '') + '</div></div>'; }).join('') + '</div>';
    else if (t === 'cifra') c = (l.antes ? '<div class="kick">' + esc(l.antes) + '</div>' : '') + fit(l.numero || '', l.tam || 330, 120, 'line-height:.9;white-space:nowrap') + (l.unidad ? '<div class="A" style="font-size:64px;line-height:1.05;margin-top:18px">' + em(l.unidad) + '</div>' : '') + (l.texto ? '<div class="txt">' + em(l.texto) + '</div>' : '') + (l.fuente ? '<div><span class="fuente">Fuente: ' + esc(l.fuente) + '</span></div>' : '');
    else if (t === 'frase') c = fit(l.texto || '', l.tam || 150, 64) + (l.firma ? '<div style="margin-top:40px;font-weight:800;font-size:26px;letter-spacing:2px;text-transform:uppercase">— ' + esc(l.firma) + '</div>' : '');
    else if (t === 'cierre') {
      var prom = l.promesa !== undefined ? String(l.promesa).trim() : 'Contabilidad, impuestos y gestión pyme, explicados simple';
      c = '<div class="cz">' + (logoUri ? '<div class="logo-box"><img src="' + logoUri + '" style="height:' + (fondo === 'marino' ? 70 : 96) + 'px"/></div>' : '') +
        fit(l.leccion || '', l.tam || 104, 52, 'text-align:center;max-width:930px') +
        '<div class="perfil"><div style="display:flex;align-items:center;gap:18px;text-align:left"><div class="av">CG</div><div><div style="font-weight:900;font-size:26px">' + esc(cuenta) + '</div><div style="font-weight:700;font-size:21px;color:' + C.gris + ';margin-top:4px">Contabilidad, impuestos y caja pyme</div></div></div><div class="btn">Síguenos</div></div>' +
        (prom ? '<div style="margin-top:26px;font-weight:700;font-size:29px;line-height:1.3;max-width:820px">' + esc(prom) + '</div>' : '') +
        '<div class="pills"><div class="pl"><span>Guardar</span></div><div class="pl"><span>Compartir</span></div></div></div>';
    } else {
      c = (l.kicker ? '<div class="kick">' + esc(l.kicker) + '</div>' : '') + fit(l.titulo || '', 120, 56) + (l.texto ? '<div class="txt">' + em(l.texto) + '</div>' : '');
    }
    var esCierre = t === 'cierre';
    bodyHtml = '<div class="s ' + fondo + '">' +
      (esCierre ? '' : '<div class="hd"><span class="serie">' + esc(serie) + '</span><span class="num">' + numStr + '</span></div>') +
      '<div class="b">' + c + '</div>' +
      (esCierre ? '' : '<div class="ft"><span>' + esc(cuenta) + '</span>' + (cue ? '<span class="cue">' + esc(cue) + '</span>' : '') + '</div>') +
      '</div>';
  }
  return '<!doctype html><html lang="es"><head><meta charset="utf-8"><style>' + CSS + '</style></head><body>' + bodyHtml + FIT_JS + '</body></html>';
}

function carrEdHtmlDoc(data, idx) {
  var lams = data.laminas || [];
  var total = lams.length || 1;
  var l = lams[idx] || {};
  var html;
  if (carrEdEsManuscrita(data) && typeof carrEdHtmlDocManuscrita === 'function') {
    html = carrEdHtmlDocManuscrita(data, idx);
  } else if (carrEdEsTipografico(data, l)) {
    html = carrEdHtmlDocTipografico(data, idx);
  } else {
    var esPortada = l.tipo === 'portada';
    var esCierre = l.tipo === 'cierre';
    var dark = (esPortada && l.fondo !== 'claro') || l.fondo === 'oscuro';
    var pct = Math.round(((idx + 1) / total) * 100);
    var numStr = String(idx + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
    var cue = l.siguiente || (idx < total - 1 ? 'Desliza →' : '');
    var cuenta = data.cuenta || '@creandogestion_contabilidad';
    var cat = data.categoria || 'CONTABILIDAD CHILE';
    var ft = window.FUENTES_TIPO || {};
    var fa = window.FUENTES_FA || {};
    var fontFaces = (ft.jakarta ? "@font-face{font-family:'Plus Jakarta Sans';src:url(" + ft.jakarta + ") format('woff2');font-weight:200 900;}" : '') +
      (fa.s ? "@font-face{font-family:'FA6';font-weight:900;src:url(" + fa.s + ") format('woff2');}" : '');
    var deco = (l.variante === 'banda' ? '<div class="v-banda"></div>' : '') +
      (l.variante === 'lateral' ? '<div class="v-lateral"></div>' : '') +
      (l.variante === 'marco' ? '<div class="v-marco"></div>' : '') +
      (l.variante === 'geometrico' ? '<div class="v-geo1"></div><div class="v-geo2"></div><div class="v-geo3"></div>' : '') +
      (l.variante === 'degradado' ? '<div class="v-degradado"></div>' : '') +
      (l.marca ? '<div class="v-num">' + carrEdEsc(l.marca) + '</div>' : '');
    html = '<!doctype html><html lang="es"><head><meta charset="utf-8"><style>' + fontFaces + CARR_ED_CSS + '</style></head><body>' +
      '<div class="slide ' + (dark ? 'dark' : '') + ' ' + (l.variante === 'banda' ? 'v-banda-on' : '') + '"><div class="dots"></div>' + deco +
      (!esCierre ? '<div class="top"><span class="pill">' + carrEdEsc(l.etiquetaTop || cat) + '</span><div class="prog"><span>' + numStr + '</span><div class="prog-bar"><div class="prog-fill" style="width:' + pct + '%"></div></div></div></div>' : '') +
      '<div class="body">' + carrEdHtmlCuerpo(l, cuenta) + '</div>' +
      (!esCierre ? '<div class="foot"><div class="cuenta">' + CARR_ED_IG_SVG + '<span>' + carrEdEsc(cuenta) + '</span></div>' + (cue ? '<div class="cue">' + carrEdEsc(cue) + '</div>' : '') + '</div>' : '') +
      '</div></body></html>';
  }
  if (data.hechoConIa !== false && l.tipo !== 'cierre') {
    var iaBadge = '<div style="position:absolute;right:56px;bottom:14px;font-family:\'Plus Jakarta Sans\',system-ui,sans-serif;font-size:16px;font-weight:700;letter-spacing:.03em;opacity:.55;pointer-events:none;z-index:40">Hecho con IA</div>';
    html = html.replace('</body>', iaBadge + '</body>');
  }
  return typeof kanvaConElementos === 'function' ? kanvaConElementos(html, l, idx, total, data) : html;
}

function carrEdPlantillaNueva(tipo) {
  if (tipo === 'titular') return {tipo: 'titular', kicker: 'Titular', titulo: 'Tu idea *principal* en grande', bajada: 'Bajada breve que explica el valor del carrusel.'};
  if (tipo === 'indice') return {tipo: 'indice', kicker: 'En este carrusel', titulo: 'Lo que vas a *aprender*', items: ['Primer punto clave', 'Segundo punto clave', 'Tercer punto clave']};
  if (tipo === 'numerada') return {tipo: 'numerada', n: 1, titulo: 'Idea *clave* en una frase', texto: 'Explicación breve y directa para dueños de pyme.', fuente: ''};
  if (tipo === 'lista') return {tipo: 'lista', kicker: 'Lista', titulo: 'Ordena tu mes en *3 pasos*', items: [{t: 'Paso 1', d: 'Detalle breve.'}, {t: 'Paso 2', d: 'Detalle breve.'}, {t: 'Paso 3', d: 'Detalle breve.'}]};
  if (tipo === 'versus') return {tipo: 'versus', titulo: 'Versus', izq: {etiqueta: 'Opción A', titulo: 'Sin *orden*', items: ['Punto 1', 'Punto 2']}, der: {etiqueta: 'Opción B', titulo: 'Con *método*', items: ['Punto 1', 'Punto 2']}};
  if (tipo === 'antesdespues') return {tipo: 'antesdespues', antes: {titulo: 'Antes: *a ciegas*', items: ['Problema 1', 'Problema 2']}, despues: {titulo: 'Después: *en orden*', items: ['Resultado 1', 'Resultado 2']}};
  if (tipo === 'cifra') return {tipo: 'cifra', antes: 'Dato clave', numero: '16 %', unidad: 'En cada *boleta*', texto: 'Explicación breve del dato.', fuente: 'Ley 21.133'};
  if (tipo === 'frase') return {tipo: 'frase', texto: 'Lo que no se *anota*, no se puede ordenar.', firma: 'Creando Gestión'};
  if (tipo === 'portada') return {tipo: 'portada', etiquetaTop: 'CREANDO GESTIÓN', dato: 'CLAVE', titulo: 'Tu titular *destacado* aquí.', bajada: 'Bajada breve que explica la promesa del carrusel.'};
  if (tipo === 'mito') return {tipo: 'mito', etiquetaTop: 'MITO O REALIDAD', titulo: 'Creencia común.', no: 'Lo que suele creerse.', si: 'Lo que dice *realmente* la norma.', siDetalle: 'Detalle breve.', fuente: 'Norma legal'};
  if (tipo === 'asisi') return {tipo: 'asisi', etiquetaTop: 'ASÍ NO / ASÍ SÍ', titulo: 'Cómo hacerlo *bien*.', no: 'Error frecuente.', si: 'Forma *correcta* de hacerlo.', siDetalle: 'Detalle práctico.', fuente: 'Norma legal'};
  if (tipo === 'dato') return {tipo: 'dato', etiquetaTop: 'EL DATO', antes: 'Dato clave que debes considerar:', numero: '16 %', unidad: 'en *honorarios*', texto: 'Explicación breve del impacto.', fuente: 'Ley 21.133'};
  if (tipo === 'pregunta') return {tipo: 'pregunta', etiquetaTop: 'PREGUNTA FRECUENTE', pregunta: 'Cuál es tu duda principal?', respuesta: '*Respuesta directa.* Explicación corta y útil.', fuente: 'SII'};
  if (tipo === 'fecha') return {tipo: 'fecha', etiquetaTop: 'FECHA CLAVE', titulo: 'Agéndalo *hoy*.', mes: 'Marzo', dia: '29', semana: 'Lunes · 2027', que: 'Vencimiento *importante*.', detalle: 'Detalle o recordatorio.', fuente: 'SII'};
  if (tipo === 'pasos') return {tipo: 'pasos', etiquetaTop: 'PASO A PASO', titulo: 'Proceso *en orden*.', items: [{titulo: 'Paso 1', detalle: 'Detalle del paso 1.'}, {titulo: 'Paso 2', detalle: 'Detalle del paso 2.'}]};
  if (tipo === 'definicion') return {tipo: 'definicion', etiquetaTop: 'GLOSARIO EN 1 MINUTO', palabra: 'Concepto', categoria: 'Contabilidad Chile', texto: 'Definición clara y *simple* del término.', ejemplo: 'Ejemplo práctico en tu pyme.'};
  if (tipo === 'tip') return {tipo: 'tip', etiquetaTop: 'TIP', n: 1, titulo: 'Consejo *práctico*.', texto: 'Explicación breve de cómo aplicarlo.', fuente: 'Creando Gestión'};
  if (tipo === 'cita') return {tipo: 'cita', fondo: 'oscuro', etiquetaTop: 'REGLA DE ORO', texto: 'Frase clave con *énfasis* aquí.', autor: 'Creando Gestión'};
  if (tipo === 'alerta') return {tipo: 'alerta', etiquetaTop: 'OJO CON ESTO', titulo: 'Error *típico*.', destacado: 'Idea de alerta principal.', texto: 'Explicación breve.', nota: 'Fuente: norma legal'};
  if (tipo === 'comparativa') return {tipo: 'comparativa', etiquetaTop: 'COMPARATIVA', titulo: 'Antes vs. *después*.', a: {etiqueta: 'Antes', valor: '$100.000', detalle: 'Detalle A'}, b: {etiqueta: 'Después', valor: '$116.000', detalle: 'Detalle B'}, resumen: 'Diferencia clave en <strong>1 línea</strong>.'};
  if (tipo === 'formula') return {tipo: 'formula', etiquetaTop: 'LA FÓRMULA', titulo: 'Cálculo *rápido*.', etiqueta: 'FÓRMULA', formula: 'TOTAL ÷ 1,19 = NETO', resultado: 'IVA 19 % = Total − Neto', ejemplo: 'En $119.000: neto *$100.000*.'};
  if (tipo === 'tabla') return {tipo: 'tabla', etiquetaTop: 'TABLA', titulo: 'Resumen de *cifras*.', columnas: ['Concepto', 'Valor'], filas: [['Fila 1', '$100.000'], ['Fila 2', '$200.000']]};
  if (tipo === 'semaforo') return {tipo: 'semaforo', etiquetaTop: 'SEMÁFORO', titulo: 'Qué *sí* y qué *no*.', items: [{luz: 'verde', titulo: 'Aceptado', detalle: 'Con respaldo y del giro.'}, {luz: 'amarillo', titulo: 'Con cuidado', detalle: 'Requiere acreditar razonabilidad.'}, {luz: 'rojo', titulo: 'Rechazado', detalle: 'Gasto personal.'}]};
  if (tipo === 'checklist') return {tipo: 'checklist', etiquetaTop: 'CHECKLIST', titulo: 'Lista de *revisión*.', items: [{titulo: 'Punto 1', detalle: 'Detalle 1.'}, {titulo: 'Punto 2', detalle: 'Detalle 2.'}]};
  if (tipo === 'chat') return {tipo: 'chat', etiquetaTop: 'CONSULTA', titulo: 'Duda *frecuente*.', mensajes: [{rol: 'cliente', quien: 'Cliente pyme', texto: 'Consulta de ejemplo.'}, {rol: 'contador', quien: 'Contador · Creando Gestión', texto: 'Respuesta clara y *directa*.'}]};
  if (tipo === 'iconos') return {tipo: 'iconos', insignia: 'dato', titulo: 'Lo que le entregas a tu *contador*', items: [{icono: 'file-invoice', texto: 'Facturas'}, {icono: 'receipt', texto: 'Boletas'}, {icono: 'building-columns', texto: 'Cartolas'}, {icono: 'users', texto: 'Sueldos'}], variante: 'banda'};
  if (tipo === 'grafico') return {tipo: 'grafico', titulo: 'Retención de honorarios por año', items: [['2026', '15,25 %', 15.25], ['2027', '16 %', 16], ['2028', '17 %', 17]], texto: 'Sube cada año hasta 2028.', fuente: 'Ley 21.133', variante: 'lateral'};
  if (tipo === 'medidor') return {tipo: 'medidor', insignia: 'alerta', titulo: 'Tu riesgo si mezclas *tu plata* con la de la empresa', valor: 80, nivel: 'NIVEL ALTO', texto: 'Gastos personales pagados por la empresa son gasto rechazado.', variante: 'marco'};
  if (tipo === 'linea') return {tipo: 'linea', insignia: 'plazo', titulo: 'Tu año tributario', items: [['31 dic', 'Cierre del año comercial'], ['29 mar', 'DJ 1887 y 1879'], ['abril', 'Declaración de Renta (F22)']], fuente: 'Res. Ex. SII 135/2026'};
  if (tipo === 'calculo') return {tipo: 'calculo', insignia: 'propyme', titulo: 'Tu venta, *por dentro*', items: [['', 'Total cobrado', '$1.190.000'], ['÷', '1,19', ''], ['−', 'IVA 19 %', '$190.000']], total: ['Neto (es tuyo)', '$1.000.000'], fuente: 'DL 825', marca: '19'};
  if (tipo === 'quiz') return {tipo: 'quiz', pregunta: 'Si no vendiste nada este mes, ¿presentas el F29?', opciones: ['No, solo si vendo', 'Sí, sin movimiento', 'Solo en abril'], variante: 'degradado'};
  if (tipo === 'quizrespuesta') return {tipo: 'quizrespuesta', pregunta: 'Si no vendiste nada este mes, ¿presentas el F29?', opciones: ['No, solo si vendo', 'Sí, sin movimiento', 'Solo en abril'], correcta: 1, explicacion: 'Mientras la empresa exista, el F29 se presenta *cada mes*.', fuente: 'Art. 65 DL 825'};
  if (tipo === 'caso') return {tipo: 'caso', titulo: 'Caso: Comercial Cachapoal Ltda. (ficticio)', etapas: [{etapa: 'Situación', texto: 'Vendía por redes sin boletas.'}, {etapa: 'Problema', texto: 'El SII detectó los depósitos.'}, {etapa: 'Solución', texto: 'Inició actividades y regularizó con su contador.'}]};
  return {tipo: 'cierre', leccion: 'Ordenar a tiempo te da *tranquilidad*.'};
}

function carrEdSyncEstiloUI(est) {
  document.querySelectorAll('#carrEstiloSwitch button').forEach(function (b) {
    b.classList.toggle('primary', b.dataset.cestilo === est);
  });
}

function carrEdToggleUI(activar) {
  carrEdActivo = !!activar;
  if ($('hStageHistoria')) $('hStageHistoria').hidden = carrEdActivo;
  if ($('hInspHistoria')) $('hInspHistoria').hidden = carrEdActivo;
  if ($('hControlesHistoria')) $('hControlesHistoria').hidden = carrEdActivo;
  if ($('carrEdStage')) $('carrEdStage').hidden = !carrEdActivo;
  if ($('carrEdInsp')) $('carrEdInsp').hidden = !carrEdActivo;
  if ($('carrManSoportesBox')) $('carrManSoportesBox').hidden = !(carrEdActivo && carrEdEsManuscrita(carrEdData));
}

function carrEdTodasPlantillas() {
  return CARRUSEL_PLANTILLAS.concat(typeof CARRUSEL_PLANTILLAS_MAN !== 'undefined' ? CARRUSEL_PLANTILLAS_MAN : []);
}

function carrEdSeleccionarPlantilla(id) {
  var sel = $('carrPlantillaSel');
  if (sel && sel.value !== (id || '')) sel.value = id || '';
  if (!id) {
    carrEdToggleUI(false);
    return;
  }
  var p = carrEdTodasPlantillas().find(function (x) { return x.id === id; });
  if (!p) return;
  carrEdData = JSON.parse(JSON.stringify({
    slug: p.slug,
    titulo: p.titulo,
    estilo: p.estilo || undefined,
    soporte: p.soporte || undefined,
    serie: p.serie || undefined,
    categoria: p.categoria,
    cuenta: p.cuenta || '@creandogestion_contabilidad',
    hechoConIa: true,
    pie: p.pie || '',
    laminas: p.laminas,
  }));
  carrEdSel = 0;
  carrEdTab = 'lamina';
  carrEdSyncEstiloUI(p.estilo === 'manuscrita' ? 'manuscrita' : p.estilo === 'tipografico' ? 'tipografico' : 'clasico');
  carrEdToggleUI(true);
  carrEdRender();
}

function carrEdPintarPreview() {
  var frame = $('carrEdFrame');
  if (!frame || !carrEdData) return;
  var lams = carrEdData.laminas || [];
  if (carrEdSel >= lams.length) carrEdSel = Math.max(0, lams.length - 1);
  frame.srcdoc = carrEdHtmlDoc(carrEdData, carrEdSel);
  if ($('carrEdBadge')) $('carrEdBadge').textContent = (carrEdSel + 1) + ' / ' + lams.length;
  if ($('carrEdNum')) $('carrEdNum').textContent = 'Lámina ' + (carrEdSel + 1) + ' de ' + lams.length;
  if ($('carrEdTitulo')) $('carrEdTitulo').value = carrEdData.titulo || '';
  if ($('carrEdFactLam')) $('carrEdFactLam').textContent = String(lams.length);
  if ($('carrEdFactTipo')) {
    $('carrEdFactTipo').textContent = lams[carrEdSel] ? carrEdTipoNombre(lams[carrEdSel].tipo) : '—';
  }
}

function carrEdPintarStrip() {
  var strip = $('carrEdStrip');
  if (!strip || !carrEdData) return;
  strip.innerHTML = '';
  (carrEdData.laminas || []).forEach(function (l, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn sm' + (i === carrEdSel ? ' primary' : '');
    b.textContent = (i + 1) + '. ' + carrEdTipoNombre(l.tipo);
    b.addEventListener('click', function () {
      carrEdSel = i;
      carrEdRender();
    });
    strip.appendChild(b);
  });
}

function carrEdCampo(parent, label, val, onChange, multiline) {
  var lab = document.createElement('label');
  lab.className = 'f';
  lab.textContent = label;
  var el = document.createElement(multiline ? 'textarea' : 'input');
  if (!multiline) el.type = 'text';
  else el.rows = 3;
  el.value = val == null ? '' : String(val);
  el.addEventListener('input', function (e) {
    onChange(e.target.value);
    carrEdPintarPreview();
  });
  lab.appendChild(el);
  parent.appendChild(lab);
}

function carrEdPintarInspector() {
  var box = $('carrEdInspector');
  if (!box || !carrEdData) return;
  document.querySelectorAll('#carrEdInsp [data-cetab]').forEach(function (b) {
    b.setAttribute('aria-selected', String(b.dataset.cetab === carrEdTab));
  });
  box.innerHTML = '';

  var esMan = carrEdEsManuscrita(carrEdData);
  var esTipo = carrEdEsTipografico(carrEdData, null);
  if (carrEdTab === 'pie') {
    if (esTipo || esMan) {
      carrEdCampo(box, 'Nombre de serie (encabezado)', carrEdData.serie || '', function (v) { carrEdData.serie = v; }, false);
    }
    carrEdCampo(box, 'Categoría por defecto', carrEdData.categoria || '', function (v) { carrEdData.categoria = v; }, false);
    carrEdCampo(box, 'Texto de publicación (Instagram / TikTok)', carrEdData.pie || '', function (v) {
      carrEdData.pie = v;
      carrEdValidarPie();
    }, true);
    var labIa = document.createElement('label');
    labIa.className = 'note voz-toggle';
    var chkIa = document.createElement('input');
    chkIa.type = 'checkbox';
    chkIa.checked = carrEdData.hechoConIa !== false;
    chkIa.addEventListener('change', function () {
      carrEdData.hechoConIa = chkIa.checked;
      carrEdPintarPreview();
    });
    labIa.append(chkIa, ' Etiqueta «Hecho con IA»');
    box.appendChild(labIa);
    var av = document.createElement('div');
    av.id = 'carrEdPieAviso';
    av.className = 'msg';
    box.appendChild(av);
    var btnCop = document.createElement('button');
    btnCop.type = 'button'; btnCop.className = 'btn'; btnCop.textContent = 'Copiar texto de publicación';
    btnCop.addEventListener('click', function (e) { copiar(carrEdData.pie || '', e.target); });
    box.appendChild(btnCop);
    carrEdValidarPie();
    return;
  }
  if (carrEdTab === 'elementos') {
    if (typeof kanvaPintarPanel === 'function') kanvaPintarPanel(box, carrEdData, carrEdSel);
    return;
  }

  var lams = carrEdData.laminas || [];
  var l = lams[carrEdSel];
  if (!l) return;
  esTipo = carrEdEsTipografico(carrEdData, l);

  // Selector de tipo + fondo + acciones
  var rowTop = document.createElement('div');
  rowTop.className = 'row';
  rowTop.style.cssText = 'gap:8px;align-items:flex-end';
  var labTipo = document.createElement('label');
  labTipo.className = 'f'; labTipo.style.flex = '1'; labTipo.textContent = 'Tipo de lámina';
  var selTipo = document.createElement('select');
  var listaTipos = esMan && typeof CARRUSEL_TIPOS_MAN !== 'undefined' ? CARRUSEL_TIPOS_MAN : (esTipo ? CARRUSEL_TIPOS_TIPO : CARRUSEL_TIPOS);
  listaTipos.forEach(function (t) {
    var opt = document.createElement('option'); opt.value = t.id; opt.textContent = t.nombre; selTipo.appendChild(opt);
  });
  selTipo.value = l.tipo;
  selTipo.addEventListener('change', function (e) {
    var nueva = esMan && typeof manPlantillaNueva === 'function' ? manPlantillaNueva(e.target.value) : carrEdPlantillaNueva(e.target.value);
    if (l.etiquetaTop && !esTipo && !esMan) nueva.etiquetaTop = l.etiquetaTop;
    if (esMan && l.soporte && !nueva.soporte) nueva.soporte = l.soporte;
    lams[carrEdSel] = nueva;
    carrEdRender();
  });
  labTipo.appendChild(selTipo);
  rowTop.appendChild(labTipo);

  if (esMan) {
    // En modo Manuscrito el soporte se elige con el selector de 31 miniaturas a la izquierda
  } else if (esTipo) {
    var labFon = document.createElement('label');
    labFon.className = 'f'; labFon.style.width = '126px'; labFon.textContent = 'Fondo';
    var selFon = document.createElement('select');
    [['', 'Automático'], ['crema', 'Crema'], ['marino', 'Marino'], ['ambar', 'Ámbar']].forEach(function (o) {
      var opt = document.createElement('option'); opt.value = o[0]; opt.textContent = o[1]; selFon.appendChild(opt);
    });
    selFon.value = l.fondo || '';
    selFon.addEventListener('change', function (e) {
      l.fondo = e.target.value || undefined;
      carrEdPintarPreview();
    });
    labFon.appendChild(selFon);
    rowTop.appendChild(labFon);
  } else {
    var labDark = document.createElement('label');
    labDark.className = 'note voz-toggle';
    labDark.style.marginBottom = '8px';
    var chkDark = document.createElement('input');
    chkDark.type = 'checkbox';
    chkDark.checked = (l.tipo === 'portada' && l.fondo !== 'claro') || l.fondo === 'oscuro';
    chkDark.addEventListener('change', function (e) {
      if (l.tipo === 'portada') l.fondo = e.target.checked ? 'oscuro' : 'claro';
      else l.fondo = e.target.checked ? 'oscuro' : undefined;
      carrEdPintarPreview();
    });
    labDark.append(chkDark, ' Fondo oscuro');
    rowTop.appendChild(labDark);
  }
  box.appendChild(rowTop);

  if (esMan && typeof manPintarInspectorCampos === 'function') {
    var notaMk = document.createElement('p');
    notaMk.className = 'small';
    notaMk.style.cssText = 'margin:0;color:var(--muted)';
    notaMk.textContent = 'Marcas: *amarillo* · {{verde}} · _subrayado_ · ((círculo)) · [[recuadro]] · ~tachado~ · !!rojo!!';
    box.appendChild(notaMk);
    manPintarInspectorCampos(box, l, l.soporte || carrEdData.soporte || 'cuaderno');
  } else {
  if (!esTipo && l.tipo !== 'cierre') {
    carrEdCampo(box, 'Etiqueta superior', l.etiquetaTop || '', function (v) { l.etiquetaTop = v; }, false);
    var rowKv1 = document.createElement('div');
    rowKv1.className = 'row';
    rowKv1.style.cssText = 'gap:8px';
    var labIns = document.createElement('label');
    labIns.className = 'f'; labIns.style.flex = '1'; labIns.textContent = 'Insignia (KANVA)';
    var selIns = document.createElement('select');
    [['', 'Ninguna'], ['alerta', 'Alerta SII'], ['propyme', 'Pro Pyme'], ['dato', 'Dato clave'], ['laboral', 'Laboral'], ['plazo', 'Plazo']].forEach(function (o) {
      var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; selIns.appendChild(op);
    });
    selIns.value = l.insignia || '';
    selIns.addEventListener('change', function (e) { l.insignia = e.target.value || undefined; carrEdPintarPreview(); });
    labIns.appendChild(selIns);
    var labVar = document.createElement('label');
    labVar.className = 'f'; labVar.style.flex = '1'; labVar.textContent = 'Variante de fondo';
    var selVar = document.createElement('select');
    [['', 'Ninguna'], ['banda', 'Banda superior'], ['lateral', 'Barra lateral'], ['marco', 'Marco'], ['geometrico', 'Geométrico'], ['degradado', 'Degradado']].forEach(function (o) {
      var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; selVar.appendChild(op);
    });
    selVar.value = l.variante || '';
    selVar.addEventListener('change', function (e) { l.variante = e.target.value || undefined; carrEdPintarPreview(); });
    labVar.appendChild(selVar);
    rowKv1.append(labIns, labVar);
    box.appendChild(rowKv1);
    var rowKv2 = document.createElement('div');
    rowKv2.className = 'row';
    rowKv2.style.cssText = 'gap:8px';
    var labIc = document.createElement('label');
    labIc.className = 'f'; labIc.style.flex = '1'; labIc.textContent = 'Ícono en ficha (FA6)';
    var inpIc = document.createElement('input');
    inpIc.type = 'text'; inpIc.placeholder = 'ej: file-invoice-dollar'; inpIc.value = l.icono || '';
    inpIc.addEventListener('input', function (e) { l.icono = e.target.value.trim() || undefined; carrEdPintarPreview(); });
    labIc.appendChild(inpIc);
    var labMk = document.createElement('label');
    labMk.className = 'f'; labMk.style.width = '120px'; labMk.textContent = 'Marca (n°)';
    var inpMk = document.createElement('input');
    inpMk.type = 'text'; inpMk.placeholder = 'ej: 19'; inpMk.value = l.marca || '';
    inpMk.addEventListener('input', function (e) { l.marca = e.target.value.trim() || undefined; carrEdPintarPreview(); });
    labMk.appendChild(inpMk);
    rowKv2.append(labIc, labMk);
    box.appendChild(rowKv2);
  }

  if (l.tipo === 'titular') {
    carrEdCampo(box, 'Kicker (sobre el titular)', l.kicker || '', function (v) { l.kicker = v; }, false);
    carrEdCampo(box, 'Titular (*palabra* = acento)', l.titulo || '', function (v) { l.titulo = v; }, true);
    carrEdCampo(box, 'Bajada', l.bajada || '', function (v) { l.bajada = v; }, true);
  } else if (l.tipo === 'indice') {
    carrEdCampo(box, 'Kicker', l.kicker || '', function (v) { l.kicker = v; }, false);
    carrEdCampo(box, 'Título (*palabra* = acento)', l.titulo || '', function (v) { l.titulo = v; }, false);
    carrEdCampo(box, 'Ítems (1 por línea)', (l.items || []).join('\n'), function (v) {
      l.items = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    }, true);
  } else if (l.tipo === 'numerada') {
    carrEdCampo(box, 'Número (01, 02…)', l.n || 1, function (v) { l.n = Number(v) || 1; }, false);
    carrEdCampo(box, 'Titular (*palabra* = acento)', l.titulo || '', function (v) { l.titulo = v; }, true);
    carrEdCampo(box, 'Texto explicativo', l.texto || '', function (v) { l.texto = v; }, true);
    carrEdCampo(box, 'Fuente legal (opcional)', l.fuente || '', function (v) { l.fuente = v; }, false);
  } else if (l.tipo === 'lista') {
    carrEdCampo(box, 'Kicker', l.kicker || '', function (v) { l.kicker = v; }, false);
    carrEdCampo(box, 'Título (*palabra* = acento)', l.titulo || '', function (v) { l.titulo = v; }, false);
    var txtLis = (l.items || []).map(function (it) {
      return typeof it === 'string' ? it : ((it.t || it.titulo || '') + ((it.d || it.detalle) ? ' | ' + (it.d || it.detalle) : ''));
    }).join('\n');
    carrEdCampo(box, 'Ítems (1 por línea: «Título | detalle opcional»)', txtLis, function (v) {
      l.items = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(function (line) {
        var pts = line.split('|');
        return pts.length > 1 ? {t: pts[0].trim(), d: pts.slice(1).join('|').trim()} : pts[0].trim();
      });
    }, true);
  } else if (l.tipo === 'versus') {
    l.izq = l.izq || {}; l.der = l.der || {};
    carrEdCampo(box, 'Sello central', l.titulo || 'Versus', function (v) { l.titulo = v; }, false);
    carrEdCampo(box, 'Izquierda · Etiqueta', l.izq.etiqueta || '', function (v) { l.izq.etiqueta = v; }, false);
    carrEdCampo(box, 'Izquierda · Título (*acento*)', l.izq.titulo || '', function (v) { l.izq.titulo = v; }, false);
    carrEdCampo(box, 'Izquierda · Puntos (1 por línea)', (l.izq.items || []).join('\n'), function (v) { l.izq.items = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean); }, true);
    carrEdCampo(box, 'Derecha · Etiqueta', l.der.etiqueta || '', function (v) { l.der.etiqueta = v; }, false);
    carrEdCampo(box, 'Derecha · Título (*acento*)', l.der.titulo || '', function (v) { l.der.titulo = v; }, false);
    carrEdCampo(box, 'Derecha · Puntos (1 por línea)', (l.der.items || []).join('\n'), function (v) { l.der.items = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean); }, true);
  } else if (l.tipo === 'antesdespues') {
    l.antes = l.antes || {}; l.despues = l.despues || {};
    carrEdCampo(box, 'Antes · Título (*acento*)', l.antes.titulo || '', function (v) { l.antes.titulo = v; }, false);
    carrEdCampo(box, 'Antes · Puntos tachados (1 por línea)', (l.antes.items || []).join('\n'), function (v) { l.antes.items = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean); }, true);
    carrEdCampo(box, 'Después · Título (*acento*)', l.despues.titulo || '', function (v) { l.despues.titulo = v; }, false);
    carrEdCampo(box, 'Después · Puntos ✓ (1 por línea)', (l.despues.items || []).join('\n'), function (v) { l.despues.items = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean); }, true);
  } else if (l.tipo === 'cifra') {
    carrEdCampo(box, 'Kicker (sobre el número)', l.antes || '', function (v) { l.antes = v; }, false);
    carrEdCampo(box, 'Número gigante', l.numero || '', function (v) { l.numero = v; }, false);
    carrEdCampo(box, 'Unidad (*acento*)', l.unidad || '', function (v) { l.unidad = v; }, false);
    carrEdCampo(box, 'Texto explicativo', l.texto || '', function (v) { l.texto = v; }, true);
    carrEdCampo(box, 'Fuente legal (opcional)', l.fuente || '', function (v) { l.fuente = v; }, false);
  } else if (l.tipo === 'frase') {
    carrEdCampo(box, 'Frase (*palabra* = caja oscura)', l.texto || '', function (v) { l.texto = v; }, true);
    carrEdCampo(box, 'Firma', l.firma || '', function (v) { l.firma = v; }, false);
  } else if (l.tipo === 'portada') {
    carrEdCampo(box, 'Sello destacado (opcional)', l.dato || '', function (v) { l.dato = v; }, false);
    carrEdCampo(box, 'Titular (*palabra* = acento)', l.titulo || '', function (v) { l.titulo = v; }, true);
    carrEdCampo(box, 'Bajada', l.bajada || '', function (v) { l.bajada = v; }, true);
  } else if (l.tipo === 'mito' || l.tipo === 'asisi') {
    carrEdCampo(box, 'Título (*palabra* = acento)', l.titulo || '', function (v) { l.titulo = v; }, false);
    carrEdCampo(box, l.tipo === 'mito' ? '✗ Mito' : '✗ Así no', l.no || '', function (v) { l.no = v; }, true);
    carrEdCampo(box, 'Subtítulo (opcional)', l.noDetalle || '', function (v) { l.noDetalle = v; }, false);
    carrEdCampo(box, l.tipo === 'mito' ? '✓ Realidad (*énfasis*)' : '✓ Así sí (*énfasis*)', l.si || '', function (v) { l.si = v; }, true);
    carrEdCampo(box, 'Detalle adicional (opcional)', l.siDetalle || '', function (v) { l.siDetalle = v; }, false);
    carrEdCampo(box, 'Fuente legal', l.fuente || '', function (v) { l.fuente = v; }, false);
  } else if (l.tipo === 'dato') {
    carrEdCampo(box, 'Texto previo (antes del número)', l.antes || '', function (v) { l.antes = v; }, false);
    carrEdCampo(box, 'Número protagonista', l.numero || '', function (v) { l.numero = v; }, false);
    carrEdCampo(box, 'Unidad (*énfasis*)', l.unidad || '', function (v) { l.unidad = v; }, false);
    carrEdCampo(box, 'Explicación (*énfasis*)', l.texto || '', function (v) { l.texto = v; }, true);
    carrEdCampo(box, 'Fuente legal', l.fuente || '', function (v) { l.fuente = v; }, false);
  } else if (l.tipo === 'pregunta') {
    carrEdCampo(box, 'Pregunta (sin «¿» inicial)', l.pregunta || '', function (v) { l.pregunta = v; }, true);
    carrEdCampo(box, 'Respuesta (*resaltado* en ámbar)', l.respuesta || '', function (v) { l.respuesta = v; }, true);
    carrEdCampo(box, 'Fuente legal', l.fuente || '', function (v) { l.fuente = v; }, false);
  } else if (l.tipo === 'fecha') {
    carrEdCampo(box, 'Título (*énfasis*)', l.titulo || '', function (v) { l.titulo = v; }, false);
    carrEdCampo(box, 'Mes', l.mes || '', function (v) { l.mes = v; }, false);
    carrEdCampo(box, 'Día', l.dia || '', function (v) { l.dia = v; }, false);
    carrEdCampo(box, 'Día semana / año', l.semana || '', function (v) { l.semana = v; }, false);
    carrEdCampo(box, 'Qué vence (*énfasis*)', l.que || '', function (v) { l.que = v; }, true);
    carrEdCampo(box, 'Detalle', l.detalle || '', function (v) { l.detalle = v; }, true);
    carrEdCampo(box, 'Fuente legal', l.fuente || '', function (v) { l.fuente = v; }, false);
  } else if (l.tipo === 'pasos' || l.tipo === 'checklist') {
    carrEdCampo(box, 'Título (*énfasis*)', l.titulo || '', function (v) { l.titulo = v; }, false);
    var txtItems = (l.items || []).map(function (it) { return (it.titulo || '') + (it.detalle ? ' | ' + it.detalle : ''); }).join('\n');
    carrEdCampo(box, 'Ítems (1 por línea: «Título | detalle»)', txtItems, function (v) {
      l.items = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(function (line) {
        var pts = line.split('|');
        return {titulo: (pts[0] || '').trim(), detalle: (pts.slice(1).join('|') || '').trim()};
      });
    }, true);
    carrEdCampo(box, 'Nota / fuente al pie (opcional)', l.nota || '', function (v) { l.nota = v; }, false);
  } else if (l.tipo === 'definicion') {
    carrEdCampo(box, 'Palabra / sigla', l.palabra || '', function (v) { l.palabra = v; }, false);
    carrEdCampo(box, 'Categoría', l.categoria || '', function (v) { l.categoria = v; }, false);
    carrEdCampo(box, 'Definición (*énfasis*)', l.texto || '', function (v) { l.texto = v; }, true);
    carrEdCampo(box, 'Ejemplo o nota destacada', l.ejemplo || '', function (v) { l.ejemplo = v; }, true);
    carrEdCampo(box, 'Fuente legal (opcional)', l.fuente || '', function (v) { l.fuente = v; }, false);
  } else if (l.tipo === 'tip') {
    carrEdCampo(box, 'Número del tip', l.n || 1, function (v) { l.n = Number(v) || 1; }, false);
    carrEdCampo(box, 'Título (*énfasis*)', l.titulo || '', function (v) { l.titulo = v; }, false);
    carrEdCampo(box, 'Explicación (*énfasis*)', l.texto || '', function (v) { l.texto = v; }, true);
    carrEdCampo(box, 'Fuente legal', l.fuente || '', function (v) { l.fuente = v; }, false);
  } else if (l.tipo === 'cita') {
    carrEdCampo(box, 'Frase (*énfasis* en ámbar)', l.texto || '', function (v) { l.texto = v; }, true);
    carrEdCampo(box, 'Autor / marca', l.autor || '', function (v) { l.autor = v; }, false);
  } else if (l.tipo === 'alerta') {
    carrEdCampo(box, 'Título (*énfasis*)', l.titulo || '', function (v) { l.titulo = v; }, false);
    carrEdCampo(box, 'Destacado superior', l.destacado || '', function (v) { l.destacado = v; }, false);
    carrEdCampo(box, 'Texto principal', l.texto || '', function (v) { l.texto = v; }, true);
    carrEdCampo(box, 'Puntos (1 por línea, opcional)', (l.puntos || []).join('\n'), function (v) {
      l.puntos = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    }, true);
    carrEdCampo(box, 'Nota / fuente al pie', l.nota || '', function (v) { l.nota = v; }, false);
  } else if (l.tipo === 'comparativa') {
    l.a = l.a || {}; l.b = l.b || {};
    carrEdCampo(box, 'Título (*énfasis*)', l.titulo || '', function (v) { l.titulo = v; }, false);
    carrEdCampo(box, 'Columna A (etiqueta | valor | detalle)', [l.a.etiqueta || '', l.a.valor || '', l.a.detalle || ''].join(' | '), function (v) {
      var p = v.split('|'); l.a = {etiqueta: (p[0] || '').trim(), valor: (p[1] || '').trim(), detalle: (p.slice(2).join('|') || '').trim()};
    }, false);
    carrEdCampo(box, 'Columna B destacada (etiqueta | valor | detalle)', [l.b.etiqueta || '', l.b.valor || '', l.b.detalle || ''].join(' | '), function (v) {
      var p = v.split('|'); l.b = {etiqueta: (p[0] || '').trim(), valor: (p[1] || '').trim(), detalle: (p.slice(2).join('|') || '').trim()};
    }, false);
    carrEdCampo(box, 'Franja resumen inferior', l.resumen || '', function (v) { l.resumen = v; }, false);
  } else if (l.tipo === 'formula') {
    carrEdCampo(box, 'Título (*énfasis*)', l.titulo || '', function (v) { l.titulo = v; }, false);
    carrEdCampo(box, 'Etiqueta de caja oscura', l.etiqueta || '', function (v) { l.etiqueta = v; }, false);
    carrEdCampo(box, 'Fórmula principal', l.formula || '', function (v) { l.formula = v; }, false);
    carrEdCampo(box, 'Resultado / aclaración', l.resultado || '', function (v) { l.resultado = v; }, false);
    carrEdCampo(box, 'Ejemplo práctico', l.ejemplo || '', function (v) { l.ejemplo = v; }, false);
    carrEdCampo(box, 'Detalle del ejemplo', l.detalle || '', function (v) { l.detalle = v; }, false);
    carrEdCampo(box, 'Nota / fuente al pie', l.nota || '', function (v) { l.nota = v; }, false);
  } else if (l.tipo === 'tabla') {
    carrEdCampo(box, 'Título (*énfasis*)', l.titulo || '', function (v) { l.titulo = v; }, false);
    carrEdCampo(box, 'Columnas (separadas por |)', (l.columnas || []).join(' | '), function (v) {
      l.columnas = v.split('|').map(function (s) { return s.trim(); }).filter(Boolean);
    }, false);
    carrEdCampo(box, 'Filas (1 por línea, celdas con |)', (l.filas || []).map(function (r) { return r.join(' | '); }).join('\n'), function (v) {
      l.filas = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(function (row) {
        return row.split('|').map(function (c) { return c.trim(); });
      });
    }, true);
    carrEdCampo(box, 'Nota / fuente al pie', l.nota || '', function (v) { l.nota = v; }, false);
  } else if (l.tipo === 'semaforo') {
    carrEdCampo(box, 'Título (*énfasis*)', l.titulo || '', function (v) { l.titulo = v; }, false);
    var txtSem = (l.items || []).map(function (it) { return (it.luz || 'verde') + ' | ' + (it.titulo || '') + ' | ' + (it.detalle || ''); }).join('\n');
    carrEdCampo(box, 'Luces (1 por línea: «verde/amarillo/rojo | Título | detalle»)', txtSem, function (v) {
      l.items = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(function (line) {
        var p = line.split('|');
        return {luz: (p[0] || 'verde').trim().toLowerCase(), titulo: (p[1] || '').trim(), detalle: (p.slice(2).join('|') || '').trim()};
      });
    }, true);
    carrEdCampo(box, 'Nota / fuente al pie', l.nota || '', function (v) { l.nota = v; }, false);
  } else if (l.tipo === 'chat') {
    carrEdCampo(box, 'Título (*énfasis*)', l.titulo || '', function (v) { l.titulo = v; }, false);
    var txtChat = (l.mensajes || []).map(function (m) { return (m.rol === 'contador' ? 'contador' : 'cliente') + ' | ' + (m.quien || '') + ' | ' + (m.texto || ''); }).join('\n');
    carrEdCampo(box, 'Mensajes (1 por línea: «cliente/contador | Nombre | texto»)', txtChat, function (v) {
      l.mensajes = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(function (line) {
        var p = line.split('|');
        return {rol: (p[0] || 'cliente').trim().toLowerCase() === 'contador' ? 'contador' : 'cliente', quien: (p[1] || '').trim(), texto: (p.slice(2).join('|') || '').trim()};
      });
    }, true);
  } else if (l.tipo === 'iconos') {
    carrEdCampo(box, 'Título (*énfasis*)', l.titulo || '', function (v) { l.titulo = v; }, false);
    var txtIco = (l.items || []).map(function (it) { return (it.icono || '') + ' | ' + (it.texto || it.t || '') + (it.detalle ? ' | ' + it.detalle : ''); }).join('\n');
    carrEdCampo(box, 'Fichas (1 por línea: «ícono FA6 | texto | detalle opcional»)', txtIco, function (v) {
      l.items = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(function (line) {
        var p = line.split('|');
        var o = {icono: (p[0] || '').trim(), texto: (p[1] || '').trim()};
        if (p[2] && p[2].trim()) o.detalle = p.slice(2).join('|').trim();
        return o;
      });
    }, true);
    carrEdCampo(box, 'Nota al pie (opcional)', l.nota || '', function (v) { l.nota = v || undefined; }, false);
    carrEdCampo(box, 'Fuente legal (opcional)', l.fuente || '', function (v) { l.fuente = v || undefined; }, false);
  } else if (l.tipo === 'grafico') {
    carrEdCampo(box, 'Título (*énfasis*)', l.titulo || '', function (v) { l.titulo = v; }, false);
    var txtGr = (l.items || []).map(function (r) { return [r[0] || '', r[1] || '', r[2] != null ? r[2] : ''].join(' | '); }).join('\n');
    carrEdCampo(box, 'Barras (1 por línea: «etiqueta | texto valor | número»)', txtGr, function (v) {
      l.items = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(function (line) {
        var p = line.split('|').map(function (c) { return c.trim(); });
        return p[2] !== undefined && p[2] !== '' ? [p[0] || '', p[1] || '', Number(p[2]) || carrEdNumOf(p[2])] : [p[0] || '', p[1] || ''];
      });
    }, true);
    carrEdCampo(box, 'Texto explicativo (opcional)', l.texto || '', function (v) { l.texto = v || undefined; }, true);
    carrEdCampo(box, 'Fuente legal (opcional)', l.fuente || '', function (v) { l.fuente = v || undefined; }, false);
  } else if (l.tipo === 'medidor') {
    carrEdCampo(box, 'Título (*énfasis*)', l.titulo || '', function (v) { l.titulo = v; }, false);
    carrEdCampo(box, 'Porcentaje (0 a 100)', l.valor != null ? l.valor : 80, function (v) { l.valor = Number(v) || 0; }, false);
    carrEdCampo(box, 'Etiqueta de nivel (ej: NIVEL ALTO)', l.nivel || '', function (v) { l.nivel = v; }, false);
    carrEdCampo(box, 'Texto explicativo', l.texto || '', function (v) { l.texto = v; }, true);
    carrEdCampo(box, 'Fuente legal (opcional)', l.fuente || '', function (v) { l.fuente = v || undefined; }, false);
  } else if (l.tipo === 'linea') {
    carrEdCampo(box, 'Título (*énfasis*)', l.titulo || '', function (v) { l.titulo = v; }, false);
    var txtLn = (l.items || []).map(function (x) { return (x[0] || '') + ' | ' + (x[1] || ''); }).join('\n');
    carrEdCampo(box, 'Hitos (1 por línea: «fecha/etapa | descripción»)', txtLn, function (v) {
      l.items = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(function (line) {
        var p = line.split('|');
        return [(p[0] || '').trim(), (p.slice(1).join('|') || '').trim()];
      });
    }, true);
    carrEdCampo(box, 'Fuente legal (opcional)', l.fuente || '', function (v) { l.fuente = v || undefined; }, false);
  } else if (l.tipo === 'calculo') {
    carrEdCampo(box, 'Título (*énfasis*)', l.titulo || '', function (v) { l.titulo = v; }, false);
    var txtCa = (l.items || []).map(function (x) { return (x[0] || '') + ' | ' + (x[1] || '') + ' | ' + (x[2] || ''); }).join('\n');
    carrEdCampo(box, 'Filas (1 por línea: «operador | concepto | monto»)', txtCa, function (v) {
      l.items = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(function (line) {
        var p = line.split('|');
        return [(p[0] || '').trim(), (p[1] || '').trim(), (p.slice(2).join('|') || '').trim()];
      });
    }, true);
    var totStr = l.total ? (l.total[0] || '') + ' | ' + (l.total[1] || '') : '';
    carrEdCampo(box, 'Total («etiqueta | monto»)', totStr, function (v) {
      if (!v.trim()) { delete l.total; return; }
      var p = v.split('|');
      l.total = [(p[0] || '').trim(), (p.slice(1).join('|') || '').trim()];
    }, false);
    carrEdCampo(box, 'Nota al pie (opcional)', l.texto || '', function (v) { l.texto = v || undefined; }, false);
    carrEdCampo(box, 'Fuente legal (opcional)', l.fuente || '', function (v) { l.fuente = v || undefined; }, false);
  } else if (l.tipo === 'quiz' || l.tipo === 'quizrespuesta') {
    carrEdCampo(box, 'Pregunta (*énfasis*)', l.pregunta || '', function (v) { l.pregunta = v; }, true);
    carrEdCampo(box, 'Opciones (1 por línea, máx. 4)', (l.opciones || []).join('\n'), function (v) {
      l.opciones = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    }, true);
    if (l.tipo === 'quizrespuesta') {
      var labCor = document.createElement('label');
      labCor.className = 'f'; labCor.textContent = 'Opción correcta';
      var selCor = document.createElement('select');
      [['0', 'A (1ª opción)'], ['1', 'B (2ª opción)'], ['2', 'C (3ª opción)'], ['3', 'D (4ª opción)']].forEach(function (o) {
        var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; selCor.appendChild(op);
      });
      selCor.value = String(l.correcta != null ? l.correcta : 0);
      selCor.addEventListener('change', function (e) { l.correcta = Number(e.target.value) || 0; carrEdPintarPreview(); });
      labCor.appendChild(selCor);
      box.appendChild(labCor);
      carrEdCampo(box, 'Explicación (*énfasis*)', l.explicacion || '', function (v) { l.explicacion = v; }, true);
      carrEdCampo(box, 'Fuente legal (opcional)', l.fuente || '', function (v) { l.fuente = v || undefined; }, false);
    } else {
      carrEdCampo(box, 'Nota al pie (opcional)', l.texto || '', function (v) { l.texto = v || undefined; }, false);
    }
  } else if (l.tipo === 'caso') {
    carrEdCampo(box, 'Título (*énfasis*)', l.titulo || '', function (v) { l.titulo = v; }, false);
    var txtCs = (l.etapas || []).map(function (x) { return (x.etapa || '') + ' | ' + (x.texto || '') + (x.icono ? ' | ' + x.icono : ''); }).join('\n');
    carrEdCampo(box, 'Etapas (1 por línea: «Etapa | texto | ícono opcional»)', txtCs, function (v) {
      l.etapas = v.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(function (line) {
        var p = line.split('|');
        var o = {etapa: (p[0] || '').trim(), texto: (p[1] || '').trim()};
        if (p[2] && p[2].trim()) o.icono = p[2].trim();
        return o;
      });
    }, true);
    carrEdCampo(box, 'Nota al pie (opcional)', l.nota || '', function (v) { l.nota = v || undefined; }, false);
  } else if (l.tipo === 'cierre') {
    carrEdCampo(box, 'Lección final (*énfasis*)', l.leccion || '', function (v) { l.leccion = v; }, true);
    carrEdCampo(box, 'Bajada bajo tarjeta (opcional)', l.promesa !== undefined ? l.promesa : 'Contabilidad, impuestos y gestión pyme, explicados simple', function (v) { l.promesa = v; }, false);
  }
  } // fin else (!esMan)

  // Botones de gestión de lámina
  var actRow = document.createElement('div');
  actRow.className = 'row';
  actRow.style.cssText = 'gap:6px;margin-top:8px;flex-wrap:wrap';
  var btnAdd = document.createElement('button');
  btnAdd.type = 'button'; btnAdd.className = 'btn sm'; btnAdd.textContent = '+ Lámina después';
  btnAdd.addEventListener('click', function () {
    var nuevaLam = esMan && typeof manPlantillaNueva === 'function'
      ? manPlantillaNueva('nota')
      : carrEdPlantillaNueva(esTipo ? 'numerada' : (l.tipo === 'portada' || l.tipo === 'cierre' ? 'tip' : l.tipo));
    lams.splice(carrEdSel + 1, 0, nuevaLam);
    carrEdSel++;
    carrEdRender();
  });
  var btnDel = document.createElement('button');
  btnDel.type = 'button'; btnDel.className = 'btn sm ghost'; btnDel.textContent = 'Eliminar lámina';
  btnDel.disabled = lams.length <= 1;
  btnDel.addEventListener('click', function () {
    if (lams.length <= 1) return;
    lams.splice(carrEdSel, 1);
    carrEdSel = Math.max(0, Math.min(carrEdSel, lams.length - 1));
    carrEdRender();
  });
  actRow.append(btnAdd, btnDel);
  box.appendChild(actRow);
}

function carrEdValidarPie() {
  var av = $('carrEdPieAviso');
  if (!av || !carrEdData) return;
  var err = typeof fPideAccion === 'function' ? fPideAccion({pie: carrEdData.pie || ''}) : null;
  if (err) { av.className = 'msg err'; av.textContent = err; }
  else { av.className = 'msg ok'; av.textContent = '✓ Texto orgánico validado (sin llamados a la acción ni 👇).'; }
}

function carrEdRender() {
  if (!carrEdData) return;
  carrEdPintarPreview();
  carrEdPintarStrip();
  carrEdPintarInspector();
  if ($('carrManSoportesBox')) {
    var showMan = carrEdEsManuscrita(carrEdData);
    $('carrManSoportesBox').hidden = !showMan;
    if (showMan && typeof manPintarSelectorSoportes === 'function') manPintarSelectorSoportes();
  }
}

function carrEdExportarJSON() {
  if (!carrEdData) return;
  var blob = new Blob([JSON.stringify(carrEdData, null, 2)], {type: 'application/json'});
  var a = document.createElement('a');
  a.download = 'carrusel-' + (carrEdData.slug || 'plantilla') + '.json';
  a.href = URL.createObjectURL(blob);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
}

function carrEdInit() {
  if (carrEdIniciado) return;
  carrEdIniciado = true;
  var sel = $('carrPlantillaSel');
  if (sel) {
    sel.innerHTML = '';
    var optLibre = document.createElement('option');
    optLibre.value = ''; optLibre.textContent = 'Historia ilustrada (modo libre)';
    sel.appendChild(optLibre);
    var grpClas = document.createElement('optgroup');
    grpClas.label = 'Clásico (recetas 1 a 10 + 3 KANVA)';
    var grpTipo = document.createElement('optgroup');
    grpTipo.label = 'Editorial tipográfico (recetas 11 a 15)';
    var grpMan = document.createElement('optgroup');
    grpMan.label = 'Manuscrito (recetas 16 a 20)';
    carrEdTodasPlantillas().forEach(function (p) {
      var o = document.createElement('option');
      o.value = p.id;
      o.textContent = p.nombre + ' · ' + p.desc;
      if (p.estilo === 'manuscrita') grpMan.appendChild(o);
      else if (p.estilo === 'tipografico') grpTipo.appendChild(o);
      else grpClas.appendChild(o);
    });
    sel.appendChild(grpClas);
    sel.appendChild(grpTipo);
    sel.appendChild(grpMan);
    sel.addEventListener('change', function (e) {
      carrEdSeleccionarPlantilla(e.target.value);
    });
  }
  document.querySelectorAll('#carrEstiloSwitch button').forEach(function (b) {
    b.addEventListener('click', function () {
      var est = b.dataset.cestilo;
      carrEdSyncEstiloUI(est);
      if (est === 'manuscrita') {
        if (!carrEdActivo || !carrEdData || carrEdData.estilo !== 'manuscrita') {
          carrEdSeleccionarPlantilla('apuntes-del-contador');
        }
      } else if (est === 'tipografico') {
        if (!carrEdActivo || !carrEdData || carrEdData.estilo !== 'tipografico') {
          carrEdSeleccionarPlantilla('titular-tipografico');
        }
      } else {
        if (!carrEdActivo || !carrEdData || carrEdData.estilo === 'tipografico' || carrEdData.estilo === 'manuscrita') {
          carrEdSeleccionarPlantilla('mito-o-realidad');
        }
      }
    });
  });
  $('carrEdPrev')?.addEventListener('click', function () {
    if (!carrEdData || carrEdSel <= 0) return;
    carrEdSel--; carrEdRender();
  });
  $('carrEdNext')?.addEventListener('click', function () {
    if (!carrEdData || carrEdSel >= carrEdData.laminas.length - 1) return;
    carrEdSel++; carrEdRender();
  });
  $('carrEdTitulo')?.addEventListener('input', function (e) {
    if (!carrEdData) return;
    carrEdData.titulo = e.target.value;
    carrEdData.slug = e.target.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'carrusel';
  });
  $('carrEdExportBtn')?.addEventListener('click', carrEdExportarJSON);
  $('carrEdCopyBtn')?.addEventListener('click', function (e) {
    if (!carrEdData) return;
    copiar(JSON.stringify(carrEdData, null, 2), e.target);
  });
  document.querySelectorAll('#carrEdInsp [data-cetab]').forEach(function (b) {
    b.addEventListener('click', function () {
      carrEdTab = b.dataset.cetab;
      carrEdPintarInspector();
    });
  });
}
