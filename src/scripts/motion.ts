import { posterize } from './posterize';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const DE = document.documentElement.lang === 'de';
const T = DE
  ? { copied: 'Kopiert ✓', hi: 'Hi', about: 'Über mich', exp: 'Berufserfahrung', good: 'Gute Tage', contact: 'Kontakt', work: 'Arbeiten', jump: 'Springen zu', jumpLabel: 'Zu einem Abschnitt springen', prev: 'Vorheriger Abschnitt', next: 'Nächster Abschnitt', close: 'Schließen', pages: 'Seiten',
      nouns: { social: 'Posts', print: 'Arbeiten', uiux: 'Projekte', campaigns: 'Kampagnen', video: 'Videos', animation: 'Filme' } as Record<string, string>, items: 'Arbeiten',
      viewer: 'Bildansicht', prevImg: 'Vorheriges Bild', nextImg: 'Nächstes Bild', openImg: 'Bild öffnen' }
  : { copied: 'Copied ✓', hi: 'Hi', about: 'About', exp: 'Experience', good: 'Good days', contact: 'Contact', work: 'Work', jump: 'Jump to', jumpLabel: 'Jump to a section', prev: 'Previous section', next: 'Next section', close: 'Close', pages: 'Pages',
      nouns: { social: 'posts', print: 'pieces', uiux: 'projects', campaigns: 'campaigns', video: 'videos', animation: 'films' } as Record<string, string>, items: 'items',
      viewer: 'Image viewer', prevImg: 'Previous image', nextImg: 'Next image', openImg: 'Open image' };

/* ── Smooth scroll ─────────────────────────────────────────── */
// desktop with a mouse/trackpad: Tabahi-style page deck instead of free scrolling
const DECK = !reduced && window.innerWidth > 900 && window.innerHeight >= 560 && window.matchMedia('(pointer: fine)').matches;
if (DECK) document.documentElement.classList.add('deck');
let lenis: Lenis | null = null;
let deckGo: ((el: HTMLElement | number) => void) | null = null;
let deckJump: ((el: HTMLElement) => void) | null = null;
let deckCurrent: (() => HTMLElement | null) | null = null;
if (!reduced && !DECK) {
  lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const scrollTo = (target: string | number | HTMLElement) => {
  if (deckGo) { const el = typeof target === 'string' ? $(target) : target; if (el != null) return deckGo(el as any); }
  if (lenis) {
    const el = typeof target === 'string' ? $(target) : target;
    const y = typeof el === 'number' ? el : el ? el.getBoundingClientRect().top + window.scrollY - 80 : null;
    if (y != null) lenis.scrollTo(Math.max(0, y), { duration: 1.3, force: true });
  }
  else if (typeof target === 'number') window.scrollTo({ top: target });
  else (typeof target === 'string' ? $(target) : target)?.scrollIntoView();
};

/* in-page anchor links */
$$<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href')!;
    if (id === '#' || !$(id)) return;
    e.preventDefault();
    closeDrawer();
    const tgt = $(id) as HTMLElement | null;
    if (accOpen && tgt?.matches('.acc') && !tgt.classList.contains('open')) return accOpen(tgt);
    scrollTo(id === '#top' ? 0 : id);
  }),
);
$('[data-totop]')?.addEventListener('click', () => scrollTo(0));

/* ── Split headings into lines (word-wrapping, no dependency) ─ */
function splitLines(el: HTMLElement) {
  // group words so punctuation stays glued to the word or <em> before it
  const spans: Node[] = [];
  let group: Node[] = [];
  const flush = () => {
    if (!group.length) return;
    const s = document.createElement('span');
    s.style.display = 'inline-block';
    group.forEach((n) => s.appendChild(n));
    spans.push(s);
    group = [];
  };
  [...el.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      n.textContent!.split(/(\s+)/).forEach((w) => {
        if (!w) return;
        if (/^\s+$/.test(w)) { flush(); spans.push(document.createTextNode(' ')); }
        else group.push(document.createTextNode(w));
      });
    } else group.push(n.cloneNode(true));
  });
  flush();
  el.textContent = '';
  spans.forEach((s) => el.appendChild(s));
  const lines: Node[][] = [];
  let top = -1;
  spans.forEach((s) => {
    if (s.nodeType === 3) { lines.at(-1)?.push(s); return; }
    const t = (s as HTMLElement).offsetTop;
    if (Math.abs(t - top) > 4) { lines.push([]); top = t; }
    lines.at(-1)!.push(s);
  });
  el.textContent = '';
  lines.forEach((ln) => {
    const outer = document.createElement('span');
    outer.className = 'split-line';
    const inner = document.createElement('span');
    ln.forEach((n) => inner.appendChild(n));
    outer.appendChild(inner);
    el.appendChild(outer);
  });
  el.setAttribute('aria-label', el.textContent || '');
  return $$('.split-line > span', el);
}

