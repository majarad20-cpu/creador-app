const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const n of [1,2,3]){await p.goto('file://'+process.cwd()+'/portada.html?n='+n);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);
await p.screenshot({path:`portada-${n}.png`});}
await b.close();})();
