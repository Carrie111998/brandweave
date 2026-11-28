const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:390,height:844}});
 await p.goto('http://127.0.0.1:8799/work',{waitUntil:'load'}); await p.waitForTimeout(3500);
 await p.evaluate(()=>{window.__log=[];new MutationObserver(ms=>{ms.forEach(m=>{m.addedNodes.forEach(n=>{if(n.className&&String(n.className).includes('bwsub'))__log.push('added')});m.removedNodes.forEach(n=>{if(n.className&&String(n.className).includes('bwsub'))__log.push('removed')})})}).observe(document.body,{childList:true,subtree:true})});
 await p.locator('[data-framer-name="Menu Button"]').filter({visible:true}).first().click(); await p.waitForTimeout(1500);
 console.log(await p.evaluate(()=>__log));
 console.log(await p.evaluate(()=>{const a=[...document.querySelectorAll('a[href="/services"]')].find(x=>x.closest('[data-framer-name="Phone Open"]')); if(!a) return 'nolink'; const r=a.getBoundingClientRect(); return [r.width,r.top,a.parentElement.className, a.parentElement.querySelector('.bwsub')?'has':'none'];}));
 await b.close(); })();