/* ── Intro loader → hero ───────────────────────────────────── */
function intro() {
  const loader = $('[data-loader]');
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  let at = 0;
  if (loader) {
    // liquid rises through the wordmark, then the filled word flies into the logo spot as the page appears
    const fill = $('[data-liq-fill]'), word = $('[data-liq]');
    const hb = $('.hero .brand'), brand = hb && hb.offsetWidth > 0 ? hb : $('[data-nav] .logo');
    const h = fill ? fill.offsetHeight : 220;
    gsap.set(fill, { '--lv': `${h + 12}px` });
    if (brand) gsap.set(brand, { opacity: 0 });
    const countEl = $('[data-loader-count]'), count = { v: 0 };
    tl.to(fill, { '--lv': '-36px', duration: 2.1, ease: 'sine.inOut' }, 0.1)
      .to(count, { v: 100, duration: 2.1, ease: 'sine.inOut', onUpdate: () => { if (countEl) countEl.textContent = String(Math.round(count.v)).padStart(2, '0'); } }, 0.1)
      .to('[data-loader-count-wrap]', { opacity: 0, y: 6, duration: 0.35, ease: 'power2.in' }, 2.15)
      .add(() => {
        const ghost = $('.liq__ghost', loader), br = brand?.getBoundingClientRect();
        const done = () => { if (brand) gsap.set(brand, { clearProps: 'opacity' }); loader.remove(); };
        if (!ghost || !word || !br || br.width === 0 || br.bottom < 0) { gsap.to(loader, { opacity: 0, duration: 0.6, onComplete: done }); return; }
        // match the type exactly: scale by font size, align the actual glyph boxes
        const box = (el: Element) => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect(); };
        const tr = box(ghost), lr = box(brand!), wr = word.getBoundingClientRect();
        const sc = parseFloat(getComputedStyle(brand!).fontSize) / parseFloat(getComputedStyle(ghost).fontSize);
        const x = lr.left - (wr.left + (tr.left - wr.left) * sc);
        const y = lr.top - (wr.top + (tr.top - wr.top) * sc);
        gsap.timeline({ onComplete: done })
          .to(word, { x, y, scale: sc, duration: 1.15, ease: 'expo.inOut' }, 0)
          .to('.liq__ghost', { opacity: 0, duration: 0.35 }, 0)
          .to('[data-loader-bg]', { opacity: 0, duration: 0.9, ease: 'power2.inOut' }, 0.25)
          .to(brand!, { opacity: 1, duration: 0.3, ease: 'none' }, 1.05)
          .to(word, { opacity: 0, duration: 0.3, ease: 'none' }, 1.05);
      }, 2.25);
    at = 2.55;
  }
  tl.from('.words .wrow', { yPercent: 60, opacity: 0, duration: 1.2, stagger: 0.12 }, at)
    .from('[data-me]', { yPercent: 25, opacity: 0, duration: 1.3 }, at + 0.1)
    .from('[data-panel]', { x: 40, opacity: 0, duration: 1.1 }, at + 0.1)
    .from('[data-hero-fade]', { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, at + 0.35);
}

/* ── Hero: subtle 3D tilt on the portrait (pointer only) ───── */
function heroDepth() {
  const stage = $('[data-stage]');
  const me = $('[data-me]');
  if (!stage || !me || !window.matchMedia('(hover: hover) and (min-width: 901px)').matches) return;
  gsap.set(stage, { perspective: 1200 });
  const rx = gsap.quickTo(me, 'rotationY', { duration: 0.9, ease: 'power3.out' });
  const mx = gsap.quickTo(me, 'x', { duration: 0.9, ease: 'power3.out' });
  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    rx(nx * 8); mx(nx * 20);
  });
  stage.addEventListener('pointerleave', () => { rx(0); mx(0); });
}

/* ── Scroll choreography ───────────────────────────────────── */
function scrollMotion() {
  $$('[data-split]').forEach((el) => {
    const lines = splitLines(el);
    gsap.to(lines, { y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 92%',
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.05, overwrite: true }),
  });
  const mega = $$('[data-mega] span');
  if (mega.length) {
    ScrollTrigger.create({
      trigger: '[data-mega]', start: 'top 85%', once: true,
      onEnter: () => mega.forEach((s, i) => {
        gsap.fromTo(s, { '--w': 100 }, { '--w': +s.dataset.base!, duration: 1.4, ease: 'expo.out', delay: i * 0.07 });
      }),
    });
  }
}

/* ── Work: stacked cards — each pins, the next slides over ── */
function stack() {
  const cards = $$('[data-disc]');
  const set = () => {
    if (DECK) return deckRefresh();
    const wide = window.innerWidth > 900;
    cards.forEach((c) => {
      // short cards pin under the chapter bar; tall ones pin once their bottom reaches the screen
      c.style.top = wide ? `${Math.min(140, window.innerHeight - c.offsetHeight - 20)}px` : '';
    });
  };
  set();
  let t = 0;
  const later = () => { clearTimeout(t); t = window.setTimeout(set, 120); };
  window.addEventListener('resize', later);
  // images load lazily and change card heights — re-measure when they arrive
  cards.forEach((c) => $$<HTMLImageElement>('img', c).forEach((im) => { if (!im.complete) im.addEventListener('load', later, { once: true }); }));
  if ('ResizeObserver' in window) { const ro = new ResizeObserver(later); cards.forEach((c) => ro.observe(c)); }
  window.addEventListener('load', set);
  return set;
}
let restack: () => void = () => {};

/* ── Work: chapter bar, print scroller, video filter ───────── */
function work() {
  restack = stack();
  // chapter bar highlights the discipline in view
  const links = $$<HTMLAnchorElement>('[data-chap-link]');
  $$('[data-disc]').forEach((sec) =>
    ScrollTrigger.create({
      trigger: sec, start: 'top 55%', end: 'bottom 55%',
      onToggle: (st) => { if (!st.isActive) return; links.forEach((l) => { const on = l.dataset.chapLink === sec.id; l.classList.toggle('on', on); if (on && l.parentElement) l.parentElement.scrollTo({ left: l.offsetLeft - 8, behavior: 'smooth' }); }); },
    }),
  );
  // print: buttons scroll the strip
  const tr = $('[data-pr]');
  if (tr) {
    const step = () => Math.max(300, tr.clientWidth * 0.7);
    $('[data-pr-prev]')?.addEventListener('click', () => tr.scrollBy({ left: -step(), behavior: 'smooth' }));
    $('[data-pr-next]')?.addEventListener('click', () => tr.scrollBy({ left: step(), behavior: 'smooth' }));
    tr.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); tr.scrollBy({ left: step(), behavior: 'smooth' }); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); tr.scrollBy({ left: -step(), behavior: 'smooth' }); }
    });
  }
  // video filter
  const tabs = $$<HTMLButtonElement>('[data-vk]');
  const items = $$('[data-vg] > li');
  tabs.forEach((t) => t.addEventListener('click', () => {
    tabs.forEach((x) => x.setAttribute('aria-selected', String(x === t)));
    const k = t.dataset.vk!;
    items.forEach((li) => (li.hidden = !(k === 'All' || li.dataset.kind === k)));
    if (!reduced) gsap.fromTo(items.filter((li) => !li.hidden), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.03, ease: 'expo.out' });
    restack();
    ScrollTrigger.refresh();
  }));
}

