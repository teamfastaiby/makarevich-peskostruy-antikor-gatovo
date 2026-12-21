(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* меню */
  var bg=$('.bg'), nav=$('.nav');
  if(bg&&nav){bg.addEventListener('click',function(){
    var open=nav.classList.toggle('mopen');
    bg.setAttribute('aria-expanded',open?'true':'false');
  });}

  /* появление блоков */
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    $$('.rv').forEach(function(el){io.observe(el)});
  } else { $$('.rv').forEach(function(el){el.classList.add('in')}); }

  /* до/после: перетаскивание */
  $$('.ba').forEach(function(ba){
    var top=$('.ba__top',ba), handle=$('.ba__h',ba), key=$('.ba__k',ba), dragging=false;
    function set(x){
      var r=ba.getBoundingClientRect();
      var p=Math.min(100,Math.max(0,(x-r.left)/r.width*100));
      top.style.width=p+'%';
      handle.style.left=p+'%';
      key.style.left=p+'%';
      ba.setAttribute('aria-valuenow',Math.round(p));
    }
    ba.addEventListener('pointerdown',function(e){dragging=true;set(e.clientX);try{ba.setPointerCapture&&ba.setPointerCapture(e.pointerId)}catch(err){}});
    ba.addEventListener('pointermove',function(e){if(dragging)set(e.clientX)});
    window.addEventListener('pointerup',function(){dragging=false});
    ba.addEventListener('pointerleave',function(){dragging=false});
    ba.setAttribute('tabindex','0');
    ba.setAttribute('role','slider');
    ba.addEventListener('keydown',function(e){
      var cur=parseFloat(ba.getAttribute('aria-valuenow')||'50');
      if(e.key==='ArrowLeft'){set(ba.getBoundingClientRect().left+ba.getBoundingClientRect().width*(cur-4)/100);e.preventDefault()}
      if(e.key==='ArrowRight'){set(ba.getBoundingClientRect().left+ba.getBoundingClientRect().width*(cur+4)/100);e.preventDefault()}
    });
  });

  /* FAQ */
  $$('.faq__q').forEach(function(q){
    q.addEventListener('click',function(){
      var it=q.parentNode, a=$('.faq__a',it), on=it.classList.contains('on');
      $$('.faq__i.on').forEach(function(o){o.classList.remove('on');$('.faq__a',o).style.maxHeight='0px'});
      if(!on){it.classList.add('on');a.style.maxHeight=(a.scrollHeight+20)+'px'}
    });
  });
})();
