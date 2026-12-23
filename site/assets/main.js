(() => {
  function readJson(id) {
    try {
      return JSON.parse(document.getElementById(id)?.textContent ?? 'null');
    } catch {
      return null;
    }
  }

  function initFilters() {
    const controls = document.querySelector('.filter__controls');
    const search = document.getElementById('work-search');
    const count = document.getElementById('filter-count');
    if (!controls || !search || !count) return;
    const buttons = Array.from(controls.querySelectorAll('.filter__btn'));
    const tiles = Array.from(document.querySelectorAll('#work-list > .tile'));
    const config = readJson('site-config');
    const works = readJson('works-data');
    const state = { filter: 'all', afilter: 'all' };

    function applyFilters() {
      const query = search.value.trim().toLowerCase();
      let visible = 0;

      for (const tile of tiles) {
        if (tile.classList.contains('tile--call')) {
          tile.hidden = state.filter !== 'all' || state.afilter !== 'all' || query !== '';
          continue;
        }

        const matchesLevel = state.filter === 'all' || tile.dataset.level === state.filter;
        const matchesAssignment = state.afilter === 'all' || (tile.dataset.assignment || 'dsh') === state.afilter;
        const matchesQuery = !query || (tile.dataset.search ?? '').includes(query);
        tile.hidden = !(matchesLevel && matchesAssignment && matchesQuery);
        if (!tile.hidden) visible += 1;
      }

      const message = `${visible} 件在展`;
      if (count.textContent !== message) count.textContent = message;
    }

    const totals = { filter: { all: 0, undergrad: 0, grad: 0 }, afilter: { all: 0, creative: 0, dsh: 0 } };
    if (Array.isArray(works)) {
      for (const work of works) {
        totals.filter.all += 1;
        totals.afilter.all += 1;
        if (work.level in totals.filter) totals.filter[work.level] += 1;
        const assignment = work.assignment || 'dsh';
        if (assignment in totals.afilter) totals.afilter[assignment] += 1;
      }
    }

    for (const button of buttons) {
      const group = button.dataset.filter !== undefined ? 'filter' : 'afilter';
      const key = button.dataset[group];
      const labels = group === 'filter' ? config?.levels : config?.assignments;
      const label = labels?.[key]?.label ?? button.textContent.trim();
      const total = totals[group][key];
      if (Number.isInteger(total)) button.setAttribute('aria-label', `${label}（${total} 件）`);
      button.addEventListener('click', () => {
        state[group] = key;
        for (const item of buttons) {
          const itemGroup = item.dataset.filter !== undefined ? 'filter' : 'afilter';
          if (itemGroup === group) item.setAttribute('aria-pressed', String(item === button));
        }
        applyFilters();
      });
    }

    search.addEventListener('input', applyFilters);
    window.addEventListener('pageshow', applyFilters);
    applyFilters();
    controls.hidden = false;
  }

  function initReveals(motion) {
    if (!motion.matches || !('IntersectionObserver' in window)) return;

    const items = document.querySelectorAll('[data-reveal], #work-list > .tile');
    const groups = new Map();
    function reveal(entries, observer) {
      const revealedInGroup = new Map();
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;

        const group = groups.get(target);
        const order = revealedInGroup.get(group) ?? 0;
        revealedInGroup.set(group, order + 1);
        target.style.setProperty('--reveal-order', Math.min(order, 3));
        target.classList.add('reveal-item');
        target.classList.remove('reveal-pending');
        observer.unobserve(target);
      }
    }

    const observer = new IntersectionObserver(reveal, { rootMargin: '0px 0px -10% 0px' });
    // The last line of the page may never reach the inset trigger area.
    const footerObserver = new IntersectionObserver(reveal);
    for (const item of items) {
      groups.set(item, item.closest('[data-reveal-group]'));
      item.classList.add('reveal-pending');
      (item.closest('footer') ? footerObserver : observer).observe(item);
    }

    motion.addEventListener('change', () => {
      if (motion.matches) return;
      observer.disconnect();
      footerObserver.disconnect();
      for (const item of items) item.classList.remove('reveal-pending');
    }, { once: true });
  }

  function initPinnedHero(motion) {
    const hero = document.querySelector('.hero');
    const stage = hero.querySelector('.hero__stage');
    const position = hero.querySelector('.hero__position');
    const programme = hero.querySelector('.programme');
    const photograph = hero.querySelector('.hero__drift');
    const mobile = window.matchMedia('(max-width: 660px)');
    let measurements;
    let previousProgress;
    let frame = 0;

    function paint() {
      frame = 0;
      if (!measurements) return;
      const { top, travel, x, y, scale } = measurements;
      const scroll = (window.scrollY - top) / travel;
      const progress = Math.min(1, Math.max(0, (scroll - 0.04) / 0.7));
      if (progress === previousProgress) return;
      previousProgress = progress;

      programme.style.transform = `translate(${x * progress}px, ${y * progress}px) scale(${1 + (scale - 1) * progress})`;
      photograph.style.transform = `translateY(${3.5 * progress}%) scale(${1 + 0.08 * progress})`;
    }

    function measure() {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      hero.classList.toggle('is-pinned', motion.matches);
      if (!motion.matches) {
        measurements = undefined;
        programme.style.removeProperty('transform');
        photograph.style.removeProperty('transform');
        return;
      }

      // Read the untransformed layout only here, including when entering via an anchor.
      const heroBox = hero.getBoundingClientRect();
      const stageBox = stage.getBoundingClientRect();
      const cardBox = position.getBoundingClientRect();
      const margin = Number.parseFloat(getComputedStyle(stage).paddingBlockEnd);
      const ticketWidth = mobile.matches ? 120 : 260;
      measurements = {
        top: heroBox.top + window.scrollY,
        travel: Math.max(1, heroBox.height - stageBox.height),
        x: stageBox.left + margin - cardBox.left,
        y: stageBox.bottom - margin - cardBox.bottom,
        scale: Math.min(1, ticketWidth / cardBox.width),
      };
      previousProgress = undefined;
      paint();
    }

    window.addEventListener('scroll', () => {
      if (measurements && !frame) frame = window.requestAnimationFrame(paint);
    }, { passive: true });
    window.addEventListener('resize', measure);
    window.addEventListener('pageshow', measure);
    motion.addEventListener('change', measure);
    if ('ResizeObserver' in window) new ResizeObserver(measure).observe(position);
    measure();
  }

  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  initFilters();
  initReveals(motion);
  initPinnedHero(motion);
})();