/* ── Footer name reacts to the cursor ──────────────────────── */
function megaHover() {
  const mega = $('[data-mega]');
  if (!mega) return;
  const spans = $$('span', mega);
  mega.addEventListener('pointermove', (e) => {
    spans.forEach((s) => {
      const r = s.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const w = Math.round(900 - Math.min(1, d * 3.2) * 800);
      gsap.to(s, { '--w': w, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
      s.classList.toggle('hot', d < 0.06);
    });
  });
  mega.addEventListener('pointerleave', () =>
    spans.forEach((s, i) => { s.classList.remove('hot'); gsap.to(s, { '--w': +s.dataset.base!, duration: 0.9, ease: 'expo.out', delay: i * 0.04, overwrite: 'auto' }); }),
  );
}

/* ── Nav: appears once the hero is passed ─────────────────── */
const nav = $('[data-nav]')!;
const onScroll = (y: number) => nav.classList.toggle('is-on', y > window.innerHeight * 0.75);
if (lenis) lenis.on('scroll', ({ scroll }: any) => onScroll(scroll));
else window.addEventListener('scroll', () => onScroll(window.scrollY), { passive: true });

/* ── Mobile drawer ─────────────────────────────────────────── */
const burger = $('[data-burger]')!;
const drawer = $('[data-drawer]')!;
function openDrawer() {
  burger.setAttribute('aria-expanded', 'true');
  nav.classList.add('is-open');
  drawer.hidden = false;
  lenis?.stop();
  if (!reduced) {
    gsap.killTweensOf([drawer, ...$$('li a, .drawer__foot', drawer)]);
    gsap.fromTo(drawer, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'expo.out' });
    gsap.fromTo($$('li a, .drawer__foot', drawer), { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: 'expo.out', stagger: 0.05, delay: 0.08 });
  }
  ($('a', drawer) as HTMLElement | null)?.focus({ preventScroll: true });
}
function closeDrawer() {
  if (burger.getAttribute('aria-expanded') !== 'true') return;
  burger.setAttribute('aria-expanded', 'false');
  lenis?.start();
  const done = () => { drawer.hidden = true; nav.classList.remove('is-open'); };
  if (reduced) return done();
  gsap.killTweensOf([drawer, ...$$('li a, .drawer__foot', drawer)]);
  gsap.to(drawer, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.45, ease: 'expo.in', onComplete: done });
}
burger.addEventListener('click', () => (burger.getAttribute('aria-expanded') === 'true' ? closeDrawer() : openDrawer()));

/* ── Copy email ────────────────────────────────────────────── */
$$<HTMLButtonElement>('[data-copy]').forEach((b) =>
  b.addEventListener('click', async () => {
    const txt = $('[data-copy-text]', b);
    const before = txt?.textContent;
    try { await navigator.clipboard.writeText(b.dataset.copy!); if (txt) txt.textContent = T.copied; }
    catch { if (txt) txt.textContent = b.dataset.copy!; }
    setTimeout(() => txt && before && (txt.textContent = before), 1800);
  }),
);

/* ── FAQ accordion ─────────────────────────────────────────── */
$$<HTMLButtonElement>('[data-qa]').forEach((b) =>
  b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(open));
    b.closest('.qa')!.classList.toggle('open', open);
    setTimeout(() => ScrollTrigger.refresh(), 520);
  }),
);

/* ── Case study panel ──────────────────────────────────────── */
const cs = $('[data-case]')!;
const panel = $('.cs__panel', cs)!;
let lastFocus: HTMLElement | null = null;
function openCase(slug: string) {
  lastFocus = document.activeElement as HTMLElement;
  $$('[data-case-body]', cs).forEach((b) => (b.hidden = b.dataset.caseBody !== slug));
  panel.setAttribute('aria-labelledby', `cs-title-${slug}`);
  cs.hidden = false;
  panel.scrollTop = 0;
  lenis?.stop();
  document.documentElement.style.overflow = 'hidden';
  if (!reduced) {
    gsap.fromTo(panel, { xPercent: 100 }, { xPercent: 0, duration: 0.8, ease: 'expo.out' });
    gsap.fromTo('.cs__scrim', { opacity: 0 }, { opacity: 1, duration: 0.5 });
    gsap.from($$(`[data-case-body="${slug}"] > *`, cs), { y: 30, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.05, delay: 0.15 });
  }
  panel.focus();
}
function closeCase() {
  if (cs.hidden) return;
  const done = () => { cs.hidden = true; lenis?.start(); document.documentElement.style.overflow = ''; lastFocus?.focus(); };
  if (reduced) return done();
  gsap.to('.cs__scrim', { opacity: 0, duration: 0.4 });
  gsap.to(panel, { xPercent: 100, duration: 0.55, ease: 'expo.in', onComplete: done });
}
$$('[data-open-case]').forEach((b) => b.addEventListener('click', () => openCase(b.dataset.openCase!)));
$$('[data-close-case]').forEach((b) => b.addEventListener('click', closeCase));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeCase(); closeDrawer(); }
  if (e.key === 'Tab' && !cs.hidden) {
    const f = $$('button, a[href]', panel).filter((x) => x.offsetParent);
    const first = f[0], last = f.at(-1)!;
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ── Magnetic buttons (pointer devices only) ───────────────── */
if (!reduced && window.matchMedia('(hover: hover)').matches) {
  $$('.pill, .totop').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.25);
      yTo((e.clientY - r.top - r.height / 2) * 0.35);
    });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
}

/* ── Afterglow card: a warm light follows the cursor ───────── */
$$('[data-glow]').forEach((el) =>
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--gx', `${e.clientX - r.left}px`);
    el.style.setProperty('--gy', `${e.clientY - r.top}px`);
  }),
);

