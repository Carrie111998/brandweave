const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}});
 await p.goto('https://brandweave.digital/services',{waitUntil:'domcontentloaded',timeout:60000}); await p.waitForTimeout(3500);
 const h=await p.evaluate(()=>document.body.scrollHeight); for(let y=0;y<h;y+=500){await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(90);}
 const y=await p.evaluate(()=>document.querySelector('[data-framer-name="FAQ"]').getBoundingClientRect().top+scrollY); await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(1500);
 await p.screenshot({path:'FAQ_theme.png'});
 const st=await p.evaluate(()=>{const f=document.querySelector('[data-framer-name="FAQ"]'); const o={bg:getComputedStyle(f).backgroundColor}; const pick=t=>{const el=[...f.querySelectorAll('*')].find(e=>e.childElementCount==0&&e.textContent.trim().startsWith(t)); if(!el)return null; const s=getComputedStyle(el); return [el.tagName,s.fontFamily.split(',')[0],s.fontSize,s.fontWeight,s.color,s.letterSpacing,s.lineHeight].join('|')}; o.txt=f.innerText.slice(0,500); return o;});
 console.log(JSON.stringify(st,null,1));
 await b.close(); })();
