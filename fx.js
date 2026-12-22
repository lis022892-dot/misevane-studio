/* Forge FX runtime — vanilla, zero deps. Aurora, grain, spotlight,
   scroll reveal stagger, tilt+shine cards, magnetic buttons, count-up,
   reading progress. Respects prefers-reduced-motion. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const aurora = document.createElement('div'); aurora.className = 'fx-aurora';
  aurora.innerHTML = '<i></i><i></i><i></i>'; document.body.prepend(aurora);
  const grain = document.createElement('div'); grain.className = 'fx-grain'; document.body.append(grain);
  const bar = document.createElement('div'); bar.className = 'fx-progress'; document.body.append(bar);
  addEventListener('scroll', () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + '%';
  }, { passive: true });
  if (!reduced && matchMedia('(pointer:fine)').matches) {
    const spot = document.createElement('div'); spot.className = 'fx-spot'; document.body.append(spot);
    addEventListener('pointermove', e => { spot.style.left = e.clientX + 'px'; spot.style.top = e.clientY + 'px'; spot.style.opacity = 1; }, { passive: true });
    document.querySelectorAll('button, .btn, a.cta, [class*=card], [class*=panel]').forEach(el => {
      el.classList.add('fx-tilt');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--fx-mx', x * 100 + '%'); el.style.setProperty('--fx-my', y * 100 + '%');
        if (r.width > 220) el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 5}deg) translateY(-2px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
    document.querySelectorAll('button, .btn').forEach(el => {
      el.classList.add('fx-mag');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .12}px,${(e.clientY - r.top - r.height / 2) * .18}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }
  const io = new IntersectionObserver(es => es.forEach((en, i) => {
    if (en.isIntersecting) { en.target.style.transitionDelay = (i % 6) * 70 + 'ms'; en.target.classList.add('fx-in'); io.unobserve(en.target); }
  }), { threshold: 0, rootMargin: '0px 0px -4% 0px' });
  document.querySelectorAll('[class*=card], h1, h2').forEach(el => { el.classList.add('fx-reveal'); io.observe(el); });
  setTimeout(() => document.querySelectorAll('.fx-reveal:not(.fx-in)').forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('fx-in'); }), 1500);
  const cio = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; cio.unobserve(en.target);
    const end = parseFloat(en.target.dataset.count), t0 = performance.now();
    const tick = t => { const p = Math.min(1, (t - t0) / 1200); en.target.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString(); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .4 });
  document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));
})();
