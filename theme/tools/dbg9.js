const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage();
 await p.addInitScript(()=>{ const oe=console.error; console.error=function(...a){ try{ const x=a[0]; window.__errs=(window.__errs||[]); window.__errs.push(String(x&&x.stack||x&&x.message||x).slice(0,900)); }catch(e){} return oe.apply(console,a); };
   const of=window.fetch; window.fetch=function(u,o){ (window.__f=window.__f||[]).push(String(u).slice(-90)); return of.apply(this,arguments); }; });
 await p.goto(process.argv[2],{waitUntil:'load'}); await p.waitForTimeout(5000);
 console.log(JSON.stringify(await p.evaluate(()=>({errs:window.__errs,f:window.__f})),null,1).slice(0,3500)); await b.close(); })();
