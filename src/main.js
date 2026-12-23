import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import 'lenis/dist/lenis.css';
import './style.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import '@fontsource-variable/noto-kufi-arabic/wght.css';
import { MAP } from './map-data.js';
import { lang, t, translatePage } from './i18n.js';

gsap.registerPlugin(ScrollTrigger);
translatePage();

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
// `?static` renders the page without motion (handy for screenshots and print).
const reduced =
  window.matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(location.search).has('static');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const desktop = window.matchMedia('(min-width: 1180px)'); // panels side by side
const pad2 = (n) => String(n).padStart(2, '0');

/* ───────────── smooth scroll ───────────── */

let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

const scrollToTarget = (target, opts = {}) => {
  if (lenis) lenis.scrollTo(target, { duration: 1.5, ...opts });
  else if (typeof target === 'number') window.scrollTo({ top: target });
  else target.scrollIntoView();
};

/* ───────────── nav ───────────── */

const nav = $('#nav');
const burger = $('#burger');
const menu = $('#menu');
const dock = $('#dock');
const contactSection = $('#contact');

// phones: shows once the hero is passed, steps aside at the contact section and while the menu is open
const updateDock = () => {
  const on =
    window.scrollY > window.innerHeight * 0.7 &&
    contactSection.getBoundingClientRect().top > window.innerHeight * 0.6 &&
    !menu.classList.contains('is-open');
  if (on === dock.classList.contains('is-on')) return;
  dock.classList.toggle('is-on', on);
  dock.inert = !on;
};

const setMenu = (open) => {
  menu.classList.toggle('is-open', open);
  menu.setAttribute('aria-hidden', String(!open));
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', t(open ? 'Fermer le menu' : 'Ouvrir le menu'));
  if (lenis) open ? lenis.stop() : lenis.start();
  document.documentElement.style.overflow = open ? 'hidden' : '';
  if (open) nav.classList.remove('is-hidden');
  updateDock();
};
burger.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
window.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  const target = id === '#top' ? 0 : $(id);
  if (target === null) return;
  e.preventDefault();
  setMenu(false);
  scrollToTarget(target);
  history.replaceState(null, '', id === '#top' ? location.pathname : id);
});

let lastY = window.scrollY;
const onScroll = () => {
  const y = window.scrollY;
  nav.classList.toggle('is-solid', y > 40);
  const goingDown = y > lastY + 4;
  const goingUp = y < lastY - 4;
  if (y > window.innerHeight * 0.9 && goingDown) nav.classList.add('is-hidden');
  else if (goingUp || y < window.innerHeight * 0.9) nav.classList.remove('is-hidden');
  if (goingDown || goingUp) lastY = y;
  updateDock();
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// sliding highlight: follows the hovered link, rests on the section in view
const links = $('.nav__links');
const navLinks = $$('a', links);
const movePill = (link) => {
  if (!link) return links.style.setProperty('--o', 0);
  links.style.setProperty('--x', `${link.offsetLeft}px`);
  links.style.setProperty('--w', `${link.offsetWidth}px`);
  links.style.setProperty('--o', 1);
};
const restPill = () => movePill(navLinks.find((a) => a.classList.contains('is-current')));
navLinks.forEach((link) => {
  link.addEventListener('pointerenter', () => movePill(link));
  link.addEventListener('focus', () => movePill(link));
  link.addEventListener('blur', restPill);
  const section = $(link.getAttribute('href'));
  if (!section) return;
  ScrollTrigger.create({
    trigger: section,
    start: 'top 45%',
    end: 'bottom 45%',
    onToggle: (self) => {
      link.classList.toggle('is-current', self.isActive);
      $(`.menu__links a[href="${link.getAttribute('href')}"]`)?.classList.toggle('is-current', self.isActive);
      if (!links.matches(':hover')) restPill();
    },
  });
});
links.addEventListener('pointerleave', restPill);
window.addEventListener('resize', restPill);

/* ───────────── references marquee ───────────── */

// four identical sets, shifted by one set per loop: seamless even on ultra-wide screens
$$('[data-marquee] .marquee__track').forEach((track) => {
  const originals = $$(':scope > li', track);
  for (let set = 0; set < 3; set++) {
    originals.forEach((li) => {
      const clone = li.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      $$('img', clone).forEach((img) => (img.alt = ''));
      track.appendChild(clone);
    });
  }
});

/* ───────────── headings: split into words ───────────── */

const splitWords = (root) => {
  root.setAttribute('aria-label', root.textContent.replace(/\s+/g, ' ').trim());
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(' '));
          const w = document.createElement('span');
          w.className = 'w';
          w.setAttribute('aria-hidden', 'true');
          const wi = document.createElement('span');
          wi.className = 'wi';
          wi.textContent = part;
          w.appendChild(wi);
          frag.appendChild(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    });
  };
  walk(root);
  return $$('.wi', root);
};

