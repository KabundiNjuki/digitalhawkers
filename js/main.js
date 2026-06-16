/* Scroll reveal + active nav + ticker pause */
document.addEventListener('DOMContentLoaded',()=>{
  // Active nav based on current pathname
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a=>{
    const href = a.getAttribute('href');
    if(href === path || (path==='' && href==='index.html')) a.classList.add('active');
  });

  // Scroll reveal
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Simple typewriter for elements with data-type
  document.querySelectorAll('[data-type]').forEach(el=>{
    const text = el.textContent.trim();
    el.textContent = '';
    let i=0;
    const tick=()=>{
      if(i<=text.length){ el.textContent = text.slice(0,i); i++; setTimeout(tick,28); }
    };
    tick();
  });

  // Pause ticker on hover
  document.querySelectorAll('.ticker').forEach(t=>{
    t.addEventListener('mouseenter',()=>{ const tr=t.querySelector('.ticker-track'); if(tr) tr.style.animationPlayState='paused';});
    t.addEventListener('mouseleave',()=>{ const tr=t.querySelector('.ticker-track'); if(tr) tr.style.animationPlayState='running';});
  });

  // Subtle 3D tilt on hud-panels
  document.querySelectorAll('.hud-panel').forEach(card=>{
    card.addEventListener('mousemove',e=>{
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left)/r.width - .5;
      const y = (e.clientY - r.top)/r.height - .5;
      card.style.transform = `translateY(-4px) rotateX(${-y*4}deg) rotateY(${x*4}deg)`;
    });
    card.addEventListener('mouseleave',()=>{ card.style.transform=''; });
  });

  // Contact form mock
  const form = document.getElementById('transmit-form');
  if(form){
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const btn = form.querySelector('button');
      btn.textContent = 'Transmitting...';
      setTimeout(()=>{ btn.textContent = '✓ Signal received'; }, 1200);
    });
  }
});
