const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch();
 for(const u of ['/','/services/web-design']){ const p=await b.newPage({viewport:{width:1440,height:900}}); await p.goto('https://brandweave.digital'+u,{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3000);
 const y=await p.evaluate(()=>document.querySelector('[data-framer-name="Process"]').getBoundingClientRect().top+scrollY); for(let k=0;k<y+800;k+=500){await p.evaluate(k=>scrollTo(0,k),k);await p.waitForTimeout(80)} await p.waitForTimeout(1500);
 console.log(u,await p.evaluate(()=>{const li=document.querySelector('[data-framer-name="Process"] li');const out=[];li.querySelectorAll('*').forEach(e=>{const cs=getComputedStyle(e);if(e.tagName==='CANVAS'||e.tagName==='IMG'||cs.backgroundImage!=='none'||e.tagName==='VIDEO')out.push(e.tagName+' '+(e.className||'').toString().slice(0,30)+' '+(e.src||'').slice(-60)+' bg:'+cs.backgroundImage.slice(0,80)+' '+Math.round(e.getBoundingClientRect().width))});return out.join('\n')}));
 await p.close(); }
 const p=await b.newPage({viewport:{width:390,height:844}}); await p.goto('https://brandweave.digital/',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3000); const h=await p.evaluate(()=>document.body.scrollHeight); for(let k=0;k<h;k+=600){await p.evaluate(k=>scrollTo(0,k),k);await p.waitForTimeout(70)}
 const y=await p.evaluate(()=>document.querySelector('.bwts').getBoundingClientRect().top+scrollY); await p.evaluate(y=>scrollTo(0,y-100),y); await p.waitForTimeout(800); await p.screenshot({path:'I4_tm.png',fullPage:false}); await p.evaluate(y=>scrollTo(0,y+500),y); await p.waitForTimeout(500); await p.screenshot({path:'I4_tm2.png'});
 console.log(await p.evaluate(()=>{const s=document.querySelector('.bwts').parentElement;return 'parent '+s.className+' w'+s.getBoundingClientRect().width+' kids:'+[...s.children].map(c=>c.className+':'+getComputedStyle(c).display).join(',')}));
 await b.close(); })();
