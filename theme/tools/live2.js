const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}}); const csp=[];
 p.on('console',m=>{ if(/Content Security/.test(m.text())) csp.push(m.text().slice(0,90)); });
 await p.goto('https://brandweave.digital/',{waitUntil:'load'}); await p.waitForTimeout(4000);
 console.log('nav:',await p.evaluate(()=>[...document.querySelectorAll('a')].slice(0,8).map(a=>a.innerText.trim()+'>'+a.getAttribute('href'))));
 await p.click('text=SIGNUP >> nth=0').catch(()=>{}); await p.waitForTimeout(3000); console.log(p.url(), await p.title(), 'csp errors', csp.length);
 await p.screenshot({path:process.argv[2]+'signup_live.png'}); await b.close(); })();
