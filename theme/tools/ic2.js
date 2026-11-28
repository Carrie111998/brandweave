const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:390,height:900}});
 await p.addInitScript(()=>{document.addEventListener('DOMContentLoaded',()=>{const t=document.getElementById('svg-templates');window.__t0=t?t.children.length:-1;new MutationObserver(ms=>{ms.forEach(m=>m.removedNodes.forEach(n=>{if(n.id==='svg-templates'||(n.querySelector&&n.querySelector('#svg-1255601123_396'))||n.id==='svg-1255601123_396'){window.__rm=(window.__rm||[]);window.__rm.push((n.id||n.tagName)+' from '+(m.target.id||m.target.tagName)+' '+new Error().stack.split('\n').slice(1,5).join('|'))}}))}).observe(document.documentElement,{childList:true,subtree:true})})});
 await p.goto('https://brandweave.digital/',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(4000);
 console.log(await p.evaluate(()=>({t0:window.__t0,now:(document.getElementById('svg-templates')||{children:[]}).children.length,ids:[...(document.getElementById('svg-templates')||{children:[]}).children].map(c=>c.id),rm:window.__rm})));
 await b.close(); })();
