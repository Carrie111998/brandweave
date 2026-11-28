const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B=process.argv[2]||'http://127.0.0.1:8799'; const errs=[];
 const p=await b.newPage({viewport:{width:1440,height:900}}); p.on('pageerror',e=>errs.push(e.message.slice(0,150))); p.on('console',m=>{if(m.type()==='error')errs.push('c '+m.text().slice(0,150))});
 await p.goto(B+'/',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3500);
 const h=await p.evaluate(()=>document.body.scrollHeight); for(let y=0;y<h;y+=500){await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(90);}
 console.log('recognition text present:',await p.evaluate(()=>/Recognition|chase awards/i.test(document.body.innerText)));
 const y=await p.evaluate(()=>{const t=[...document.querySelectorAll('*')].find(e=>e.childElementCount==0&&/Got a brief/i.test(e.textContent)); return t?t.getBoundingClientRect().top+scrollY:0});
 await p.evaluate(y=>scrollTo(0,y-700),y); await p.waitForTimeout(1500); await p.screenshot({path:'REC.png'});
 console.log('errs',errs); await b.close(); })();
