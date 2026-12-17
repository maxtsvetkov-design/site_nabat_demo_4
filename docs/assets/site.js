const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const $ = (s, r = document) => r.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Products dropdown + mobile menu */
const dd = $('.dd'), ddBtn = $('button', dd), burger = $('.burger'), menu = $('.menu');
const wide = matchMedia('(min-width: 1181px)');
const setDD = (on) => { dd.classList.toggle('open', on); ddBtn.setAttribute('aria-expanded', on); };
const setMenu = (on) => { menu.classList.toggle('open', on); burger.setAttribute('aria-expanded', on); };
let hoverT;
dd.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && wide.matches) { clearTimeout(hoverT); setDD(true); } });
dd.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && wide.matches) hoverT = setTimeout(setDD, 120, false); });
ddBtn.addEventListener('click', (e) => setDD(e.pointerType === 'mouse' && wide.matches ? true : !dd.classList.contains('open')));
dd.addEventListener('focusout', (e) => { if (wide.matches && e.relatedTarget && !dd.contains(e.relatedTarget)) setDD(false); });
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) { setMenu(false); setDD(false); } });
document.addEventListener('click', (e) => { if (!dd.contains(e.target)) setDD(false); });
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (dd.classList.contains('open')) { setDD(false); ddBtn.focus(); } else setMenu(false);
});

/* Scroll reveal: each block in a section, grids one card at a time */
if (!calm && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    // drop the helper classes afterwards so hover transitions work as authored
    e.target.addEventListener('transitionend', (t) => { if (t.target === e.target && t.propertyName === 'transform') { e.target.classList.remove('rv', 'in'); e.target.style.removeProperty('--d'); } });
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('main>section:not(:first-child):not(.lbody)>*').forEach((el) => {
    if (el.matches('.film-cta>video,.mq')) return;
    const kids = el.matches('.g2,.g3,.g4,.g5,.mods,.chips,.figs,.ents,.split') ? [...el.children] : [el];
    kids.forEach((k, i) => { k.style.setProperty('--d', `${(i % 4) * 0.07}s`); k.classList.add('rv'); io.observe(k); });
  });
}

/* Videos load and play only while on screen */
const vio = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting: on }) => {
  if (on) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause();
}), { rootMargin: '120px' });
if (!calm) $$('video[data-src]').forEach((v) => vio.observe(v));

/* Reel: clips play in turn, forever, while on screen */
if (!calm) $$('.reel').forEach((r) => {
  const clips = [...r.children]; let i = 0, seen = false;
  const load = (v) => { if (!v.src) { v.preload = 'auto'; v.src = v.dataset.clip; } };
  const play = () => { load(clips[i]); clips[i].play().catch(() => {}); load(clips[(i + 1) % clips.length]); };
  clips[0].className = 'on';
  clips.forEach((v) => v.addEventListener('ended', () => {
    clips.forEach((c) => { c.className = ''; });
    v.className = 'was'; i = (i + 1) % clips.length;
    clips[i].currentTime = 0; clips[i].className = 'on';
    if (seen) play();
  }));
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) play(); else clips[i].pause(); }, { rootMargin: '120px' }).observe(r);
});

/* Film dialog */
$$('[data-vimeo]').forEach((b) => b.addEventListener('click', () => {
  const d = document.createElement('dialog');
  d.setAttribute('aria-label', 'Nabat film');
  d.innerHTML = `<button autofocus>Close ✕</button><a href="https://vimeo.com/${b.dataset.vimeo}" target="_blank" rel="noopener">Watch on Vimeo ↗</a><iframe title="Nabat film" allow="autoplay; fullscreen" src="https://player.vimeo.com/video/${b.dataset.vimeo}?autoplay=1&dnt=1"></iframe>`;
  d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('button')) d.close(); });
  d.addEventListener('close', () => d.remove());
  document.body.append(d); d.showModal();
}));

/* Insights: filter + load more */
const grid = $('.grid');
if (grid) {
  const cards = [...grid.children], more = $('#more'), feat = $('.feat'), step = +grid.dataset.first;
  let type = '', shown = step;
  const draw = () => {
    const hit = cards.filter((c) => (type ? c.dataset.type === type : !('featured' in c.dataset)));
    cards.forEach((c) => { c.hidden = true; });
    hit.slice(0, shown).forEach((c) => { c.hidden = false; });
    feat.hidden = Boolean(type); // the featured block belongs to "All"; under Blog it is a normal card
    more.hidden = hit.length <= shown;
    const n = hit.length + !feat.hidden;
    $('#count').textContent = `${n} item${n === 1 ? '' : 's'}`;
  };
  $$('.filters button').forEach((b) => b.addEventListener('click', () => {
    $$('.filters button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    const y = b.getBoundingClientRect().top;
    type = b.dataset.f; shown = step; draw();
    scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' }); // keep the filters under the cursor
  }));
  more.addEventListener('click', () => { const at = shown; shown += step; draw(); cards.filter((c) => !c.hidden)[at]?.focus({ preventScroll: true }); });
  draw();
}

/* Newsletter: no backend on a static site, so hand over to the visitor's mail app */
$('#news')?.addEventListener('submit', (e) => {
  e.preventDefault();
  location.href = `mailto:contact@nabat.ai?subject=${encodeURIComponent('Newsletter sign-up')}&body=${encodeURIComponent(`Please add ${e.target.email.value} to the Nabat newsletter.`)}`;
});

/* Legal: highlight the current section in the contents */
const toc = $$('.toc a');
if (toc.length) {
  const mark = () => { const y = innerHeight * 0.3; let cur = toc[0]; toc.forEach((a) => { if ($(a.hash).getBoundingClientRect().top < y) cur = a; }); toc.forEach((a) => a.classList.toggle('on', a === cur)); };
  addEventListener('scroll', mark, { passive: true }); mark();
}

/* App pages list: close on outside click */
document.addEventListener('click', (e) => { const p = $('.pages'); if (!p.contains(e.target)) p.open = false; });

/* Home: NabatOS, Products and Case studies are sections, so mark the menu item of the one in view */
const spots = [['#platform', $('.menu>a[href$="#platform"]')], ['#products', ddBtn], ['#case-studies', $('.menu>a[href$="#case-studies"]')]].filter(([id]) => $(id));
if (spots.length) {
  const spy = () => spots.forEach(([id, el]) => {
    const b = $(id).getBoundingClientRect(), y = innerHeight * 0.3, on = b.top <= y && b.bottom > y;
    if (el === ddBtn) el.classList.toggle('on', on); else if (on) el.setAttribute('aria-current', 'true'); else el.removeAttribute('aria-current');
  });
  addEventListener('scroll', spy, { passive: true }); spy();
}
