// Genera interfaz/creador.html (el artefacto) a partir de la plantilla, incrustando todo lo necesario.
import fs from 'node:fs';
import {FORMATOS, PUBLICO, MAPAS_RECORRIDO} from '../generador/formatos.mjs';
import {reglasHistoria, FORMA_HISTORIA, OBJETOS, OPCIONES, PLANTILLAS, REGLAS_ESTILO} from '../generador/prompt-historia.mjs';
const dir = new URL('.', import.meta.url).pathname;
const raiz = new URL('..', import.meta.url).pathname;
const leer = (f) => fs.readFileSync(f, 'utf8');
const b64 = (f, mime) => `data:${mime};base64,` + fs.readFileSync(f).toString('base64');
const seguro = (js) => js.replace(/<\/script/gi, '<\\/script');

const MANOS_IA = {
  plumon_ia: b64(dir + 'manos-ia/ia-plumon.webp', 'image/webp'),
  tiza_ia: b64(dir + 'manos-ia/ia-tiza.webp', 'image/webp'),
  editorial_ia: b64(dir + 'manos-ia/ia-editorial.webp', 'image/webp'),
  solo_plumon: b64(dir + 'manos-ia/ia-solo-plumon.webp', 'image/webp'),
};
let out = leer(dir + 'plantilla.html')
  .replace('/*ICONS*/{}', leer(dir + 'iconos.json'))
  .replace('/*DOODLES*/{}', fs.existsSync(raiz + 'generador/doodles.json') ? leer(raiz + 'generador/doodles.json') : '{}')
  .replace('"__HAND__"', JSON.stringify(b64(dir + 'mano.webp', 'image/webp')))
  .replace('/*MANOS_IA*/{}', JSON.stringify(MANOS_IA));