/* ── About: tools orbit my head, scribbles draw in, visitors can doodle ── */
function dock() {
  const orbit = $('[data-orbit]');
  if (!orbit) return;
  const items = $$<HTMLButtonElement>('[data-dk]', orbit);
  const say = $('[data-say]')!;
  const cIcon = $('[data-core-icon]', orbit)!, cName = $('[data-core-name]', orbit)!, cUse = $('[data-core-use]', orbit)!;
  const tell = (b: HTMLButtonElement) => {
    items.forEach((x) => x.classList.toggle('on', x === b));
    cIcon.innerHTML = b.innerHTML; cIcon.classList.add('on');
    cName.textContent = b.dataset.name!; cUse.textContent = `${b.dataset.use} · ${b.dataset.group}`;
    say.textContent = '';
    const n = document.createElement('b'); n.textContent = b.dataset.name!;
    say.append(n, document.createTextNode(` — ${b.dataset.use}`));
  };

  const sw = $$<HTMLButtonElement>('[data-sw]');
  sw.forEach((t) => t.addEventListener('click', () => {
    sw.forEach((x) => x.setAttribute('aria-selected', String(x === t)));
    const g = t.dataset.sw!;
    items.forEach((b) => { b.classList.toggle('dim', g !== 'All' && b.dataset.g !== g); b.classList.remove('on'); });
    const names = items.filter((b) => g === 'All' || b.dataset.g === g).map((b) => b.dataset.name);
    say.textContent = '';
    const lbl = t.dataset.label || g;
    const n = document.createElement('b'); n.textContent = g === 'All' ? `${names.length} ${orbit.dataset.lShort ?? 'programs'}` : lbl;
    say.append(n, document.createTextNode(` — ${names.join(', ')}`));
    cIcon.classList.remove('on'); cName.textContent = g === 'All' ? String(names.length) : lbl; cUse.textContent = g === 'All' ? (orbit.dataset.lPrograms ?? 'programs I use every week') : names.join(' · ');
  }));
  items.forEach((b) => {
    b.addEventListener('pointerenter', () => { tell(b); orbit.classList.add('paused'); });
    b.addEventListener('pointerleave', () => orbit.classList.remove('paused'));
    b.addEventListener('focus', () => { tell(b); orbit.classList.add('paused'); });
    b.addEventListener('blur', () => orbit.classList.remove('paused'));
    b.addEventListener('click', () => { tell(b); if (!reduced) gsap.fromTo(b, { y: 0 }, { y: -16, duration: 0.2, yoyo: true, repeat: 3, clearProps: 'y' }); });
  });

}

/* ── Footer reveal: the page lifts off the footer (only if it fits) ── */
function footReveal() {
  const f = $('[data-foot]');
  if (!f) return;
  const fit = () => f.classList.toggle('reveal', f.offsetHeight <= window.innerHeight && window.innerWidth > 860);
  fit(); window.addEventListener('resize', fit);
}

/* ── Afterglow slides: crossfade, dots, pause on hover ─────── */
$$('[data-slides]').forEach((box) => {
  const imgs = $$('img', box);
  const dots = $$<HTMLButtonElement>('[data-dot]', box);
  let i = 0, paused = false;
  const show = (n: number) => {
    i = (n + imgs.length) % imgs.length;
    imgs.forEach((im, k) => im.classList.toggle('on', k === i));
    dots.forEach((d, k) => d.classList.toggle('on', k === i));
  };
  dots.forEach((d) => d.addEventListener('click', (e) => { e.stopPropagation(); show(+d.dataset.dot!); }));
  box.closest('.media')?.addEventListener('pointerenter', () => (paused = true));
  box.closest('.media')?.addEventListener('pointerleave', () => (paused = false));
  if (!reduced) setInterval(() => { if (!paused && !document.hidden) show(i + 1); }, 2800);
});


