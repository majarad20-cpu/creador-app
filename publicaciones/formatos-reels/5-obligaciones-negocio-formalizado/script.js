<script>
const $=s=>document.querySelector(s);
const ease=x=>1-Math.pow(1-x,3), cl=x=>Math.max(0,Math.min(1,x));
const back=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const ap=(t,a,d=0.4)=>{const k=ease(cl((t-a)/d));return `opacity:${k};transform:translateY(${(1-k)*26}px)`;};
const pp=(t,a)=>t<a?'opacity:0;display:inline-block':`display:inline-block;transform:scale(${back((t-a)/0.35)})`;
const D=4.8;
// g: grupo 0 tributarias, 1 laborales, 2 legales
const SC=[
 {k:0,d:3.6,g:-1,pill:'',hl:'Ya formalizado,|<c>¿y ahora qué?</c>',sub:'Las obligaciones tributarias, laborales y legales de tu negocio.',norma:'',nota:''},
 {k:1,d:D,g:0,pill:'TRIBUTARIA 1/5 · DOCUMENTOS',hl:'Cada venta lleva|<c>su documento</c>',norma:'DL 825, arts. 52 y 53 · Res. Ex. SII 74/2020 y 176/2020',nota:['&#xf071;','No emitir documentos es una infracción grave (art. 97 N° 10 CT).']},
 {k:2,d:D,g:0,pill:'TRIBUTARIA 2/5 · COMPRAS',hl:'Revisas las facturas|<c>de tus proveedores</c>',norma:'Ley 19.983 (plazo para reclamar) · Ley 21.131 (pago a 30 días)',nota:['&#xf017;','Si no la reclamas a tiempo, la factura queda aceptada.']},
 {k:3,d:D,g:0,pill:'TRIBUTARIA 3/5 · F29',hl:'Declaras tu F29|<c>todos los meses</c>',norma:'Arts. 64 y 65 DL 825 · art. 84 LIR · DS Hacienda 1.001 de 2006',nota:['&#xf0e7;','Aunque no vendas nada, el F29 se presenta igual.']},
 {k:99,d:5.2,g:0,pill:'TRIBUTARIA 4/5 · LIBROS CONTABLES',hl:'Llevas tus libros|<c>según tu régimen</c>',norma:'Art. 14 letras A y D LIR · art. 17 Código Tributario · Res. Ex. SII 14/2021',nota:['&#xf02d;','Las anotaciones se hacen al día, a medida que ocurren las operaciones.']},
 {k:4,d:D,g:0,pill:'TRIBUTARIA 5/5 · OPERACIÓN RENTA',hl:'Una vez al año:|<c>DJ y F22</c>',norma:'Calendario AT 2027: Res. Ex. SII N° 135 de 2026',nota:['&#xf071;','Una DJ atrasada puede dejar observado el F22 de tus trabajadores y socios.']},
 {k:5,d:D,g:1,pill:'LABORAL 1/4 · CONTRATO',hl:'Contrato escrito|<c>dentro de 15 días</c>',norma:'Arts. 9 y 10 Código del Trabajo',nota:['&#xf0e3;','Sin contrato escrito, se presume lo que declare el trabajador.']},
 {k:6,d:D,g:1,pill:'LABORAL 2/4 · COTIZACIONES',hl:'Pagas cotizaciones|<c>hasta el día 10 o 13</c>',norma:'DL 3.500 · Ley 17.322 · art. 162 CdT · Ley 21.735',nota:['&#xf071;','Con cotizaciones impagas, el despido no produce efecto (Ley Bustos).']},
 {k:7,d:D,g:1,pill:'LABORAL 3/4 · LIBRO DE REMUNERACIONES',hl:'Cargas tu libro de|<c>remuneraciones</c>',norma:'Arts. 62 y 62 bis CdT · Dictamen DT 877/006 de 2021',nota:['&#xf02d;','También respalda ante el SII el gasto en sueldos.']},
 {k:8,d:D,g:1,pill:'LABORAL 4/4 · SEGURIDAD',hl:'Proteges a|<c>tu equipo</c>',norma:'Ley 16.744 · DS 44 de 2024 · art. 153 CdT',nota:['&#xf3ed;','El seguro de accidentes lo paga íntegro el empleador.']},
 {k:9,d:D,g:2,pill:'LEGAL 1/3 · PATENTE',hl:'Pagas tu patente|<c>en julio y enero</c>',norma:'DL 3.063, arts. 24 y 29 · Ley 21.850 (cobro por la TGR)',nota:['&#xf19c;','Cada municipalidad fija su tasa por ordenanza.']},
 {k:10,d:D,g:2,pill:'LEGAL 2/3 · AVISOS AL SII',hl:'Avisas tus cambios|<c>dentro de 2 meses</c>',norma:'Art. 68 Código Tributario · multa: art. 97 N° 1',nota:['&#xf06e;','Con la Ley 21.713, municipios y medios de pago consultan tus datos.']},
 {k:11,d:D,g:2,pill:'LEGAL 3/3 · RESPALDOS',hl:'Guardas tus|<c>respaldos</c>',norma:'Art. 200 Código Tributario (prescripción)',nota:['&#xf07b;','Una carpeta por año: balance, DJ, F22 y certificados.']},
 {k:12,d:5.4,g:3,pill:'RESUMEN',hl:'Formalizarte fue|<c>el primer paso</c>',norma:'Información general; cada caso puede tener particularidades.',nota:''},
];
let acc=0;for(const s of SC){s.t0=acc;acc+=s.d;}
const TC=acc, TOTAL=TC+3.8;
const GR=[['Tributarias',5],['Laborales',4],['Legales',3]];
function hlHTML(s,t,t0){let i=0;return s.split('|').map(line=>{const c=line.startsWith('<c>');const tx=line.replace(/<\/?c>/g,'');return '<div>'+tx.split(' ').map(w=>{const a=t0+0.15+i*0.07;i++;const k=ease(cl((t-a)/0.4));return `<span class="w${c?' c':''}" style="opacity:${k};transform:translateY(${(1-k)*40}px)">${w}</span>`}).join('')+'</div>'}).join('');}
function stepper(t,idx){
 // 11 puntos en 3 grupos
 let s='';const n=12,x0=40,x1=900;const gap=46;const step=(x1-x0-gap*2)/(n-1);
 const cur=idx-1;let k=0;const xs=[];
 for(let g=0;g<3;g++){for(let j=0;j<GR[g][1];j++){xs.push(x0+k*step+g*gap);k++;}}
 let gi=0;for(let g=0;g<3;g++){const a=gi,b=gi+GR[g][1]-1;const on=idx>=1&&idx<=12&&cur>=a&&cur<=b;const done=idx>=13||cur>b;
  s+=`<line x1="${xs[a]}" y1="30" x2="${xs[b]}" y2="30" stroke="${done?'#F8B028':'#ecd9a8'}" stroke-width="7" stroke-linecap="round"/>`;
  if(on){const p=Math.min(b,cur);s+=`<line x1="${xs[a]}" y1="30" x2="${xs[p]}" y2="30" stroke="#F8B028" stroke-width="7" stroke-linecap="round"/>`;}
  s+=`<text x="${(xs[a]+xs[b])/2}" y="86" text-anchor="middle" font-family="M" font-weight="900" font-size="${on?26:22}" fill="${on?'#111':done?'#8a5a00':'#a8926a'}">${GR[g][0]}${done?' ✓':''}</text>`;gi+=GR[g][1];}
 for(let i=0;i<n;i++){const done=idx>=13||i<cur;const c=i===cur&&idx<13;
  s+=`<circle cx="${xs[i]}" cy="30" r="${c?17:11}" fill="${done||c?'#F8B028':'#fff'}" stroke="${done||c?'#c47f00':'#e2c98a'}" stroke-width="4"/>`;}
 return s;
}
const ROW=(t,a,l,r,extra='')=>`<div class="rw" style="${ap(t,a)}${extra}"><span>${l}</span><b>${r}</b></div>`;
const CHK=(t,a,tx)=>`<div class="rw" style="${ap(t,a)}"><span>${tx}</span>${t>=a+0.3?`<span class="tag" style="background:#dcfce7;color:#15803d;${pp(t,a+0.3)}">✓</span>`:'<span></span>'}</div>`;
const CAL=(t,a,top,num,bot,col='#F8B028')=>`<div style="width:190px;flex-shrink:0;border:3px solid #ecd9a8;border-radius:20px;overflow:hidden;text-align:center;background:#fff;${pp(t,a)};display:block"><div style="background:${col};font-family:M;font-weight:900;font-size:20px;padding:6px">${top}</div><div style="font-family:M;font-weight:900;font-size:76px;line-height:1.1">${num}</div><div style="font-family:T;font-weight:700;font-size:21px;color:#78716c;padding:0 8px 10px;line-height:1.2">${bot}</div></div>`;
function card(t,ii,t0){const l=t-t0;const i=SC[ii].k;
 if(i===0){const G=[['&#xf1ec;','Tributarias'],['&#xf0c0;','Laborales'],['&#xf24e;','Legales']];return `<div style="display:flex;gap:20px;justify-content:center">${G.map(([ic,a],j)=>`<div style="flex:1;text-align:center;background:#fff;border:2px solid #ecd9a8;border-radius:24px;padding:24px 0;${ap(t,t0+1.2+j*0.25)}"><div style="font-family:FA;font-size:60px;color:#c47f00">${ic}</div><div style="font-family:M;font-weight:900;font-size:30px;margin-top:10px">${a}</div></div>`).join('')}</div>`;}
 if(i===1){const R=[['Factura electrónica','A empresas','33'],['Boleta electrónica','A consumidores','39'],['Voucher de tarjeta','Vale como boleta','✓']];
  return `<div class="ch" style="${ap(t,t0+0.4)}"><span>DOCUMENTOS TRIBUTARIOS</span><span>CADA VENTA</span></div>`+R.map(([a,b,c],j)=>`<div class="rw" style="${ap(t,t0+0.8+j*0.4)}"><span>${a}<span style="display:block;font-family:T;font-weight:700;font-size:24px;color:#78716c">${b}</span></span><span class="cod" style="font-size:26px">${c}</span></div>`).join('');}
 if(i===2){const tA=t0+1.6,tR=t0+2.2;return `<div class="ch" style="${ap(t,t0+0.4)}"><span>REGISTRO DE COMPRAS</span><span>RECIBIDAS</span></div>
  <div class="rw" style="${ap(t,t0+0.8)}"><span>Factura 801<span style="display:block;font-family:T;font-weight:700;font-size:24px;color:#78716c">Todo correcto</span></span>${t>=tA?`<span class="tag" style="background:#dcfce7;color:#15803d;${pp(t,tA)}">✓ ACEPTAR</span>`:''}</div>
  <div class="rw" style="${ap(t,t0+1.1)}"><span>Factura 802<span style="display:block;font-family:T;font-weight:700;font-size:24px;color:#78716c">Precio mal cobrado</span></span>${t>=tR?`<span class="tag" style="background:#fee2e2;color:#b91c1c;${pp(t,tR)}">✗ RECLAMAR</span>`:''}</div>
  <div class="rw hi" style="${ap(t,t0+2.6)}"><span style="font-family:M;font-weight:900">Plazo para reclamar</span><b>8 días</b></div>`;}
 if(i===3){return `<div class="ch" style="${ap(t,t0+0.4)}"><span>F29 · CADA MES</span><span>DECLARAS Y PAGAS</span></div>
  <div style="display:flex;gap:10px;padding:16px 0">${['IVA','PPM','Retenciones'].map((x,j)=>`<div style="flex:1;text-align:center;font-family:M;font-weight:900;font-size:30px;padding:14px 0;border-radius:16px;border:3px solid #ecd9a8;background:#fffaf0;${ap(t,t0+0.7+j*0.2)}">${x}</div>`).join('')}</div>
  <div style="display:flex;gap:14px;justify-content:space-between">${CAL(t,t0+1.5,'MES SIGUIENTE','20','facturador electrónico en sii.cl')}${CAL(t,t0+1.8,'MES SIGUIENTE','12','los demás','#fde68a')}${CAL(t,t0+2.1,'SIN MOVIMIENTO','28','solo por internet','#dcfce7')}</div>`;}
 if(i===99){const R=[['14 A','General','Completa','diario, mayor, inventarios y balances'],['14 D N° 3','Pro Pyme General','Completa','o simplificada si la elige'],['14 D N° 8','Pro Pyme Transparente','Libro de caja + RCV','la completa es opcional']];
  return `<div class="ch" style="${ap(t,t0+0.4)}"><span>RÉGIMEN</span><span>LIBROS QUE LLEVAS</span></div>`+R.map(([a,n,b,c],j)=>`<div class="rw" style="${ap(t,t0+0.8+j*0.45)}"><span style="font-size:30px"><span class="cod">${a}</span><span style="display:block;margin-top:6px">${n}</span></span><b style="text-align:right;font-size:32px">${b}<span style="display:block;font-family:T;font-weight:700;font-size:22px;color:#78716c">${c}</span></b></div>`).join('');}
 if(i===4){return `<div class="ch" style="${ap(t,t0+0.4)}"><span>OPERACIÓN RENTA 2027</span><span>AÑO COMERCIAL 2026</span></div>
  <div style="display:flex;gap:24px;align-items:center;padding-top:20px">${CAL(t,t0+0.9,'MARZO','29','DJ de sueldos (1887) y honorarios (1879)')}<div style="font-family:FA;font-size:40px;color:#c47f00;${ap(t,t0+1.5)}">&#xf061;</div>${CAL(t,t0+1.8,'ABRIL','30','F22: tu declaración anual de renta')}</div>
  <div style="font-family:T;font-weight:700;font-size:26px;color:#8a5a00;padding-top:20px;${ap(t,t0+2.3)}">La mayoría de las DJ vencen en marzo; las fechas cambian cada año.</div>`;}
 if(i===5){return `<div class="ch" style="${ap(t,t0+0.4)}"><span>CONTRATO DE TRABAJO</span><span>POR ESCRITO</span></div>
  <div style="display:flex;gap:10px;padding:16px 0">${['Indefinido','Plazo fijo','Obra o faena'].map((x,j)=>`<div style="flex:1;text-align:center;font-family:M;font-weight:900;font-size:26px;padding:14px 0;border-radius:16px;border:3px solid #ecd9a8;background:#fffaf0;${ap(t,t0+0.7+j*0.2)}">${x}</div>`).join('')}</div>
  ${ROW(t,t0+1.4,'Plazo general','15 días')}${ROW(t,t0+1.8,'Obra o plazo fijo menor a 30 días','5 días')}${ROW(t,t0+2.2,'Mínimo','Sueldo, jornada y funciones',';border:none')}`;}
 if(i===6){return `<div class="ch" style="${ap(t,t0+0.4)}"><span>COTIZACIONES · PREVIRED</span><span>CADA MES</span></div>
  ${ROW(t,t0+0.8,'Trabajador (se descuenta)','AFP · salud · cesantía')}${ROW(t,t0+1.2,'Empleador','Cesantía · mutual · 3,5 %')}
  <div style="display:flex;gap:14px;padding-top:18px">${CAL(t,t0+1.7,'MES SIGUIENTE','10','pago normal')}${CAL(t,t0+2.0,'MES SIGUIENTE','13','si pagas en forma electrónica','#dcfce7')}<div style="font-family:T;font-weight:700;font-size:26px;color:#57534e;align-self:center;line-height:1.3;${ap(t,t0+2.4)}">Si no puedes pagar, igual declaras en el plazo.</div></div>`;}
 if(i===7){return `<div class="ch" style="${ap(t,t0+0.4)}"><span>LIBRO DE REMUNERACIONES ELECTRÓNICO</span><span>DT</span></div>
  ${CHK(t,t0+0.8,'Obligatorio con 5 o más trabajadores')}${CHK(t,t0+1.3,'Hasta el día 15 del mes siguiente')}${CHK(t,t0+1.8,'Cuadra con Previred y el F29 (código 48)')}`;}
 if(i===8){const R=[['Toda empresa','Mutualidad o ISL + encargado de prevención'],['10 o más trabajadores','Reglamento interno (RIOHS)'],['Más de 25','Comité paritario']];
  return `<div class="ch" style="${ap(t,t0+0.4)}"><span>SEGURIDAD LABORAL</span><span>SEGÚN TAMAÑO</span></div>`+R.map(([a,b],j)=>`<div class="rw" style="${ap(t,t0+0.8+j*0.45)}"><span style="font-family:M;font-weight:900;font-size:30px">${a}</span><b style="font-size:26px;text-align:right;max-width:55%">${b}</b></div>`).join('');}
 if(i===9){return `<div class="ch" style="${ap(t,t0+0.4)}"><span>PATENTE MUNICIPAL</span><span>CADA AÑO</span></div>
  <div style="display:flex;gap:14px;padding:18px 0 6px">${CAL(t,t0+0.8,'CUOTA 1','JUL','')}${CAL(t,t0+1.1,'CUOTA 2','ENE','reajustada por IPC')}<div style="font-family:T;font-weight:700;font-size:28px;color:#3d2a06;align-self:center;line-height:1.35;${ap(t,t0+1.5)}">Sobre tu capital propio:<br><b style="font-family:M">2,5 a 5 por mil</b><br>mínimo 1 UTM al año</div></div>
  <div class="rw hi" style="${ap(t,t0+2.2)}"><span style="font-size:28px">Impagas: la TGR las descuenta de tu devolución de renta</span></div>`;}
 if(i===10){const C=['Domicilio','Giro','Socios','Capital','Representantes'];return `<div class="ch" style="${ap(t,t0+0.4)}"><span>MODIFICACIONES</span><span>AVISO AL SII</span></div>
  <div style="display:flex;flex-wrap:wrap;gap:12px;padding:20px 0">${C.map((x,j)=>`<span class="tag" style="background:#fef3c7;border:3px solid #F8B028;font-size:30px;${pp(t,t0+0.8+j*0.2)}">${x}</span>`).join('')}</div>
  <div class="rw hi" style="${ap(t,t0+2.0)}"><span style="font-size:30px">Si no avisas</span><b style="font-size:28px">Multa + 12 meses más de revisión</b></div>`;}
 if(i===11){return `<div class="ch" style="${ap(t,t0+0.4)}"><span>¿CUÁNTO PUEDE REVISAR EL SII?</span><span>PRESCRIPCIÓN</span></div>
  <div style="display:flex;gap:16px;padding:18px 0">${CAL(t,t0+0.8,'REGLA GENERAL','3','años')}${CAL(t,t0+1.1,'SIN DECLARAR O MALICIOSA','6','años','#fee2e2')}<div style="flex:1;align-self:center">${['Libros contables','Facturas y boletas','Contratos y liquidaciones'].map((x,j)=>`<div style="font-family:M;font-weight:900;font-size:28px;padding:6px 0;${ap(t,t0+1.5+j*0.25)}"><span style="color:#15803d">✓</span> ${x}</div>`).join('')}</div></div>`;}
 if(i===12){const G=[['TRIBUTARIAS',['Documentos','Compras (8 días)','F29 mensual','Libros contables','DJ y F22']],['LABORALES',['Contrato (15 días)','Cotizaciones (10/13)','Libro de remun.','Seguridad']],['LEGALES',['Patente','Avisos (2 meses)','Respaldos']]];
  return `<div style="display:flex;gap:14px">${G.map(([h,it],g)=>`<div style="flex:1;${ap(t,t0+0.3+g*0.4)}"><div style="font-family:M;font-weight:900;font-size:24px;letter-spacing:1px;color:#8a5a00;border-bottom:3px solid #F8B028;padding-bottom:8px;margin-bottom:8px">${h}</div>${it.map((x,j)=>`<div style="font-family:M;font-weight:900;font-size:26px;padding:9px 0;line-height:1.2;${ap(t,t0+0.6+g*0.4+j*0.12)}"><span style="color:#15803d">✓</span> ${x}</div>`).join('')}</div>`).join('')}</div>`;}
 return '';}
