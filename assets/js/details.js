// Small hover/motion details. Desktop pointer only; respects reduced motion.
(() => {
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Stagger index for the rise-in animation (cap so long lists don't drag).
  document.querySelectorAll('.timeline-list, .service-list').forEach(list => {
    [...list.children].forEach((item, i) => item.style.setProperty('--i', Math.min(i, 10)));
  });

  // Project cards: index only the visible ones, so a filtered list still rises in order.
  const indexProjects = () => {
    document.querySelectorAll('.project-item.active').forEach((item, i) => item.style.setProperty('--i', Math.min(i, 10)));
  };
  indexProjects();
  // Runs after script.js's filter handler (same click, bubbling), before the cards are drawn.
  document.addEventListener('click', e => {
    if (e.target.closest && e.target.closest('[data-filter-btn], [data-select-item]')) indexProjects();
  });

  // Sliding underline under the active nav link.
  const navList = document.querySelector('.navbar-list');
  if (navList) {
    const bar = document.createElement('span');
    bar.className = 'nav-indicator';
    bar.setAttribute('aria-hidden', 'true');
    navList.appendChild(bar);
    const place = () => {
      const link = navList.querySelector('.navbar-link.active');
      if (!link) return;
      bar.style.width = link.offsetWidth - 14 + 'px';
      bar.style.transform = `translate(${link.offsetLeft + 7}px, ${link.offsetTop + link.offsetHeight - 14}px)`;
    };
    navList.addEventListener('click', () => requestAnimationFrame(place));
    // Label width changes on KO/EN switch and on resize.
    const ro = new ResizeObserver(place);
    navList.querySelectorAll('.navbar-link').forEach(link => ro.observe(link));
    ro.observe(navList);
  }

  if (!fine) return;

  // Spotlight: one delegated listener feeds --mx/--my to the hovered card.
  document.addEventListener('pointermove', e => {
    const card = e.target.closest && e.target.closest('.service-item, .project-img');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', e.clientX - r.left + 'px');
    card.style.setProperty('--my', e.clientY - r.top + 'px');
  }, { passive: true });

  if (calm) return;

  // Tilted card: project thumbnails lean toward the cursor (max 6deg).
  document.querySelectorAll('.project-img').forEach(img => {
    img.addEventListener('pointermove', e => {
      const r = img.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      img.style.setProperty('--ry', (x * 12).toFixed(2) + 'deg');
      img.style.setProperty('--rx', (-y * 12).toFixed(2) + 'deg');
    });
    img.addEventListener('pointerleave', () => {
      img.style.removeProperty('--rx');
      img.style.removeProperty('--ry');
    });
  });

  // Magnet: social icons lean toward the cursor.
  document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('pointermove', e => {
      const r = link.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.35;
      const dy = (e.clientY - r.top - r.height / 2) * 0.35;
      link.style.transform = `translate(${Math.max(-6, Math.min(6, dx))}px, ${Math.max(-6, Math.min(6, dy))}px)`;
    });
    link.addEventListener('pointerleave', () => { link.style.transform = ''; });
  });
})();
