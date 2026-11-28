const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); 
 for(const [n,base] of [['ours','https://brandweave.digital'],['tpl','https://lucky-presentations-356533.framer.app']]){
 const p=await b.newPage({viewport:{width:390,height:844}}); await p.goto(base+'/services',{waitUntil:'load'}); await p.waitForTimeout(4000);
 await p.screenshot({path:`R_svcm_${n}.png`});
 const info=await p.evaluate(()=>{const el=[...document.querySelectorAll('p,span')].find(e=>/^(Web Design & Dev|Strategy)$/.test(e.textContent.trim())); if(!el) return null; let r=el; const out=[]; for(let i=0;i<5&&r;i++){out.push(r.className+' w'+r.getBoundingClientRect().width); r=r.parentElement;} return out;});
 console.log(n,JSON.stringify(info)); await p.close();}
 await b.close(); })();
