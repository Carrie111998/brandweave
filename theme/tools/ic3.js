const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:390,height:900}}); const logs=[];p.on('console',m=>logs.push(m.type()+': '+m.text().slice(0,200)));
 await p.goto('http://127.0.0.1:8799/',{waitUntil:'load'}); await p.waitForTimeout(4000);
 console.log(await p.evaluate(()=>({bw:!!document.getElementById('bw-sprites'),bwKids:(document.getElementById('bw-sprites')||{children:[]}).children.length,tpl:(document.getElementById('svg-templates')||{children:[]}).children.length,inBody:[...document.body.children].map(c=>c.id||c.tagName).join(',')})));
 console.log(logs.filter(l=>/error|warn|hydrat/i.test(l)).slice(0,8).join('\n')); await b.close(); })();