/* ── Page deck: each section fills the screen; one wheel / key = one page ── */
let deckRefresh: () => void = () => {};
function deck() {
  if (!DECK) return;
  const root = document.documentElement;
  const pages = [$('.hero'), $('.about'), ...$$('[data-disc]'), $('.record .cv'), $('.record .rec')].filter(Boolean) as HTMLElement[];
  const marks = pages.map((p) => { const m = document.createElement('i'); m.className = 'pg-mark'; m.setAttribute('aria-hidden', 'true'); p.before(m); return m; });
  const names = [T.hi, T.about, ...$$('[data-disc]').map((d) => $('h3', d)?.textContent?.trim() || T.work), T.exp, T.good, T.contact];
  let stops: { y: number; page: number }[] = [];
  const top = (el: Element) => el.getBoundingClientRect().top + window.scrollY;

  // shrink a work page a little (never below 80%) so it fits one screen
  // make every page fit one screen: work cards narrow their content, other pages scale down
  const fit = (p: HTMLElement) => {
    const vh = window.innerHeight;
    if (p.matches('.hero')) return;
    if (p.matches('[data-disc]')) {
      const body = ([...p.children] as HTMLElement[]).filter((k) => !k.matches('.dh'));
      body.forEach((k) => { k.style.maxWidth = ''; k.style.zoom = ''; });
      const posts = $('.soc__posts', p);
      const cs = getComputedStyle(p);
      const avail = () => vh - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const used = () => body.reduce((a, k) => a + k.offsetHeight * (parseFloat(k.style.zoom) || 1), 0) + (body.length - 1) * 18;
      if (posts) { // image-only masonry: narrow it until it fits
        const full = posts.offsetWidth;
        for (let n = 0; n < 5 && used() > avail() + 1; n++) posts.style.maxWidth = `${Math.floor(Math.max(full * 0.4, posts.offsetWidth * avail() / used()))}px`;
        return;
      }
      let z = 1; // everything else: scale the content a touch if it still spills
      for (let n = 0; n < 4 && used() > avail() + 1 && z > 0.72; n++) {
        z = Math.max(0.72, z * avail() / used());
        body.forEach((k) => (k.style.zoom = z.toFixed(3)));
      }
      return;
    }
    const kids = [...p.children] as HTMLElement[];
    kids.forEach((k) => (k.style.zoom = ''));
    let z = 1;
    for (let n = 0; n < 4; n++) {
      const over = p.offsetHeight - vh;
      if (over <= 1 || z <= 0.55) break;
      const cs = getComputedStyle(p), pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
      z = Math.max(0.55, z * (vh - pad) / (p.offsetHeight - pad));
      kids.forEach((k) => (k.style.zoom = z.toFixed(3)));
    }
  };
  const measure = () => {
    const vh = window.innerHeight;
    pages.forEach(fit);
    root.classList.add('measuring'); // sticky off for a moment so we read true positions
    stops = [];
    pages.forEach((p, i) => {
      const H = p.offsetHeight, T = top(marks[i]);
      if (i > 0) p.style.top = `${Math.min(0, vh - H)}px`; // tall pages pin once their bottom is on screen
      stops.push({ y: T, page: i });
    });
    const workSec = $('.work');
    if (workSec) workSec.style.top = `${Math.min(0, vh - workSec.offsetHeight)}px`; // work stays put while Experience slides over it
    const max = root.scrollHeight - vh;
    root.classList.remove('measuring');
    stops.push({ y: max, page: pages.length });
    stops = stops.map((s) => ({ ...s, y: Math.min(max, Math.round(s.y)) })).sort((a, b) => a.y - b.y).filter((s, i, a) => i === 0 || s.y - a[i - 1].y > 4);
    paint();
  };
  deckRefresh = () => { clearTimeout(mt); mt = window.setTimeout(() => { measure(); ScrollTrigger.refresh(); }, 120); };
  let mt = 0;

  // quick-jump dock (shared with mobile): prev · current page · next, label opens the jump sheet
  const tilesEls = [...pages.slice(1), document.querySelector('footer') as HTMLElement];
  const jd = jumpdock({
    tiles: tilesEls.map((el, k) => ({ el, name: names[k + 1] ?? '', n: tileN(el) })),
    onJump: (k) => (k < pages.length - 1 ? deckGo!(pages[k + 1]) : goY(stops[stops.length - 1].y)),
    onStep: (d) => step(d),
  });
  const here = () => { const y = window.scrollY + 4; let i = 0; stops.forEach((s, k) => { if (s.y <= y) i = k; }); return i; };
  function paint() {
    const i = here(), s = stops[i]; if (!s) return;
    if (pages[s.page]) showIn(pages[s.page]);
    jd.update(s.page - 1, i > 0, i < stops.length - 1, window.scrollY > window.innerHeight * 0.5 && i < stops.length - 1);
    $('[data-nav]')?.classList.toggle('at-end', i === stops.length - 1 && stops.length > 1);
  }
  window.addEventListener('scroll', paint, { passive: true });

  // move
  const DUR = 1.05;
  let busy = false, unlockAt = 0;
  const proxy = { y: 0 };
  const goY = (y: number) => {
    busy = true; unlockAt = performance.now() + DUR * 1000;
    proxy.y = window.scrollY;
    gsap.to(proxy, { y, duration: DUR, ease: 'power3.inOut', overwrite: true,
      onUpdate: () => window.scrollTo({ top: proxy.y, behavior: 'instant' as ScrollBehavior }),
      onComplete: () => { busy = false; paint(); } });
  };
  const step = (dir: number) => {
    const y = window.scrollY;
    const t = dir > 0 ? stops.find((s) => s.y > y + 4) : [...stops].reverse().find((s) => s.y < y - 4);
    if (t) goY(t.y);
  };
  deckGo = (el) => {
    if (typeof el === 'number') return goY(el);
    const pi = pages.indexOf(el as HTMLElement);
    const y = pi > -1 ? top(marks[pi]) : (() => { const t = top(el); return (stops.find((s) => s.y >= t - 8) ?? stops[stops.length - 1]).y; })();
    goY(Math.min(y, root.scrollHeight - window.innerHeight));
  };

  deckJump = (el) => { // instant, used when switching language
    root.classList.add('measuring');
    const pi = pages.indexOf(el);
    const y = el.matches('footer') ? root.scrollHeight : pi > -1 ? top(marks[pi]) : top(el);
    root.classList.remove('measuring');
    window.scrollTo({ top: Math.min(y, root.scrollHeight - window.innerHeight), behavior: 'instant' as ScrollBehavior });
    paint();
  };
  deckCurrent = () => { const s = stops[here()]; return s ? (pages[s.page] ?? $('footer')) : null; };

  const blocked = () => root.style.overflow === 'hidden' || document.body.style.overflow === 'hidden';
  let acc = 0, accT = 0, lastWheel = 0;
  window.addEventListener('wheel', (e) => {
    if (blocked() || e.ctrlKey) return;
    const t = e.target as Element;
    if (t.closest?.('[role="dialog"], [data-drawer]')) return;
    if (t.closest?.('[data-pr]') && Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const dir = Math.sign(e.deltaY); if (!dir) return;
    e.preventDefault();
    const now = performance.now(), gap = now - lastWheel; lastWheel = now;
    if (busy) { if (now > unlockAt && gap > 160) busy = false; else return; }
    acc += e.deltaY; clearTimeout(accT); accT = window.setTimeout(() => (acc = 0), 220);
    if (Math.abs(acc) >= 30) { acc = 0; step(dir); }
  }, { passive: false });
  window.addEventListener('keydown', (e) => {
    const t = e.target as Element;
    if (blocked() || t.closest?.('input, textarea, select, [contenteditable], [role="dialog"]')) return;
    let dir = 0;
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) dir = 1;
    else if (e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) dir = -1;
    else if (e.key === 'Home') { e.preventDefault(); return goY(0); }
    else if (e.key === 'End') { e.preventDefault(); return goY(stops[stops.length - 1].y); }
    if (!dir || (e.key === ' ' && t.closest?.('button, a'))) return;
    e.preventDefault();
    if (busy && performance.now() < unlockAt) return;
    step(dir);
  });
  // snap back to the nearest page if the scrollbar was dragged
  let st = 0;
  window.addEventListener('scroll', () => { if (busy) return; clearTimeout(st); st = window.setTimeout(() => {
    if (busy || blocked()) return;
    const y = window.scrollY, n = stops.reduce((a, s) => (Math.abs(s.y - y) < Math.abs(a.y - y) ? s : a), stops[0]);
    if (n && Math.abs(n.y - y) > 4) goY(n.y);
  }, 260); }, { passive: true });

  measure();
  const ro = new ResizeObserver(() => deckRefresh());
  pages.forEach((p) => ro.observe(p));
  $$<HTMLImageElement>('img').forEach((im) => { if (!im.complete) im.addEventListener('load', deckRefresh, { once: true }); });
  window.addEventListener('resize', deckRefresh);
  window.addEventListener('load', deckRefresh);
}

