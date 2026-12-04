(function(){
  var oldHash=location.hash.slice(1); if(/^(roof-cleaning|house-washing|driveway-concrete|gutter-cleaning|deck-patio|fence-cleaning|sidewalk-cleaning|paver-sealing|commercial-cleaning)$/.test(oldHash)){ location.replace('/'+oldHash+'/'); return; }
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  // Hero slider (slides 2-3 load after the page is ready)
  var slides=$$('.hero-slide'), dots=$$('.hero-dots button'), cur=0;
  if(slides.length){
    function loadSlides(){ slides.forEach(function(s){ var b=s.getAttribute('data-bg'); if(b){ s.style.backgroundImage="url('"+b+"')"; s.removeAttribute('data-bg'); } }); }
    if(document.readyState==='complete') setTimeout(loadSlides,300); else window.addEventListener('load',function(){ setTimeout(loadSlides,300); });
    function show(i){ slides.forEach(function(s){s.classList.remove('active')}); dots.forEach(function(d){d.classList.remove('active')}); slides[i].classList.add('active'); if(dots[i]) dots[i].classList.add('active'); cur=i; }
    dots.forEach(function(d,i){ d.addEventListener('click',function(){ loadSlides(); show(i); }); });
    setInterval(function(){ show((cur+1)%slides.length); },5500);
  }

  // Quote form -> Formspree
  var f=document.getElementById('quoteForm');
  if(f){
    var msg=document.getElementById('quoteFormMsg'), btn=document.getElementById('quoteSubmitBtn');
    f.addEventListener('submit',function(e){
      e.preventDefault(); btn.disabled=true; btn.textContent='Sending...';
      fetch(f.action,{method:'POST',body:new FormData(f),headers:{'Accept':'application/json'}})
        .then(function(r){ if(!r.ok) throw new Error('x'); f.reset(); btn.textContent='Request Sent'; msg.textContent="Thanks! We've got your request and will reach out shortly."; msg.style.color='#1a7a4c'; msg.style.fontWeight='700'; })
        .catch(function(){ btn.disabled=false; btn.textContent='Send Request'; msg.textContent='Something went wrong — please call or text us directly at (941) 250-4333.'; msg.style.color='#B3261E'; msg.style.fontWeight='700'; });
    });
  }

  // Mobile menu
  var mt=$('.menu-toggle'), nav=$('nav.links'), hdr=$('header');
  function closeMenu(){ nav.style.cssText='display:none;'; if(window.innerWidth>1220) nav.style.cssText=''; }
  if(mt){
    mt.addEventListener('click',function(){
      if(nav.style.display==='flex'){ nav.style.cssText='display:none;'; return; }
      nav.style.cssText='display:flex; position:fixed; top:'+hdr.offsetHeight+'px; left:0; right:0; background:#FFFFFF; border-bottom:1px solid #E1E7EC; box-shadow:0 8px 20px rgba(10,37,64,.1); flex-direction:column; padding:8px 24px 18px; gap:0; max-height:calc(100vh - '+hdr.offsetHeight+'px); overflow-y:auto; height:auto;';
    });
    $$('nav.links a').forEach(function(a){ a.addEventListener('click',function(){ if(window.innerWidth<=1220) nav.style.cssText='display:none;'; }); });
  }

  // Scroll reveal
  var targets=$$('.section-head, .service-card, .about-img, .about-copy, .area-map-wrap, .area-section > .container > div:first-child, .quote-form, .contact-points, .gallery-item, .testi-rating, .detail-copy, .detail-sidebar, .step, .cta-inner, .how-cta, .g-card, .faq details');
  function stagger(sel,step){ $$(sel).forEach(function(el,i){ el.style.transitionDelay=Math.min(i*step,step*6)+'ms'; }); }
  stagger('.service-card',70); stagger('.gallery-item',60); stagger('.step',120);
  if('IntersectionObserver' in window){
    targets.forEach(function(el){ el.classList.add('reveal-up'); });
    var io=new IntersectionObserver(function(en){ en.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add('is-visible'); io.unobserve(x.target); } }); },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    targets.forEach(function(el){ io.observe(el); });
  }

  // Header shrink on scroll
  var last=false;
  function hs(){ var s=window.scrollY>40; if(s!==last){ hdr.classList.toggle('header-scrolled',s); last=s; } }
  window.addEventListener('scroll',hs,{passive:true}); hs();

  // Before/After v2
  (function(){
    var ba=document.getElementById('ba'); if(!ba) return;
    var stage=ba.querySelector('.ba-stage'), tabs=ba.querySelectorAll('.ba-tab'), panes=ba.querySelectorAll('.ba-pane'), capEl=document.getElementById('baCaption');
    var caps=['Tile roof — algae and black streaks removed','Brick walkway wall — mildew and grime gone','Commercial canopy — stains washed away'];
    var pos=50, drag=false, raf=null;
    function set(p){ pos=Math.max(0,Math.min(100,p)); stage.style.setProperty('--pos',pos+'%'); stage.setAttribute('aria-valuenow',Math.round(pos)); var b=ba.querySelector('.ba-tag-before'),a=ba.querySelector('.ba-tag-after'); b.style.opacity=pos<14?0:1; a.style.opacity=pos>86?0:1; }
    function fromEvent(e){ var r=stage.getBoundingClientRect(); set((e.clientX-r.left)/r.width*100); }
    function stop(){ if(raf){ cancelAnimationFrame(raf); raf=null; } }
    stage.addEventListener('pointerdown',function(e){ stop(); drag=true; stage.classList.add('is-drag','touched'); try{stage.setPointerCapture(e.pointerId);}catch(_){} fromEvent(e); });
    stage.addEventListener('pointermove',function(e){ if(drag) fromEvent(e); });
    function end(){ drag=false; stage.classList.remove('is-drag'); }
    stage.addEventListener('pointerup',end); stage.addEventListener('pointercancel',end);
    stage.addEventListener('keydown',function(e){ var k=e.key; if(k==='ArrowLeft'||k==='ArrowRight'){ e.preventDefault(); stop(); stage.classList.add('touched'); set(pos+(k==='ArrowLeft'?-5:5)); } else if(k==='Home'){ set(0);} else if(k==='End'){ set(100);} });
    function sweep(){
      if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var t0=null, keys=[[0,50],[.35,18],[.7,82],[1,50]];
      function f(ts){ if(t0===null) t0=ts; var t=Math.min((ts-t0)/2200,1), i=0; while(i<keys.length-2 && t>keys[i+1][0]) i++;
        var a=keys[i], b=keys[i+1], u=(t-a[0])/(b[0]-a[0]); u=u<0?0:u>1?1:u; u=u*u*(3-2*u); set(a[1]+(b[1]-a[1])*u);
        raf = t<1 ? requestAnimationFrame(f) : null; }
      raf=requestAnimationFrame(f);
    }
    var seen=false;
    if('IntersectionObserver' in window){ new IntersectionObserver(function(en,o){ en.forEach(function(x){ if(x.isIntersecting && !seen){ seen=true; setTimeout(sweep,350); o.disconnect(); } }); },{threshold:.6}).observe(stage); }
    tabs.forEach(function(t){ t.addEventListener('click',function(){
      var i=+t.getAttribute('data-i'); stop();
      tabs.forEach(function(x){ var on=x===t; x.classList.toggle('is-active',on); x.setAttribute('aria-selected',on?'true':'false'); });
      panes.forEach(function(p){ p.classList.toggle('is-active',+p.getAttribute('data-i')===i); });
      capEl.textContent=caps[i]; set(50); setTimeout(sweep,250);
    }); });
    set(50);
  })();
})();