/* ───────────── map ───────────── */

const buildMap = () => {
  const host = $('#map');
  if (!host) return;
  const { w, h, d, cities, soonAt } = MAP;
  const hq = cities.find((c) => c.hq);

  const routes = cities
    .filter((c) => !c.hq && !c.soon)
    .map((c) => {
      const mx = (hq.x + c.x) / 2;
      const my = (hq.y + c.y) / 2;
      const dx = c.x - hq.x;
      const dy = c.y - hq.y;
      const bend = c.y > hq.y ? -0.12 : -0.16;
      const cx = (mx - dy * bend).toFixed(1);
      const cy = (my + dx * bend).toFixed(1);
      return `<path class="map-route" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" d="M${hq.x} ${hq.y}Q${cx} ${cy} ${c.x} ${c.y}"/>`;
    })
    .join('');

  const dots = cities
    .map((c) => {
      const east = c.side === 'e';
      const label = `<text x="${c.x + (east ? 10 : -10)}" y="${c.y + 3.6}" text-anchor="${east ? 'start' : 'end'}">${t(c.name)}</text>`;
      if (c.hq) {
        return `<g class="map-city map-city--hq"><circle class="map-pulse" cx="${c.x}" cy="${c.y}" r="6"/><circle class="map-pulse map-pulse--2" cx="${c.x}" cy="${c.y}" r="6"/><circle class="core" cx="${c.x}" cy="${c.y}" r="4.5"/>${label}</g>`;
      }
      if (c.soon) return `<g class="map-city map-city--soon"><circle cx="${c.x}" cy="${c.y}" r="3"/>${label}</g>`;
      return `<g class="map-city"><circle cx="${c.x}" cy="${c.y}" r="2.6"/>${label}</g>`;
    })
    .join('');

  host.innerHTML = `
    <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${t('Carte du Maroc : siège à Casablanca, ateliers mobiles dans 9 des 12 régions, provinces du Sud bientôt couvertes')}">
      <defs>
        <pattern id="map-dots" width="6.5" height="6.5" patternUnits="userSpaceOnUse">
          <circle cx="1.4" cy="1.4" r="0.95" fill="rgba(243,241,234,.3)"/>
        </pattern>
        <linearGradient id="map-wash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="rgba(216,184,88,.16)"/>
          <stop offset="1" stop-color="rgba(216,184,88,.03)"/>
        </linearGradient>
      </defs>
      <path d="${d}" fill="url(#map-wash)"/>
      <path d="${d}" fill="url(#map-dots)"/>
      <path class="map-outline" d="${d}"/>
      <g class="map-routes">${routes}</g>
      <g class="map-cities">${dots}</g>
      <g class="map-soon" transform="translate(${soonAt[0]} ${soonAt[1]})">
        <rect x="-50" y="-14" width="100" height="28" rx="14"/>
        <circle cx="-34" cy="0" r="3"/>
        <text x="-24" y="3.6">${t('Bientôt')}</text>
      </g>
    </svg>`;
};
buildMap();

/* ───────────── expertises: expanding panels ───────────── */

