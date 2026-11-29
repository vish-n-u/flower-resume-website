// Mobile menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenu = document.getElementById('close-menu');

function setMenu(open) {
  if (!mobileMenu) return;
  mobileMenu.classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
  if (hamburger) hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
}

if (hamburger && mobileMenu) {
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-controls', 'mobile-menu');
  hamburger.addEventListener('click', () => setMenu(true));
}
if (closeMenu && mobileMenu) {
  closeMenu.setAttribute('aria-label', 'Close menu');
  closeMenu.addEventListener('click', () => setMenu(false));
}

if (mobileMenu) {
  // Close on backdrop click
  mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) setMenu(false);
  });
  // Close after choosing a link (e.g. "#features" on the same page)
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});

// FAQ accordion
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href.length < 2) return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// "Swipe to see more" hint on tables wider than the screen
const scrollTables = [...document.querySelectorAll('.overflow-x-auto')].filter(el => el.querySelector('table'));
scrollTables.forEach(wrap => {
  const hint = document.createElement('p');
  hint.className = 'table-scroll-hint';
  hint.setAttribute('aria-hidden', 'true');
  hint.textContent = 'Swipe to see more →';
  wrap.parentNode.insertBefore(hint, wrap);
  wrap._hint = hint;
  wrap._marginTop = getComputedStyle(wrap).marginTop;
  hint.style.maxWidth = getComputedStyle(wrap).maxWidth;
  wrap.addEventListener('scroll', () => {
    if (wrap.scrollLeft > 20) hint.classList.add('seen');
  }, { passive: true });
});
function updateTableHints() {
  scrollTables.forEach(wrap => {
    const show = wrap.scrollWidth > wrap.clientWidth + 2;
    wrap._hint.classList.toggle('show', show);
    // Move the table's top spacing above the hint so the hint sits right on the table
    wrap._hint.style.marginTop = show ? wrap._marginTop : '';
    wrap.style.marginTop = show ? '0px' : '';
  });
}
updateTableHints();
window.addEventListener('resize', updateTableHints);
window.addEventListener('load', updateTableHints);

// Animated example (blog posts with a #demo figure)
(function(){
  var demo=document.getElementById('demo'); if(!demo) return;
  var tabs=[].slice.call(demo.querySelectorAll('.ds')), panes=[].slice.call(demo.querySelectorAll('.dp'));
  var typed=demo.querySelector('.typed'), full=typed.textContent;
  var flags=[].slice.call(demo.querySelectorAll('.flag')), items=[].slice.call(demo.querySelectorAll('.flags li'));
  var reduce=window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timers=[], cur=0;
  function clear(){timers.forEach(clearTimeout); timers=[];}
  function later(fn,ms){timers.push(setTimeout(fn,ms));}
  function show(i,auto){
    cur=i;
    tabs.forEach(function(t,k){t.classList.toggle('on',k===i); t.setAttribute('aria-selected',k===i);});
    panes.forEach(function(p,k){p.classList.toggle('on',k===i);});
    if(i===1){
      if(reduce||!auto){typed.textContent=full;}
      else{typed.textContent=''; var n=0; (function step(){ if(n<=full.length){typed.textContent=full.slice(0,n); n+=2; later(step,28);} })();}
    }
    if(i===2){
      flags.forEach(function(f){f.classList.remove('hit');}); items.forEach(function(li){li.classList.remove('hit');});
      flags.forEach(function(f,k){ if(reduce||!auto){f.classList.add('hit'); items[k].classList.add('hit');} else later(function(){f.classList.add('hit'); items[k].classList.add('hit');},500+k*650); });
    }
  }
  function play(){
    clear(); show(0,true);
    if(reduce) return;
    later(function(){show(1,true);},2200);
    later(function(){show(2,true);},6200);
    later(function(){show(3,true);},11000);
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){clear(); show(+t.dataset.i,false);});});
  demo.querySelector('.replay').addEventListener('click',play);
  // start when scrolled into view, once
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){ if(es[0].isIntersecting){play(); io.disconnect();} },{threshold:.5}); io.observe(demo);
  } else play();
  show(0,false);
})();