/* ── Reveals: content slides up and images unmask as each section arrives ── */
const ITEMS = '.dh > *, .uxc, .cpc, .vf, .vg li, .soc__posts figure, .pr__track figure, .pr__btns, .an__films li, .an__tt, .cv__h, .cv li, .rec h3, .rec figure';
const MEDIA = '.uxc__media, .cpc__img, .vg__th, .reel__ph, .an__tt ul, .rec img';
const revealed = new WeakSet<Element>();
function hideIn(c: Element) {
  if (reduced) return;
  gsap.set($$(ITEMS, c), { opacity: 0, y: 34 });
  gsap.set($$(MEDIA, c), { clipPath: 'inset(0% 0% 100% 0%)' });
}
function showIn(c: Element, force = false) {
  if (reduced || (!force && revealed.has(c))) return;
  revealed.add(c);
  const items = $$(ITEMS, c), media = $$(MEDIA, c);
  gsap.fromTo(items, { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.95, ease: 'expo.out', stagger: { each: 0.04, amount: 0.6 }, overwrite: true, clearProps: 'transform' });
  gsap.fromTo(media, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'expo.inOut', stagger: { each: 0.05, amount: 0.6 }, delay: 0.05, clearProps: 'clipPath' });
  media.forEach((m) => { const im = m.matches('img') ? m : $('img', m); if (im) gsap.fromTo(im, { scale: 1.14 }, { scale: 1, duration: 1.5, ease: 'expo.out', clearProps: 'transform' }); });
}
function reveals() {
  if (reduced) return;
  const conts = [...$$('[data-disc]'), ...$$('.record .cv, .record .rec')];
  conts.forEach(hideIn);
  if (DECK) return; // the page deck calls showIn when a page arrives
  conts.forEach((c) => {
    if (c.matches('.acc')) return; // phone cards reveal when opened
    ScrollTrigger.create({ trigger: c, start: 'top 82%', once: true, onEnter: () => showIn(c) });
  });
}

/* hover: a soft light follows the cursor across cards */
function glow() {
  if (!window.matchMedia('(hover: hover)').matches) return;
  $$('.uxc__media, .cpc, .vg__th').forEach((h) => {
    const g = document.createElement('span'); g.className = 'glow'; h.appendChild(g);
    h.addEventListener('pointermove', (e) => { const r = h.getBoundingClientRect(); h.style.setProperty('--mx', `${e.clientX - r.left}px`); h.style.setProperty('--my', `${e.clientY - r.top}px`); });
  });
}

/* ── Phones: work sections become preview cards that open one at a time ── */
let accOpen: ((el: HTMLElement, scroll?: boolean) => void) | null = null;
function accordions() {
  if (DECK || window.innerWidth > 900) return;
  const counts: Record<string, [string, string]> = {
    social: ['.soc__posts figure', T.nouns.social], print: ['.pr__track figure', T.nouns.print], uiux: ['.uxc', T.nouns.uiux],
    campaigns: ['.cpc', T.nouns.campaigns], video: ['.vg li', T.nouns.video], animation: ['.an__films li, .an__tt li', T.nouns.animation],
  };
  const discs = $$<HTMLElement>('[data-disc]');
  const plus = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
  discs.forEach((d) => {
    const dh = $('.dh', d)!;
    const n = $('.dh__n', dh)?.textContent?.trim() ?? '';
    const title = $('h3', dh)?.textContent?.trim() ?? '';
    const [sel, noun] = counts[d.id] ?? ['img', T.items];
    const count = $$(sel, d).length;
    const thumbs = [...new Set($$<HTMLImageElement>('img', d).map((i) => i.getAttribute('src')).filter(Boolean))].slice(0, 4);
    const body = document.createElement('div');
    body.className = 'acc__body'; body.id = `acc-${d.id}`;
    const inner = document.createElement('div');
    inner.className = 'acc__in';
    while (d.firstChild) inner.appendChild(d.firstChild);
    body.appendChild(inner);
    const head = document.createElement('button');
    head.type = 'button'; head.className = 'acc__head';
    head.setAttribute('aria-expanded', 'false'); head.setAttribute('aria-controls', body.id);
    head.innerHTML = `<span class="acc__top"><span class="mono acc__n">${n}</span><span class="acc__t">${title}</span><span class="acc__pm" aria-hidden="true">${plus}</span></span>
      <span class="acc__peek" aria-hidden="true">${thumbs.map((t) => `<i style="background-image:url('${t}')"></i>`).join('')}<em class="mono">${count} ${noun}</em></span>`;
    d.append(head, body);
    d.classList.add('acc');
    head.addEventListener('click', () => toggle(d, !d.classList.contains('open'), true));
  });
  const scrollToCard = (d: HTMLElement) => setTimeout(() => { scrollTo(d); ScrollTrigger.refresh(); }, 460);
  function toggle(d: HTMLElement, open: boolean, scroll: boolean) {
    discs.forEach((x) => {
      const on = x === d ? open : false;
      x.classList.toggle('open', on);
      $('.acc__head', x)?.setAttribute('aria-expanded', String(on));
    });
    if (open) showIn($('.acc__in', d) || d, true);
    if (open && scroll) scrollToCard(d); else setTimeout(() => ScrollTrigger.refresh(), 460);
  }
  accOpen = (el, scroll = true) => toggle(el, true, scroll);
}

