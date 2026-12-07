export const initHeroFx = () => {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const map = hero.querySelector('.istria-location');
  const route = map?.querySelector('.map-route');
  const tip = map?.querySelector('.map-tooltip');

  // 1. Interaktivna karta Istre
  if (map) {
    const showPin = (pin) => {
      const { city, x, y } = pin.dataset;
      if (route) { route.setAttribute('x2', x); route.setAttribute('y2', y); route.hidden = false; }
      if (tip) { delete tip.dataset.mode; tip.textContent = city; tip.hidden = false; }
    };
    const hidePin = () => {
      if (route) route.hidden = true;
      if (tip) tip.hidden = true;
    };
    map.querySelectorAll('.map-pin').forEach((pin) => {
      pin.addEventListener('mouseenter', () => showPin(pin));
      pin.addEventListener('focus', () => showPin(pin));
      pin.addEventListener('mouseleave', hidePin);
      pin.addEventListener('blur', hidePin);
    });
  }

  // 2. Poveznica između popisa usluga i pozadine
  hero.querySelectorAll('[data-svc]').forEach((el) => {
    const showSvc = () => {
      hero.dataset.svc = el.dataset.svc;
      if (tip && el.dataset.hint) {
        tip.dataset.mode = 'svc';
        tip.textContent = el.dataset.hint;
        tip.hidden = false;
      }
    };
    const hideSvc = () => {
      delete hero.dataset.svc;
      if (tip?.dataset.mode === 'svc') {
        delete tip.dataset.mode;
        tip.hidden = true;
      }
    };
    el.addEventListener('mouseenter', showSvc);
    el.addEventListener('focus', showSvc);
    el.addEventListener('mouseleave', hideSvc);
    el.addEventListener('blur', hideSvc);
  });

  // 3. Suptilni paralaks i svjetlosni spotlight na desktopu
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(pointer: fine)').matches;
  if (reduced || !fine) return;

  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
  const tick = () => {
    cx += (tx - cx) * 0.08;
    cy += (ty - cy) * 0.08;
    hero.style.setProperty('--px', cx.toFixed(4));
    hero.style.setProperty('--py', cy.toFixed(4));
    hero.style.setProperty('--sx', `${((cx + 0.5) * 100).toFixed(2)}%`);
    hero.style.setProperty('--sy', `${((cy + 0.5) * 100).toFixed(2)}%`);
    if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(tick);
    else raf = 0;
  };
  document.addEventListener('pointermove', (e) => {
    tx = e.clientX / window.innerWidth - 0.5;
    ty = e.clientY / window.innerHeight - 0.5;
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });
};