const datos = [
  `const PLANTILLAS = ${JSON.stringify(PLANTILLAS)};`,
  `const REGLAS_H = ${JSON.stringify(reglasHistoria())};`,
  `const FORMA_H = ${JSON.stringify(FORMA_HISTORIA)};`,
  `const OBJETOS_H = ${JSON.stringify(OBJETOS)};`,
  `const OPC = ${JSON.stringify(OPCIONES)};`,
  `const REGLAS_ESTILO = ${JSON.stringify(REGLAS_ESTILO)};`,
  `window.LOGO_MARCA = ${JSON.stringify(b64(raiz + 'public/marca/logo.png', 'image/png'))};`,
  `window.FUENTES_TIPO = ${JSON.stringify({anton: fs.existsSync(raiz + 'public/marca/fuentes/Anton-latin.woff2') ? b64(raiz + 'public/marca/fuentes/Anton-latin.woff2', 'font/woff2') : '', jakarta: fs.existsSync(raiz + 'public/marca/fuentes/PlusJakarta-latin.woff2') ? b64(raiz + 'public/marca/fuentes/PlusJakarta-latin.woff2', 'font/woff2') : ''})};`,
  `window.FUENTES_MAN = ${JSON.stringify({
    caveat: fs.existsSync(raiz + 'public/marca/fuentes/Caveat-latin.woff2') ? b64(raiz + 'public/marca/fuentes/Caveat-latin.woff2', 'font/woff2') : '',
    kalam: fs.existsSync(raiz + 'public/marca/fuentes/Kalam700-latin.woff2') ? b64(raiz + 'public/marca/fuentes/Kalam700-latin.woff2', 'font/woff2') : '',
    marker: fs.existsSync(raiz + 'public/marca/fuentes/PermanentMarker-latin.woff2') ? b64(raiz + 'public/marca/fuentes/PermanentMarker-latin.woff2', 'font/woff2') : '',
    patrick: fs.existsSync(raiz + 'public/marca/fuentes/PatrickHand-latin.woff2') ? b64(raiz + 'public/marca/fuentes/PatrickHand-latin.woff2', 'font/woff2') : '',
    courier400: fs.existsSync(raiz + 'public/marca/fuentes/CourierPrime400-latin.woff2') ? b64(raiz + 'public/marca/fuentes/CourierPrime400-latin.woff2', 'font/woff2') : '',
    courier700: fs.existsSync(raiz + 'public/marca/fuentes/CourierPrime700-latin.woff2') ? b64(raiz + 'public/marca/fuentes/CourierPrime700-latin.woff2', 'font/woff2') : '',
    playfair: fs.existsSync(raiz + 'public/marca/fuentes/Playfair-latin.woff2') ? b64(raiz + 'public/marca/fuentes/Playfair-latin.woff2', 'font/woff2') : '',
  })};`,
  `window.FUENTES_FA = ${JSON.stringify({
    s: fs.existsSync(raiz + 'public/marca/fuentes/FA6-solid.woff2') ? b64(raiz + 'public/marca/fuentes/FA6-solid.woff2', 'font/woff2') : '',
    r: fs.existsSync(raiz + 'public/marca/fuentes/FA6-regular.woff2') ? b64(raiz + 'public/marca/fuentes/FA6-regular.woff2', 'font/woff2') : '',
    b: fs.existsSync(raiz + 'public/marca/fuentes/FA6-brands.woff2') ? b64(raiz + 'public/marca/fuentes/FA6-brands.woff2', 'font/woff2') : '',
  })};`,
  `window.FA_ICONOS = ${fs.existsSync(raiz + 'generador/fa-iconos.json') ? leer(raiz + 'generador/fa-iconos.json') : '{"s":{},"r":{},"b":{}}'};`,
  `window.FONDOS_MAN = ${JSON.stringify(fs.existsSync(dir + 'fondos-manuscrita') ? Object.fromEntries(fs.readdirSync(dir + 'fondos-manuscrita').filter((f) => f.endsWith('.webp')).map((f) => [f.slice(0, -5), b64(dir + 'fondos-manuscrita/' + f, 'image/webp')])) : {})};`,
  `window.FUENTES_EXTRA = ${JSON.stringify({titular: b64(raiz + 'public/fonts/titular.woff2', 'font/woff2'), texto: b64(raiz + 'public/fonts/texto.woff2', 'font/woff2'), textoBold: b64(raiz + 'public/fonts/texto-bold.woff2', 'font/woff2'), pixel: b64(raiz + 'public/fonts/pixel.woff2', 'font/woff2'), marca900: b64(raiz + 'public/fonts/marca-900.woff2', 'font/woff2'), marca600: b64(raiz + 'public/fonts/marca-600.woff2', 'font/woff2')})};`,
  `const FORMATOS_F = ${JSON.stringify(Object.fromEntries(Object.entries(FORMATOS).map(([k, v]) => [k, {nombre: v.nombre, ejemplo: v.ejemplo, reglas: v.reglas, temas: v.temas}])))};`,
  `const PUBLICO_F = ${JSON.stringify(PUBLICO)};`,
  `const MINIATURAS = ${JSON.stringify(Object.fromEntries(fs.readdirSync(dir + 'miniaturas').filter((f) => f.endsWith('.webp')).map((f) => [f.slice(0, -5), b64(dir + 'miniaturas/' + f, 'image/webp')])))};`,
  `const MUSICA_APP = ${JSON.stringify(Object.fromEntries(['suave', 'animada', 'reflexiva', 'tension'].map((m) => [m, b64(dir + 'musica/' + m + '.mp3', 'audio/mpeg')])))};`,
  `const VOCES_APP = ${JSON.stringify(fs.existsSync(dir + 'voces') ? Object.fromEntries(fs.readdirSync(dir + 'voces').filter((f) => f.endsWith('.mp3')).map((f) => [f.slice(0, -4), b64(dir + 'voces/' + f, 'audio/mpeg')])) : {})};`,
  `const MAPAS_F = ${JSON.stringify(MAPAS_RECORRIDO)};`,
  `window.ARCHIVOS_ESTATICOS = {'fonts/marca-900.woff2': window.FUENTES_EXTRA.marca900, 'fonts/marca-600.woff2': window.FUENTES_EXTRA.marca600, 'marca/logo.png': window.LOGO_MARCA, 'fonts/titular.woff2': window.FUENTES_EXTRA.titular, 'fonts/texto.woff2': window.FUENTES_EXTRA.texto, 'fonts/texto-bold.woff2': window.FUENTES_EXTRA.textoBold};`,
  `const EJEMPLO_H = Object.assign(${leer(raiz + 'historias/reunion-con-el-contador.json')}, {estilo: 'marca', dibujo: 'editorial', narrador: 'lorenzo', cuenta: '@creandogestion_contabilidad'});`,
  `const FUENTES = ${JSON.stringify({hand: b64(raiz + 'public/hand.woff2', 'font/woff2'), caveat: b64(raiz + 'public/caveat.woff2', 'font/woff2')})};`,
  leer(raiz + 'generador/validar-historia.mjs').replace(/^export /m, ''),
  leer(raiz + 'generador/boceto.mjs').replace(/^export /m, ''),
  leer(raiz + 'generador/mano-alzada.mjs').replace(/^export /m, ''),
  leer(raiz + 'generador/revisar.mjs').replace(/^export /m, ''),
  `const DATOS_VERIF = ${leer(raiz + 'generador/datos-verificados.json')};`,
].join('\n');

const extra = `<script>${seguro(leer(dir + 'historieta.js'))}</script>\n<script>\n${seguro(datos)}\n${seguro(leer(dir + 'historia.js'))}\n${seguro(leer(dir + 'formatos.js'))}
${seguro(leer(dir + 'plan.js'))}
${seguro(leer(dir + 'galeria.js'))}
${seguro(leer(dir + 'manuscrita-preview.js'))}
${seguro(leer(dir + 'elementos-kanva.js'))}
${seguro(leer(dir + 'plantillas-editorial.js'))}
${seguro(leer(dir + 'post.js'))}
${seguro(leer(dir + 'hyperframes.js'))}
${seguro(leer(dir + 'videos.js'))}\n</script>\n`;
const fin = out.lastIndexOf('</script>') + '</script>'.length;
out = out.slice(0, fin) + '\n' + extra + out.slice(fin);
fs.writeFileSync(dir + 'creador.html', out);
console.log('creador.html', (out.length / 1024).toFixed(0), 'KB');
