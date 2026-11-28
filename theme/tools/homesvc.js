const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}});
 await p.goto('https://brandweave.digital/?v='+Date.now(),{waitUntil:'domcontentloaded',timeout:60000}); await p.waitForTimeout(3000);
 const h=await p.evaluate(()=>document.body.scrollHeight); for(let y=0;y<h;y+=400){await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(120);}
 await p.evaluate(()=>scrollTo(0,5500)); await p.waitForTimeout(1500); await p.screenshot({path:'HS_0.png'});
 for(const [i,t] of ['Visual Identity','Search Visibility','Content Creatives'].entries()){
   const el=p.locator('h3,h2,h4,p',{hasText:t}).filter({visible:true}).first();
   try{ await el.hover(); await el.click(); }catch(e){console.log('noclick',t,e.message.slice(0,80))}
   await p.waitForTimeout(1500);
   const r=await p.evaluate(()=>[...document.querySelectorAll('img')].filter(i=>i.src.includes('svc-')||i.src.includes('framerusercontent.com/images')).map(i=>{const b=i.getBoundingClientRect();return i.src.split('/').pop().slice(0,22)+' y'+Math.round(b.top+scrollY)+' w'+Math.round(b.width)}).filter(s=>{const y=+s.split(' y')[1].split(' ')[0]; return y>5000&&y<8000}));
   console.log(t,JSON.stringify(r)); await p.screenshot({path:`HS_${i+1}.png`});
 }
 await b.close(); })();
