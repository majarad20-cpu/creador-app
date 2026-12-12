const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const v of ['a','b'])for(const n of [1,2,3]){await p.goto('file://'+process.cwd()+'/portada.html?n='+n+'&v='+v);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);
await p.screenshot({path:v==='a'?`portada-${n}.png`:`portada-${n}-esfera.png`});}
await b.close();})();