/* ── Lightbox: click any work image to see it big ── */
function lightbox() {
  const GROUPS = ['.soc__posts', '.pr__track', '.rec', '.cs__gallery', '.an__films'];
  const imgs = () => $$<HTMLImageElement>(GROUPS.map((g) => `${g} img`).join(',')).filter((i) => !i.closest('a, button'));
  const box = document.createElement('div');
  box.className = 'lb'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', T.viewer); box.hidden = true;
  const ic = (d: string) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  box.innerHTML = `<div class="lb__stage"><img alt="" /></div>
    <button type="button" class="lb__btn lb__x" aria-label="${T.close}">${ic('M6 6l12 12M18 6L6 18')}</button>
    <button type="button" class="lb__btn lb__p" aria-label="${T.prevImg}">${ic('M15 18l-6-6 6-6')}</button>
    <button type="button" class="lb__btn lb__n" aria-label="${T.nextImg}">${ic('M9 18l6-6-6-6')}</button>
    <span class="lb__c mono"></span>`;
  document.body.appendChild(box);
  const big = $<HTMLImageElement>('.lb__stage img', box)!, count = $('.lb__c', box)!;
  let set: HTMLImageElement[] = [], i = 0, last: HTMLElement | null = null, prevOv = '';
  const show = (k: number, dir = 0) => {
    i = (k + set.length) % set.length;
    big.src = set[i].currentSrc || set[i].src; big.alt = set[i].alt;
    count.textContent = `${i + 1} / ${set.length}`;
    if (!reduced) gsap.fromTo(big, { opacity: 0, x: dir * 40, scale: dir ? 1 : 0.94 }, { opacity: 1, x: 0, scale: 1, duration: 0.5, ease: 'expo.out' });
  };
  const open = (img: HTMLImageElement) => {
    const group = GROUPS.find((g) => img.closest(g));
    set = group ? imgs().filter((x) => x.closest(group) === img.closest(group)) : [img];
    last = document.activeElement as HTMLElement;
    prevOv = document.documentElement.style.overflow;
    box.hidden = false; document.documentElement.style.overflow = 'hidden'; lenis?.stop();
    box.classList.toggle('single', set.length < 2);
    if (!reduced) gsap.fromTo(box, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    show(set.indexOf(img));
    $<HTMLButtonElement>('.lb__x', box)!.focus();
  };
  const close = () => {
    if (box.hidden) return;
    const done = () => { box.hidden = true; document.documentElement.style.overflow = prevOv; if (prevOv !== 'hidden') lenis?.start(); last?.focus?.({ preventScroll: true }); };
    reduced ? done() : gsap.to(box, { opacity: 0, duration: 0.25, onComplete: done });
  };
  document.addEventListener('click', (e) => {
    const t = e.target as Element;
    const img = t.closest?.('img') as HTMLImageElement | null;
    if (img && !box.contains(img) && imgs().includes(img)) { e.preventDefault(); open(img); }
  });
  imgs().forEach((im) => { im.tabIndex = 0; im.setAttribute('role', 'button'); im.setAttribute('aria-label', im.alt || T.openImg); });
  document.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement;
    if (box.hidden && (e.key === 'Enter' || e.key === ' ') && t.matches?.('img[role="button"]')) { e.preventDefault(); open(t as HTMLImageElement); return; }
    if (box.hidden) return;
    e.stopPropagation();
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(i + 1, 1);
    else if (e.key === 'ArrowLeft') show(i - 1, -1);
    else if (e.key === 'Tab') { const f = $$<HTMLButtonElement>('.lb__btn', box).filter((b) => b.offsetParent); const a = f.indexOf(document.activeElement as HTMLButtonElement); e.preventDefault(); f[(a + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
  }, true);
  box.addEventListener('click', (e) => { if (e.target === box || (e.target as Element).classList.contains('lb__stage')) close(); });
  $('.lb__x', box)!.addEventListener('click', close);
  $('.lb__p', box)!.addEventListener('click', () => show(i - 1, -1));
  $('.lb__n', box)!.addEventListener('click', () => show(i + 1, 1));
  let sx = 0; // swipe on phones
  box.addEventListener('touchstart', (e) => (sx = e.touches[0].clientX), { passive: true });
  box.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50 && set.length > 1) show(i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); });
}

/* ── Quick-jump dock: a small bar that opens a sheet of every section ── */
const tileN = (el: HTMLElement) => el.matches('[data-disc]') ? ($('.dh__n', el)?.textContent?.trim() || '·')
  : el.matches('.about') ? 'Hi' : el.matches('footer') ? '@' : el.matches('.rec') ? '★' : 'CV';
