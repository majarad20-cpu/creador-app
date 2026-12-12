<script>
const $=s=>document.querySelector(s);
const ease=x=>1-Math.pow(1-x,3), cl=x=>Math.max(0,Math.min(1,x));
const back=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const ap=(t,a,d=0.4)=>{const k=ease(cl((t-a)/d));return `opacity:${k};transform:translateY(${(1-k)*26}px)`;};
const pp=(t,a)=>t<a?'opacity:0;display:inline-block':`display:inline-block;transform:scale(${back((t-a)/0.35)})`;
const D=4.8;
const SC=[
 {k:0,d:3.6,pill:'',hl:'Operación Renta,|<c>el cierre del año</c>',sub:'Para cualquier año: las DJ, el F22 de la empresa y el F22 de los socios.',norma:'',nota:''},
 {k:1,d:D,pill:'PASO 1 · ¿QUÉ AÑO DECLARAS?',hl:'Año comercial y|<c>año tributario</c>',norma:'Información general · Ley sobre Impuesto a la Renta',nota:['&#xf073;','Ejemplo: la Renta de abril de 2027 corresponde al año comercial 2026.']},
 {k:2,d:D,pill:'PASO 2 · DICIEMBRE',hl:'Cierras el año|<c>al 31 de diciembre</c>',norma:'Incobrables: art. 31 N° 4 LIR',nota:['&#xf46d;','Lo que no se cuenta en diciembre cuesta reconstruirlo en marzo.']},
 {k:3,d:D,pill:'PASO 3 · ENERO',hl:'Cuadras sueldos|<c>y honorarios</c>',norma:'F29 códigos 48 y 151 · DJ 1887 y 1879',nota:['&#xf15c;','Entregas los certificados a trabajadores y prestadores.']},
 {k:4,d:5.6,pill:'PASO 4 · FEBRERO · BASE IMPONIBLE',hl:'Tu régimen define|<c>cómo se calcula</c>',norma:'Arts. 14 A y D LIR · Circ. SII 62/2020 · SII: características de cada régimen',nota:['&#xf24e;','El régimen al que estás acogido define tu contabilidad y tu base imponible.']},
 {k:41,d:5.6,pill:'PASO 5 · FEBRERO · REGISTROS Y CPT',hl:'Registros y|<c>capital propio</c>',norma:'Art. 14 LIR · CPT simplificado: Circ. SII 62/2020',nota:['&#xf19c;','El capital propio se informa en el F22 y es la base de tu patente municipal.']},
 {k:5,d:5.8,pill:'PASO 6 · MARZO',hl:'Presentas tus|<c>DJ de renta</c>',norma:'Fechas: resolución anual del SII · atraso: art. 97 N° 1 CT',nota:['&#xf017;','Las fechas cambian cada año: el SII las fija por resolución.']},
 {k:6,d:5.8,pill:'PASO 7 · ABRIL · EMPRESA',hl:'Primero, el F22|<c>de la empresa</c>',norma:'Arts. 14, 20 y 84 LIR',nota:['&#xf0e8;','Primero la empresa: sus créditos fluyen hacia los socios.']},
 {k:7,d:6.0,pill:'PASO 8 · ABRIL · SOCIOS',hl:'Después, el F22|<c>de cada socio</c>',norma:'Art. 14 letras A y D LIR · DJ 1947 y 1948',nota:['&#xf071;','Si la empresa no presenta sus DJ, el F22 del socio queda observado.']},
 {k:8,d:5.4,pill:'PASO 9 · MAYO',hl:'Devolución,|<c>según corresponda</c>',norma:'SII: devoluciones por tramos según fecha de envío',nota:['&#xf06e;','Una observación del SII no siempre es un error: se responde con respaldos.']},
 {k:9,d:D,pill:'PASO 10 · JUNIO',hl:'Cierras con las|<c>últimas DJ</c>',norma:'Resolución anual del SII (AT 2027: 30 de junio)',nota:['&#xf274;','Y vuelve a empezar: el año comercial siguiente ya está corriendo.']},
 {k:10,d:5.6,pill:'RESUMEN',hl:'La Renta se prepara|<c>todo el año</c>',norma:'Información general; cada caso puede tener particularidades.',nota:''},
];
let acc=0;for(const s of SC){s.t0=acc;acc+=s.d;}
const TC=acc, TOTAL=TC+3.8;
const PASOS=['Año','Dic','Ene','Base','Registros','Mar','Empresa','Socios','May','Jun'];
function hlHTML(s,t,t0){let i=0;return s.split('|').map(line=>{const c=line.startsWith('<c>');const tx=line.replace(/<\/?c>/g,'');return '<div>'+tx.split(' ').map(w=>{const a=t0+0.15+i*0.07;i++;const k=ease(cl((t-a)/0.4));return `<span class="w${c?' c':''}" style="opacity:${k};transform:translateY(${(1-k)*40}px)">${w}</span>`}).join('')+'</div>'}).join('');}
function stepper(t,idx){
 let s='';const x0=45,x1=895,n=10,dx=(x1-x0)/(n-1);
 s+=`<line x1="${x0}" y1="36" x2="${x1}" y2="36" stroke="#ecd9a8" stroke-width="8" stroke-linecap="round"/>`;
 const target=idx<1?0:Math.min(9,idx-1);const k=idx<1?0:ease(cl((t-SC[idx].t0)/0.7));const pv=Math.max(0,target-1);const pos=idx>=11?9:pv+(target-pv)*k;
 if(idx>=1) s+=`<line x1="${x0}" y1="36" x2="${x0+dx*pos}" y2="36" stroke="#F8B028" stroke-width="8" stroke-linecap="round"/>`;
 for(let i=0;i<n;i++){const x=x0+i*dx;const done=idx>=1&&i<=pos+0.01;const cur=idx>=1&&idx<11&&i===target;
  s+=`<circle cx="${x}" cy="36" r="${cur?21:15}" fill="${done?'#F8B028':'#fff'}" stroke="${done?'#c47f00':'#e2c98a'}" stroke-width="5"/>`;
  if(done&&!cur) s+=`<text x="${x}" y="44" text-anchor="middle" font-family="M" font-weight="900" font-size="18" fill="#111">✓</text>`;
  s+=`<text x="${x}" y="92" text-anchor="middle" font-family="M" font-weight="900" font-size="17" fill="${cur?'#111':'#a8926a'}">${PASOS[i]}</text>`;}
 return s;
}
const ROW=(t,a,l,r,extra='')=>`<div class="rw" style="${ap(t,a)}${extra}"><span>${l}</span><b>${r}</b></div>`;
const CHK=(t,a,tx)=>`<div class="rw" style="${ap(t,a)}"><span>${tx}</span>${t>=a+0.3?`<span class="tag" style="background:#dcfce7;color:#15803d;${pp(t,a+0.3)}">✓</span>`:'<span></span>'}</div>`;
const SUB=(x)=>`<span style="display:block;font-family:T;font-weight:700;font-size:23px;color:#78716c;margin-top:4px">${x}</span>`;
function card(t,ii,t0){const l=t-t0;const i=SC[ii].k;
 if(i===0){const M=['DIC','ENE','FEB','MAR','ABR','MAY','JUN'];return `<div style="display:flex;gap:10px;justify-content:center">${M.map((m,j)=>`<div style="flex:1;text-align:center;background:${m==='ABR'?'#F8B028':'#fff'};border:2px solid #ecd9a8;border-radius:16px;padding:16px 0;font-family:M;font-weight:900;font-size:26px;${ap(t,t0+1.1+j*0.12)}">${m}</div>`).join('')}</div><div style="text-align:center;font-family:T;font-weight:700;font-size:28px;color:#8a5a00;margin-top:18px;${ap(t,t0+2.0)}">7 meses de trabajo para 1 declaración</div>`;}
 if(i===1){const k=back((l-0.8)/0.4);return `<div style="display:flex;align-items:center;justify-content:center;gap:26px;padding:14px 0">
   <div style="text-align:center;border:3px solid #ecd9a8;border-radius:22px;padding:18px 26px;background:#fffaf0;${ap(t,t0+0.5)}"><div style="font-family:M;font-weight:900;font-size:22px;color:#8a5a00;letter-spacing:1px">AÑO COMERCIAL</div><div style="font-family:M;font-weight:900;font-size:68px">2026</div><div style="font-family:T;font-weight:700;font-size:22px;color:#78716c">generas la renta</div></div>
   <div style="font-family:M;font-weight:900;font-size:44px;color:#c47f00;transform:scale(${l>0.8?k:0.01})">+1</div>
   <div style="text-align:center;border:3px solid #F8B028;border-radius:22px;padding:18px 26px;background:#fef3c7;${ap(t,t0+1.1)}"><div style="font-family:M;font-weight:900;font-size:22px;color:#8a5a00;letter-spacing:1px">AÑO TRIBUTARIO</div><div style="font-family:M;font-weight:900;font-size:68px">2027</div><div style="font-family:T;font-weight:700;font-size:22px;color:#78716c">la declaras</div></div></div>`;}
 if(i===2){return `<div class="ch" style="${ap(t,t0+0.4)}"><span>CIERRE AL 31-12</span><span>CHECKLIST</span></div>${CHK(t,t0+0.7,'Inventario físico de existencias')}${CHK(t,t0+1.0,'Activo fijo: altas, bajas y depreciación')}${CHK(t,t0+1.3,'Saldos con bancos, clientes y proveedores')}${CHK(t,t0+1.6,'Castigo de deudores incobrables')}`;}
 if(i===3){return `<div class="ch" style="${ap(t,t0+0.4)}"><span>CUADRATURAS DEL AÑO</span><span>3 FUENTES = 1 CIFRA</span></div>
  <div class="rw" style="${ap(t,t0+0.8)}"><span>Sueldos del año${SUB('libro de remuneraciones')}</span><b style="font-size:28px">= F29 [48] = DJ 1887</b></div>
  <div class="rw" style="${ap(t,t0+1.3)}"><span>Honorarios del año${SUB('boletas recibidas')}</span><b style="font-size:28px">= F29 [151] = DJ 1879</b></div>
  <div class="rw hi" style="${ap(t,t0+1.9)}"><span style="font-family:M;font-weight:900">Diferencias</span><b style="font-size:28px">se corrigen antes de marzo</b></div>`;}
 if(i===4){const R=[['14 A','General','Contabilidad completa','Renta líquida imponible: ingresos devengados, con corrección monetaria'],['14 D N° 3','Pro Pyme General','Completa o simplificada','Ingresos percibidos − gastos pagados · depreciación instantánea'],['14 D N° 8','Pro Pyme Transparente','Libro de caja + RCV','Ingresos percibidos − gastos pagados · sin impuesto de primera categoría']];
  return `<div class="ch" style="${ap(t,t0+0.4)}"><span>RÉGIMEN</span><span>CONTABILIDAD · BASE IMPONIBLE</span></div>`+R.map(([a,n,c,bi],j)=>`<div class="rw" style="align-items:flex-start;${ap(t,t0+0.8+j*0.5)}"><span style="font-size:28px;flex:0 0 36%"><span class="cod">${a}</span><span style="display:block;margin-top:6px">${n}</span></span><span style="flex:1;text-align:right"><b style="font-size:28px">${c}</b><span style="display:block;font-family:T;font-weight:700;font-size:22px;color:#78716c;margin-top:4px;line-height:1.25">${bi}</span></span></div>`).join('');}
 if(i===41){const R=[['14 A','General','RAI, DDAN, REX y SAC','Capital propio tributario del balance'],['14 D N° 3','Pro Pyme General','SAC siempre · RAI y REX si corresponde','Capital propio simplificado'],['14 D N° 8','Pro Pyme Transparente','Liberada de registros','Capital propio simplificado']];
  return `<div class="ch" style="${ap(t,t0+0.4)}"><span>RÉGIMEN</span><span>REGISTROS EMPRESARIALES · CPT</span></div>`+R.map(([a,n,r,c],j)=>`<div class="rw" style="align-items:flex-start;${ap(t,t0+0.8+j*0.5)}"><span style="font-size:28px;flex:0 0 36%"><span class="cod">${a}</span><span style="display:block;margin-top:6px">${n}</span></span><span style="flex:1;text-align:right"><b style="font-size:27px">${r}</b><span style="display:block;font-family:T;font-weight:700;font-size:22px;color:#78716c;margin-top:4px">${c}</span></span></div>`).join('');}
 if(i===5){const R=[['1887','Sueldos','Empleadores'],['1879','Honorarios','Retenedores'],['1835','Arriendos de bienes raíces','Empresa arrendataria o corredor'],['1947','Base imponible, créditos y PPM de socios','14 D N° 8'],['1948','Retiros y créditos de los socios','14 A y 14 D N° 3']];
  return `<div class="ch" style="${ap(t,t0+0.4)}"><span>DECLARACIÓN JURADA</span><span>QUIÉN</span></div>`+R.map(([a,b,c],j)=>`<div class="rw" style="padding:15px 0;${ap(t,t0+0.8+j*0.35)}"><span style="font-size:27px"><span class="cod" style="font-size:22px">DJ ${a}</span>${b}</span><b style="font-size:22px;text-align:right;max-width:34%">${c}</b></div>`).join('');}
 if(i===6){return `<div class="ch" style="${ap(t,t0+0.4)}"><span>F22 DE LA EMPRESA</span><span>HASTA EL 30 DE ABRIL</span></div>
  <div style="display:flex;gap:10px;padding:16px 0">${['Propuesta SII','Revisas','Declaras'].map((x,j)=>`<div style="flex:1;text-align:center;font-family:M;font-weight:900;font-size:26px;padding:14px 0;border-radius:16px;border:3px solid ${j===2?'#F8B028':'#ecd9a8'};background:${j===2?'#fef3c7':'#fffaf0'};${ap(t,t0+0.7+j*0.3)}">${j?'→ ':''}${x}</div>`).join('')}</div>
  <div class="rw" style="${ap(t,t0+1.8)}"><span style="font-size:30px"><span class="cod">14 A · 14 D N° 3</span>${SUB('impuesto de primera categoría − PPM del año')}</span><b style="font-size:26px;text-align:right">pagas la diferencia<br>o te devuelven</b></div>
  <div class="rw" style="border:none;${ap(t,t0+2.3)}"><span style="font-size:30px"><span class="cod">14 D N° 8</span>${SUB('sin impuesto de primera categoría')}</span><b style="font-size:26px;text-align:right">sus PPM pasan a los<br>socios (DJ 1947)</b></div>`;}
 if(i===7){const R=[['Socio de 14 D N° 8','DJ 1947','Base asignada','− PPM asignados y créditos (ej. art. 33 bis)'],['Socio de 14 D N° 3','DJ 1948','Sus retiros','+ crédito por el impuesto de la empresa: total'],['Socio de 14 A','DJ 1948','Sus retiros','+ crédito por el impuesto de la empresa: parcial']];
  return `<div class="ch" style="${ap(t,t0+0.4)}"><span>F22 DE LOS SOCIOS</span><span>GLOBAL COMPLEMENTARIO</span></div>`+R.map(([a,dj,base,cr],j)=>`<div class="rw" style="align-items:flex-start;${ap(t,t0+0.8+j*0.5)}"><span style="font-size:28px;flex:0 0 40%"><span class="cod">${a}</span>${SUB('según la '+dj)}</span><span style="flex:1;text-align:right"><b style="font-size:28px">Tributa por: ${base}</b><span style="display:block;font-family:T;font-weight:700;font-size:22px;color:#78716c;margin-top:4px">${cr}</span></span></div>`).join('')+
  `<div class="rw hi" style="${ap(t,t0+2.5)}"><span style="font-size:26px">El de 14 D N° 8 tributa aunque no haya retirado</span></div>`;}
 if(i===8){return `<div class="ch" style="${ap(t,t0+0.4)}"><span>DESPUÉS DEL F22</span><span>MAYO</span></div><div class="rw" style="${ap(t,t0+0.8)}"><span style="font-size:28px"><span class="cod">Empresa</span></span><b style="font-size:24px;text-align:right">si sus PPM y créditos<br>superan su impuesto</b></div><div class="rw" style="${ap(t,t0+1.2)}"><span style="font-size:28px"><span class="cod">Socio</span></span><b style="font-size:24px;text-align:right">si sus créditos y PPM<br>superan su impuesto personal</b></div>${CHK(t,t0+1.7,'Se paga por tramos según la fecha de envío')}${CHK(t,t0+2.1,'Revisas observaciones y rectificas si corresponde')}`;}
 if(i===9){return `<div class="ch" style="${ap(t,t0+0.4)}"><span>ÚLTIMAS DECLARACIONES</span><span>JUNIO</span></div>
  <div class="rw" style="${ap(t,t0+0.8)}"><span style="font-size:30px"><span class="cod">DJ 1847</span>${SUB('balance')}</span><b style="font-size:26px">datos del balance</b></div>
  <div class="rw" style="border:none;${ap(t,t0+1.3)}"><span style="font-size:30px"><span class="cod">DJ 1926</span>${SUB('contabilidad completa')}</span><b style="font-size:26px;text-align:right">base imponible de<br>primera categoría</b></div>`;}
 if(i===10){const N=[['DIC','Cierre e inventario'],['ENE','Cuadraturas y certificados'],['FEB','Base imponible, registros y CPT'],['MAR','Declaraciones juradas'],['ABR','F22 empresa → F22 socios'],['MAY','Devolución y observaciones'],['JUN','Últimas DJ']];
  return N.map(([m,a],j)=>{const at=t0+0.3+j*0.2;return `<div style="display:flex;align-items:center;gap:20px;padding:4px 0;${ap(t,at)}"><div style="width:84px;text-align:center;border-radius:12px;background:${m==='ABR'?'#F8B028':'#fef3c7'};border:3px solid #F8B028;font-family:M;font-weight:900;font-size:24px;padding:6px 0">${m}</div><div style="font-family:M;font-weight:900;font-size:32px">${a}</div></div>`}).join('');}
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
