const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}}); await p.goto('https://brandweave.digital/',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3500);
 console.log(await p.evaluate(()=>{const h=[...document.querySelectorAll('h1')].find(e=>/Weaving/.test(e.textContent));let s=h;while(s&&!(s.dataset&&s.dataset.framerName==='Hero'))s=s.parentElement;
  const d=[...s.querySelectorAll('p')].find(e=>/builds websites/.test(e.textContent));const a=[...s.querySelectorAll('a')].find(e=>/View services/.test(e.textContent));
  return 'h1 html: '+h.innerHTML.slice(0,600)+'\nDESC '+(d&&d.className)+' | '+(d&&d.textContent)+'\nBTN '+(a&&a.getAttribute('href'))+' '+(a&&a.outerHTML.slice(0,200))}));
 await b.close(); })();