const panelsRoot = $('[data-panels]');
const panels = $$('.panel', panelsRoot);
const GROW = 4; // keep in sync with .panel.is-active { flex-grow }
let panelActive = Math.max(0, panels.findIndex((p) => p.classList.contains('is-active')));
let panelsTouched = false;
let panelsInView = false;
let hoverTimer = 0;

panels.forEach((p) => $$('.panel__inner > *', p).forEach((el, i) => el.style.setProperty('--i', i)));

const setPanel = (i) => {
  if (i === panelActive) return;
  panelActive = i;
  panels.forEach((p, k) => {
    p.classList.toggle('is-active', k === i);
    $('.panel__tab', p).setAttribute('aria-expanded', String(k === i));
  });
};

// the open panel's copy is laid out at its final width, so it never reflows mid-animation
const measurePanels = () => {
  const gap = parseFloat(getComputedStyle(panelsRoot).columnGap) || 0;
  const n = panels.length;
  const open = ((panelsRoot.clientWidth - gap * (n - 1)) * GROW) / (GROW + n - 1);
  panelsRoot.style.setProperty('--active-w', `${Math.round(open)}px`);
};
new ResizeObserver(measurePanels).observe(panelsRoot);
measurePanels();

panels.forEach((panel, i) => {
  const tab = $('.panel__tab', panel);
  tab.addEventListener('click', () => {
    panelsTouched = true;
    setPanel(i);
  });
  tab.addEventListener('focus', () => {
    panelsTouched = true;
    setPanel(i);
  });
  if (finePointer) {
    panel.addEventListener('pointerenter', () => {
      panelsTouched = true;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => desktop.matches && setPanel(i), 110);
    });
    panel.addEventListener('pointerleave', () => clearTimeout(hoverTimer));
  }
});

const xpCur = $('#xp-cur');
let xpIndex = 0;
let xpFrame = 0;
const cardLeft = (i) => panels[i].offsetLeft - (parseFloat(getComputedStyle(panelsRoot).paddingLeft) || 0);
const updateCards = () => {
  xpFrame = 0;
  if (desktop.matches) return;
  const x = panelsRoot.scrollLeft;
  let best = 0;
  let bestD = Infinity;
  panels.forEach((panel, i) => {
    const d = Math.abs(cardLeft(i) - x) / panel.offsetWidth;
    panel.style.setProperty('--d', Math.min(1, d).toFixed(3));
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  });
  if (best !== xpIndex) {
    xpIndex = best;
    xpCur.textContent = pad2(best + 1);
  }
};
const showCard = (i) => panelsRoot.scrollTo({ left: cardLeft(i), behavior: reduced ? 'auto' : 'smooth' });
panelsRoot.addEventListener('scroll', () => (xpFrame ||= requestAnimationFrame(updateCards)), { passive: true });
$('[data-xp-prev]').addEventListener('click', () => showCard(Math.max(0, xpIndex - 1)));
$('[data-xp-next]').addEventListener('click', () => showCard(Math.min(panels.length - 1, xpIndex + 1)));
desktop.addEventListener('change', () => {
  panels.forEach((panel) => panel.style.removeProperty('--d'));
  updateCards();
});
updateCards();

$$('[data-panel]').forEach((a) =>
  a.addEventListener('click', () => {
    const i = Number(a.dataset.panel);
    panelsTouched = true;
    setPanel(i);
    if (!desktop.matches) setTimeout(() => showCard(i), 900);
  }),
);

// plays by itself until the visitor takes over
new IntersectionObserver(([entry]) => (panelsInView = entry.isIntersecting), { threshold: 0.45 }).observe(panelsRoot);
if (!reduced) {
  setInterval(() => {
    if (panelsTouched || !panelsInView || !desktop.matches || document.hidden) return;
    setPanel((panelActive + 1) % panels.length);
  }, 5200);
}

/* ───────────── à propos: read more (phones) ───────────── */

