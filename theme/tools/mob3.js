const { chromium } = require('playwright');
const B=process.argv[2]||'http://127.0.0.1:8799';
(async()=>{const b=await chromium.launch();const shots=[];
 for(const u of ['/','/services/web-design','/contact']){const p=await b.newPage({viewport:{width:390,height:844}});
  await p.goto(B+u,{waitUntil:'networkidle'});await p.waitForTimeout(700);
  await p.click('[data-framer-name="Menu Button"]');await p.waitForTimeout(900);
  const n=u.replace(/\W/g,'')||'home';await p.screenshot({path:'N_'+n+'.png',clip:{x:0,y:0,width:390,height:520}});
  // open services sub
  const tg=await p.$('.bwtg');if(tg&&await tg.isVisible()){await tg.click();await p.waitForTimeout(700);await p.screenshot({path:'N_'+n+'_sub.png',clip:{x:0,y:0,width:390,height:520}})}
  await p.click('[data-framer-name="Menu Button"]');await p.waitForTimeout(600);console.log(u,'closed?',await p.evaluate(()=>{const m=document.querySelector('.bwmp');return m?!m.classList.contains('on'):'framer'}));
  await p.close()}
 await b.close()})();
