const { chromium, devices } = require('playwright'); const fs=require('fs');
(async()=>{ const b=await chromium.launch(); const ctx=await b.newContext({...devices['iPhone 13']}); const p=await ctx.newPage();
 if(process.argv[3]) await p.addInitScript({content: fs.readFileSync(process.argv[3],'utf8').replace(/^/,'document.addEventListener("DOMContentLoaded",function(){});\n')});
 await p.goto(process.argv[2]+'/work/things',{waitUntil:'load'}); await p.waitForTimeout(3000);
 for(const target of ['Services','Blog','Work']){
  await p.click('[data-framer-name="Menu Button"]'); await p.waitForTimeout(900);
  const opened=await p.evaluate(()=>!!document.querySelector('[data-framer-name="Phone Open"]'));
  await p.locator('[data-framer-name="Phone Open"] a',{hasText:new RegExp('^'+target+'$','i')}).first().click(); await p.waitForTimeout(3500);
  const still=await p.evaluate(()=>!!document.querySelector('[data-framer-name="Phone Open"]'));
  console.log(target,'| opened',opened,'| url',new URL(p.url()).pathname,'| menu still open:',still);
 }
 await b.close(); })();