const readmore = $('.readmore');
const aboutMore = $('#about-more');
readmore.addEventListener('click', () => {
  const open = readmore.getAttribute('aria-expanded') !== 'true';
  readmore.setAttribute('aria-expanded', String(open));
  aboutMore.classList.toggle('is-open', open);
  $('span', readmore).textContent = t(open ? 'Réduire' : 'Lire la suite');
  setTimeout(() => ScrollTrigger.refresh(), 850);
});

/* ───────────── valeur ajoutée: rows light up on touch screens ───────────── */

if (!finePointer) {
  const lit = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle('is-lit', e.isIntersecting)),
    { rootMargin: '-46% 0px -46% 0px' },
  );
  $$('.value').forEach((row) => lit.observe(row));
}

/* ───────────── sur le terrain: 3D photo deck ───────────── */

const mod = (a, m) => ((a % m) + m) % m;
const deck = $('[data-deck]');

if (deck) {
  const track = $('.deck__track', deck);
  const originals = $$(':scope > li', track);
  const count = originals.length;
  // a second set, so the arc is full on both sides and loops without a seam
  originals.forEach((li) => {
    const clone = li.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    $$('img', clone).forEach((img) => (img.alt = ''));
    track.appendChild(clone);
  });
  const tiles = $$(':scope > li', track);
  const n = tiles.length;
  const cur = $('#deck-cur');
  deck.classList.add('is-live');

  let step = 0;
  let pos = 0; // tile currently at the centre (fractional while moving)
  let target = 0;
  let shown = -1;
  let dragging = false;
  let moved = false;
  let startX = 0;
  let lastX = 0;
  let startPos = 0;
  let vel = 0;
  let deckInView = false;
  let deckHover = false;
  let lastAuto = performance.now();

  const render = () => {
    tiles.forEach((tile, i) => {
      const d = mod(i - pos + n / 2, n) - n / 2; // signed distance from the centre, in tiles
      const a = Math.abs(d);
      const x = Math.sign(d) * step * (a <= 1 ? 0.86 * a : 0.86 + (a - 1) * 0.68);
      const ry = -Math.tanh(d * 0.9) * 42;
      const z = -Math.min(a, 4) * 64;
      const sc = 1 - Math.min(a, 3) * 0.07;
      tile.style.transform = `translate3d(${x.toFixed(1)}px,0,${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      tile.style.zIndex = String(100 - Math.round(a * 10));
      tile.style.opacity = Math.max(0, Math.min(1, n / 2 - 0.6 - a)).toFixed(2);
      tile.style.filter = `brightness(${(1 - Math.min(a, 2.5) * 0.22).toFixed(3)})`;
      tile.style.setProperty('--f', Math.max(0, 1 - a).toFixed(3));
    });
    const idx = mod(Math.round(pos), count);
    if (idx !== shown) {
      shown = idx;
      cur.textContent = pad2(idx + 1);
    }
  };

  const measureDeck = () => {
    step = tiles[0].offsetWidth * 1.04;
    render();
  };
  new ResizeObserver(measureDeck).observe(deck);
  measureDeck();

  const go = (to) => {
    target = to;
    lastAuto = performance.now();
  };
  $('[data-deck-prev]').addEventListener('click', () => go(Math.round(target) - 1));
  $('[data-deck-next]').addEventListener('click', () => go(Math.round(target) + 1));
  tiles.forEach((tile, i) =>
    tile.addEventListener('click', () => {
      if (moved) return;
      go(Math.round(target + (mod(i - target + n / 2, n) - n / 2)));
    }),
  );

  // drag to spin
  deck.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    dragging = true;
    moved = false;
    startX = lastX = e.clientX;
    startPos = target = pos;
    vel = 0;
  });
  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6 && !moved) {
      moved = true;
      deck.classList.add('is-dragging');
    }
    vel = e.clientX - lastX;
    lastX = e.clientX;
    target = startPos - dx / (step * 0.86);
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    deck.classList.remove('is-dragging');
    go(Math.round(target - vel / 36));
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  new IntersectionObserver(([entry]) => (deckInView = entry.isIntersecting), { threshold: 0.35 }).observe(deck);
  if (finePointer) {
    deck.addEventListener('pointerenter', () => (deckHover = true));
    deck.addEventListener('pointerleave', () => (deckHover = false));
  }

  gsap.ticker.add(() => {
    const now = performance.now();
    // turns by one photo every few seconds, unless the visitor is busy with it
    if (!reduced && !dragging && !deckHover && deckInView && !document.hidden && now - lastAuto > 3400) go(Math.round(target) + 1);
    const diff = target - pos;
    if (Math.abs(diff) < 0.0004) return;
    pos = reduced || Math.abs(diff) < 0.0008 ? target : pos + diff * (dragging ? 0.34 : 0.075);
    render();
  });
}

/* ───────────── kinetic type band ───────────── */

if (!reduced) {
  $$('[data-ticker]').forEach((root) => {
    const track = root.firstElementChild;
    const originals = [...track.children];
    for (let set = 0; set < 3; set++) originals.forEach((el) => track.appendChild(el.cloneNode(true)));
    const firstClone = track.children[originals.length];
    let setW = 0;
    const measure = () => (setW = firstClone.offsetLeft - originals[0].offsetLeft);
    new ResizeObserver(measure).observe(track);
    measure();

    let x = 0;
    let speed = 70; // px per second
    let inView = false;
    new IntersectionObserver(([entry]) => (inView = entry.isIntersecting), { rootMargin: '120px' }).observe(root);

    gsap.ticker.add((_, dt) => {
      if (!inView || !setW) return;
      // drifts on its own, surges with the scroll and runs backwards when scrolling up
      const v = lenis ? lenis.velocity : 0;
      speed += (70 + v * 14 - speed) * 0.07;
      x -= speed * (Math.min(dt, 50) / 1000);
      x = ((x % setW) - setW) % setW;
      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    });
  });
}

/* ───────────── cursor-reactive surfaces ───────────── */

if (finePointer) {
  $$('[data-spot], .refs').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(0)}px`);
      el.style.setProperty('--my', `${(e.clientY - r.top).toFixed(0)}px`);
    });
  });

  if (!reduced) {
    $$('[data-magnetic]').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'power3.out' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.2);
        yTo((e.clientY - r.top - r.height / 2) * 0.32);
      });
      el.addEventListener('pointerleave', () => {
        xTo(0);
        yTo(0);
      });
    });
  }
}

