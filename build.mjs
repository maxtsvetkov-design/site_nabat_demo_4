// Zero-dependency static build: node build.mjs  →  docs/**/index.html (GitHub Pages)
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { URL, products, latest, services, principles, team, cases, faq } from './src/content.mjs';

const OUT = 'docs';
const insights = JSON.parse(readFileSync('src/insights.json', 'utf8'));
const ver = createHash('md5').update(readFileSync(`${OUT}/assets/site.css`)).update(readFileSync(`${OUT}/assets/site.js`)).digest('hex').slice(0, 8);

let R = ''; // relative prefix to the site root, set per page
const img = (f) => `${R}assets/img/${f}`;
const t = (s) => s.replace(/&(?!#?\w+;)/g, '&amp;').replace(/~/g, '<i class="dot">.</i>');
const slug = (s) => s.toLowerCase().replace(/&/g, '').replace(/[^a-z0-9]+/g, '-');
const ext = (u) => (/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '');
const btn = (label, href, cls = '') => `<a class="btn ${cls}" href="${href}"${ext(href)}>${label}</a>`;
const link = (label, href, arrow = '→', cls = '') => `<a class="link ${cls}" href="${href}"${ext(href)}>${label} <span aria-hidden="true">${arrow}</span></a>`;
const pic = (f, alt, cls = '', eager = false) => `<img class="${cls}" src="${img(f)}" alt="${alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;

// Uses assets/video/<name>.mp4 when it exists, otherwise the still from the design.
// To add a missing clip: drop the mp4 in with that name and run the build again.
const video = (name, still, alt, eager = false) =>
  existsSync(`${OUT}/assets/video/${name}.mp4`)
    ? `<video muted loop playsinline preload="none" poster="${img(still)}" aria-label="${alt}" data-src="${R}assets/video/${name}.mp4"></video>`
    : pic(still, alt, '', eager);

// Inlines a hardware drawing and groups its paths ([from, to, class]) so CSS can move the parts on hover.
const drawing = (name, groups) => {
  let n = -1;
  return readFileSync(`${OUT}/assets/img/hw-${name}.svg`, 'utf8').replace(/ id="[^"]*"/g, '').replace('<svg', '<svg aria-hidden="true"').replace(/<path[^>]*>/g, (p) => {
    n++;
    return groups.filter(([a]) => a === n).map((g) => `<g class="${g[2]}">`).join('') + p + groups.filter(([, b]) => b === n).map(() => '</g>').join('');
  });
};
const blades = (...at) => at.map((n) => [n, n + 1, 'blade']);
const hw = {
  arid: [[49, 54, 'fly'], [55, 56, 'seed'], [57, 57, 'seed last'], [59, 60, 'ring'], [61, 117, 'fly'], ...blades(69, 76, 83, 90, 108, 115)],
  mangrove: [[52, 57, 'fly'], [58, 62, 'beam'], [64, 108, 'fly'], ...blades(74, 81, 99, 106)],
  agv: [[14, 33, 'track'], [34, 132, 'drive']],
};
const download = `<svg class="dl" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><clipPath id="dl"><path d="M0 0h20v14.2H0z"/></clipPath><g clip-path="url(#dl)"><path d="M10 2v11M5.5 8.5 10 13l4.5-4.5M10-14v11M5.5-7.5 10-3l4.5-4.5"/></g><path d="M3 13.5V17h14v-3.5"/></svg>`;

const head = (h, right = '') => `<div class="head"><h2>${t(h)}</h2>${right}</div>`;
const sect = (cls, body, id = '') => `<section class="s ${cls}"${id ? ` id="${id}"` : ''}>${body}</section>`;
const tile = (id) => `<span class="tile ic-${id}">${readFileSync(`${OUT}/assets/img/icons/ic_${id}.svg`, 'utf8').replace(/ id="[^"]*"/g, '').replace('<svg', '<svg aria-hidden="true"').trim()}</span>`;
const bullets = (a, cls = '') => `<ul class="bul ${cls}">${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const ramp = (cls = '') => `<div class="legend ramp ${cls}"><div><p><span>Lower suitability</span><span>Higher suitability</span></p><img src="${img('icons/ic_distribution.svg')}" alt="" width="248" height="36"><p class="mut"><span>0%</span><span>100%</span></p></div></div>`;

// Every page() call is listed here; files are written at the end so each page can link to all of them.
const pages = [];
const appPages = (path) => `<details class="pages"><summary>App pages</summary><ul>${pages.map((p) => `<li><a href="${'../'.repeat(path.split('/').filter(Boolean).length) || './'}${p.path && `${p.path}/`}"${p.path === path ? ' aria-current="page"' : ''}>${p.name}</a></li>`).join('')}</ul></details>`;

function header(active, path) {
  const here = (p) => (p === path ? ' aria-current="page"' : '');
  const item = (p) => `<a role="listitem" href="${R}products/${p.id}/"${here(`products/${p.id}`)}>${tile(p.id)}<span><b>${p.name}</b><small>${p.aud}</small></span></a>`;
  const nav = (label, href, key) => `<a href="${href}"${active === key ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<a class="skip" href="#main">Skip to content</a>
<div class="top"><div class="bar"><!--pages--><p><span>Restoration Planner is free on NabatOS. Score every point of your coastline.</span> <a href="${R}products/restoration-planner/">Learn more <span aria-hidden="true">→</span></a></p></div>
<header class="nav">
  <a class="logo" href="${R || './'}" aria-label="Nabat home"><img src="${img('logo.svg')}" width="123" height="32" alt="Nabat"></a>
  <button class="burger" aria-expanded="false" aria-controls="menu" aria-label="Menu"><i></i><i></i></button>
  <nav id="menu" class="menu" aria-label="Main">
    ${nav('NabatOS', `${R || './'}#platform`)}
    <div class="dd"><button aria-expanded="false" aria-controls="dd"${active === 'products' ? ' class="on"' : ''}>Products <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true"><path d="M1 1l4 4 4-4" stroke="currentColor" stroke-width="1.5"/></svg></button>
      <div id="dd" class="panel" role="list">${products.map(item).join('')}<a role="listitem" href="${R}products/restoration-planner/"${here('products/restoration-planner')}>${tile('planner')}<span><b>Restoration Planner</b><small>Free on NabatOS</small></span></a></div></div>
    ${nav('Services', `${R}services/`, 'services')}
    ${nav('Case studies', `${R || './'}#case-studies`)}
    ${nav('Insights', `${R}insights/`, 'insights')}
    ${nav('About', `${R}about/`, 'about')}
    <span class="grow"></span>
    ${nav('Sign in', URL.signin)}
    ${btn('Book a demo', URL.demo)}
  </nav>
</header></div>`;
}

const footer = () => `<footer class="foot">
  <div class="cols">
    <div class="brand"><img src="${img('logo-dark.svg')}" width="123" height="32" alt="Nabat"><p class="h3">Built for nature.</p><p>AI-powered technology to protect, restore and manage ecosystems at scale. Grounded in science. Proven in the field.</p></div>
    <div><small>Explore</small><a href="${R || './'}#platform">NabatOS</a><a href="${R || './'}#products">Products</a><a href="${R}services/">Services</a><a href="${R || './'}#case-studies">Case studies</a><a href="${R}insights/">Insights</a></div>
    <div><small>Company</small><a href="${R}about/">About us</a><a href="${R}about/#team">Team</a><a href="${R}careers/">Careers</a><a href="${URL.contact}" target="_blank" rel="noopener">Get in touch</a></div>
    <div><small>Contact</small><a href="mailto:contact@nabat.ai">contact@nabat.ai</a><p>PO Box 9639, Miral HQ<br>Yas Island, Abu Dhabi, UAE</p><p class="soc"><a href="${URL.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a href="${URL.x}" target="_blank" rel="noopener">X</a><a href="${URL.instagram}" target="_blank" rel="noopener">Instagram</a></p></div>
  </div>
  <div class="legal"><span>© Nabat AI. All rights reserved. Abu Dhabi, UAE</span><a href="${R}privacy/">Privacy policy</a><a href="${R}cookies/">Cookie policy</a><a href="${R}terms/">Terms &amp; conditions</a><a href="${R}cookies/#s4">Cookie settings</a></div>
</footer>`;

function page(path, title, desc, active, body) {
  R = '../'.repeat(path.split('/').filter(Boolean).length);
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="google-site-verification" content="dEjB2RwdYyT4ogEsV7fcAUJSkbgTaMMJR7OYh1rT-yI">
<title>${t(title)}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${t(title)}">
<meta property="og:description" content="${desc}">
<link rel="icon" href="${img('favicon.svg')}" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,700..900&amp;family=Inter:wght@400;500&amp;family=Manrope:wght@400..700&amp;display=swap">
<link rel="stylesheet" href="${R}assets/site.css?v=${ver}">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
${header(active, path)}
<main id="main">
${body()}
</main>
${footer()}
<script src="${R}assets/site.js?v=${ver}" defer></script>
</body>
</html>
`;
  pages.push({ path, html, name: path ? t(title.replace(/ \| .*/, '').replace(/ at Nabat$/, '')) : 'Home' });
}

/* ---------- shared sections ---------- */
const serviceList = (br) => `<ol class="svc">${services.map(([h, p], i) => `<li><b>0${i + 1}</b><div><h3>${t(br ? h.replace(' &', '<br class="d"> &') : h)}</h3><p>${p}</p></div></li>`).join('')}</ol>`;
const rules = (a, h = 'h3') => `<div class="g4 gap32 rules">${a.map(([x, y]) => `<div><${h} class="t18">${x}</${h}><p>${y}</p></div>`).join('')}</div>`;
const insightsStrip = () => sect('mint', `${head('Insights from the field and the lab~', link('All insights', `${R}insights/`))}
<div class="g4 gap12">${latest.map(([type, date, h, tags, href], i) => `<a class="ins" href="https://nabat.ai${href}" target="_blank" rel="noopener"><span class="im">${pic(`insight-${i + 1}.webp`, '')}</span><span class="meta"><em>${type}</em><span>${date}</span></span><b>${h}</b><small>${t(tags)}</small></a>`).join('')}</div>`);
const frame = (inner, cta = '') => `<div class="frame"><div class="ui">${inner}</div>${cta}</div>`;
const closing = (h, a, b, cls = 'pale') => sect(`closing ${cls}`, `<h2 class="big">${t(h)}</h2><div class="ctas">${a}${b}</div>`);
const filmCta = (h, p, b) => `<section class="s film-cta">${video('cta-mangroves', 'cta-mangroves.webp', '').replace('aria-label=""', 'aria-hidden="true"')}<div class="two"><h2 class="big">${t(h)}</h2><div class="col"><p class="lead">${p}</p>${b}</div></div></section>`;
const play = (still, alt) => `<button class="play" data-vimeo="${URL.film}" aria-label="Watch the Nabat film with sound">${video('film', still, alt)}<img class="ico" src="${img('play.svg')}" width="57" height="57" alt=""></button>`;

/* ---------- home ---------- */
page('', 'Nabat | The Operating System for Nature', 'AI-powered technology to protect, restore and manage ecosystems at scale. Grounded in science. Proven in the field.', 'home', () => `
<section class="s hero-home">
  <p class="pill">The Operating System for Nature</p>
  <h1 class="display">Built for <span>nature<i class="leaf"></i></span></h1>
  <p class="lead">AI-powered technology to protect, restore and manage ecosystems at scale. Grounded in science. Proven in the field.</p>
  <div class="ctas">${btn('Book a demo', URL.demo)}${link('Explore NabatOS', '#platform')}</div>
  ${frame(video('home-hero', 'home-hero.webp', 'NabatOS: monitored areas and their health on a live map', true))}
</section>
<section class="s stats"><div class="g4">
  <div><b>10M+</b><p><strong>mangrove seeds dispersed</strong> by drone for a government agency</p></div>
  <div><b>16</b><p><strong>habitat types</strong> and <strong>54 sub-types</strong> classified, emirate-wide</p></div>
  <div><b>95%+</b><p><strong>canopy height accuracy</strong><br>in a large-scale forest survey</p></div>
  <div><b>90%+</b><p><strong>AI monitoring accuracy</strong> in a government mangrove programme</p></div>
</div></section>
${sect('dark manifesto', `<div class="mrow"><div><h2>The greatest build<br>of this century<br><em>will be nature</em>,<br>not data centres<i class="dot">.</i></h2>
<p class="lead">Nature is critical infrastructure. It needs to be understood, protected, restored and managed with the same precision, investment and accountability as the infrastructure we build.</p></div>${video('manifesto', 'manifesto-film.webp', 'Nabat brand film: mangrove seedlings taking root')}</div>
<div class="figs">
  <div><b>$30:$1</b><p>Finance that harms nature, against finance for nature-based solutions</p></div>
  <div><b>7M ha</b><p>of mangroves at risk of collapse by 2050, half of all mangroves</p></div>
  <div><b>1B ha</b><p>of drylands degraded, 10–20% of the world’s drylands</p></div>
</div>
<p class="src">Source: UNEP, State of Finance for Nature 2026 (2023 data)</p>`)}
${sect('platform', `<div class="split"><div class="col32">
  <p class="eyebrow">NabatOS</p>
  <h2>The operating system for nature<i class="dot">.</i></h2>
  <div class="lead"><p>One platform to understand ecosystems, guide decisions and measure environmental outcomes.</p><p>Powered by ecology-specialised AI models and geospatial intelligence, NabatOS brings together satellite imagery, drone data and field evidence to support the management of natural and managed ecosystems.</p></div>
  <div class="ctas pt12">${btn('Book a demo', URL.demo)}${link('Sign in to NabatOS', URL.signin)}</div>
</div>
<ol class="steps">
  <li><small>01</small><h3 class="t18">Observe</h3><p>See every area, from satellite to field survey. Map, source and manage geospatial data through Map, Data Catalog, Imagery Tasking and Data Upload.</p></li>
  <li><small>02</small><h3 class="t18">Understand</h3><p>Turn imagery into maps, counts and indicators. Run specialist AI models, analyse areas and detect environmental change.</p></li>
  <li><small>03</small><h3 class="t18">Act</h3><p>Go from a finding to a fix. Manage alerts, cases, operational workflows and field activities.</p></li>
  <li><small>04</small><h3 class="t18">Report</h3><p>Show results, with the source behind them. Track performance through dashboards, build reports and trace results back to their sources and methods.</p></li>
  <li class="full"><small>+</small><h3 class="t18">Foundation</h3><p>Shared by every product. Alma, Workspace, Connect and Security underpin the entire NabatOS platform.</p></li>
</ol></div>`, 'platform')}
${sect('pale', `<div class="col24"><h2>Five products<i class="dot">.</i> One platform<i class="dot">.</i></h2><p class="lead w828">Purpose-built for governments, restoration developers, investors, forest managers, municipalities and environmental consultancies working across coastal and dryland environments, including managed landscapes.</p></div>
<div class="g3 cards">${products.map((p) => `<a class="pcard" href="${R}products/${p.id}/"><span class="im">${video(`card-${p.id}`, `card-${p.id}.webp`, `${p.name} map layer in NabatOS`)}${{
  protect: `<span class="legend ndvi"><span><b>Vegetation density</b>${[['#44206b', '0 or less'], ['#3d5a8c', '0.20'], ['#3d8590', '0.40'], ['#609c7a', '0.60'], ['#9ad45a', '0.80']].map(([c, l]) => `<i style="--c:${c}">${l}</i>`).join('')}</span></span>`,
  restore: ramp().replace(/<(\/?)(div|p)\b/g, '<$1span'),
  comply: `<span class="legend cls"><span>${[['#2b4fa3', '100', 'Subtidal benthic habitats'], ['#306441', '200', 'Mangroves'], ['#a6c46a', '300', 'Salt marsh'], ['#93b3a9', '400', 'Intertidal flats'], ['#f6f7f1', '500', 'Sabkha']].map(([c, n, l]) => `<i style="--c:${c}"><u>${n}</u>${l}</i>`).join('')}</span></span>`,
}[p.id] || ''}</span><span class="tx"><span class="nm">${tile(p.id)}<b class="h4">${p.name}</b></span><small>${p.aud}</small><span class="t18">${p.card}</span><span class="link">Learn more <span aria-hidden="true">→</span></span></span></a>`).join('')}
<div class="pcard allfive">${video('card-platform', 'card-platform.webp', '')}<div><i class="leaf16"></i><h3>All five<br>powered by NabatOS.</h3><p>Choose the products and modules that support your organisation’s needs.</p></div>${btn('Book a demo', URL.demo)}</div></div>`, 'products')}
${sect('', `<h2>The intelligence behind NabatOS<i class="dot">.</i></h2>
<div class="col24"><div class="ether"><div class="im reel">${['map', 'idea', 'work'].map((n, i) => `<video muted playsinline preload="none" ${i ? 'aria-hidden="true"' : `poster="${img('card-platform.webp')}" aria-label="NabatOS map zooming from country level down to individual trees and animals"`} data-clip="${R}assets/video/ai-${n}.mp4"></video>`).join('')}</div><div class="col24">
  <h3 class="green32">Advanced geospatial AI, grounded in ecological science.</h3>
  <p class="lead">Built on Alma, our AI agent, and specialist AI models validated against field data. NabatOS brings geospatial intelligence and environmental science together in one platform.</p>
  <dl class="facts"><div><dt>Millions of hectares</dt><dd>scalable coverage</dd></div><div><dt>Petabytes</dt><dd>of training data</dd></div><div><dt>Millimetre-level</dt><dd>data resolution</dd></div><div><dt>Field-validated</dt><dd>by in-house ecologists</dd></div></dl>
</div></div>
<div class="caps"><p>AI model capabilities</p>${bullets(['Site suitability scoring', 'Image and video segmentation', 'Biomass estimation', 'Habitat health assessment', 'Seed and sapling detection', 'Land cover classification', 'Habitat classification', 'Land erosion detection', 'Canopy height estimation', 'Change detection', 'Flora and fauna identification', 'Carbon sequestration estimation'])}</div></div>`)}
${sect('mint gap80', `<div class="col32"><h2 class="big">From intelligence to action<i class="dot">.</i></h2><p class="lead20">Our specialist teams complement NabatOS with services that support the protection, restoration and management of nature at scale.</p></div>
<div class="svc-row">${serviceList(true)}${pic('services-home.webp', 'Nabat field team walking through a restoration site', 'ph')}</div>${btn('Explore our services', `${R}services/`, 'mid')}`)}
${sect('pale', `<h2>Proven in the field<i class="dot">.</i></h2>
<div class="g3">${cases.map((c) => `<article class="case"><div class="im ${c.id}">${pic(`case-${c.id}.webp`, '')}<div class="strip">${tile(c.id)}<span><small>Product</small>${c.id[0].toUpperCase() + c.id.slice(1)}</span><span>${c.who}</span></div><h3>${c.title}</h3></div>
<div class="story"><div><h4>The challenge</h4><p>${c.challenge}</p></div><div><h4>Our approach</h4><p>${c.approach}</p></div></div>
<div class="res"><h4>Results</h4>${c.results.map((r) => `<div class="row">${r.map(([b, l]) => `<div><b>${b}</b><span>${l}</span></div>`).join('')}</div>`).join('')}</div></article>`).join('')}</div>`, 'case-studies')}
${insightsStrip()}
<section class="s partners"><h2>Our partners<i class="dot">.</i></h2><div class="mq"><div>${[0, 1].map((k) => [['ead.webp', 'Environment Agency – Abu Dhabi'], ['tii.webp', 'Technology Innovation Institute'], ['ntc.svg', 'Nature Tech Collective'], ['aspire.webp', 'ASPIRE'], ['atrc.webp', 'Advanced Technology Research Council'], ['uplink.svg', 'UpLink'], ['ventureone.webp', 'VentureOne']].map(([f, a]) => `<img src="${img('partners/' + f)}" alt="${k ? '' : a}" height="98">`).join('')).join('')}</div></div></section>
<section class="s end"><h2 class="big">Let’s put nature intelligence to work<i class="dot">.</i></h2><div class="ctas">${btn('Book a demo', URL.demo)}${link('Start planning for free', URL.signup)}</div></section>`);

/* ---------- products ---------- */
const iconChip = (name, cls, key = name) => `<li class="${cls}"><img src="${img(`icons/m_${slug(key)}.svg`)}" width="28" height="28" alt="">${t(name)}</li>`;
const protectProblem = () => sect('problem', `<div class="col32"><h2>Screen everything<i class="dot">.</i><br>Confirm what matters<i class="dot">.</i> Prove it<i class="dot">.</i></h2><p class="lead w955">Identify suspected environmental violations using AI-powered change detection, direct field inspections<br class="d"> and manage evidence from detection to closure.</p></div>
<ul class="chips">${['Grazing', 'Quarrying', 'Dumping', 'Oil-spill', 'Camps & fires', 'Wood-cutting', 'Off-road driving', 'Encroachment'].map((v) => iconChip(v, v === 'Oil-spill' ? 'vio flat' : 'vio')).join('')}</ul>
${rules([['Limited patrol coverage', 'Fixed patrol routes leave vast areas unmonitored.'], ['Periodic surveys', 'Violations in remote areas are detected late, or not at all.'], ['Evidence that falls short', 'Evidence collected is often insufficient to support enforcement action.'], ['More imagery, not more insight', 'Drones and cameras generate more imagery than teams can effectively review.']])}
<div class="g5 gap12 outs">${[['≥90%', 'Detections you can trust', 'Precision per category on human review; <strong>≥85% recall</strong> against ground truth.'], ['≤24 h', 'Timely alerts', 'Detection to alert from satellite; <strong>same day for drone surveys.</strong>'], ['100%', 'Every hectare covered', 'Of the protected area screened each month at 3 m.'], ['Full', 'Evidence that holds', 'Every confirmed violation is supported by a <strong>comprehensive evidence package.</strong>'], ['Fewer', 'Violations over time', 'Tracked per category, with vegetation cover <strong>trends per region.</strong>']].map(([b, h, p]) => `<div><b>${b}</b><h3 class="t18">${h}</h3><p>${p}</p></div>`).join('')}</div>`);
const restoreGet = () => sect('wyg', `<div class="col12"><h2 class="h56">What you get<i class="dot">.</i></h2><p class="lead22">See exactly where restoration will work, and where it won’t.</p></div>
<div class="g2">${[['66', 'Full-GCC coastline coverage', 'Score every point across your entire coastline, rather than a sample of it.'], ['74', 'Scored result from 0% to 100%', 'Rank sites against each other with a 0–100% score, not a pass/fail cutoff — 100% marks the strongest restoration potential.'], ['82', 'A clear starting point for fieldwork', 'Know exactly where to focus before any drones or field teams are deployed.'], ['90', 'Research-backed AI model', '20+ environmental predictors behind every score, built to hold up under scrutiny.']].map(([i, h, p]) => `<div class="sand"><img src="${img(`icons/wyg_${i}.svg`)}" width="60" height="60" alt=""><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
<blockquote>“Nabat’s research-backed 3-stage site selection methodology is what’s been missing to scale up mangrove restoration.”<br>Nada El Shanawany · Senior Ecology Manager</blockquote>${btn('Start for free', URL.signup)}`);

for (const p of products) {
  page(`products/${p.id}`, `Nabat ${p.name} | ${p.h1.replace(/<[^>]+>|~/g, '').trim()}`, p.why, 'products', () => `
<section class="s hero pale">
  <div class="col32"><h1>${t(p.h1)}</h1><ul class="g3 hb">${p.bullets.map((b) => `<li>${t(b)}</li>`).join('')}</ul></div>
  ${frame(video(`hero-${p.id}`, `hero-${p.id}.webp`, `Nabat ${p.name} in NabatOS`, true), `<div class="float">${btn('Book a demo', URL.demo)}${link('Product sheet', `mailto:contact@nabat.ai?subject=Nabat%20${p.name}%20product%20sheet`, download)}</div>`)}
</section>
${sect('mint', `<div class="col32"><h2>Why Nabat ${p.name}<i class="dot">.</i></h2><p class="lead w820">${p.why}</p></div>
<div class="g3 gap12">${p.personas.map(([h, c, w]) => `<article class="why"><div><h3 class="t18">${h}</h3><hr><h4>CHALLENGE</h4><p>${c}</p></div><div class="with"><h4>WITH ${p.name.toUpperCase()}</h4><p>${w}</p></div></article>`).join('')}</div>`)}
${p.id === 'protect' ? protectProblem() : ''}
${sect(p.id === 'protect' ? 'pt0' : '', `<h2>Nabat ${p.name} modules<i class="dot">.</i></h2><ul class="chips">${p.modules.map(([n, , alt]) => iconChip(alt || n, 'mod')).join('')}</ul>`)}
${sect('mint', `<div class="col32"><h2 class="w820">${t(p.story[0])}</h2><p class="lead" style="max-width:${p.storyWidth || 900}px">${p.story[1]}</p></div><div class="g3 gap12">${p.story[2].map(([b, l]) => `<div class="out"><b>${b}</b><p class="t18">${l}</p></div>`).join('')}</div>`)}
<section class="s hero action pale"><h2>See Nabat ${p.name} in action<i class="dot">.</i></h2>${frame(video(`action-${p.id}`, `action-${p.id}.webp`, `Nabat ${p.name} in NabatOS`) + (existsSync(`${OUT}/assets/video/action-${p.id}.mp4`) ? '' : '<p class="soon"><span>Video will be here</span></p>'))}</section>
${p.id === 'restore' ? restoreGet() : ''}
${sect('pale', `<h2>${t(p.modulesTitle)}</h2><ol class="mods">${p.modules.map(([h, d], i) => `<li style="--span:${p.spans[i]}"><b>0${i + 1}</b><h3 class="t18">${t(h)}</h3><p>${d}</p></li>`).join('')}</ol>${btn(p.btn, URL.demo, 'mid')}`)}
${insightsStrip()}
${closing(p.cta, btn('Book a demo', URL.demo), link('Contact us', URL.contact))}`);
}

/* ---------- restoration planner ---------- */
page('products/restoration-planner', 'Mangrove Restoration Planner | Nabat', 'Identify where mangrove restoration has the greatest potential for success before committing resources to fieldwork.', 'products', () => `
<section class="s pale planner"><div class="col32"><h1>Mangrove Restoration Planner<i class="dot">.</i></h1><p class="lead">Identify where mangrove restoration has the greatest potential for success before committing resources to fieldwork.</p>${bullets(['Assess restoration suitability', 'Identify and prioritise potential restoration sites', 'Free access through NabatOS'])}<div class="ctas pt8">${btn('Start planning for free', URL.signup)}${link('See how it works', '#steps')}</div></div>
<div class="mask"><div class="im">${video('planner-hero', 'planner-hero.webp', 'Coastline scored for mangrove restoration suitability', true)}<img class="over" src="${img('planner-hero.webp')}" alt=""></div>${ramp('r20')}</div></section>
${sect('', `<h2>Identify where restoration has<br class="d"> the greatest potential for success<i class="dot">.</i></h2>${rules([['Full-GCC coastline coverage', 'Score every point across your entire coastline, not a sample of it.'], ['Scored from 0% to 100%', 'Rank sites against each other with a score, not a pass/fail cutoff.'], ['A clear starting point for fieldwork', 'Know where to focus before any drones or field teams go out.'], ['Research-backed AI model', '20+ environmental predictors behind every score, built to hold up under scrutiny.']])}`)}
${sect('mint', `<div class="head"><h2>Assess your coastline<br><em>in minutes</em><i class="dot">.</i></h2>${btn('Get free access', URL.signup)}</div>
<ol class="g3 st">${[['Request access', '~2 min', 'Share your details and get access to Restoration Planner on NabatOS.'], ['Select your area', '~3 min', 'Draw your coastal area of interest on the map and let NabatOS assess it.'], ['Explore your score', '~5 min', 'See your suitability score and the factors behind it, so you know where to focus.']].map(([h, m, p], i) => `<li><p><b>0${i + 1}</b><small>${m}</small></p><h3 class="t18">${h}</h3><p>${p}</p></li>`).join('')}</ol>`, 'steps')}
${sect('pale', `<h2>Start free with Stage 1.<br>Go to site with Stages 2 and 3<i class="dot">.</i></h2>
<div class="g3 stages">${[['Stage 1', 'Free', 'Regional suitability assessment', 'The whole region is screened from satellite data and each point scored from 0% to 100%, using 5–10 years of imagery, scientific datasets and an AI model with 23 predictors.', ['20+ environmental factors', '0–100% scoring, not pass/fail', '10 × 10 m resolution across the full area']], ['Stage 2', 'By enquiry', 'High-resolution site assessment', '30 × 30 cm satellite imagery, land cover and habitat classification, and tidal and wave exposure analysis find planting, seeding, reference and donor sites.', ['RGB and multispectral orthomosaics', 'Land cover and habitat maps', 'Full site analysis report']], ['Stage 3', 'By enquiry', 'Final site selection and field validation', 'Ultra-high-resolution drone and field surveys confirm soil, water and environmental conditions. Our in-house ecologists review all outputs.', ['Ecology-validated seeding and planting polygons', 'Final management and monitoring report']]].map(([s, tag, h, p, b], i) => `<article${i ? '' : ' class="dk"'}><div><p class="lb"><span>${s}</span><span class="tag">${tag}</span></p><h3 class="h4">${h}</h3><p>${p}</p>${bullets(b)}</div>${i ? link('Enquire about the full product', URL.contact) : btn('Get free access', URL.signup)}</article>`).join('')}</div>`)}
${sect('dark quote', `<i class="leaf16"></i><h2>“Nabat’s research-backed 3-stage site selection methodology is what’s been missing to scale up mangrove restoration.”</h2><p>Nada El Shanawany · Senior Ecology Manager</p>`)}
${sect('faq', `<h2 class="big">FAQ</h2><div class="acc">${faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary>${a ? `<p>${a}</p>` : `<p>Ask us at <a href="mailto:contact@nabat.ai">contact@nabat.ai</a>.</p>`}</details>`).join('')}</div>`)}
${closing('Turn restoration potential into a validated restoration plan~', btn('Start planning for free', URL.signup), link('Contact us', URL.contact), 'mint pb161')}`);

/* ---------- services ---------- */
const stages = [['Assess', 'Suitability map'], ['Plan', 'Restoration plan'], ['Deliver', 'Seeds in ground'], ['Monitor', 'Survival data'], ['Verify', 'Verified outcomes']];
const caps = [['NabatOS', 'Data, AI and platform', '#246c5f', '11011'], ['Ecological science', 'Methods and expert review', '#63d487', '11001'], ['Operational expertise', 'Teams, drones and logistics', '#cef657', '00110']];
page('services', 'Nabat Services | Ecologists, engineers and field teams', 'Our technology is only part of the equation. Our ecologists, engineers and field teams bring NabatOS into the real world.', 'services', () => `
<section class="s mint gap80"><div class="col32"><h1>Nabat Services<i class="dot">.</i></h1><p class="lead20 w793">Our technology is only part of the equation. Our ecologists, engineers and field teams bring NabatOS into the real world.</p></div><div class="svc-row pg">${serviceList()}${pic('services.webp', 'Nabat field team walking through a restoration site', 'ph', true)}</div></section>
${sect('', `<h2>Different ecosystems<i class="dot">.</i> One ambition<i class="dot">.</i></h2><div class="g2">${[['coastal', 'Coastal ecosystems', 'AI-powered mapping, assessment, restoration planning, and monitoring for coastal and mangrove ecosystems, supporting data-driven restoration decisions.'], ['dryland', 'Dryland ecosystems', 'Use geospatial intelligence and ecological data to understand, assess, and restore degraded arid and dryland ecosystems at scale.']].map(([f, h, p]) => `<article class="eco">${pic(`eco-${f}.webp`, h)}<h3>${h}</h3><p class="lead">${p}</p></article>`).join('')}</div>`)}
${sect('pale', `<div class="two"><h2>Restoration at industrial scale<i class="dot">.</i></h2><p class="lead">From ecological assessment and restoration planning to field delivery, monitoring and verification, we combine NabatOS, ecological science and operational expertise to deliver end-to-end nature restoration programmes</p></div>
<div class="diag" tabindex="0" role="region" aria-label="Programme stages and who leads them"><table><thead><tr><td><span class="k">Stage</span><span class="k o">Output</span></td>${stages.map(([s, o], i) => `<th scope="col"><small>0${i + 1}</small>${s}<span>${o}</span></th>`).join('')}</tr></thead><tbody><tr class="loop"><td><span class="k">Capability</span></td><td colspan="5"><img class="lp" src="${img('icons/loop.svg')}" alt=""><img class="lh" src="${img('icons/loop-head.svg')}" alt=""><span>Field data refines the plan</span></td></tr>
${caps.map(([n, d, c, l]) => `<tr style="--c:${c}"><th scope="row"><b>${n}</b>${d}</th>${[...l].map((x) => `<td class="${x === '1' ? 'on' : ''}">${x === '1' ? 'Leads' : 'Supports'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)}
${sect('', `<div class="two"><h2>Precision engineering meets ecological science<i class="dot">.</i></h2><p class="lead">Our proprietary seeding hardware is purpose-built for coastal and dryland environments, bringing precision, speed and ecological intelligence to restoration in the field.</p></div>
<div class="g3">${[['arid', 'Mangrove drone seeding mechanism'], ['mangrove', 'Arid drone seeding mechanism'], ['agv', 'Ground robot (AGV) for arid seeding']].map(([f, h]) => `<article class="hw"><div class="${f}">${drawing(f, hw[f])}</div><h3>${h}</h3></article>`).join('')}</div>`)}
${sect('dark use', `<div class="col24"><p class="kick">USE CASE</p><h2>Scale isn’t an ambition<i class="dot">.</i><br>It’s a capability<i class="dot">.</i></h2><div class="lead w956"><p><strong>Technology-led mangrove restoration and monitoring.</strong></p><p>Combining ecological science, AI and autonomous drones to identify suitable restoration sites, deliver precision seeding and monitor mangrove establishment and survival over time.</p></div></div>
<div class="wide">${video('services-drone', 'services-drone.webp', 'Drone dispersing mangrove seeds over a coastal site')}</div><div class="g3 nums"><div><b>10M+</b><p>mangrove seeds dispersed by drone</p></div><div><b>45%</b><p>establishment rate</p></div><div><b>90%+</b><p>AI monitoring accuracy</p></div></div>`)}
<section class="s mint ready"><div><h2 class="big">Ready to design your program?</h2>${btn('Book a demo', URL.demo)}</div><div class="nmark" aria-hidden="true"><i></i><img src="${img('n-mark.svg')}" alt=""></div></section>`);

/* ---------- about ---------- */
page('about', 'About Nabat | A global nature-tech company', 'A global nature-tech company bringing together AI, ecological science and engineering.', 'about', () => `
<section class="s about"><h1>A global <em>nature-tech company</em> bringing together AI, ecological science and engineering<i class="dot">.</i></h1><ul class="g3 hb"><li>Mission-led</li><li>Science-driven</li><li>Building for long-term impact</li></ul>${play('about-film.webp', 'Mangrove roots in shallow water')}</section>
${sect('pt0', `<div class="head"><h2>The <em>people</em> behind Nabat<i class="dot">.</i></h2>${link('Join us', `${R}careers/`)}</div><ul class="g4 team">${team.map(([f, n, r]) => `<li>${pic(`team-${f}.webp`, n)}<b class="t18">${n}</b><span>${r}</span></li>`).join('')}</ul>`, 'team')}
${sect('pale', `<h2>How we work<i class="dot">.</i></h2>${rules(principles)}`)}
${sect('dark org', `<div class="two"><h2>Backed by<br>Abu Dhabi’s<br><em>Advanced Technology Research Council</em><i class="dot">.</i></h2><div class="lead"><p>Launched in December 2024, Nabat combines geospatial AI, autonomous robotics and environmental science to protect, restore and manage ecosystems at scale.</p><p>Nabat is a venture of VentureOne, the venture-building and commercialisation arm of Abu Dhabi’s Advanced Technology Research Council (ATRC).</p><p><strong>Born in the UAE. Built for global impact.</strong></p></div></div>
<div class="ents"><div><small>Advanced Technology Research Council</small><h3>ATRC</h3><p>Sets Abu Dhabi’s advanced technology R&amp;D priorities.</p></div><i>→</i><div><small>Venture building and commercialisation</small><h3>VentureOne</h3><p>Turns research into companies. Nabat is one of its deep-tech ventures.</p></div><i>→</i><div><small>Nature tech</small><h3>Nabat.</h3><p>AI, robotics and geospatial technology to protect, restore and manage ecosystems at scale.</p></div></div>`)}
${filmCta('Want to build technology to serve nature?', 'Join a multidisciplinary team building technology to protect<br class="d"> and restore nature at scale.', btn('Explore careers', `${R}careers/`))}`);

/* ---------- careers ---------- */
page('careers', 'Careers at Nabat', 'We’re building the operating system for nature, bringing together science, AI and robotics to protect, restore and manage ecosystems at scale.', 'about', () => `
<section class="s pale careers"><div class="col32"><h1>Careers<br>at Nabat<i class="dot">.</i></h1><p class="lead">We’re building the operating system for nature, bringing together science, AI and robotics to protect, restore and manage ecosystems at scale. We’re looking for curious, driven people who want to solve real-world challenges and make a measurable impact.</p><div class="ctas">${btn('See open roles', URL.careers)}${link('Meet the team', `${R}about/#team`)}</div></div>${pic('careers-hero.webp', 'The Nabat team', 'r4', true)}</section>
${sect('', `<h2>Different disciplines.<br>One shared mission<i class="dot">.</i></h2>${rules(principles)}`)}
${sect('dark manifesto filmrow', `<div class="col20"><h2>See nature restoration<br>in action</h2><p class="lead">Discover how Nabat brings science, AI and field expertise together to restore ecosystems, from planning to measurable outcomes.</p></div>${play('careers-film.webp', 'Mangrove roots in shallow water')}`)}
${sect('sage', `<div class="g3 gap16 depts">${[['Ecology', 'Field ecology, habitat science and monitoring design'], ['Flight Operations', 'Survey and seeding missions, fleet and safety'], ['AI and Geospatial', 'Artificial intelligence, machine learning and geospatial science.'], ['Strategy and Growth', 'Developing a comprehensive strategy for field ecology, habitat science, and monitoring design.'], ['Marketing', 'Exploring new opportunities through survey and seeding missions, while prioritizing fleet safety.'], ['Product and Engineering', 'NabatOS, field app and data platform']].map(([h, p]) => `<div><h3 class="h4">${h}</h3><p>${p}</p></div>`).join('')}</div>`)}
${filmCta('Explore our open roles~', 'Roles are listed as they open. All roles are based in Abu Dhabi unless otherwise stated.', btn('View open roles', URL.careers))}`);

/* ---------- insights ---------- */
const FIRST = 12;
page('insights', 'Insights | Ecosystem restoration research and field insights', 'Explore the latest research, perspectives, company news and insights from our work in the field.', 'insights', () => `
<section class="s pale ihero"><h1>Ecosystem restoration research and field insights<i class="dot">.</i></h1><p class="lead">Explore the latest research, perspectives, company news and insights from our work in the field.</p></section>
<section class="s list"><a class="feat" href="https://nabat.ai/insights/blog/using-data-and-ai-to-understand-nature" target="_blank" rel="noopener"><span class="im">${pic('insight-featured.webp', 'Nabat team member pouring mangrove seeds', '', true)}</span><span class="tx"><b class="h3">Using data and AI to understand nature</b><small>Remote Sensing · Geospatial AI · Technology &amp; Innovation</small><span class="link">Read more <span aria-hidden="true">→</span></span></span></a>
<div class="filters" role="group" aria-label="Filter insights">${[['All', ''], ['Blog', 'Blog'], ['Tech blog', 'Tech blog'], ['News', 'News'], ['Case studies', 'Case study'], ['Research', 'Research'], ['Videos', 'Video']].map(([l, v], i) => `<button data-f="${v}" aria-pressed="${!i}">${l}</button>`).join('')}<span aria-live="polite" id="count">${insights.length + 1} items</span></div>
<div class="g3 grid" data-first="${FIRST}"><a class="ins pale" data-type="Blog" data-featured hidden href="https://nabat.ai/insights/blog/using-data-and-ai-to-understand-nature" target="_blank" rel="noopener"><span class="im">${pic('insight-featured.webp', '')}</span><span class="meta"><em>Blog</em><span>30 Nov 2026</span></span><b>Using data and AI to understand nature</b><small>Remote Sensing · Geospatial AI · Technology &amp; Innovation</small></a>${insights.map((c, i) => {
  const inner = `<span class="im">${pic(`insights/${i}.webp`, '')}</span><span class="meta"><em>${c.type}</em><span>${c.date || ''}</span></span><b>${c.title}</b><small>${t(c.tags || '')}</small>`;
  return c.vimeo ? `<button class="ins pale" data-type="Video" data-vimeo="${c.vimeo}">${inner}</button>` : `<a class="ins pale" data-type="${c.type}" href="https://nabat.ai${c.href}" target="_blank" rel="noopener">${inner}</a>`;
}).join('')}</div><button class="btn mid" id="more">Load more</button></section>
<section class="s mint news"><div class="col16"><h2>Stay connected<br>with Nabat<i class="dot">.</i></h2><p class="lead">The latest research, technology, company news and insights from the field, straight to your inbox.</p></div>
<form id="news"><input type="email" name="email" required autocomplete="email" placeholder="name@organisation.com" aria-label="Email address"><button class="btn">Subscribe</button></form></section>`);

/* ---------- legal ---------- */
for (const [p, h, d] of [['terms', 'NabatOS Platform Terms and Conditions~', 'Terms and Conditions for the NabatOS platform.'], ['privacy', 'NabatOS Privacy Policy~', 'How Nabat uses and protects your personal data.'], ['cookies', 'NabatOS Cookies Policy~', 'How Nabat uses cookies on its website and app.']])
  page(p, `${h.slice(0, -1)} | Nabat`, d, '', () => `<section class="lhero pale"><h1>${t(h)}</h1><p class="lead">Last updated: October 2026</p></section><section class="lbody">${readFileSync(`src/legal/${p}.html`, 'utf8')}</section>`);

for (const { path, html } of pages) {
  mkdirSync(`${OUT}/${path}`, { recursive: true });
  writeFileSync(`${OUT}/${path}/index.html`.replace('//', '/'), html.replace('<!--pages-->', () => appPages(path)));
}
console.log('built', OUT);
