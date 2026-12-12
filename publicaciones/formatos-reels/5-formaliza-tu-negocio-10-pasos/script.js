<script>
const $=s=>document.querySelector(s);
const ease=x=>1-Math.pow(1-x,3), cl=x=>Math.max(0,Math.min(1,x));
const back=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const ap=(t,a,d=0.4)=>{const k=ease(cl((t-a)/d));return `opacity:${k};transform:translateY(${(1-k)*26}px)`;};
const pp=(t,a)=>t<a?'opacity:0;display:inline-block':`display:inline-block;transform:scale(${back((t-a)/0.35)})`;
const D=4.6;
const SC=[
 {d:3.4,pill:'',hl:'Formaliza|<c>tu negocio</c>',sub:'Paso a paso: desde la idea hasta tu primera factura electrónica.',norma:'',nota:''},
 {d:D,pill:'PASO 1 · DEFINES',hl:'Defines cómo será|<c>tu empresa</c>',norma:'Tipos de sociedad del régimen simplificado: Ley 20.659',nota:['&#xf0eb;','El tipo de sociedad define quién responde y cómo se administra.']},
 {d:D,pill:'PASO 2 · CONSTITUYES',hl:'La constituyes|<c>en línea y gratis</c>',norma:'Ley 20.659, arts. 4° y 10 · Registro de Empresas y Sociedades',nota:['&#xf017;','Todos los socios deben firmar dentro de 60 días.']},
 {d:4.0,pill:'PASO 3 · RUT',hl:'El SII te asigna|<c>el RUT al instante</c>',norma:'Ley 20.659, art. 13 · art. 66 Código Tributario',nota:['&#xf0e7;','Al incorporarse el formulario, el SII queda informado.']},
 {d:D,pill:'PASO 4 · INICIO DE ACTIVIDADES',hl:'Avisas al SII que|<c>comienzas a operar</c>',norma:'Art. 68 Código Tributario · régimen: art. 14 letras A y D LIR',nota:['&#xf24e;','Aquí eliges tu régimen: define qué contabilidad llevarás (paso 8).']},
 {d:5.0,pill:'PASO 5 · DOMICILIO',hl:'Acreditas|<c>tu domicilio</c>',norma:'Art. 68 Código Tributario · Circular SII N° 38 de 2025',nota:['&#xf071;','Un arriendo que prohíbe el uso comercial no sirve para acreditar.']},
 {d:4.6,pill:'PASO 6 · e-RUT',hl:'Descargas el|<c>e-RUT de tu empresa</c>',norma:'Cédula RUT electrónica: Res. Ex. SII N° 56 de 2016',nota:['&#xf2c2;','Se presenta junto a la cédula de identidad de quien lo usa.']},
 {d:5.2,pill:'PASO 7 · ACTIVIDAD',hl:'El SII verifica que|<c>tu negocio es real</c>',norma:'SII: verificación de actividad (preguntas frecuentes act. 09-12-2025)',nota:['&#xf002;','El SII puede visitar tu domicilio, coordinando antes contigo.']},
 {d:7.6,pill:'PASO 8 · RÉGIMEN Y CONTABILIDAD',hl:'Tu régimen define|<c>tu contabilidad</c>',norma:'Art. 14 A y D LIR · Circ. SII 62/2020 · Res. Ex. SII 14/2021 y 4228/1999',nota:['&#xf073;','Si eres 14 D N° 3, la opción por contabilidad simplificada se ejerce entre enero y abril.']},
 {d:D,pill:'PASO 9 · PATENTE',hl:'Sacas la patente|<c>en tu municipalidad</c>',norma:'DL 3.063, arts. 23, 26 y 29 · Ley 21.755 (patente provisoria)',nota:['&#xf19c;','Y abres la cuenta bancaria a nombre de la empresa.']},
 {d:5.0,pill:'PASO 10 · FACTURACIÓN ELECTRÓNICA',hl:'Te inscribes para|<c>facturar electrónico</c>',norma:'Ley 20.727 · sistemas de facturación gratuito y de mercado del SII',nota:['&#xf274;','Requisitos: inicio de actividades vigente y primera categoría.']},
 {d:3.0,pill:'¡LISTO!',hl:'Tu primera|<c>factura electrónica</c>',norma:'',nota:''},
 {d:4.4,pill:'RESUMEN',hl:'10 pasos para|<c>formalizarte</c>',norma:'Información general; cada caso puede tener particularidades.',nota:''},
];
let acc=0;for(const s of SC){s.t0=acc;acc+=s.d;}
const TC=acc, TOTAL=TC+3.8;
const PASOS=['Tipo','Empresa','RUT','Inicio','Domicilio','e-RUT','Actividad','Régimen','Patente','Factura'];
function hlHTML(s,t,t0){let i=0;return s.split('|').map(line=>{const c=line.startsWith('<c>');const tx=line.replace(/<\/?c>/g,'');return '<div>'+tx.split(' ').map(w=>{const a=t0+0.15+i*0.07;i++;const k=ease(cl((t-a)/0.4));return `<span class="w${c?' c':''}" style="opacity:${k};transform:translateY(${(1-k)*40}px)">${w}</span>`}).join('')+'</div>'}).join('');}
function stepper(t,idx){
 let s='';const x0=45,x1=895,n=10,dx=(x1-x0)/(n-1);
 s+=`<line x1="${x0}" y1="36" x2="${x1}" y2="36" stroke="#ecd9a8" stroke-width="8" stroke-linecap="round"/>`;
 const last=SC.length-1;const target=idx<1?0:Math.min(9,idx-1);const k=idx<1?0:ease(cl((t-SC[idx].t0)/0.7));const pv=Math.max(0,target-1);const pos=idx>=11?9:pv+(target-pv)*k;
 if(idx>=1) s+=`<line x1="${x0}" y1="36" x2="${x0+dx*pos}" y2="36" stroke="#F8B028" stroke-width="8" stroke-linecap="round"/>`;
 for(let i=0;i<n;i++){const x=x0+i*dx;const done=idx>=1&&i<=pos+0.01;const cur=idx>=1&&idx<11&&i===target;
  s+=`<circle cx="${x}" cy="36" r="${cur?20:14}" fill="${done?'#F8B028':'#fff'}" stroke="${done?'#c47f00':'#e2c98a'}" stroke-width="5"/>`;
  if(done&&!cur) s+=`<text x="${x}" y="44" text-anchor="middle" font-family="M" font-weight="900" font-size="20" fill="#111">✓</text>`;
  s+=`<text x="${x}" y="94" text-anchor="middle" font-family="M" font-weight="900" font-size="16" fill="${cur?'#111':'#a8926a'}">${PASOS[i]}</text>`;}
 return s;
}
const ROW=(t,a,l,r,extra='')=>`<div class="rw" style="${ap(t,a)}${extra}"><span>${l}</span><b>${r}</b></div>`;
const CHK=(t,a,tx)=>`<div class="rw" style="${ap(t,a)}"><span>${tx}</span>${t>=a+0.3?`<span class="tag" style="background:#dcfce7;color:#15803d;${pp(t,a+0.3)}">✓</span>`:'<span></span>'}</div>`;
function card(t,i,t0){const l=t-t0;
 if(i===0){return `<div style="text-align:center;padding:20px 0"><div style="${ap(t,t0+1.0)}"><span style="font-family:FA;font-size:120px;color:#c47f00">&#xf1ad;</span></div><div style="font-family:M;font-weight:900;font-size:30px;margin-top:20px;line-height:1.4;${ap(t,t0+1.3)}">Tipo → Empresa → RUT → Inicio → Domicilio →<br>e-RUT → Actividad → Régimen → Patente → Factura</div></div>`;}
 if(i===1){const ty=['EIRL','Ltda.','SpA'];return `<div class="ch" style="${ap(t,t0+0.4)}"><span>TU EMPRESA · EJEMPLO</span><span>¿QUÉ TIPO?</span></div>
  <div style="display:flex;gap:16px;padding:22px 0">${ty.map((x,j)=>`<div style="flex:1;text-align:center;font-family:M;font-weight:900;font-size:40px;padding:18px 0;border-radius:18px;border:3px solid ${j===2&&l>1.6?'#F8B028':'#ecd9a8'};background:${j===2&&l>1.6?'#fef3c7':'#fffaf0'};${ap(t,t0+0.6+j*0.2)}">${x}</div>`).join('')}</div>
  ${ROW(t,t0+1.8,'Socios','2')}${ROW(t,t0+2.1,'Capital','$1.000.000')}${ROW(t,t0+2.4,'Administración','Gerente',';border:none')}`;}
 if(i===2){const k=cl((l-0.8)/1.4);return `<div class="ch" style="${ap(t,t0+0.4)}"><span>REGISTRO DE EMPRESAS Y SOCIEDADES</span><span>${l>2.4?`<span class="tag" style="background:#dcfce7;color:#15803d;${pp(t,t0+2.4)}">✓ CONSTITUIDA</span>`:''}</span></div>
  <div style="height:22px;border-radius:999px;background:#f6eedb;margin:24px 0 8px;overflow:hidden;${ap(t,t0+0.6)}"><div style="height:100%;width:${k*100}%;background:#F8B028;border-radius:999px"></div></div>
  <div style="font-family:T;font-weight:700;font-size:26px;color:#8a5a00;${ap(t,t0+0.6)}">Formulario electrónico · ${Math.round(k*100)} %</div>
  ${ROW(t,t0+1.0,'Costo','$0 · gratis')}${ROW(t,t0+1.4,'Firma','Electrónica avanzada')}${ROW(t,t0+1.8,'O también','Ante notario',';border:none')}`;}
 if(i===3){const k=back((l-0.6)/0.45);return `<div style="text-align:center;padding:16px 0"><div style="display:inline-block;border:4px solid #F8B028;background:#fef3c7;border-radius:26px;padding:30px 50px;transform:scale(${l>0.6?k:0.01})"><div style="font-family:M;font-weight:900;font-size:28px;letter-spacing:2px;color:#8a5a00">RUT DE LA EMPRESA</div><div style="font-family:M;font-weight:900;font-size:84px;margin-top:6px">77.XXX.XXX-X</div></div>
  <div style="margin-top:28px;${ap(t,t0+1.6)}"><span class="tag" style="background:#dcfce7;color:#15803d;font-size:30px">✓ ASIGNADO</span></div></div>`;}
 if(i===4){return `<div class="ch" style="${ap(t,t0+0.4)}"><span>INICIO DE ACTIVIDADES · SII</span><span>PLAZO: 2 MESES</span></div>${CHK(t,t0+0.7,'Giros (actividades)')}${CHK(t,t0+1.0,'Domicilio')}${CHK(t,t0+1.3,'Capital inicial')}${CHK(t,t0+1.6,'Régimen: 14 A · 14 D N° 3 · 14 D N° 8')}${CHK(t,t0+1.9,'Representantes y socios')}`;}
 if(i===5){const Q=['Propio','Arrendado','Cedido','Usufructo'];return `<div class="ch" style="${ap(t,t0+0.4)}"><span>ACREDITACIÓN DE DOMICILIO</span><span>EN EL MISMO TRÁMITE</span></div>
  <div style="display:flex;gap:10px;padding:20px 0 8px">${Q.map((x,j)=>`<div style="flex:1;text-align:center;font-family:M;font-weight:900;font-size:26px;padding:14px 0;border-radius:16px;border:3px solid ${j===1&&l>1.5?'#F8B028':'#ecd9a8'};background:${j===1&&l>1.5?'#fef3c7':'#fffaf0'};${ap(t,t0+0.6+j*0.15)}">${x}</div>`).join('')}</div>
  <div class="rw" style="${ap(t,t0+1.6)}"><span style="font-size:30px">Propio</span><b style="font-size:28px">Certificado de dominio o avalúo</b></div>
  <div class="rw hi" style="${ap(t,t0+1.9)}"><span style="font-size:30px">Arrendado</span><b style="font-size:28px">Contrato ante notario*</b></div>
  <div class="rw" style="${ap(t,t0+2.2)}"><span style="font-size:30px">Cedido</span><b style="font-size:28px">Autorización ante notario</b></div>
  <div style="font-family:T;font-weight:700;font-size:24px;color:#8a5a00;padding-top:12px;${ap(t,t0+2.4)}">* Si emitirás facturas u otros documentos con crédito fiscal.</div>`;}
 if(i===6){const k=back((l-0.5)/0.45);return `<div style="display:flex;gap:30px;align-items:center">
  <div style="width:250px;flex-shrink:0;height:330px;border:5px solid #111;border-radius:36px;background:#fffaf0;padding:22px 16px;text-align:center;transform:scale(${l>0.5?k:0.01})"><div style="width:70px;height:8px;border-radius:9px;background:#111;margin:0 auto 18px"></div><div style="font-family:M;font-weight:900;font-size:20px;letter-spacing:1px;color:#8a5a00">CÉDULA RUT ELECTRÓNICA</div><div style="font-family:FA;font-size:70px;color:#c47f00;margin:16px 0">&#xf2c2;</div><div style="font-family:M;font-weight:900;font-size:26px">77.XXX.XXX-X</div><div style="margin-top:12px"><span class="tag" style="background:#dcfce7;color:#15803d;font-size:18px">VIGENTE</span></div></div>
  <div style="flex:1">${CHK(t,t0+1.1,'RUT y clave tributaria')}${CHK(t,t0+1.5,'Representantes acreditados')}<div style="font-family:T;font-weight:700;font-size:28px;color:#8a5a00;padding-top:16px;${ap(t,t0+2.0)}">Gratis en sii.cl o en la app e-RUT</div></div></div>`;}
 if(i===7){const tR=t0+2.6;return `<div class="ch" style="${ap(t,t0+0.4)}"><span>VERIFICACIÓN DE ACTIVIDAD</span><span>EN SII.CL</span></div>
  <div style="font-family:T;font-weight:700;font-size:28px;color:#78716c;padding-top:14px;${ap(t,t0+0.6)}">Necesaria para emitir facturas · no si solo emitirás boletas</div>
  ${CHK(t,t0+1.0,'Descripción de tu negocio')}${CHK(t,t0+1.5,'Contrato, factura de proveedor u orden de compra')}
  <div style="display:flex;gap:16px;margin-top:22px">${t>=tR?`<div style="flex:1;text-align:center;border-radius:18px;padding:16px;background:#dcfce7;color:#15803d;font-family:M;font-weight:900;font-size:28px;${pp(t,tR)};display:block">✓ Autorizado al instante</div><div style="flex:1;text-align:center;border-radius:18px;padding:16px;background:#fef3c7;color:#8a5a00;font-family:M;font-weight:900;font-size:28px;${pp(t,tR+0.3)};display:block">o acreditas en hasta 5 días hábiles</div>`:''}</div>`;}
 if(i===8){const tB=t0+3.8;if(t<tB){const R=[['14 A','General','Completa','obligatoria'],['14 D N° 3','Pro Pyme General','Completa','u opta por simplificada'],['14 D N° 8','Pro Pyme Transparente','Caja + RCV','completa es opcional']];
  return `<div class="ch" style="${ap(t,t0+0.4)}"><span>RÉGIMEN</span><span>CONTABILIDAD</span></div>`+R.map(([a,n,b,c],j)=>`<div class="rw" style="${ap(t,t0+0.8+j*0.45)}"><span style="font-size:30px"><span class="cod">${a}</span><span style="display:block;margin-top:6px">${n}</span></span><b style="text-align:right;font-size:32px">${b}<span style="display:block;font-family:T;font-weight:700;font-size:22px;color:#78716c">${c}</span></b></div>`).join('');}
  const l2=t-tB;return `<div class="ch" style="${ap(t,tB)}"><span>CONTABILIDAD COMPLETA · TUS LIBROS</span><span>DIARIO · MAYOR</span></div>
  <div style="font-family:M;font-weight:900;font-size:30px;padding:18px 0 6px;${ap(t,tB+0.3)}">En hojas sueltas (computacional)</div>
  ${CHK(t,tB+0.6,'1. Solicitas contabilidad computacional')}${CHK(t,tB+1.1,'2. Timbras los folios en el SII')}
  <div style="font-family:T;font-weight:700;font-size:24px;color:#8a5a00;padding-top:10px;${ap(t,tB+1.6)}">Cada hoja: razón social, RUT y numeración correlativa.</div>
  <div class="rw hi" style="margin-top:14px;${ap(t,tB+2.1)}"><span style="font-size:30px">O libros contables electrónicos</span><b style="font-size:26px">sin timbraje</b></div>`;}
 if(i===9){return `<div class="ch" style="${ap(t,t0+0.4)}"><span>PATENTE MUNICIPAL</span><span>EN TU COMUNA</span></div>${ROW(t,t0+0.8,'Requisito','Inicio de actividades')}${ROW(t,t0+1.3,'¿Faltan permisos?','Provisoria · 2 años')}${ROW(t,t0+1.8,'Pago','Julio y enero',';border:none')}`;}
 if(i===10){const box=(ic,a,b,c,at)=>`<div style="flex:1;border:3px solid #ecd9a8;border-radius:22px;padding:22px;text-align:center;background:#fffaf0;${ap(t,at)}"><div style="font-family:FA;font-size:52px;color:#c47f00">${ic}</div><div style="font-family:M;font-weight:900;font-size:32px;margin-top:8px">${a}</div><div style="font-family:T;font-weight:700;font-size:24px;color:#78716c;margin-top:6px;line-height:1.3">${b}</div><div style="margin-top:12px"><span class="tag" style="background:${c[0]};color:${c[1]};font-size:20px">${c[2]}</span></div></div>`;
  return `<div class="rw hi" style="${ap(t,t0+0.4)}"><span><span style="font-family:FA;color:#c47f00;margin-right:12px">&#xf2c2;</span>Certificado digital</span><b style="font-size:26px">Proveedor acreditado</b></div>
  <div style="font-family:M;font-weight:900;font-size:24px;letter-spacing:1.5px;color:#8a5a00;margin:22px 0 14px;${ap(t,t0+1.0)}">ELIGES UN SISTEMA</div>
  <div style="display:flex;gap:18px">${box('&#xf09d;','Gratuito del SII','Sin certificación: facturas al inscribirte',['#dcfce7','#15803d','SIN COSTO'],t0+1.3)}${box('&#xf108;','De mercado','Se integra con tu software; el SII lo certifica',['#dbeafe','#1d4ed8','CON CERTIFICACIÓN'],t0+1.7)}</div>`;}
 if(i===11){const k=back((l-0.3)/0.5);let conf='';for(let j=0;j<14;j++){const a=j*0.45,r=120+(j%3)*70*cl((l-0.6)/0.8);conf+=`<span style="position:absolute;left:${50+Math.cos(a)*r/9}%;top:${45+Math.sin(a)*r/6}%;font-family:FA;font-size:${24+(j%3)*8}px;color:${j%2?'#F8B028':'#c47f00'};opacity:${cl((l-0.6)/0.2)*(1-cl((l-2.2)/0.6))}">&#xf005;</span>`;}
  return `<div style="position:relative;text-align:center;padding:30px 0">${conf}<div style="display:inline-block;width:620px;border:4px solid #111;border-radius:24px;background:#fff;padding:28px;transform:scale(${l>0.3?k:0.01});text-align:left"><div style="font-family:M;font-weight:900;font-size:26px;letter-spacing:1.5px;color:#8a5a00">FACTURA ELECTRÓNICA</div><div style="font-family:M;font-weight:900;font-size:90px;line-height:1">N° 1</div><div style="margin-top:14px"><span class="tag" style="background:#dcfce7;color:#15803d;font-size:30px">✓ EMITIDA</span></div></div></div>`;}
 if(i===12){const N=[['&#xf0eb;','Defines tu empresa'],['&#xf56c;','La constituyes'],['&#xf2c2;','Obtienes el RUT'],['&#xf015;','Inicio de actividades'],['&#xf3c5;','Acreditas domicilio'],['&#xf3cd;','Descargas el e-RUT'],['&#xf002;','Verificación de actividad'],['&#xf02d;','Régimen y contabilidad'],['&#xf19c;','Patente municipal'],['&#xf543;','Facturación electrónica']];
  return N.map(([ic,a],j)=>{const at=t0+0.3+j*0.17;return `<div style="display:flex;align-items:center;gap:20px;padding:1px 0;${ap(t,at)}"><div style="width:54px;height:54px;border-radius:14px;background:#fef3c7;border:3px solid #F8B028;display:flex;align-items:center;justify-content:center;font-family:FA;font-size:24px;color:#8a5a00">${ic}</div><div style="font-family:M;font-weight:900;font-size:31px"><span style="color:#c47f00">${j+1}.</span> ${a}</div></div>`}).join('');}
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
 $('#hl').innerHTML=hlHTML(sc.hl,t,sc.t0);$('#hl').style.opacity=fade;$('#hl').style.top=i===0?'560px':'310px';$('#hl').style.fontSize=i===0?'112px':'84px';
 $('#sub').innerHTML=sc.sub||'';$('#sub').style.cssText=sc.sub?`top:860px;${ap(t,sc.t0+0.9)}`:'opacity:0';
 $('#card').innerHTML=card(t,i,sc.t0);
 const ck=ease(cl((l-0.2)/0.5));$('#card').style.opacity=ck*fade;$('#card').style.transform=`translateY(${(1-ck)*60}px)`;$('#card').style.top=i===0?'1050px':'560px';
 const plain=(i===0||i===11);$('#card').style.background=plain?'transparent':'#fff';$('#card').style.boxShadow=plain?'none':'0 24px 60px rgba(138,90,0,.16)';$('#card').style.border=plain?'none':'2px solid #ecd9a8';
 if(sc.nota){$('#nota').innerHTML=`<i>${sc.nota[0]}</i><span>${sc.nota[1]}</span>`;const nk=ease(cl((l-2.6)/0.4))*(i===8?1-cl((l-3.6)/0.3):1);$('#nota').style.opacity=nk*fade;$('#nota').style.transform=`translateY(${(1-nk)*20}px)`;}else $('#nota').style.opacity=0;
 $('#norma').textContent=sc.norma;$('#norma').style.opacity=sc.norma?cl((l-0.4)/0.4)*fade:0;
};
window.TOTAL=TOTAL;window.ST={};window.TC=TC;window.SC=SC;
render(0);
</script>
</body></html>