type JTile = { el: HTMLElement; name: string; n: string };
function jumpdock(o: { tiles: JTile[]; onJump: (k: number) => void; onStep: (d: number) => void }) {
  const root = document.createElement('div');
  root.className = 'jd';
  const arrow = (d: string) => `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  const tile = (t: JTile, k: number) => {
    const img = t.el.matches('footer') ? null : (t.el.querySelector('img:not([aria-hidden])') as HTMLImageElement | null);
    const src = img?.getAttribute('src');
    return `<button type="button" class="jd__tile${src ? ' has-img' : ''}" data-jt="${k}"${src ? ` style="--img:url('${src}')"` : ''}><span class="mono">${t.n}</span><b>${t.name}</b></button>`;
  };
  root.innerHTML = `
    <div class="jd__sheet" id="jd-sheet" role="dialog" aria-label="${T.jumpLabel}" hidden>
      <div class="jd__head"><span class="mono">${T.jump}</span><button type="button" class="jd__x" aria-label="${T.close}">${arrow('M6 6l12 12M18 6L6 18')}</button></div>
      <div class="jd__grid">${o.tiles.map(tile).join('')}</div>
    </div>
    <div class="jd__bar">
      <button type="button" class="jd__step" data-js="-1" aria-label="${T.prev}">${arrow('M15 18l-6-6 6-6')}</button>
      <button type="button" class="jd__lbl" aria-expanded="false" aria-controls="jd-sheet">
        <span class="jd__ring"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.5"/><circle class="jd__prog" cx="18" cy="18" r="15.5" pathLength="100"/></svg><b class="mono"></b></span>
        <span class="jd__name"></span>
      </button>
      <button type="button" class="jd__step" data-js="1" aria-label="${T.next}">${arrow('M9 18l6-6-6-6')}</button>
    </div>`;
  document.body.appendChild(root);
  const sheet = $('.jd__sheet', root)!, lbl = $<HTMLButtonElement>('.jd__lbl', root)!;
  const num = $('.jd__ring b', root)!, name = $('.jd__name', root)!, prog = $<SVGCircleElement>('.jd__prog', root)!;
  const [prevB, nextB] = $$<HTMLButtonElement>('.jd__step', root);
  const tiles = $$<HTMLButtonElement>('.jd__tile', root);
  const open = (v: boolean) => {
    root.classList.toggle('open', v); lbl.setAttribute('aria-expanded', String(v));
    if (v) { sheet.hidden = false; requestAnimationFrame(() => sheet.classList.add('in')); (tiles.find((t) => t.classList.contains('on')) || tiles[0])?.focus({ preventScroll: true }); }
    else { sheet.classList.remove('in'); setTimeout(() => { if (!root.classList.contains('open')) sheet.hidden = true; }, 320); }
  };
  lbl.addEventListener('click', () => open(!root.classList.contains('open')));
  $('.jd__x', root)!.addEventListener('click', () => { open(false); lbl.focus(); });
  tiles.forEach((t) => t.addEventListener('click', () => { open(false); o.onJump(Number(t.dataset.jt)); }));
  prevB.addEventListener('click', () => o.onStep(-1));
  nextB.addEventListener('click', () => o.onStep(1));
  document.addEventListener('click', (e) => { if (root.classList.contains('open') && !root.contains(e.target as Node)) open(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('open')) { open(false); lbl.focus(); } });
  const progress = () => { const max = document.documentElement.scrollHeight - window.innerHeight; prog.style.strokeDashoffset = String(100 - (max > 0 ? (window.scrollY / max) * 100 : 0)); };
  window.addEventListener('scroll', progress, { passive: true });
  let last = -2;
  return {
    update(cur: number, canPrev: boolean, canNext: boolean, show: boolean) {
      progress();
      root.classList.toggle('on', show);
      if (!show && root.classList.contains('open')) open(false);
      prevB.disabled = !canPrev; nextB.disabled = !canNext;
      if (cur === last) return;
      last = cur;
      const t = o.tiles[cur];
      num.textContent = t ? t.n : 'Hi';
      name.textContent = t ? t.name : 'Hi';
      tiles.forEach((b, k) => b.classList.toggle('on', k === cur));
      root.classList.remove('flip'); void root.offsetWidth; root.classList.add('flip');
    },
  };
}

/* touch / narrow screens: same dock, appears once the work starts */
function mobileDock() {
  if (DECK) return;
  const discs = $$('[data-disc]');
  const els = [$('.about'), ...discs, $('.record'), $('footer')].filter(Boolean) as HTMLElement[];
  const names = [T.about, ...discs.map((d) => $('h3', d)?.textContent?.trim() || T.work), T.exp, T.contact];
  const tiles = els.map((el, k) => ({ el, name: names[k], n: tileN(el) }));
  const top = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
  let cur = 0;
  const jumpTo = (k: number) => {
    const el = els[Math.max(0, Math.min(els.length - 1, k))];
    if (el.matches('footer')) return scrollTo(document.documentElement.scrollHeight);
    if (accOpen && el.matches('.acc')) { if (!el.classList.contains('open')) return accOpen(el); }
    scrollTo(el);
    // images above may still be loading and push things around: land again if we drifted
    setTimeout(() => { const off = el.getBoundingClientRect().top - 80; if (Math.abs(off) > 24) scrollTo(el); }, 1450);
  };
  const jd = jumpdock({ tiles, onJump: jumpTo, onStep: (d) => jumpTo(cur + d) });
  const work = $('.work');
  const tick = () => {
    const y = window.scrollY + window.innerHeight * 0.35;
    cur = 0; els.forEach((el, k) => { if (top(el) <= y) cur = k; });
    const foot = $('footer');
    const show = !!work && top(work) < window.scrollY + window.innerHeight * 0.6 && (!foot || foot.getBoundingClientRect().top > window.innerHeight - 90);
    jd.update(cur, cur > 0, cur < els.length - 1, show);
  };
  window.addEventListener('scroll', tick, { passive: true });
  window.addEventListener('resize', tick);
  tick();
}

/* ── Boot ──────────────────────────────────────────────────── */
/* ── Language switch: keep your place, skip the intro, cross-fade ── */
const RESUME_KEY = 'imfaiq-resume';
const SPOTS = '#top, #about, [data-disc], #experience, #good-days, #contact';
function currentSpot(): HTMLElement | null {
  if (deckCurrent) return deckCurrent();
  let cur: HTMLElement | null = null;
  const line = window.innerHeight * 0.35;
  $$(SPOTS).forEach((el) => { if (el.getBoundingClientRect().top <= line) cur = el; });
  return cur;
}
function langLinks() {
  $$<HTMLAnchorElement>('[data-lang-link]').forEach((a) => a.addEventListener('click', (e) => {
    if (a.getAttribute('aria-current') === 'true') { e.preventDefault(); return; }
    const spot = currentSpot();
    const open = $('.acc.open');
    try { sessionStorage.setItem(RESUME_KEY, JSON.stringify({ id: spot?.id || 'top', open: open?.id || null })); } catch {}
  }));
}
function takeResume(): { id: string; open: string | null } | null {
  try { const r = sessionStorage.getItem(RESUME_KEY); sessionStorage.removeItem(RESUME_KEY); return r ? JSON.parse(r) : null; } catch { return null; }
}
function resumeAt(r: { id: string; open: string | null }) {
  const el = document.getElementById(r.id);
  if (r.open && accOpen) { const o = document.getElementById(r.open); if (o) accOpen(o, false); }
  if (!el || r.id === 'top') return;
  const go = () => {
    if (deckJump) return deckJump(el);
    const y = el.matches('footer') ? document.documentElement.scrollHeight : el.getBoundingClientRect().top + window.scrollY - 80;
    if (lenis) lenis.scrollTo(Math.max(0, y), { immediate: true, force: true }); else window.scrollTo(0, y);
  };
  go();
  requestAnimationFrame(() => { go(); ScrollTrigger.refresh(); });
  setTimeout(go, 500); // after late images settle
}
const RESUME = takeResume();
if (RESUME) { $('[data-loader]')?.remove(); document.documentElement.classList.add('resumed'); }

const boot = () => {
  langLinks();
  if (reduced) { document.documentElement.classList.add("no-scrub"); dock(); footReveal(); work(); accordions(); mobileDock(); lightbox(); if (RESUME) resumeAt(RESUME); return; }
  if (!RESUME) intro();
  heroDepth();
  { const me = $('[data-me]') as HTMLImageElement | null, st = $('[data-stage]'); if (me && st) setTimeout(() => posterize(me, st), RESUME ? 0 : 2250); }
  scrollMotion();
  megaHover();
  dock();
  footReveal();
  work();
  reveals();
  glow();
  lightbox();
  deck();
  accordions();
  mobileDock();
  requestAnimationFrame(() => ScrollTrigger.refresh());
  if (RESUME) resumeAt(RESUME);
};
if (document.fonts?.ready) document.fonts.ready.then(boot); else boot();
window.addEventListener('load', () => ScrollTrigger.refresh());
let rz = 0;
window.addEventListener('resize', () => { clearTimeout(rz); rz = window.setTimeout(() => ScrollTrigger.refresh(), 200); });
