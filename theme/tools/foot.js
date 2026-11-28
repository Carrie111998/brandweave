const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B=process.argv[2]||'http://127.0.0.1:8799'; const errs=[];
 for(const [n,u,w] of [['h','/',1440],['s','/services/web-design',1440],['m','/',390]]){ const p=await b.newPage({viewport:{width:w,height:900}}); p.on('pageerror',e=>errs.push(e.message.slice(0,100)));
 await p.goto(B+u,{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3000); await p.evaluate(()=>scrollTo(0,document.body.scrollHeight)); await p.waitForTimeout(1500);
 const y=await p.evaluate(()=>{const e=[...document.querySelectorAll('[data-framer-name="Footer"]')].find(x=>x.getBoundingClientRect().height>0);return e.getBoundingClientRect().top+scrollY});
 await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(800); await p.screenshot({path:`FT_${n}.png`}); await p.close(); }
 console.log('errs',errs); await b.close(); })();