window.render=t=>{
 const a=50+18*Math.sin(t*0.5),b=25+12*Math.cos(t*0.4);
 $('#blob').style.background=`radial-gradient(40% 25% at ${a}% ${b}%,rgba(248,176,40,.22),rgba(248,176,40,0) 70%),radial-gradient(45% 30% at ${100-a}% ${80-b/3}%,rgba(255,211,107,.28),rgba(255,211,107,0) 70%)`;
 const c=$('#cierre'),m=$('#main');const cOn=t>=TC;c.style.opacity=cOn?cl((t-TC)/0.4):0;m.style.opacity=cOn?1-cl((t-TC)/0.4):1;
 if(cOn){const cc=t-TC,sig=cc>=1.18,btn=$('#btn');btn.textContent=sig?'✓ Siguiendo':'+ Seguir';btn.style.background=sig?'#16A34A':'#2563EB';$('#tarj').style.borderColor=sig?'#16A34A':'#111';btn.style.transform=`scale(${(cc>=1.06&&cc<=1.32)?1-0.08*Math.sin(((cc-1.06)/0.26)*Math.PI):1})`;if(cc>0.5)return;}
 let i=0;for(let k=0;k<SC.length;k++) if(t>=SC[k].t0) i=k;
 const sc=SC[i],l=t-sc.t0;const out=cl((t-(sc.t0+sc.d-0.3))/0.3);const fade=i<SC.length-1?1-out:1;
 $('#step').innerHTML=stepper(t,i);$('#step').style.opacity=i===0?cl((t-2.4)/0.5)*0.6:1;
 $('#pill').textContent=sc.pill;$('#pill').style.cssText=sc.pill?`opacity:${ease(cl(l/0.3))*fade};transform:translateX(${(1-ease(cl(l/0.3)))*-30}px)`:'opacity:0';
 $('#hl').innerHTML=hlHTML(sc.hl,t,sc.t0);$('#hl').style.opacity=fade;$('#hl').style.top=i===0?'520px':'310px';$('#hl').style.fontSize=i===0?'100px':'84px';
 $('#sub').innerHTML=sc.sub||'';$('#sub').style.cssText=sc.sub?`top:800px;${ap(t,sc.t0+0.9)}`:'opacity:0';
 $('#card').innerHTML=card(t,i,sc.t0);
 const ck=ease(cl((l-0.2)/0.5));$('#card').style.opacity=ck*fade;$('#card').style.transform=`translateY(${(1-ck)*60}px)`;$('#card').style.top=i===0?'1000px':'560px';
 const plain=(i===0);$('#card').style.background=plain?'transparent':'#fff';$('#card').style.boxShadow=plain?'none':'0 24px 60px rgba(138,90,0,.16)';$('#card').style.border=plain?'none':'2px solid #ecd9a8';
 if(sc.nota){$('#nota').innerHTML=`<i>${sc.nota[0]}</i><span>${sc.nota[1]}</span>`;const nk=ease(cl((l-2.8)/0.4));$('#nota').style.opacity=nk*fade;$('#nota').style.transform=`translateY(${(1-nk)*20}px)`;}else $('#nota').style.opacity=0;
 $('#norma').textContent=sc.norma;$('#norma').style.opacity=sc.norma?cl((l-0.4)/0.4)*fade:0;
};
window.TOTAL=TOTAL;window.ST={};window.TC=TC;window.SC=SC;
render(0);
</script>
</body></html>
