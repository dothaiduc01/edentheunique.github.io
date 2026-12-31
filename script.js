(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-inner nav');
  function closeMenu() {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded','false');
    menu.setAttribute('aria-label','Open navigation');
  }
  menu.addEventListener('click', () => {
    const open=nav.classList.toggle('open');
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape') closeMenu()});
  const reveals=document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}
    }),{rootMargin:'0px 0px 10% 0px',threshold:0});
    reveals.forEach(e=>observer.observe(e));
  } else reveals.forEach(e=>e.classList.add('visible'));
  // Animate small, meaningful groups once, a little before they enter view.
  // No content is hidden before this observer fires, so deep links and keyboard focus remain usable.
  if ('IntersectionObserver' in window && !reduce) {
    document.documentElement.classList.add('motion-enhanced');
    const targets = document.querySelectorAll(
      '.signal-grid > div, .company-head, .company-intro, .scope-label, .scope-item, .projects-title, .case, .company > .metrics'
    );
    const motionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('motion-seen');
        motionObserver.unobserve(el);
      });
    }, {rootMargin: '0px 0px 5% 0px', threshold: 0});
    targets.forEach(el => {
      const siblings = [...el.parentElement.children].filter(child => child.matches('.scope-item, .case, .signal-grid > div'));
      const index = Math.max(0, siblings.indexOf(el));
      el.style.setProperty('--motion-delay', Math.min(index * 70, 140) + 'ms');
      motionObserver.observe(el);
    });
  }
  const sections=[...document.querySelectorAll('.company')];
  const links=[...document.querySelectorAll('.journey-nav a')];
  let scheduled=false;
  function update() {
    const max=document.documentElement.scrollHeight-window.innerHeight;
    document.querySelector('.progress').style.width=(max<=0?0:Math.min(100,Math.max(0,scrollY/max*100)))+'%';
    let current=null;
    for(const s of sections)if(s.getBoundingClientRect().top<=180)current=s.id;
    links.forEach(a=>{
      const active=a.hash==='#'+current;
      a.classList.toggle('active',active);
      if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
    });
    scheduled=false;
  }
  window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}},{passive:true});
  window.addEventListener('resize',update);update();
  const dialog=document.querySelector('#photo-dialog');
  const dialogImage=document.querySelector('#dialog-image');
  let opener=null;
  document.querySelectorAll('[data-photo]').forEach(btn=>btn.addEventListener('click',()=>{
    opener=btn;dialogImage.src=btn.dataset.photo;dialogImage.alt=btn.dataset.caption;
    document.querySelector('#photo-caption').textContent=btn.dataset.caption;
    if (typeof dialog.showModal==='function') dialog.showModal();
  }));
  dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>{if(opener)opener.focus()});
  function openTarget(){
    if(!location.hash)return;
    const id=decodeURIComponent(location.hash.slice(1));
    const target=document.getElementById(id);
    if(target?.classList.contains('case'))target.querySelector('details').open=true;
  }
  window.addEventListener('hashchange',openTarget);openTarget();
})();
