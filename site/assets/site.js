// Theme toggle, header highlight, mobile menu, news ticker, release filters, table and code helpers, and the
// Material 3 Expressive motion layer (reveal on scroll, ripples, spotlight, parallax, counters, reading progress,
// back-to-top button, update demo). No dependencies. Nothing moves when the visitor asks for reduced motion.
(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const moving = () => !reduced.matches;
  if (moving()) root.classList.add('motion');
  // run a DOM change as a View Transition where the browser has them (and motion is allowed)
  const transition = (fn, kind) => {
    if (!document.startViewTransition || !moving()) { fn(); return null; }
    root.classList.add(`vt-${kind}`);
    const vt = document.startViewTransition(fn);
    vt.finished.finally(() => root.classList.toggle(`vt-${kind}`, false));
    return vt;
  };

  // ---- theme: system (default) -> light -> dark, remembered; the inline script in <head> applies it before first paint
  const themeBtn = $('[data-theme-toggle]'); const themeStatus = $('[data-theme-status]');
  const saved = () => { try { const t = localStorage.getItem('theme'); return t === 'light' || t === 'dark' ? t : 'system'; } catch { return 'system'; } };
  const NEXT = { system: 'light', light: 'dark', dark: 'system' };
  const NAME = { system: 'system', light: 'light', dark: 'dark' };
  const paintTheme = (mode, announce) => {
    if (mode === 'system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', mode);
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', `Theme: ${NAME[mode]}. Switch to ${NAME[NEXT[mode]]}.`);
      themeBtn.title = `Theme: ${NAME[mode]}`;
    }
    if (announce && themeStatus) themeStatus.textContent = `Theme: ${NAME[mode]}`;
  };
  paintTheme(saved(), false);
  themeBtn?.addEventListener('click', () => {
    const next = NEXT[saved()];
    try { if (next === 'system') localStorage.removeItem('theme'); else localStorage.setItem('theme', next); } catch {}
    // the new theme grows out of the button as a circle
    const r = themeBtn.getBoundingClientRect(); const x = r.left + r.width / 2; const y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    themeBtn.classList.add('turned');
    const vt = transition(() => paintTheme(next, true), 'theme');
    vt?.ready?.then(() => document.documentElement.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(.2,0,0,1)', pseudoElement: '::view-transition-new(root)' }));
  });

  // ---- header shadow on scroll
  const header = $('[data-header]');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });

  // ---- mobile menu
  const btn = $('[data-menu]'); const nav = $('#nav');
  const setMenu = (open) => { btn.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open); };
  if (btn && nav) {
    btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); } });
    document.addEventListener('click', (e) => { if (nav.classList.contains('open') && !nav.contains(e.target) && !btn.contains(e.target)) setMenu(false); });
  }

  // ---- header highlight: one pill that glides to the hovered / focused item, rests on the current page
  const pill = $('[data-nav-pill]');
  if (nav && pill) {
    const items = $$('a', nav); const current = $('a[aria-current=page]', nav);
    const desktop = matchMedia('(min-width: 901px)');
    let at = null;
    const place = (a, instant) => {
      const n = nav.getBoundingClientRect(); const r = a.getBoundingClientRect();
      if (instant) pill.classList.add('jump');
      pill.style.width = `${r.width}px`; pill.style.height = `${r.height}px`;
      pill.style.transform = `translate(${r.left - n.left}px,${r.top - n.top}px)`;
      if (instant) { pill.offsetWidth; pill.classList.remove('jump'); }
      pill.classList.add('on'); at = a;
    };
    const go = (a) => { if (!desktop.matches) return; place(a, !pill.classList.contains('on') || reduced.matches); };
    const rest = () => {
      if (!desktop.matches) return;
      if (current) place(current, reduced.matches); else { pill.classList.remove('on'); at = null; }
    };
    const refit = () => { if (at) place(at, true); };
    items.forEach((a) => {
      a.addEventListener('pointerenter', () => go(a));
      a.addEventListener('focus', () => go(a));
    });
    nav.addEventListener('pointerleave', rest);
    nav.addEventListener('focusout', (e) => { if (!nav.contains(e.relatedTarget)) rest(); });
    addEventListener('resize', () => { desktop.matches ? (at ? refit() : rest()) : pill.classList.remove('on'); });
    document.fonts?.ready.then(() => { if (!nav.matches(':hover') && !nav.contains(document.activeElement)) rest(); else refit(); });
    rest();
  }

  // ---- news ticker: pause button (hover and focus pause it in CSS)
  const tk = $('[data-ticker]'); const tkBtn = $('[data-ticker-toggle]');
  tkBtn?.addEventListener('click', () => {
    const paused = !tk.classList.contains('paused');
    tk.classList.toggle('paused', paused);
    tkBtn.setAttribute('aria-label', paused ? 'Play the news ticker' : 'Pause the news ticker');
  });

  // the ticker carries on between pages: remember where it was when leaving, start there on the next page
  const tkTrack = $('.tk-track', tk || document);
  if (tkTrack && moving()) {
    const dur = parseFloat(getComputedStyle(tk).getPropertyValue('--tk-dur')) * 1000 || 0;
    try {
      const s = JSON.parse(sessionStorage.getItem('ticker') || 'null');
      if (s && s.dur === dur && dur > 0) tkTrack.style.animationDelay = `-${Math.round((s.t + (Date.now() - s.at)) % dur)}ms`;
    } catch {}
    addEventListener('pagehide', () => {
      const a = tkTrack.getAnimations?.()[0];
      if (!a || a.currentTime == null) return;
      try { sessionStorage.setItem('ticker', JSON.stringify({ t: a.currentTime % dur, at: Date.now(), dur })); } catch {}
    });
  }

  // focused ticker link: bring its start to the left edge of the view (long items on phones)
  const tkView = $('.tk-view', tk || document);
  tk?.addEventListener('focusin', (e) => {
    const a = e.target.closest?.('.tk-group a'); if (!a || !tkView) return;
    requestAnimationFrame(() => { tkView.scrollLeft += a.getBoundingClientRect().left - tkView.getBoundingClientRect().left - 8; });
  });

  // ---- breadcrumbs: on narrow screens the trail scrolls; start it at the current page
  $$('.crumbs ol').forEach((ol) => { ol.scrollLeft = ol.scrollWidth; });

  // ---- release filters
  const list = $('[data-filterable]'); const filterStatus = $('[data-filter-status]');
  $$('[data-filter]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-filter]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    transition(() => $$('[data-device]', list).forEach((g) => { g.hidden = !!b.dataset.filter && g.dataset.device !== b.dataset.filter; }), 'soft');
    if (filterStatus) { const n = $$('[data-release]', list).filter((li) => !li.closest('[hidden]')).length; filterStatus.textContent = `Showing ${n} ${n === 1 ? 'release' : 'releases'}${b.dataset.filter ? ` for ${b.textContent}` : ''}`; }
  }));

  // ---- Markdown tables: label cells for the stacked phone layout; keyboard-scrollable wide tables
  $$('.prose table').forEach((t) => {
    const heads = $$('thead th', t).map((th) => th.textContent.trim());
    if (heads.length >= 3 && heads.every(Boolean)) {
      $$('tbody tr', t).forEach((tr) => $$('td', tr).forEach((td, i) => td.setAttribute('data-label', heads[i] || '')));
      t.classList.add('stack');
    }
    // the stacked layout is display:block, which drops table semantics in some browsers: restore them
    t.setAttribute('role', 'table');
    $$('thead, tbody', t).forEach((g) => g.setAttribute('role', 'rowgroup'));
    $$('tr', t).forEach((tr) => tr.setAttribute('role', 'row'));
    $$('th', t).forEach((c) => c.setAttribute('role', 'columnheader'));
    $$('td', t).forEach((c) => c.setAttribute('role', 'cell'));
    // keyboard-scrollable region, named after the heading above it
    const wrap = t.closest('.table-wrap');
    if (wrap) {
      let h = wrap; while (h && !/^H[1-6]$/.test(h.tagName)) h = h.previousElementSibling;
      const name = h ? h.textContent.replace(/^#/, '').trim() : '';
      wrap.tabIndex = 0; wrap.setAttribute('role', 'region'); wrap.setAttribute('aria-label', name ? `Table: ${name}` : 'Table');
      t.setAttribute('aria-label', name || 'Table');
    }
  });

  // ---- copy button on code blocks
  $$('.prose pre').forEach((pre) => {
    const wrap = document.createElement('div'); wrap.className = 'pre-wrap';
    pre.replaceWith(wrap); wrap.append(pre);
    const b = document.createElement('button'); b.type = 'button'; b.className = 'copy-btn'; b.textContent = 'Copy'; b.setAttribute('aria-label', 'Copy code to clipboard');
    b.addEventListener('click', async () => {
      let msg = 'Copied to clipboard';
      try { await navigator.clipboard.writeText(pre.textContent.replace(/\n$/, '')); b.textContent = 'Copied'; b.classList.add('done'); } catch { b.textContent = 'Press Ctrl+C'; msg = 'Could not copy: select the code and press Ctrl+C'; }
      if (themeStatus) themeStatus.textContent = msg; // the page's polite live region
      setTimeout(() => { b.textContent = 'Copy'; b.classList.toggle('done', false); if (themeStatus) themeStatus.textContent = ''; }, 1800);
    });
    wrap.append(b);
  });

  // =====================================================================================================
  // Material 3 Expressive motion layer. Everything below only decorates: the page works the same without it.
  // =====================================================================================================

  // ---- reveal on scroll: blocks rise in with a spring, siblings one after another
  if (moving() && 'IntersectionObserver' in window) {
    const sel = '.section-head, main .card, .rel-latest, .rel-old, .steps li, .dev-head, .dev-all, .faq details, .stats > div, .site-stats > span, .band-in, .demo, .inst-card, .release-hero .banner';
    const io = new IntersectionObserver((entries) => { let n = 0; entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target; el.style.setProperty('--rv-d', `${Math.min(n++, 5) * 60}ms`); el.classList.add('in'); io.unobserve(el);
      // once in place, hand the element back to its own hover transitions
      setTimeout(() => { el.classList.toggle('rv', false); el.classList.toggle('in', false); el.style.removeProperty('--rv-d'); }, 1300);
    }); }, { threshold: 0 });
    $$(sel).forEach((el) => {
      if (el.closest('.hero-card')) return;
      el.classList.add('rv'); io.observe(el);
    });
  }

  // ---- ripple: a soft circle grows from where the pointer pressed
  document.addEventListener('pointerdown', (e) => {
    if (!moving() || e.button !== 0) return;
    const el = e.target.closest('.btn, .chip-btn, .theme-btn, .menu-btn, .fab, .rel-old a, a.card, .demo-ctl button, .copy-btn');
    if (!el || el.disabled) return;
    const r = el.getBoundingClientRect(); const size = Math.max(r.width, r.height) * 2.2;
    const s = document.createElement('span'); s.className = 'ripple';
    s.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
    el.append(s); s.addEventListener('animationend', () => s.remove());
  });

  // ---- device cards: a spotlight that follows the pointer
  $$('.device-card').forEach((c) => c.addEventListener('pointermove', (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));

  // ---- home hero: shapes drift with the pointer, the release card tilts toward it
  const hero = $('.hero'); const deco = $('[data-parallax]'); const heroCard = $('.hero-card');
  if (hero && moving() && matchMedia('(hover: hover)').matches) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5; const dy = (e.clientY - r.top) / r.height - 0.5;
      $$('.blob', deco || hero).forEach((b) => { const d = +b.dataset.depth || 20; b.style.setProperty('--px', `${dx * d}px`); b.style.setProperty('--py', `${dy * d}px`); });
    });
    heroCard?.addEventListener('pointermove', (e) => {
      heroCard.classList.add('tilting');
      const r = heroCard.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5; const dy = (e.clientY - r.top) / r.height - 0.5;
      heroCard.style.transform = `perspective(1000px) rotateX(${(-dy * 5).toFixed(2)}deg) rotateY(${(dx * 6).toFixed(2)}deg) translateY(-4px)`;
    });
    heroCard?.addEventListener('pointerleave', () => { heroCard.classList.toggle('tilting', false); heroCard.style.transform = ''; });
  }

  // ---- numbers count up when they come into view
  const counters = $$('[data-count]');
  if (counters.length && moving() && 'IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return; co.unobserve(e.target);
      const el = e.target; const to = +el.dataset.count; const t0 = performance.now(); const dur = 900;
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / dur); const eased = 1 - Math.pow(1 - k, 3);
        el.textContent = String(Math.round(to * eased));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }), { threshold: 0.6 });
    counters.forEach((c) => co.observe(c));
  }

  // ---- reading progress on long pages: an M3 Expressive wavy line along the top
  const prose = $('.prose');
  if (prose && document.documentElement.scrollHeight > innerHeight * 1.8) {
    const bar = document.createElement('div'); bar.className = 'read-progress'; bar.setAttribute('aria-hidden', 'true');
    const W = 4000; bar.innerHTML = `<span class="rp-track"></span><span class="rp-fill"><svg viewBox="0 0 ${W} 10" width="${W}" height="10" preserveAspectRatio="none"><path d="M0 5${'q5 -4 10 0t10 0'.repeat(W / 20)}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></span>`;
    document.body.append(bar);
    let raf = 0;
    const upd = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      bar.style.setProperty('--p', p.toFixed(4));
      bar.toggleAttribute('data-done', p > 0.995 || !moving());
      bar.toggleAttribute('data-on', scrollY > 8);
    };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
    addEventListener('resize', upd); upd();
  }

  // ---- back-to-top floating action button
  const fab = $('[data-fab]');
  if (fab) {
    fab.hidden = false;
    const foot = $('.footer');
    let lastY = scrollY, up = false;
    const showFab = () => {
      const footTop = foot ? foot.getBoundingClientRect().top : Infinity;
      if (Math.abs(scrollY - lastY) > 4) { up = scrollY < lastY; lastY = scrollY; }
      const menuOpen = document.querySelector('.menu-btn[aria-expanded="true"]');
      const on = scrollY > 900 && up && !menuOpen && footTop > innerHeight - 24;
      fab.classList.toggle('on', on); fab.tabIndex = on ? 0 : -1; fab.setAttribute('aria-hidden', String(!on));
    };
    showFab(); addEventListener('scroll', showFab, { passive: true }); addEventListener('resize', showFab);
    fab.addEventListener('click', () => {
      scrollTo({ top: 0, behavior: moving() ? 'smooth' : 'auto' });
      $('#main')?.focus({ preventScroll: true });
    });
  }

  // ---- update demo (Updates page): types the commands, the phone follows; step buttons jump, round button pauses
  const demo = $('[data-demo]');
  if (demo) {
    const out = $('[data-demo-out]', demo); const scr = $$('[data-scr]', demo); const steps = $$('[data-step]', demo);
    const play = $('[data-demo-play]', demo); const pct = $('[data-demo-pct]', demo); const wave = $('[data-demo-wave]', demo);
    const seg = $('.seg', demo);
    const html = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const CMD = ['adb reboot sideload-auto-reboot', 'adb sideload <rom>.zip'];
    let lines = []; let gen = 0; let paused = false; let visible = false;
    const paint = (caret) => { out.innerHTML = lines.map((l) => l.cls === 'p' ? `<span class="p">$</span> ${html(l.t)}` : `<span class="${l.cls}">${html(l.t)}</span>`).join('\n') + (caret ? '<span class="demo-caret"></span>' : ''); };
    const show = (i) => scr.forEach((s) => s.classList.toggle('on', +s.dataset.scr === i));
    const setPct = (n) => { pct.textContent = String(n); wave.style.strokeDashoffset = String(100 - n); };
    const mark = (i) => steps.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.step === i)));
    // waits ms while playing; resolves false when a newer run took over
    const wait = (ms, g) => new Promise((res) => {
      let left = ms; let last = performance.now();
      const loop = (t) => {
        if (g !== gen) return res(false);
        if (!paused && visible) left -= t - last;
        last = t;
        if (left <= 0) return res(true);
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    });
    const type = async (text, g) => {
      lines.push({ cls: 'p', t: '' });
      for (const ch of text) { lines[lines.length - 1].t += ch; paint(true); if (!(await wait(38, g))) return false; }
      return true;
    };
    // the end state of each step, drawn at once (step buttons with reduced motion, and the start of a jump)
    const still = (i) => {
      lines = [{ cls: 'p', t: CMD[0] }];
      if (i >= 1) lines.push({ cls: 'p', t: CMD[1] }, { cls: 'd', t: "serving: '<rom>.zip'  (~100%)" });
      if (i >= 2) lines.push({ cls: 'o', t: 'Total xfer: 1.00x' });
      paint(false); show([1, 2, 3][i]); setPct(i >= 1 ? 100 : 0); mark(i);
    };
    const run = async (from) => {
      const g = ++gen;
      for (let i = from; ; i = (i + 1) % 3) {
        mark(i);
        if (i === 0) {
          lines = []; setPct(0); scr[0].classList.toggle('boot', false); show(0); paint(true);
          if (!(await wait(700, g)) || !(await type(CMD[0], g))) return;
          paint(false); if (!(await wait(500, g))) return;
          show(1); if (!(await wait(1400, g))) return;
        } else if (i === 1) {
          if (!(await type(CMD[1], g))) return;
          show(2); lines.push({ cls: 'd', t: '' });
          for (let p = 0; p <= 100; p += 2) { setPct(p); lines[lines.length - 1].t = `serving: '<rom>.zip'  (~${p}%)`; paint(false); if (!(await wait(45, g))) return; }
        } else {
          lines.push({ cls: 'o', t: 'Total xfer: 1.00x' }); paint(false);
          scr[0].classList.add('boot'); show(0); if (!(await wait(1500, g))) return;
          scr[0].classList.toggle('boot', false); show(3); if (!(await wait(3200, g))) return;
        }
      }
    };
    seg.hidden = false;
    if (!moving()) {
      still(2);
      steps.forEach((b) => b.addEventListener('click', () => still(+b.dataset.step)));
    } else {
      play.hidden = false;
      const setPaused = (p) => { paused = p; demo.classList.toggle('paused', p); play.setAttribute('aria-label', p ? 'Play the example' : 'Pause the example'); };
      play.addEventListener('click', () => setPaused(!paused));
      steps.forEach((b) => b.addEventListener('click', () => { const i = +b.dataset.step; still(Math.max(0, i - 1)); run(i); }));
      new IntersectionObserver((es) => es.forEach((e) => { visible = e.isIntersecting; }), { threshold: 0.25 }).observe(demo);
      run(0);
    }
  }
})();