/* ───────────── form → sales inbox ───────────── */
// Requests are delivered straight to the sales inbox through Web3Forms. Its access key (free, from
// web3forms.com, public by design) is read from VITE_WEB3FORMS_KEY at build time. Without a key the
// form falls back to opening the visitor's mail app with the request pre-filled.

const SALES = 'sales@mobis-energy.ma';
const FORM_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
const form = $('#form');
const note = $('#form-note');
const submit = $('button[type="submit"]', form);
const done = $('.form__done', form);
const setNote = (text, tone) => {
  note.textContent = text;
  note.className = tone ? `form__note is-${tone}` : 'form__note';
};
const setLabel = (btn, text) => {
  const label = $('.btn__label', btn);
  label.dataset.text = text;
  label.firstElementChild.textContent = text;
};
const setSent = (sent) => {
  form.classList.toggle('is-sent', sent);
  [...form.children].forEach((el) => el !== done && (el.inert = sent));
  done.inert = !sent;
};
setSent(false);
if (!FORM_KEY) setNote(t('Votre messagerie s’ouvrira avec la demande pré-remplie.'));

const showDone = (name) => {
  $('[data-done-name]', form).textContent = name ? `${lang === 'ar' ? '، ' : ', '}${name.split(/\s+/)[0]}` : '';
  form.reset();
  setNote('');
  setSent(true);
  $('.form__done-title', form).focus({ preventScroll: true });
};
$('[data-form-again]', form).addEventListener('click', () => {
  setSent(false);
  $('input[name="nom"]', form).focus({ preventScroll: true });
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (form.classList.contains('is-sending')) return;
  const data = new FormData(form);
  let ok = true;
  $$('[required], input[type="email"]', form).forEach((input) => {
    const value = String(data.get(input.name) || '').trim();
    const bad = (input.required && !value) || !input.validity.valid;
    input.closest('.field-i').classList.toggle('is-invalid', bad);
    if (bad && ok) input.focus();
    if (bad) ok = false;
  });
  if (!ok) {
    setNote(t('Merci de renseigner les champs marqués d’un astérisque (et un e-mail valide).'), 'error');
    return;
  }

  const nom = String(data.get('nom')).trim();
  const societe = String(data.get('societe') || '').trim();
  const tel = String(data.get('tel')).trim();
  const email = String(data.get('email') || '').trim();
  const besoin = data.get('besoin');
  const message = String(data.get('message')).trim();
  const subject = `Demande site web — ${besoin} — ${nom}${societe ? ` (${societe})` : ''}`;

  // only bots tick the hidden box: pretend it went through
  if (data.get('botcheck')) return showDone(nom);

  if (!FORM_KEY) {
    const body = [`Nom : ${nom}`, `Société : ${societe || '—'}`, `Téléphone : ${tel}`, `E-mail : ${email || '—'}`, `Besoin : ${besoin}`, '', message].join('\n');
    window.location.href = `mailto:${SALES}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setNote(t('Votre messagerie s’ouvre : il ne reste qu’à envoyer. Sinon, appelez-nous au +212 6 61 99 95 41.'), 'ok');
    return;
  }

  form.classList.add('is-sending');
  form.setAttribute('aria-busy', 'true');
  submit.disabled = true;
  setLabel(submit, t('Envoi en cours…'));
  setNote('');
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: FORM_KEY,
        subject,
        from_name: 'Site MOBIS ENERGY',
        ...(email && { replyto: email }),
        Nom: nom,
        Société: societe || '—',
        Téléphone: tel,
        'E-mail': email || '—',
        Besoin: besoin,
        Message: message,
      }),
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || !out.success) throw new Error(out.message || `HTTP ${res.status}`);
    showDone(nom);
  } catch (err) {
    console.error('Envoi du formulaire :', err);
    note.className = 'form__note is-error';
    note.innerHTML = `${t('L’envoi n’a pas abouti. Réessayez, ou écrivez-nous à')} <a href="mailto:${SALES}" dir="ltr">${SALES}</a>.`;
  } finally {
    form.classList.remove('is-sending');
    form.removeAttribute('aria-busy');
    submit.disabled = false;
    setLabel(submit, t('Envoyer la demande'));
  }
});
form.addEventListener('input', (e) => e.target.closest('.field-i')?.classList.remove('is-invalid'));

$('#year').textContent = new Date().getFullYear();

// local time at the head office
const clock = $('#clock');
const clockFmt = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-MA' : lang === 'en' ? 'en-GB' : 'fr-FR', { timeZone: 'Africa/Casablanca', hour: '2-digit', minute: '2-digit' });
const tick = () => (clock.textContent = clockFmt.format(new Date()));
tick();
setInterval(tick, 20000);

/* ───────────── language picker ───────────── */

const langMenu = $('[data-lang-menu]');
const langBtn = $('.lang__btn', langMenu);
$('[data-lang-code]', langMenu).textContent = { fr: 'FR', en: 'EN', ar: 'ع' }[lang];
const setLangMenu = (open) => {
  langMenu.classList.toggle('is-open', open);
  langBtn.setAttribute('aria-expanded', String(open));
};
langBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  setLangMenu(!langMenu.classList.contains('is-open'));
});
document.addEventListener('click', (e) => !langMenu.contains(e.target) && setLangMenu(false));
window.addEventListener('keydown', (e) => e.key === 'Escape' && setLangMenu(false));

/* ───────────── motion ───────────── */

if (reduced) {
  document.documentElement.classList.remove('js');
  $$('.map-route').forEach((p) => p.setAttribute('stroke-dashoffset', 0));
} else {
  const splits = $$('[data-split]').map((el) => ({ el, words: splitWords(el) }));
  splits.forEach(({ words }) => gsap.set(words, { yPercent: 112, y: 0 }));

  // hero entrance
  const heroSplit = splits.find((s) => s.el.closest('.hero'));
  const intro = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 });
  intro
    .fromTo('.hero__bg img', { scale: 1.14, opacity: 0 }, { scale: 1, opacity: 1, duration: 2.4, ease: 'power3.out' }, 0)
    .fromTo('.nav', { yPercent: -130 }, { yPercent: 0, duration: 1.3, clearProps: 'transform' }, 0.2)
    .to(heroSplit.words, { yPercent: 0, duration: 1.25, stagger: 0.045 }, 0.35)
    .to('[data-hero]', { opacity: 1, y: 0, duration: 1.2, stagger: 0.09 }, 0.75)
    .add(restPill, 1.4);

  gsap.to('.hero__bg img', {
    yPercent: 9,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to('.hero__inner', {
    yPercent: -6,
    opacity: 0.25,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: '35% top', end: 'bottom top', scrub: true },
  });

  // section headings
  splits
    .filter((s) => s !== heroSplit)
    .forEach(({ el, words }) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 86%',
        once: true,
        onEnter: () => gsap.to(words, { yPercent: 0, duration: 1.15, stagger: 0.04, ease: 'expo.out' }),
      });
    });

  // generic reveals (the panels get their own entrance below)
  ScrollTrigger.batch(
    $$('[data-reveal]').filter((el) => el !== panelsRoot),
    {
      start: 'top 90%',
      once: true,
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, ease: 'expo.out' }),
    },
  );

  // phones: the grouped glass panels rise first, then their rows follow
  if (window.matchMedia('(max-width: 620px)').matches) {
    $$('.m-group').forEach((group) => {
      gsap.set(group, { opacity: 0, y: 40, scale: 0.97 });
      ScrollTrigger.create({
        trigger: group,
        start: 'top 94%',
        once: true,
        onEnter: () => gsap.to(group, { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'expo.out', clearProps: 'transform,opacity' }),
      });
    });
  }

  // panels rise one after the other
  gsap.set(panelsRoot, { opacity: 1, y: 0 });
  gsap.set(panels, { opacity: 0, y: 70 });
  ScrollTrigger.create({
    trigger: panelsRoot,
    start: 'top 84%',
    once: true,
    onEnter: () => gsap.to(panels, { opacity: 1, y: 0, duration: 1.3, stagger: 0.1, ease: 'expo.out', clearProps: 'opacity,transform' }),
  });

  // image parallax
  $$('[data-parallax]').forEach((img) => {
    const v = Number(img.dataset.parallax);
    gsap.fromTo(
      img,
      { yPercent: -v },
      { yPercent: v, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  });

  // counters
  $$('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const state = { v: 0 };
    el.textContent = pad2(0);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () =>
        gsap.to(state, { v: end, duration: 1.6, ease: 'power3.out', onUpdate: () => (el.textContent = pad2(Math.round(state.v))) }),
    });
  });

  // map: routes leave Casablanca, cities light up
  const cities = $$('.map-city:not(.map-city--hq)');
  gsap.set(cities, { opacity: 0 });
  ScrollTrigger.create({
    trigger: '#map',
    start: 'top 72%',
    once: true,
    onEnter: () => {
      gsap.to('.map-route', { attr: { 'stroke-dashoffset': 0 }, duration: 1.6, stagger: 0.09, ease: 'power2.inOut' });
      gsap.to(cities, { opacity: 1, duration: 0.6, stagger: 0.09, delay: 0.9 });
    },
  });

  // fonts change heading metrics, so re-measure once they are in
  document.fonts?.ready.then(() => {
    ScrollTrigger.refresh();
    restPill();
  });
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

window.__mobisReady = true;
