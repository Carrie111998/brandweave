(function(){
  var SEL='[data-framer-name="Phone Open"]';
  function tap(el){ var r=el.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2, o={bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:1,pointerType:'touch',isPrimary:true,button:0};
    try{ el.dispatchEvent(new PointerEvent('pointerdown',o)); el.dispatchEvent(new PointerEvent('pointerup',o)); }catch(e){}
    el.dispatchEvent(new MouseEvent('click',o)); }
  function closeOnce(){ var o=document.querySelector(SEL); if(!o) return; var b=o.querySelector('[data-framer-name="Menu Button"]'); if(b) tap(b); }
  var timer=null;
  document.addEventListener('click',function(e){
    if(!e.isTrusted) return;
    var a=e.target&&e.target.closest&&e.target.closest('a'); if(!a||!a.closest(SEL)) return;
    var p0=location.pathname, t0=document.title, start=Date.now();
    var href=(a.getAttribute('href')||'').split('#')[0].replace(/\/$/,'')||'/', same=(href===(p0.replace(/\/$/,'')||'/'));
    clearInterval(timer);
    timer=setInterval(function(){
      var done=(location.pathname!==p0&&document.title!==t0)||(same&&Date.now()-start>400)||(Date.now()-start>4000);
      if(!done) return;
      clearInterval(timer);
      var last=0, t1=Date.now();
      var w=setInterval(function(){ if(!document.querySelector(SEL)||Date.now()-t1>6000){ clearInterval(w); return; } if(Date.now()-last>1500){ last=Date.now(); closeOnce(); } },250);
    },100);
  },true);
})();
