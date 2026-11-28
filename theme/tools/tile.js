const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1300,height:700}});
 await p.goto('http://127.0.0.1:8799/download.html',{waitUntil:'domcontentloaded'}); await p.waitForTimeout(1500);
 await p.evaluate(()=>{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99999;background:#f4efe8;display:grid;grid-template-columns:repeat(4,1fr);gap:16px;padding:30px';d.innerHTML=[0,1,2,3].map(i=>window.bwTile({title:'Brand kit '+(i+1),category:'Brand Kits',note:'Logo files',kind:'ZIP',size:'4 MB',href:'#'},i)).join('');document.body.appendChild(d)});
 await p.waitForTimeout(500); await p.screenshot({path:'TILE.png'}); await b.close(); })();
