/* ============================================================
   SPACE MUSEUM — SCRIPT.JS
   Complete interactive engine: Canvas, AI Guide, Quiz, Simulations
   ============================================================ */

'use strict';

// ============================================================
// A. STATE & CONSTANTS
// ============================================================
const STATE = {
  visitCount:       parseInt(localStorage.getItem('sm_visits') || '0'),
  exhibitsViewed:   JSON.parse(localStorage.getItem('sm_viewed')  || '[]'),
  favorites:        JSON.parse(localStorage.getItem('sm_favs')    || '[]'),
  bookmarks:        JSON.parse(localStorage.getItem('sm_bookmarks')|| '[]'),
  achievements:     JSON.parse(localStorage.getItem('sm_achieves') || '[]'),
  quizScores:       JSON.parse(localStorage.getItem('sm_scores')   || '[]'),
  theme:            localStorage.getItem('sm_theme')  || 'dark',
  soundEnabled:     localStorage.getItem('sm_sound')  !== 'false',
  voiceEnabled:     localStorage.getItem('sm_voice')  !== 'false',
  currentFilter:    'all',
  activeSimulation: 'solar',
  loadingProgress:  0,
};

// Save state helpers
const save = {
  viewed:   () => localStorage.setItem('sm_viewed',    JSON.stringify(STATE.exhibitsViewed)),
  favs:     () => localStorage.setItem('sm_favs',      JSON.stringify(STATE.favorites)),
  bookmarks:() => localStorage.setItem('sm_bookmarks', JSON.stringify(STATE.bookmarks)),
  achieves: () => localStorage.setItem('sm_achieves',  JSON.stringify(STATE.achievements)),
  scores:   () => localStorage.setItem('sm_scores',    JSON.stringify(STATE.quizScores)),
  theme:    () => localStorage.setItem('sm_theme',     STATE.theme),
  sound:    () => localStorage.setItem('sm_sound',     STATE.soundEnabled),
};

// ============================================================
// B. UTILITY FUNCTIONS
// ============================================================
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rnd = (min, max) => Math.random() * (max - min) + min;
const rndInt = (min, max) => Math.floor(rnd(min, max + 1));
const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);

/** Scroll smoothly to an element */
function scrollToEl(el) {
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 80;
  window.scrollTo({ top, behavior: 'smooth' });
}

/** Show a toast notification */
function showToast(msg, type = 'info', duration = 4000) {
  const container = $('#toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), duration + 300);
}

/** Animate a number counter */
function animateCounter(el, target, duration = 1500) {
  const start = performance.now();
  const update = now => {
    const pct = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - pct, 3);
    el.textContent = Math.round(ease * target).toLocaleString();
    if (pct < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// ============================================================
// C. WEB AUDIO — SOUND ENGINE
// ============================================================
let audioCtx = null;
let gainNode = null;
let ambientOsc1 = null, ambientOsc2 = null, ambientGain = null;

function initAudio() {
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    gainNode = audioCtx.createGain();
    gainNode.gain.value = STATE.soundEnabled ? 0.15 : 0;
    gainNode.connect(audioCtx.destination);
    startAmbient();
  } catch (e) { console.warn('Web Audio not available'); }
}

function startAmbient() {
  if (!audioCtx) return;
  // Low drone
  ambientOsc1 = audioCtx.createOscillator();
  ambientOsc1.type = 'sine'; ambientOsc1.frequency.value = 60;
  ambientGain = audioCtx.createGain(); ambientGain.gain.value = 0.08;
  ambientOsc1.connect(ambientGain); ambientGain.connect(gainNode);
  ambientOsc1.start();
  // Subtle high shimmer
  ambientOsc2 = audioCtx.createOscillator();
  ambientOsc2.type = 'triangle'; ambientOsc2.frequency.value = 220;
  const ag2 = audioCtx.createGain(); ag2.gain.value = 0.02;
  ambientOsc2.connect(ag2); ag2.connect(gainNode);
  ambientOsc2.start();
  // Slow modulation
  const lfo = audioCtx.createOscillator();
  lfo.type = 'sine'; lfo.frequency.value = 0.05;
  const lfoGain = audioCtx.createGain(); lfoGain.gain.value = 15;
  lfo.connect(lfoGain); lfoGain.connect(ambientOsc1.frequency);
  lfo.start();
}

function playTone(freq = 440, type = 'sine', dur = 0.15, vol = 0.15) {
  if (!audioCtx || !STATE.soundEnabled) return;
  const osc = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  osc.type = type; osc.frequency.value = freq;
  g.gain.setValueAtTime(vol, audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
  osc.connect(g); g.connect(gainNode);
  osc.start(); osc.stop(audioCtx.currentTime + dur);
}

const sounds = {
  click:    () => playTone(660, 'sine', 0.08, 0.1),
  expand:   () => playTone(440, 'triangle', 0.2, 0.08),
  correct:  () => { playTone(523, 'sine', 0.15, 0.1); setTimeout(() => playTone(659, 'sine', 0.2, 0.1), 100); },
  wrong:    () => playTone(200, 'sawtooth', 0.3, 0.1),
  achieve:  () => { [523,659,784].forEach((f,i) => setTimeout(() => playTone(f,'sine',0.3,0.12), i*120)); },
  launch:   () => { for(let i=0;i<20;i++) setTimeout(()=>playTone(rnd(50,300),'sawtooth',0.2,0.05),i*30); },
};

function toggleSound() {
  STATE.soundEnabled = !STATE.soundEnabled;
  save.sound();
  if (gainNode) gainNode.gain.value = STATE.soundEnabled ? 0.15 : 0;
  $('#sound-icon').textContent = STATE.soundEnabled ? '🔊' : '🔇';
  if (STATE.soundEnabled && !audioCtx) initAudio();
  showToast(STATE.soundEnabled ? '🔊 Sound enabled' : '🔇 Sound muted');
}

// ============================================================
// D. LOADING SCREEN
// ============================================================
function initLoadingScreen() {
  const screen = $('#loading-screen');
  const bar = $('#loading-bar');
  const pct = $('#loading-percent');
  const canvas = $('#loading-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  // Draw mini stars on loading canvas
  const stars = Array.from({length: 200}, () => ({
    x: rnd(0, canvas.width), y: rnd(0, canvas.height),
    r: rnd(0.5, 2), opacity: rnd(0.2, 0.8),
  }));

  let rafId;
  function drawLoading() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.opacity += (Math.random() - 0.5) * 0.05;
      s.opacity = clamp(s.opacity, 0.1, 1);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${s.opacity})`;
      ctx.fill();
    });
    rafId = requestAnimationFrame(drawLoading);
  }
  drawLoading();

  // Animate progress
  let progress = 0;
  const interval = setInterval(() => {
    progress += rnd(1, 4);
    progress = Math.min(progress, 100);
    bar.style.width = progress + '%';
    pct.textContent = Math.floor(progress) + '%';
    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        cancelAnimationFrame(rafId);
        screen.classList.add('fade-out');
        setTimeout(() => { screen.style.display = 'none'; }, 800);
      }, 500);
    }
  }, 40);
}

// ============================================================
// E. STARFIELD CANVAS
// ============================================================
function initStarfield() {
  const canvas = $('#starfield-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, stars = [], shootingStars = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Create stars
  function createStars() {
    stars = Array.from({length: 800}, () => ({
      x: rnd(0, W), y: rnd(0, H),
      r: rnd(0.2, 2.2), opacity: rnd(0.1, 0.9),
      speed: rnd(0.01, 0.05),
      twinkleSpeed: rnd(0.003, 0.015),
      twinkleDir: Math.random() > 0.5 ? 1 : -1,
      parallax: rnd(0.01, 0.1),
    }));
  }
  createStars();

  function createShootingStar() {
    if (shootingStars.length >= 3) return;
    shootingStars.push({
      x: rnd(0, W * 0.7), y: rnd(0, H * 0.4),
      len: rnd(80, 180), speed: rnd(8, 16),
      opacity: 1, angle: rnd(20, 50) * Math.PI / 180,
      width: rnd(1, 2.5),
    });
  }
  setInterval(createShootingStar, rnd(3000, 7000));

  let scrollY = 0;
  window.addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true });

  function draw(ts) {
    ctx.clearRect(0, 0, W, H);

    // Stars
    stars.forEach(s => {
      s.opacity += s.twinkleSpeed * s.twinkleDir;
      if (s.opacity >= 0.9) s.twinkleDir = -1;
      if (s.opacity <= 0.05) s.twinkleDir = 1;

      const py = (s.y + scrollY * s.parallax) % H;
      ctx.beginPath();
      ctx.arc(s.x, py, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${s.opacity})`;
      ctx.fill();
    });

    // Shooting stars
    shootingStars.forEach((ss, i) => {
      ctx.save();
      ctx.translate(ss.x, ss.y);
      ctx.rotate(ss.angle);
      const grad = ctx.createLinearGradient(0, 0, ss.len, 0);
      grad.addColorStop(0, `rgba(255,255,255,${ss.opacity})`);
      grad.addColorStop(0.4, `rgba(162,155,254,${ss.opacity * 0.6})`);
      grad.addColorStop(1, 'rgba(162,155,254,0)');
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(ss.len, 0);
      ctx.strokeStyle = grad;
      ctx.lineWidth = ss.width;
      ctx.stroke();
      ctx.restore();

      ss.x += ss.speed * Math.cos(ss.angle);
      ss.y += ss.speed * Math.sin(ss.angle);
      ss.opacity -= 0.012;
      if (ss.opacity <= 0 || ss.x > W || ss.y > H) {
        shootingStars.splice(i, 1);
      }
    });

    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

// ============================================================
// F. NEBULA CANVAS
// ============================================================
function initNebula() {
  const canvas = $('#nebula-canvas');
  const ctx = canvas.getContext('2d');
  let W, H;
  const blobs = [
    { x: 0.15, y: 0.3, r: 0.25, color: '124,58,237', speed: 0.0001 },
    { x: 0.8,  y: 0.6, r: 0.2,  color: '37,99,235',  speed: 0.00015 },
    { x: 0.5,  y: 0.15,r: 0.18, color: '253,121,168',speed: 0.00008 },
    { x: 0.3,  y: 0.8, r: 0.22, color: '79,195,247', speed: 0.00012 },
  ];

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  function draw(ts) {
    ctx.clearRect(0, 0, W, H);
    blobs.forEach(b => {
      const ox = Math.sin(ts * b.speed * 1.3) * 30;
      const oy = Math.cos(ts * b.speed) * 25;
      const grad = ctx.createRadialGradient(b.x*W+ox, b.y*H+oy, 0, b.x*W+ox, b.y*H+oy, b.r*Math.min(W,H));
      grad.addColorStop(0,   `rgba(${b.color},0.12)`);
      grad.addColorStop(0.5, `rgba(${b.color},0.05)`);
      grad.addColorStop(1,   `rgba(${b.color},0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    });
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

// ============================================================
// G. NAVIGATION
// ============================================================
function initNav() {
  // Scroll progress
  const progressBar = $('#scroll-progress-bar');
  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
    progressBar.style.width = clamp(pct, 0, 100) + '%';
    $('#scroll-progress').setAttribute('aria-valuenow', Math.round(pct));
    updateActiveNavLink();
  }, { passive: true });

  // Active nav section
  function updateActiveNavLink() {
    const sections = ['hero','timeline','interactive','quiz-section','achievements'];
    const scrollMid = window.scrollY + window.innerHeight / 2;
    sections.forEach(id => {
      const el = document.getElementById(id);
      const link = $(`.nav-link[data-section="${id === 'quiz-section' ? 'quiz' : id}"]`);
      if (!el || !link) return;
      const top = el.offsetTop;
      const bot = top + el.offsetHeight;
      link.classList.toggle('active', scrollMid >= top && scrollMid < bot);
    });
  }

  // Hamburger
  const ham = $('#nav-hamburger');
  const links = $('#nav-links');
  ham.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    ham.setAttribute('aria-expanded', open);
  });

  // Theme toggle
  const themeBtn = $('#theme-toggle');
  const themeIcon = $('#theme-icon');
  applyTheme(STATE.theme);
  themeBtn.addEventListener('click', () => {
    STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark';
    applyTheme(STATE.theme); save.theme(); sounds.click();
  });

  function applyTheme(t) {
    document.body.classList.toggle('dark-mode', t === 'dark');
    document.body.classList.toggle('light-mode', t === 'light');
    document.body.setAttribute('data-theme', t);
    themeIcon.textContent = t === 'dark' ? '🌙' : '☀️';
  }

  // Sound toggle
  $('#sound-toggle').addEventListener('click', () => { toggleSound(); });
  $('#sound-icon').textContent = STATE.soundEnabled ? '🔊' : '🔇';

  // Search
  const searchToggle = $('#search-toggle-btn');
  const searchInput = $('#search-input');
  const searchResults = $('#search-results');

  searchToggle.addEventListener('click', () => {
    searchInput.classList.toggle('open');
    if (searchInput.classList.contains('open')) { searchInput.focus(); sounds.click(); }
    else { searchResults.classList.remove('open'); searchInput.value = ''; }
  });

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) { searchResults.classList.remove('open'); return; }
    const matches = TIMELINE_EVENTS.filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.year.toString().includes(q) ||
      e.tags.some(t => t.includes(q))
    ).slice(0, 6);
    if (matches.length === 0) { searchResults.classList.remove('open'); return; }
    searchResults.innerHTML = matches.map(e =>
      `<div class="search-result-item" data-id="${e.id}" role="option" tabindex="0">
         <span class="search-result-icon">${e.icon}</span>
         <div>
           <div class="search-result-year">${e.year}</div>
           <div>${e.title}</div>
         </div>
       </div>`
    ).join('');
    searchResults.classList.add('open');
  });

  searchResults.addEventListener('click', e => {
    const item = e.target.closest('.search-result-item');
    if (!item) return;
    const el = document.getElementById(item.dataset.id);
    if (el) { scrollToEl(el); searchInput.classList.remove('open'); searchResults.classList.remove('open'); searchInput.value = ''; }
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.nav-search-wrap')) { searchResults.classList.remove('open'); }
  });

  // Language selector
  $('#lang-select').addEventListener('change', e => {
    applyLanguage(e.target.value); sounds.click();
  });

  // Smooth nav link scrolling
  $$('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const href = link.getAttribute('href');
      const el = $(href);
      if (el) scrollToEl(el);
      links.classList.remove('open');
      sounds.click();
    });
  });
}

// ============================================================
// H. INTERNATIONALIZATION
// ============================================================
const TRANSLATIONS = {
  en: {
    'hero.badge': 'INTERACTIVE DIGITAL MUSEUM',
    'hero.subtitle': "Journey Through Humanity's Greatest Discoveries Beyond Earth",
    'hero.stat1': 'Historic Events', 'hero.stat2': 'Years of History', 'hero.stat3': 'Quiz Questions',
    'hero.cta': 'Begin the Journey', 'hero.ctaSecondary': 'Explore Simulations', 'hero.scroll': 'Scroll to Explore',
    'toolbar.filter': 'Filter:', 'toolbar.random': 'Random', 'toolbar.daily': "Today's Mission", 'toolbar.favorites': 'Favorites',
    'filter.all': 'All', 'filter.milestone': 'Milestones', 'filter.science': 'Science', 'filter.technology': 'Technology', 'filter.exploration': 'Exploration', 'filter.future': 'Future',
    'timeline.title': 'Timeline of Discovery', 'timeline.subtitle': "From Galileo's Telescope to the James Webb Space Telescope — 415 years of humanity reaching for the stars",
    'interactive.title': 'Interactive Lab', 'interactive.subtitle': 'Explore, simulate, and experiment with the wonders of space',
    'quiz.title': 'Space Knowledge Challenge', 'quiz.subtitle': 'Test what you\'ve learned — 30 random questions from our 150+ question bank',
    'quiz.ready': 'Ready for Launch?', 'quiz.start': 'Start the Quiz', 'quiz.next': 'Next Question ▶', 'quiz.retry': '🔄 New Quiz', 'quiz.achievements': '🏆 View Achievements',
    'achieve.title': 'Your Achievements', 'achieve.subtitle': 'Explore the museum, complete the quiz, and interact with exhibits to earn badges',
  },
  es: {
    'hero.badge': 'MUSEO DIGITAL INTERACTIVO', 'hero.subtitle': 'Un Viaje por los Mayores Descubrimientos de la Humanidad más allá de la Tierra',
    'hero.stat1': 'Eventos Históricos', 'hero.stat2': 'Años de Historia', 'hero.stat3': 'Preguntas de Quiz',
    'hero.cta': 'Comenzar el Viaje', 'hero.ctaSecondary': 'Explorar Simulaciones', 'hero.scroll': 'Desplázate para Explorar',
    'toolbar.filter': 'Filtro:', 'toolbar.random': 'Aleatorio', 'toolbar.daily': 'Misión de Hoy', 'toolbar.favorites': 'Favoritos',
    'filter.all': 'Todo', 'filter.milestone': 'Hitos', 'filter.science': 'Ciencia', 'filter.technology': 'Tecnología', 'filter.exploration': 'Exploración', 'filter.future': 'Futuro',
    'timeline.title': 'Cronología de los Descubrimientos', 'timeline.subtitle': 'Desde el telescopio de Galileo hasta el James Webb — 415 años de la humanidad alcanzando las estrellas',
    'interactive.title': 'Laboratorio Interactivo', 'interactive.subtitle': 'Explora, simula y experimenta con las maravillas del espacio',
    'quiz.title': 'Desafío del Conocimiento Espacial', 'quiz.subtitle': 'Pon a prueba lo que has aprendido',
    'quiz.ready': '¿Listo para el Lanzamiento?', 'quiz.start': 'Comenzar el Quiz', 'quiz.next': 'Siguiente Pregunta ▶', 'quiz.retry': '🔄 Nuevo Quiz', 'quiz.achievements': '🏆 Ver Logros',
    'achieve.title': 'Tus Logros', 'achieve.subtitle': 'Explora el museo, completa el quiz e interactúa con las exhibiciones para ganar insignias',
  },
  fr: {
    'hero.badge': 'MUSÉE NUMÉRIQUE INTERACTIF', 'hero.subtitle': "Voyage à travers les plus grandes découvertes de l'humanité au-delà de la Terre",
    'hero.stat1': 'Événements Historiques', 'hero.stat2': "Années d'Histoire", 'hero.stat3': 'Questions de Quiz',
    'hero.cta': 'Commencer le Voyage', 'hero.ctaSecondary': 'Explorer les Simulations', 'hero.scroll': 'Défiler pour Explorer',
    'toolbar.filter': 'Filtre:', 'toolbar.random': 'Aléatoire', 'toolbar.daily': "Mission du Jour", 'toolbar.favorites': 'Favoris',
    'filter.all': 'Tout', 'filter.milestone': 'Jalons', 'filter.science': 'Science', 'filter.technology': 'Technologie', 'filter.exploration': 'Exploration', 'filter.future': 'Futur',
    'timeline.title': 'Chronologie des Découvertes', 'timeline.subtitle': "Du télescope de Galilée au James Webb — 415 ans d'humanité vers les étoiles",
    'interactive.title': 'Laboratoire Interactif', 'interactive.subtitle': "Explorez, simulez et expérimentez les merveilles de l'espace",
    'quiz.title': 'Défi de Connaissance Spatiale', 'quiz.subtitle': 'Testez ce que vous avez appris',
    'quiz.ready': 'Prêt pour le Lancement?', 'quiz.start': 'Commencer le Quiz', 'quiz.next': 'Question Suivante ▶', 'quiz.retry': '🔄 Nouveau Quiz', 'quiz.achievements': '🏆 Voir les Réussites',
    'achieve.title': 'Vos Réussites', 'achieve.subtitle': "Explorez le musée, terminez le quiz et interagissez pour gagner des badges",
  },
  de: {
    'hero.badge': 'INTERAKTIVES DIGITALES MUSEUM', 'hero.subtitle': 'Eine Reise durch die größten Entdeckungen der Menschheit jenseits der Erde',
    'hero.stat1': 'Historische Ereignisse', 'hero.stat2': 'Jahre Geschichte', 'hero.stat3': 'Quiz-Fragen',
    'hero.cta': 'Die Reise beginnen', 'hero.ctaSecondary': 'Simulationen erkunden', 'hero.scroll': 'Scrollen zum Erkunden',
    'toolbar.filter': 'Filter:', 'toolbar.random': 'Zufällig', 'toolbar.daily': 'Heutige Mission', 'toolbar.favorites': 'Favoriten',
    'filter.all': 'Alle', 'filter.milestone': 'Meilensteine', 'filter.science': 'Wissenschaft', 'filter.technology': 'Technologie', 'filter.exploration': 'Erkundung', 'filter.future': 'Zukunft',
    'timeline.title': 'Zeitlinie der Entdeckungen', 'timeline.subtitle': 'Vom Galilei-Teleskop bis zum James Webb — 415 Jahre Menschheit auf dem Weg zu den Sternen',
    'interactive.title': 'Interaktives Labor', 'interactive.subtitle': 'Erkunden Sie die Wunder des Weltraums',
    'quiz.title': 'Weltraum-Wissenstest', 'quiz.subtitle': 'Testen Sie Ihr Wissen',
    'quiz.ready': 'Bereit zum Start?', 'quiz.start': 'Quiz starten', 'quiz.next': 'Nächste Frage ▶', 'quiz.retry': '🔄 Neues Quiz', 'quiz.achievements': '🏆 Leistungen ansehen',
    'achieve.title': 'Ihre Leistungen', 'achieve.subtitle': 'Erkunden Sie das Museum, absolvieren Sie das Quiz und interagieren Sie mit Exponaten, um Abzeichen zu verdienen',
  },
};

function applyLanguage(lang) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  $$('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key]) el.textContent = t[key];
  });
}

// ============================================================
// I. TIMELINE RENDERING
// ============================================================
function initTimeline() {
  const container = $('#timeline-container');
  renderTimeline(TIMELINE_EVENTS);
  initTimelineFilters();
  initIntersectionObserver();
  initHeroCounters();
  initFunFacts();
  initToolbarButtons();
}

function renderTimeline(events) {
  const container = $('#timeline-container');
  container.innerHTML = '';
  events.forEach((event, idx) => {
    const el = createEventEl(event, idx);
    container.appendChild(el);
  });
}

function createEventEl(event, idx) {
  const isFav = STATE.favorites.includes(event.id);
  const isBookmarked = STATE.bookmarks.includes(event.id);

  const wrapper = document.createElement('div');
  wrapper.className = 'timeline-event';
  wrapper.id = event.id;
  wrapper.setAttribute('role', 'listitem');
  wrapper.setAttribute('data-category', event.category);
  wrapper.setAttribute('data-year', event.year);
  wrapper.style.transitionDelay = `${(idx % 5) * 0.08}s`;

  const statsHtml = event.stats
    ? `<div class="exhibit-stats">
         ${Object.entries(event.stats).map(([k,v]) =>
           `<div class="exhibit-stat">
             <span class="exhibit-stat-val">${v}</span>
             <span class="exhibit-stat-key">${k.replace(/([A-Z])/g,' $1').trim()}</span>
           </div>`
         ).join('')}
       </div>`
    : '';

  const factsHtml = event.facts?.length
    ? `<ul class="exhibit-facts">${event.facts.map(f => `<li>${f}</li>`).join('')}</ul>`
    : '';

  wrapper.innerHTML = `
    <div class="timeline-dot-wrap">
      <div class="timeline-dot" role="button" tabindex="0" aria-label="Jump to ${event.title}" title="${event.year}: ${event.title}">
        ${event.icon}
      </div>
    </div>
    <div class="timeline-card" role="article" aria-label="${event.year}: ${event.title}">
      <div class="timeline-card-inner">
        <div class="timeline-year">
          ${event.year}
          <span class="timeline-category-badge">${event.category}</span>
        </div>
        <h3 class="timeline-title">${event.title}</h3>
        <div class="timeline-img-wrap">
          ${event.image
            ? `<img class="timeline-img" src="${event.image}" alt="${event.title}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
               <div class="timeline-img-placeholder" style="display:none;">${event.icon}</div>`
            : `<div class="timeline-img-placeholder">${event.icon}</div>`
          }
        </div>
        <p class="timeline-preview">${event.description.substring(0, 150)}...</p>

        <!-- Expandable Exhibit -->
        <div class="timeline-exhibit" id="exhibit-${event.id}">
          <div class="exhibit-body">
            <div class="exhibit-section">
              <div class="exhibit-section-title">Full Description</div>
              <p class="exhibit-description">${event.description}</p>
            </div>
            <div class="exhibit-section">
              <div class="exhibit-section-title">Why It Matters</div>
              <p class="exhibit-importance">${event.importance}</p>
            </div>
            ${event.facts?.length ? `<div class="exhibit-section"><div class="exhibit-section-title">Key Facts</div>${factsHtml}</div>` : ''}
            ${event.stats ? `<div class="exhibit-section"><div class="exhibit-section-title">Mission Data</div>${statsHtml}</div>` : ''}
          </div>
        </div>

        <div class="timeline-card-actions">
          <button class="expand-btn" data-id="${event.id}" aria-expanded="false" aria-controls="exhibit-${event.id}">
            <span class="expand-icon">▼</span> Read More
          </button>
          <div style="display:flex;gap:0.4rem;">
            <button class="bookmark-btn ${isBookmarked ? 'active' : ''}" data-id="${event.id}" aria-label="${isBookmarked ? 'Remove bookmark' : 'Bookmark'} ${event.title}" title="Bookmark">🔖</button>
            <button class="favorite-btn ${isFav ? 'active' : ''}" data-id="${event.id}" aria-label="${isFav ? 'Remove from' : 'Add to'} favorites: ${event.title}" title="Favorite">
              ${isFav ? '❤️' : '🤍'}
            </button>
          </div>
        </div>
      </div>
    </div>`;

  // Expand/collapse
  wrapper.querySelector('.expand-btn').addEventListener('click', () => {
    toggleExhibit(event.id, wrapper, event.title); sounds.expand();
  });
  wrapper.querySelector('.timeline-dot').addEventListener('click', () => {
    scrollToEl(wrapper); sounds.click();
  });
  wrapper.querySelector('.timeline-dot').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); scrollToEl(wrapper); }
  });

  // Bookmark
  wrapper.querySelector('.bookmark-btn').addEventListener('click', e => {
    e.stopPropagation();
    toggleBookmark(event.id, e.currentTarget); sounds.click();
  });

  // Favorite
  wrapper.querySelector('.favorite-btn').addEventListener('click', e => {
    e.stopPropagation();
    toggleFavorite(event.id, e.currentTarget); sounds.click();
  });

  return wrapper;
}

function toggleExhibit(id, wrapper, title) {
  const exhibit = $(`#exhibit-${id}`);
  const btn = wrapper.querySelector('.expand-btn');
  const icon = btn.querySelector('.expand-icon');
  const isOpen = exhibit.classList.toggle('open');
  btn.setAttribute('aria-expanded', isOpen);
  btn.innerHTML = `<span class="expand-icon">${isOpen ? '▲' : '▼'}</span> ${isOpen ? 'Close' : 'Read More'}`;

  // Track exhibit view
  if (isOpen && !STATE.exhibitsViewed.includes(id)) {
    STATE.exhibitsViewed.push(id);
    save.viewed();
    checkAchievements();
  }
  if (isOpen) scrollToEl(wrapper);
}

function toggleBookmark(id, btn) {
  const idx = STATE.bookmarks.indexOf(id);
  if (idx === -1) {
    STATE.bookmarks.push(id);
    btn.classList.add('active');
    showToast('🔖 Exhibit bookmarked!', 'success');
    unlockAchievement('bookmarker');
  } else {
    STATE.bookmarks.splice(idx, 1);
    btn.classList.remove('active');
    showToast('Bookmark removed');
  }
  save.bookmarks();
}

function toggleFavorite(id, btn) {
  const idx = STATE.favorites.indexOf(id);
  if (idx === -1) {
    STATE.favorites.push(id);
    btn.classList.add('active');
    btn.textContent = '❤️';
    showToast('❤️ Added to favorites!', 'success');
  } else {
    STATE.favorites.splice(idx, 1);
    btn.classList.remove('active');
    btn.textContent = '🤍';
  }
  save.favs();
  updateFavoritesCount();
}

function updateFavoritesCount() {
  const count = $('#favorites-count');
  if (count) count.textContent = STATE.favorites.length;
}

// Intersection Observer for reveal animations
function initIntersectionObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        entry.target.querySelector('.timeline-dot')?.classList.add('pulsing');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  $$('.timeline-event').forEach(el => observer.observe(el));

  // Also observe section headers for animation
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.style.opacity = 1; });
  }, { threshold: 0.3 });
  $$('.section-header').forEach(el => { el.style.opacity = 0; el.style.transition = 'opacity 0.8s ease'; sectionObserver.observe(el); });
}

// Filters
function initTimelineFilters() {
  $$('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      STATE.currentFilter = btn.dataset.filter;
      filterTimeline(STATE.currentFilter);
      sounds.click();
    });
  });
}

function filterTimeline(filter) {
  $$('.timeline-event').forEach(el => {
    const cat = el.dataset.category;
    const show = filter === 'all' || cat === filter;
    el.classList.toggle('hidden-filter', !show);
  });
}

// Hero counters
function initHeroCounters() {
  const counters = $$('.stat-number[data-target]');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target, parseInt(e.target.dataset.target));
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

// Fun facts ticker
function initFunFacts() {
  let factIdx = 0;
  const ticker = $('#ticker-text');
  if (!ticker) return;
  function nextFact() {
    ticker.textContent = FUN_FACTS[factIdx % FUN_FACTS.length] + '   ' +  FUN_FACTS[(factIdx + 1) % FUN_FACTS.length];
    factIdx++;
  }
  nextFact();
  setInterval(nextFact, 12000);
}

// Toolbar action buttons
function initToolbarButtons() {
  // Random exhibit
  $('#random-exhibit-btn')?.addEventListener('click', () => {
    const visibleEvents = TIMELINE_EVENTS.filter(e =>
      STATE.currentFilter === 'all' || e.category === STATE.currentFilter
    );
    const rndEvent = visibleEvents[rndInt(0, visibleEvents.length - 1)];
    const el = document.getElementById(rndEvent.id);
    if (el) {
      scrollToEl(el);
      setTimeout(() => toggleExhibit(rndEvent.id, el, rndEvent.title), 700);
    }
    sounds.click();
  });

  // Daily mission
  $('#daily-mission-btn')?.addEventListener('click', () => {
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    const event = TIMELINE_EVENTS[dayOfYear % TIMELINE_EVENTS.length];
    const modal = $('#daily-modal');
    const content = $('#daily-mission-content');
    content.innerHTML = `
      <img class="daily-image" src="${event.image}" alt="${event.title}" onerror="this.style.display='none'" />
      <div class="daily-year">${event.icon} ${event.year}</div>
      <div class="daily-title">${event.title}</div>
      <div class="daily-desc">${event.description}</div>
      <button class="cta-btn cta-primary daily-goto-btn" onclick="scrollToEl(document.getElementById('${event.id}'));$('#daily-modal').style.display='none'">
        🔭 Go to Exhibit
      </button>`;
    modal.style.display = 'flex';
    sounds.click();
  });

  // Favorites button
  $('#favorites-btn')?.addEventListener('click', () => {
    renderFavoritesList();
    $('#favorites-modal').style.display = 'flex';
    sounds.click();
  });

  // Close modals
  $('#close-favorites-btn')?.addEventListener('click', () => { $('#favorites-modal').style.display = 'none'; });
  $('#close-daily-btn')?.addEventListener('click', () => { $('#daily-modal').style.display = 'none'; });
  $$('.modal-overlay').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m) m.style.display = 'none'; });
  });

  updateFavoritesCount();
}

function renderFavoritesList() {
  const list = $('#favorites-list');
  if (STATE.favorites.length === 0) {
    list.innerHTML = '<p style="color:var(--c-text-dim);text-align:center;padding:2rem;">No favorites yet. Click 🤍 on any exhibit to save it here!</p>';
    return;
  }
  list.innerHTML = STATE.favorites.map(id => {
    const ev = TIMELINE_EVENTS.find(e => e.id === id);
    if (!ev) return '';
    return `<div class="favorite-item" onclick="scrollToEl(document.getElementById('${ev.id}'));$('#favorites-modal').style.display='none'">
      <span class="fav-icon">${ev.icon}</span>
      <div class="fav-info">
        <div class="fav-year">${ev.year}</div>
        <div class="fav-title">${ev.title}</div>
      </div>
      <button class="fav-remove" onclick="event.stopPropagation();removeFavorite('${ev.id}',this.closest('.favorite-item'))" aria-label="Remove from favorites">✕</button>
    </div>`;
  }).join('');
}

window.removeFavorite = function(id, el) {
  const idx = STATE.favorites.indexOf(id);
  if (idx !== -1) STATE.favorites.splice(idx, 1);
  save.favs(); el.remove(); updateFavoritesCount();
  const btn = $(`[data-id="${id}"].favorite-btn`);
  if (btn) { btn.classList.remove('active'); btn.textContent = '🤍'; }
};

// ============================================================
// J. INTERACTIVE SIMULATIONS
// ============================================================
function initSimulations() {
  // Tab switching
  $$('.sim-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.sim-tab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      $$('.sim-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
      const panel = $(`#sim-${tab.dataset.sim}`);
      if (panel) { panel.classList.add('active'); sounds.click(); }
      STATE.activeSimulation = tab.dataset.sim;
      unlockAchievement('galaxy-explorer');
    });
  });

  initSolarSystem();
  initRocketSim();
  initMoonPhase();
  initBlackHole();
  initMarsRover();
  initPlanetScale();
}

// ─────────────────────────── Solar System ──────────────────────────
function initSolarSystem() {
  const canvas = $('#solar-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, paused = false, speedMult = 1;
  let hoveredPlanet = null;
  const tooltip = $('#planet-tooltip');

  const planets = JSON.parse(JSON.stringify(PLANET_DATA));
  let angles = planets.map(() => Math.random() * Math.PI * 2);
  let ts0 = null;

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight || 520;
    canvas.setAttribute('width', W); canvas.setAttribute('height', H);
  }
  resize();
  new ResizeObserver(resize).observe(canvas.parentElement);

  function drawSun(cx, cy) {
    // Sun glow
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 55);
    glow.addColorStop(0, 'rgba(255,255,200,0.9)');
    glow.addColorStop(0.4, 'rgba(255,165,0,0.6)');
    glow.addColorStop(0.7, 'rgba(255,100,0,0.2)');
    glow.addColorStop(1, 'rgba(255,50,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(cx, cy, 55, 0, Math.PI * 2); ctx.fill();
    // Sun core
    const core = ctx.createRadialGradient(cx-5, cy-5, 0, cx, cy, 28);
    core.addColorStop(0, '#fff7c0'); core.addColorStop(1, '#ff8c00');
    ctx.fillStyle = core;
    ctx.beginPath(); ctx.arc(cx, cy, 28, 0, Math.PI * 2); ctx.fill();
  }

  function drawOrbit(cx, cy, r) {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 1; ctx.stroke();
  }

  function drawPlanet(p, x, y, isHovered) {
    const r = p.radius * (Math.min(W, H) / 600);
    // Glow
    if (isHovered) {
      const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 3);
      glow.addColorStop(0, p.color + 'aa'); glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y, r * 3, 0, Math.PI * 2); ctx.fill();
    }
    // Planet body
    const grad = ctx.createRadialGradient(x - r*0.3, y - r*0.3, 0, x, y, r);
    grad.addColorStop(0, '#ffffff88'); grad.addColorStop(0.4, p.color); grad.addColorStop(1, '#000000aa');
    ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();

    // Saturn rings
    if (p.name === 'Saturn') {
      ctx.save(); ctx.scale(1, 0.3);
      ctx.beginPath(); ctx.arc(x, y / 0.3, r * 2.2, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(228,209,145,0.6)'; ctx.lineWidth = r * 0.8; ctx.stroke();
      ctx.restore();
    }

    // Label
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.font = `${Math.max(9, r * 0.9)}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(p.name, x, y + r + 12);
  }

  function getScaledOrbit(p) { return p.orbitRadius * Math.min(W, H) / 750; }

  function draw(ts) {
    if (!ts0) ts0 = ts;
    const dt = ((ts - ts0) / 1000) * speedMult;
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2;

    drawSun(cx, cy);
    planets.forEach((p, i) => {
      const or = getScaledOrbit(p);
      drawOrbit(cx, cy, or);
      if (!paused) angles[i] += (p.speed / 30) * dt * 0.3;
      const x = cx + Math.cos(angles[i]) * or;
      const y = cy + Math.sin(angles[i]) * or;
      drawPlanet(p, x, y, hoveredPlanet === i);
    });
    ts0 = ts;
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);

  // Tooltip on hover / click
  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    const my = (e.clientY - rect.top) * (canvas.height / rect.height);
    const cx = W/2, cy = H/2;
    hoveredPlanet = null;
    planets.forEach((p, i) => {
      const or = getScaledOrbit(p);
      const x = cx + Math.cos(angles[i]) * or;
      const y = cy + Math.sin(angles[i]) * or;
      const r = p.radius * (Math.min(W,H)/600);
      if (Math.hypot(mx-x, my-y) < r + 8) { hoveredPlanet = i; canvas.style.cursor = 'pointer'; }
    });
    if (hoveredPlanet === null) { canvas.style.cursor = 'default'; tooltip.classList.remove('visible'); }
    else {
      const p = planets[hoveredPlanet];
      tooltip.innerHTML = `<strong>${p.name}</strong><br>Diameter: ${p.diameter}<br>Day: ${p.dayLength}<br>Moons: ${p.moons}<br><em>${p.description}</em>`;
      tooltip.style.left = (e.clientX - canvas.getBoundingClientRect().left + 15) + 'px';
      tooltip.style.top  = (e.clientY - canvas.getBoundingClientRect().top - 10) + 'px';
      tooltip.classList.add('visible');
    }
  });
  canvas.addEventListener('mouseleave', () => { tooltip.classList.remove('visible'); hoveredPlanet = null; });

  // Controls
  const speedSlider = $('#orbit-speed');
  speedSlider?.addEventListener('input', () => {
    speedMult = parseFloat(speedSlider.value);
    $('#orbit-speed-val').textContent = speedMult.toFixed(1) + '×';
  });
  $('#solar-pause-btn')?.addEventListener('click', () => {
    paused = !paused;
    $('#solar-pause-btn').textContent = paused ? '▶ Resume' : '⏸ Pause';
    sounds.click();
  });
  $('#solar-reset-btn')?.addEventListener('click', () => {
    angles = planets.map(() => Math.random() * Math.PI * 2);
    sounds.click();
  });
}

// ─────────────────────────── Rocket Launch ──────────────────────────
function initRocketSim() {
  const canvas = $('#rocket-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;
  let rocket = null, particles = [], launched = false;

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight || 520;
  }
  resize(); new ResizeObserver(resize).observe(canvas.parentElement);

  function resetRocket() {
    rocket = { x: W/2, y: H - 80, vy: 0, fuel: 100, stage: 'Pre-launch', altitude: 0, speed: 0 };
    particles = []; launched = false;
    $('#hud-altitude').textContent = '0 km';
    $('#hud-speed').textContent = '0 km/h';
    $('#hud-fuel').textContent = '100%';
    $('#hud-stage').textContent = 'Pre-launch';
    $('#rocket-launch-btn').disabled = false;
  }
  resetRocket();

  function addParticles(x, y, count) {
    for (let i = 0; i < count; i++) {
      const angle = Math.PI/2 + rnd(-0.3, 0.3) + Math.PI;
      particles.push({
        x, y, vx: Math.cos(angle) * rnd(1,4), vy: Math.sin(angle) * rnd(1,5),
        life: 1, r: rnd(2,5), color: `hsl(${rnd(20,60)},100%,60%)`,
      });
    }
  }

  function drawBackground() {
    const progress = rocket ? clamp(1 - rocket.y / H, 0, 1) : 0;
    const skyColor = `hsl(220,${30 + progress * 60}%,${15 - progress * 15}%)`;
    ctx.fillStyle = skyColor; ctx.fillRect(0, 0, W, H);

    // Stars appear as rocket rises
    if (progress > 0.3) {
      ctx.fillStyle = `rgba(255,255,255,${(progress-0.3)*2})`;
      for (let i = 0; i < 80; i++) {
        ctx.beginPath(); ctx.arc(((i*137+50)%W), ((i*89+70)%H), 1, 0, Math.PI*2); ctx.fill();
      }
    }

    // Ground
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, H - 40, W, 40);
    // Launch pad
    ctx.fillStyle = '#444';
    ctx.fillRect(W/2 - 30, H - 45, 60, 10);
  }

  function drawRocket(x, y) {
    ctx.save(); ctx.translate(x, y);
    // Body
    ctx.fillStyle = '#667eea';
    ctx.beginPath(); ctx.moveTo(0, -35); ctx.lineTo(12, 10); ctx.lineTo(-12, 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#764ba2';
    ctx.fillRect(-12, 10, 24, 20);
    // Window
    ctx.fillStyle = 'rgba(168,237,234,0.8)';
    ctx.beginPath(); ctx.arc(0, 5, 6, 0, Math.PI*2); ctx.fill();
    // Fins
    ctx.fillStyle = '#5f27cd';
    ctx.beginPath(); ctx.moveTo(-12,20); ctx.lineTo(-22,35); ctx.lineTo(-12,32); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(12,20); ctx.lineTo(22,35); ctx.lineTo(12,32); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  let thrustPct = 75;
  $('#thrust-slider')?.addEventListener('input', e => {
    thrustPct = parseInt(e.target.value);
    $('#thrust-val').textContent = thrustPct + '%';
  });

  let animId;
  function gameLoop() {
    ctx.clearRect(0, 0, W, H);
    drawBackground();

    if (launched && rocket) {
      const thrust = thrustPct / 100;
      if (rocket.fuel > 0) {
        rocket.vy -= thrust * 0.35;
        rocket.fuel = Math.max(0, rocket.fuel - thrust * 0.25);
        addParticles(rocket.x, rocket.y + 30, Math.floor(thrust * 5));
      }
      rocket.vy += 0.08; // gravity
      rocket.y += rocket.vy;
      rocket.altitude = Math.max(0, Math.round((H - rocket.y) * 0.8));
      rocket.speed = Math.round(Math.abs(rocket.vy) * 100);

      // Stage determination
      if (rocket.fuel <= 0)          rocket.stage = 'Coasting';
      else if (rocket.altitude < 100) rocket.stage = 'Launch Phase';
      else if (rocket.altitude < 500) rocket.stage = 'Max-Q';
      else if (rocket.altitude < 1000) rocket.stage = 'Stage Separation';
      else                            rocket.stage = 'Orbit!';

      $('#hud-altitude').textContent = rocket.altitude + ' km';
      $('#hud-speed').textContent = rocket.speed + ' km/h';
      $('#hud-fuel').textContent = Math.round(rocket.fuel) + '%';
      $('#hud-stage').textContent = rocket.stage;

      if (rocket.y > H) { resetRocket(); cancelAnimationFrame(animId); return; }
      if (rocket.y < 0) { rocket.y = 0; rocket.vy = 0; }
    }

    // Particles
    particles.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy; p.life -= 0.025; p.vy += 0.05;
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI*2); ctx.fill();
    });
    ctx.globalAlpha = 1;
    particles = particles.filter(p => p.life > 0);

    if (rocket) drawRocket(rocket.x, rocket.y);
    animId = requestAnimationFrame(gameLoop);
  }
  gameLoop();

  $('#rocket-launch-btn')?.addEventListener('click', () => {
    if (!launched) {
      launched = true;
      $('#rocket-launch-btn').disabled = true;
      sounds.launch();
      showToast('🚀 Liftoff! T+0 seconds', 'success');
    }
  });
  $('#rocket-reset-btn')?.addEventListener('click', () => { resetRocket(); sounds.click(); });
}

// ─────────────────────────── Moon Phases ──────────────────────────
function initMoonPhase() {
  const canvas = $('#moon-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, currentPhase = 0, autoPlay = false, autoInterval;

  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight || 520; }
  resize(); new ResizeObserver(resize).observe(canvas.parentElement);

  const phases = [
    { name: 'New Moon', angle: 0, desc: 'The Moon is between Earth and Sun; its illuminated side faces away from us.' },
    { name: 'Waxing Crescent', angle: 0.125, desc: 'A small sliver of the Moon becomes visible on the right side.' },
    { name: 'First Quarter', angle: 0.25, desc: 'The right half of the Moon is illuminated — exactly half full.' },
    { name: 'Waxing Gibbous', angle: 0.375, desc: 'More than half of the Moon is illuminated and growing.' },
    { name: 'Full Moon', angle: 0.5, desc: 'The Moon is fully illuminated; Earth is between Moon and Sun.' },
    { name: 'Waning Gibbous', angle: 0.625, desc: 'The illuminated area begins shrinking from the left side.' },
    { name: 'Last Quarter', angle: 0.75, desc: 'The left half of the Moon is illuminated — exactly half full.' },
    { name: 'Waning Crescent', angle: 0.875, desc: 'Only a small sliver remains visible on the left side.' },
  ];

  function drawMoon() {
    ctx.clearRect(0, 0, W, H);
    const cx = W/2, cy = H/2, r = Math.min(W, H) * 0.32;
    const phase = phases[currentPhase];

    // Deep space background
    ctx.fillStyle = '#000510'; ctx.fillRect(0, 0, W, H);
    // Background stars
    for (let i = 0; i < 100; i++) {
      const sx = (i * 137 + 20) % W, sy = (i * 89 + 30) % H;
      ctx.fillStyle = `rgba(255,255,255,${0.2 + (i%5)*0.1})`;
      ctx.beginPath(); ctx.arc(sx, sy, 0.8, 0, Math.PI*2); ctx.fill();
    }

    // Earth's glow (earthshine on new moon)
    if (currentPhase === 0) {
      const eg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r*1.2);
      eg.addColorStop(0, 'rgba(79,195,247,0.08)'); eg.addColorStop(1, 'transparent');
      ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(cx, cy, r*1.2, 0, Math.PI*2); ctx.fill();
    }

    // Outer glow
    const outerGlow = ctx.createRadialGradient(cx, cy, r*0.9, cx, cy, r*1.3);
    outerGlow.addColorStop(0, 'rgba(200,200,220,0.08)');
    outerGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = outerGlow; ctx.beginPath(); ctx.arc(cx, cy, r*1.3, 0, Math.PI*2); ctx.fill();

    // Moon base (dark side)
    const moonBase = ctx.createRadialGradient(cx-r*0.2, cy-r*0.2, 0, cx, cy, r);
    moonBase.addColorStop(0, '#3a3a4a'); moonBase.addColorStop(1, '#1a1a25');
    ctx.fillStyle = moonBase; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI*2); ctx.fill();

    // Draw illuminated portion using clipping
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI*2); ctx.clip();

    const pa = phase.angle;
    // Illuminated half
    ctx.fillStyle = '#e0e0e8';
    ctx.beginPath();
    if (pa < 0.5) {
      // Waxing phases — right side lit
      ctx.arc(cx, cy, r, -Math.PI/2, Math.PI/2);
      const kx = cx + r * Math.cos(Math.PI * (pa * 4 - 1));
      ctx.bezierCurveTo(kx, cy - r, kx, cy + r, cx, cy + r);
    } else {
      // Waning phases — left side lit
      ctx.arc(cx, cy, r, Math.PI/2, -Math.PI/2);
      const kx2 = cx + r * Math.cos(Math.PI * ((pa - 0.5) * 4 - 1));
      ctx.bezierCurveTo(kx2, cy + r, kx2, cy - r, cx, cy - r);
    }
    ctx.closePath();

    const moonIllu = ctx.createRadialGradient(cx-r*0.2, cy-r*0.3, 0, cx, cy, r);
    moonIllu.addColorStop(0, '#ffffff'); moonIllu.addColorStop(0.5, '#d0d0d8'); moonIllu.addColorStop(1, '#a0a0b0');
    ctx.fillStyle = moonIllu; ctx.fill();

    // Craters (subtle)
    [[0.2, -0.1, 0.08],[−0.15, 0.3, 0.06],[0.35, 0.2, 0.05],[-0.4, -0.3, 0.07],[0.05, 0.4, 0.05]].forEach(([ox,oy,cr]) => {
      ctx.beginPath(); ctx.arc(cx + ox*r, cy + oy*r, cr*r, 0, Math.PI*2);
      ctx.fillStyle = 'rgba(0,0,0,0.1)'; ctx.fill();
    });
    ctx.restore();

    // Phase label overlay
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = `bold ${Math.max(14, r*0.12)}px Orbitron, monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(phase.name, cx, H - 40);

    // Phase indicator dots
    phases.forEach((p, i) => {
      const dotX = cx + (i - 3.5) * 28;
      const dotY = H - 20;
      ctx.beginPath(); ctx.arc(dotX, dotY, i === currentPhase ? 5 : 3, 0, Math.PI*2);
      ctx.fillStyle = i === currentPhase ? '#f9ca24' : 'rgba(255,255,255,0.3)'; ctx.fill();
    });

    // Update info overlay
    const info = $('#moon-phase-info');
    if (info) info.innerHTML = `<strong>${phase.name}</strong><br>${phase.desc}`;
  }

  drawMoon();
  $('#moon-phase-name').textContent = phases[currentPhase].name;

  $('#moon-prev-btn')?.addEventListener('click', () => {
    currentPhase = (currentPhase - 1 + phases.length) % phases.length;
    $('#moon-phase-name').textContent = phases[currentPhase].name;
    drawMoon(); sounds.click();
  });
  $('#moon-next-btn')?.addEventListener('click', () => {
    currentPhase = (currentPhase + 1) % phases.length;
    $('#moon-phase-name').textContent = phases[currentPhase].name;
    drawMoon(); sounds.click();
  });
  $('#moon-auto-btn')?.addEventListener('click', () => {
    autoPlay = !autoPlay;
    $('#moon-auto-btn').textContent = autoPlay ? '⏸ Stop' : '▶ Auto';
    if (autoPlay) {
      autoInterval = setInterval(() => {
        currentPhase = (currentPhase + 1) % phases.length;
        $('#moon-phase-name').textContent = phases[currentPhase].name;
        drawMoon();
      }, 800);
    } else clearInterval(autoInterval);
    sounds.click();
  });
}

// ─────────────────────────── Black Hole ──────────────────────────
function initBlackHole() {
  const canvas = $('#blackhole-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, bhMass = 100, particles = [];

  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight || 520; }
  resize(); new ResizeObserver(resize).observe(canvas.parentElement);

  function spawnParticle() {
    const side = Math.floor(Math.random() * 4);
    let x, y;
    if (side === 0) { x = rnd(0,W); y = 0; }
    else if (side === 1) { x = W; y = rnd(0,H); }
    else if (side === 2) { x = rnd(0,W); y = H; }
    else { x = 0; y = rnd(0,H); }
    particles.push({ x, y, vx: (W/2 - x) * 0.001, vy: (H/2 - y) * 0.001, color: `hsl(${rnd(180,280)},80%,${rnd(60,90)}%)`, r: rnd(1,3), trail: [] });
  }

  for (let i = 0; i < 80; i++) spawnParticle();

  function draw() {
    ctx.fillStyle = 'rgba(0,2,15,0.12)';
    ctx.fillRect(0, 0, W, H);
    const cx = W/2, cy = H/2, bhR = bhMass * 0.4;

    // Accretion disk
    for (let i = 0; i < 3; i++) {
      const diskGrad = ctx.createRadialGradient(cx, cy, bhR, cx, cy, bhR * 4 + i*20);
      diskGrad.addColorStop(0, `rgba(255,${80+i*40},0,${0.3-i*0.08})`);
      diskGrad.addColorStop(0.5, `rgba(255,150,0,${0.1-i*0.03})`);
      diskGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = diskGrad;
      ctx.save(); ctx.scale(1, 0.25 + i*0.05);
      ctx.beginPath(); ctx.arc(cx, cy/(0.25+i*0.05), bhR*4+i*20, 0, Math.PI*2); ctx.fill();
      ctx.restore();
    }

    // Event horizon glow
    const ehGlow = ctx.createRadialGradient(cx, cy, bhR*0.8, cx, cy, bhR*2);
    ehGlow.addColorStop(0, 'rgba(100,0,200,0.5)'); ehGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = ehGlow; ctx.beginPath(); ctx.arc(cx, cy, bhR*2, 0, Math.PI*2); ctx.fill();

    // Black hole core
    const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, bhR);
    coreGrad.addColorStop(0, '#000000'); coreGrad.addColorStop(0.7, '#000000'); coreGrad.addColorStop(1, 'rgba(80,0,120,0.5)');
    ctx.fillStyle = coreGrad; ctx.beginPath(); ctx.arc(cx, cy, bhR, 0, Math.PI*2); ctx.fill();
    // Inner ring
    ctx.strokeStyle = 'rgba(162,155,254,0.4)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, bhR + 3, 0, Math.PI*2); ctx.stroke();

    // Particles
    particles.forEach((p, i) => {
      const dx = cx - p.x, dy = cy - p.y;
      const dist = Math.hypot(dx, dy);
      const force = (bhMass * 500) / (dist * dist + 1);
      p.vx += (dx / dist) * force * 0.001;
      p.vy += (dy / dist) * force * 0.001;
      // Gravitational lensing: small lateral force
      p.vx += (-dy / dist) * force * 0.0003;
      p.vy += (dx / dist) * force * 0.0003;
      p.trail.push({x: p.x, y: p.y});
      if (p.trail.length > 12) p.trail.shift();
      p.x += p.vx; p.y += p.vy;

      // Draw trail
      p.trail.forEach((t, ti) => {
        ctx.beginPath(); ctx.arc(t.x, t.y, p.r * (ti/p.trail.length), 0, Math.PI*2);
        ctx.fillStyle = p.color.replace(')', `,${ti/p.trail.length * 0.6})`).replace('hsl', 'hsla');
        ctx.fill();
      });
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = p.color; ctx.fill();

      if (dist < bhR + 5 || p.x < -20 || p.x > W+20 || p.y < -20 || p.y > H+20) {
        particles[i] = null; spawnParticle();
      }
    });
    particles = particles.filter(Boolean);

    requestAnimationFrame(draw);
  }
  draw();

  const massSlider = $('#bh-mass');
  massSlider?.addEventListener('input', () => {
    bhMass = parseInt(massSlider.value);
    $('#bh-mass-val').textContent = bhMass + ' M☉';
  });
  const partSlider = $('#bh-particles');
  partSlider?.addEventListener('input', () => {
    const target = parseInt(partSlider.value);
    while (particles.length < target) spawnParticle();
    particles = particles.slice(0, target);
  });
}

// ─────────────────────────── Mars Rover ──────────────────────────
function initMarsRover() {
  const canvas = $('#rover-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;
  let rover = { x: 0, y: 0, angle: 0, dist: 0, battery: 100, samples: 0, speed: 0 };
  let keysDown = {};
  let rocks = [], sampleSpots = [];

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight || 520;
    rover.x = W / 2; rover.y = H / 2;
    generateTerrain();
  }
  resize(); new ResizeObserver(resize).observe(canvas.parentElement);

  function generateTerrain() {
    rocks = Array.from({length:30}, () => ({ x: rnd(20, W-20), y: rnd(20, H-20), r: rnd(5,18) }));
    sampleSpots = Array.from({length:5}, () => ({ x: rnd(50, W-50), y: rnd(50, H-50), collected: false }));
  }

  function resetRover() {
    rover = { x: W/2, y: H/2, angle: 0, dist: 0, battery: 100, samples: 0 };
    generateTerrain();
    $('#rover-distance').textContent = '0 m';
    $('#rover-battery').textContent = '100%';
    $('#rover-samples').textContent = '0';
  }

  function drawMarsGround() {
    // Sky gradient
    const sky = ctx.createLinearGradient(0,0,0,H*0.4);
    sky.addColorStop(0, '#1a0a05'); sky.addColorStop(1, '#8b3a10');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H*0.4);
    // Ground
    const ground = ctx.createLinearGradient(0, H*0.4, 0, H);
    ground.addColorStop(0, '#8b3a10'); ground.addColorStop(1, '#5a2008');
    ctx.fillStyle = ground; ctx.fillRect(0, H*0.4, W, H);
    // Surface texture dots
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    for (let i = 0; i < 200; i++) {
      ctx.beginPath(); ctx.arc((i*137)%W, H*0.4 + (i*89)%(H*0.6), rnd(0.5,2), 0, Math.PI*2); ctx.fill();
    }
    // Horizon mountains
    ctx.fillStyle = '#6b2d0e';
    ctx.beginPath(); ctx.moveTo(0, H*0.4);
    for (let x = 0; x <= W; x += 40) ctx.lineTo(x, H*0.4 - Math.sin(x*0.02)*25 - Math.sin(x*0.05)*10);
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  }

  function drawRocks() {
    rocks.forEach(rock => {
      ctx.fillStyle = '#6b2d0e';
      ctx.beginPath(); ctx.ellipse(rock.x, rock.y, rock.r*1.3, rock.r, 0, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#8b3a10';
      ctx.beginPath(); ctx.ellipse(rock.x-2, rock.y-2, rock.r*0.8, rock.r*0.6, 0, 0, Math.PI*2); ctx.fill();
    });
  }

  function drawSampleSpots() {
    sampleSpots.forEach(s => {
      if (s.collected) return;
      const pulse = 0.5 + 0.5*Math.sin(Date.now()*0.005);
      ctx.strokeStyle = `rgba(79,195,247,${0.5+pulse*0.5})`;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(s.x, s.y, 10+pulse*3, 0, Math.PI*2); ctx.stroke();
      ctx.fillStyle = 'rgba(79,195,247,0.3)';
      ctx.beginPath(); ctx.arc(s.x, s.y, 7, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#4fc3f7'; ctx.font = '10px monospace'; ctx.textAlign = 'center';
      ctx.fillText('🧪', s.x, s.y+4);
    });
  }

  function drawRoverVehicle(x, y, angle) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.ellipse(0, 10, 22, 6, 0, 0, Math.PI*2); ctx.fill();
    // Body
    ctx.fillStyle = '#c8a96e';
    ctx.fillRect(-18, -10, 36, 18); ctx.beginPath(); ctx.roundRect(-18,-10,36,18,4); ctx.fill();
    // Solar panels
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(-30, -8, 10, 14); ctx.fillRect(20, -8, 10, 14);
    // Wheels
    ctx.fillStyle = '#333';
    [[-22,-8],[-22,5],[22,-8],[22,5]].forEach(([wx,wy]) => {
      ctx.beginPath(); ctx.ellipse(wx, wy, 6, 5, Math.PI/2, 0, Math.PI*2); ctx.fill();
    });
    // Camera mast
    ctx.strokeStyle = '#aaa'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0,-10); ctx.lineTo(0,-24); ctx.stroke();
    ctx.fillStyle = '#888'; ctx.fillRect(-4,-26,8,5);
    ctx.restore();
  }

  function updateRover() {
    if (rover.battery <= 0) return;
    let moved = false;
    const speed = 3, turnSpeed = 0.06;
    if (keysDown['ArrowUp']    || keysDown['w']) { rover.x += Math.sin(rover.angle)*speed; rover.y -= Math.cos(rover.angle)*speed; moved = true; }
    if (keysDown['ArrowDown']  || keysDown['s']) { rover.x -= Math.sin(rover.angle)*speed; rover.y += Math.cos(rover.angle)*speed; moved = true; }
    if (keysDown['ArrowLeft']  || keysDown['a']) { rover.angle -= turnSpeed; }
    if (keysDown['ArrowRight'] || keysDown['d']) { rover.angle += turnSpeed; }
    if (moved) {
      rover.dist += speed * 0.1; rover.battery = Math.max(0, rover.battery - 0.05);
      $('#rover-distance').textContent = Math.round(rover.dist) + ' m';
      $('#rover-battery').textContent = Math.round(rover.battery) + '%';
    }
    rover.x = clamp(rover.x, 20, W-20);
    rover.y = clamp(rover.y, 20, H-20);
    // Auto-collect nearby samples
    sampleSpots.forEach(s => {
      if (!s.collected && Math.hypot(rover.x-s.x, rover.y-s.y) < 20) {
        s.collected = true; rover.samples++;
        $('#rover-samples').textContent = rover.samples;
        showToast('🧪 Rock sample collected!', 'success');
        sounds.correct();
      }
    });
  }

  function roverLoop() {
    ctx.clearRect(0, 0, W, H);
    drawMarsGround(); drawRocks(); drawSampleSpots();
    updateRover();
    drawRoverVehicle(rover.x, rover.y, rover.angle);
    requestAnimationFrame(roverLoop);
  }
  roverLoop();

  canvas.addEventListener('keydown', e => { keysDown[e.key] = true; e.preventDefault(); });
  canvas.addEventListener('keyup',   e => { delete keysDown[e.key]; });
  canvas.addEventListener('click',   () => canvas.focus());

  $$('.dpad-btn').forEach(btn => {
    btn.addEventListener('mousedown', () => { const d = btn.dataset.dir; if (d==='up') keysDown['ArrowUp']=true; else if(d==='down') keysDown['ArrowDown']=true; else if(d==='left') keysDown['ArrowLeft']=true; else if(d==='right') keysDown['ArrowRight']=true; });
    btn.addEventListener('mouseup', () => { delete keysDown['ArrowUp']; delete keysDown['ArrowDown']; delete keysDown['ArrowLeft']; delete keysDown['ArrowRight']; });
    btn.addEventListener('touchstart', e => { e.preventDefault(); btn.dispatchEvent(new Event('mousedown')); }, { passive: false });
    btn.addEventListener('touchend',   e => { e.preventDefault(); btn.dispatchEvent(new Event('mouseup')); }, { passive: false });
  });
  $('#rover-sample-btn')?.addEventListener('click', () => {
    const nearby = sampleSpots.find(s => !s.collected && Math.hypot(rover.x-s.x, rover.y-s.y) < 60);
    if (nearby) { nearby.collected = true; rover.samples++; $('#rover-samples').textContent = rover.samples; showToast('🧪 Sample collected!', 'success'); sounds.correct(); }
    else showToast('Move closer to a sample spot (🧪)', 'info');
  });
  $('#rover-reset-btn')?.addEventListener('click', () => { resetRover(); sounds.click(); });
}

// ─────────────────────────── Planet Scale ──────────────────────────
function initPlanetScale() {
  const canvas = $('#planets-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, compareMode = 'all', hoveredP = null;

  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight || 520; drawScale(); }
  resize(); new ResizeObserver(resize).observe(canvas.parentElement);

  function drawScale() {
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#000510'); bg.addColorStop(1,'#020820');
    ctx.fillStyle = bg; ctx.fillRect(0,0,W,H);
    // Stars
    for (let i=0;i<80;i++) {
      ctx.beginPath(); ctx.arc((i*137)%W, (i*89+10)%H, 0.8, 0, Math.PI*2);
      ctx.fillStyle=`rgba(255,255,255,${0.2+(i%5)*0.08})`; ctx.fill();
    }

    let planets = PLANET_DATA;
    if (compareMode === 'inner') planets = PLANET_DATA.slice(0,4);
    else if (compareMode === 'outer') planets = PLANET_DATA.slice(4);

    const earthD = 12742;
    const maxD = Math.max(...planets.map(p => parseInt(p.diameter)));
    const maxR = (H * 0.38) / (maxD / earthD);
    const totalPlanets = planets.length;
    const spacing = W / (totalPlanets + 1);

    planets.forEach((p, i) => {
      const diam = parseInt(p.diameter);
      const r = (diam / earthD) * maxR;
      const x = spacing * (i + 1);
      const y = H / 2;

      // Glow
      if (hoveredP === i) {
        const glow = ctx.createRadialGradient(x,y,0,x,y,r*2);
        glow.addColorStop(0, p.color + '55'); glow.addColorStop(1,'transparent');
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x,y,r*2,0,Math.PI*2); ctx.fill();
      }
      // Planet
      const grad = ctx.createRadialGradient(x-r*0.3, y-r*0.3, 0, x, y, r);
      grad.addColorStop(0,'rgba(255,255,255,0.3)'); grad.addColorStop(0.4,p.color); grad.addColorStop(1,'#000');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();

      // Saturn rings
      if (p.name === 'Saturn') {
        ctx.save(); ctx.scale(1,0.35);
        ctx.beginPath(); ctx.arc(x, y/0.35, r*2.1,0,Math.PI*2);
        ctx.strokeStyle='rgba(228,209,145,0.5)'; ctx.lineWidth=r*0.7; ctx.stroke();
        ctx.restore();
      }

      // Name + diameter
      ctx.fillStyle = hoveredP === i ? '#fff' : 'rgba(255,255,255,0.7)';
      ctx.font = `${Math.max(9,Math.min(14,r*0.5))}px Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(p.name, x, y + r + 18);
      ctx.fillStyle = 'rgba(249,202,36,0.8)';
      ctx.font = `${Math.max(8,Math.min(11,r*0.4))}px monospace`;
      ctx.fillText(p.diameter, x, y + r + 30);
    });

    // Earth reference label
    const earthIdx = planets.findIndex(p=>p.name==='Earth');
    if (earthIdx >= 0) {
      const ex = spacing*(earthIdx+1);
      ctx.fillStyle = 'rgba(79,195,247,0.5)';
      ctx.font = '9px monospace'; ctx.textAlign = 'center';
      ctx.fillText('◄ Earth ►', ex, H - 10);
    }
  }

  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX-rect.left)*(W/rect.width);
    const my = (e.clientY-rect.top)*(H/rect.height);
    let planets = PLANET_DATA;
    if (compareMode==='inner') planets=PLANET_DATA.slice(0,4);
    else if (compareMode==='outer') planets=PLANET_DATA.slice(4);
    const spacing = W/(planets.length+1);
    const earthD=12742, maxD=Math.max(...planets.map(p=>parseInt(p.diameter)));
    const maxR=(H*0.38)/(maxD/earthD);
    hoveredP = null;
    planets.forEach((p,i) => {
      const r=(parseInt(p.diameter)/earthD)*maxR;
      if (Math.hypot(mx-spacing*(i+1), my-H/2) < r+10) { hoveredP = i; canvas.style.cursor='pointer'; }
    });
    if (hoveredP===null) canvas.style.cursor='default';
    drawScale();
  });

  $$('[data-planet-compare]').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('[data-planet-compare]').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      compareMode = btn.dataset.planetCompare;
      drawScale(); sounds.click();
    });
  });
}

// ============================================================
// K. QUIZ ENGINE
// ============================================================
class QuizEngine {
  constructor() {
    this.questions = [];
    this.currentIdx = 0;
    this.score = 0;
    this.answered = [];
    this.startTime = 0;
    this.answered_flags = [];
  }

  generate() {
    const shuffled = shuffle(QUIZ_BANK);
    this.questions = shuffled.slice(0, 30);
    this.currentIdx = 0;
    this.score = 0;
    this.answered = [];
    this.answered_flags = [];
    this.startTime = Date.now();
  }

  get currentQuestion() { return this.questions[this.currentIdx]; }
  get isComplete()      { return this.currentIdx >= this.questions.length; }
  get progressPct()     { return (this.currentIdx / this.questions.length) * 100; }
}

const quiz = new QuizEngine();

function initQuiz() {
  $('#start-quiz-btn')?.addEventListener('click', startQuiz);
  $('#quiz-next-btn')?.addEventListener('click', nextQuestion);
  $('#retry-quiz-btn')?.addEventListener('click', () => {
    $('#quiz-results').style.display = 'none';
    $('#quiz-start').style.display = 'block';
    sounds.click();
  });
  $('#view-achievements-btn')?.addEventListener('click', () => {
    scrollToEl($('#achievements')); sounds.click();
  });
}

function startQuiz() {
  quiz.generate();
  $('#quiz-start').style.display = 'none';
  $('#quiz-active').style.display = 'block';
  $('#quiz-results').style.display = 'none';
  renderQuestion();
  sounds.click();
  unlockAchievement('rocket-scientist');
}

function renderQuestion() {
  if (quiz.isComplete) { showResults(); return; }
  const q = quiz.currentQuestion;
  const prog = quiz.progressPct;

  $('#quiz-progress-fill').style.width = prog + '%';
  $('#quiz-counter').textContent = `Question ${quiz.currentIdx + 1} of ${quiz.questions.length}`;
  $('#quiz-score-live').textContent = `Score: ${quiz.score}`;
  $('#q-category').textContent = q.category;
  $('#q-text').textContent = q.question;
  $('#quiz-next-btn').style.display = 'none';

  const optionsEl = $('#q-options');
  optionsEl.innerHTML = '';

  if (q.type === 'truefalse') {
    ['True', 'False'].forEach((opt, i) => {
      const btn = createOptionBtn(opt, String.fromCharCode(65+i), q);
      optionsEl.appendChild(btn);
    });
  } else if (q.type === 'multiple') {
    shuffle(q.options).forEach((opt, i) => {
      const btn = createOptionBtn(opt, String.fromCharCode(65+i), q);
      optionsEl.appendChild(btn);
    });
  }

  // Animate card
  const card = $('#quiz-question-card');
  card.style.opacity = '0'; card.style.transform = 'translateX(30px)';
  setTimeout(() => { card.style.transition = 'opacity 0.3s, transform 0.3s'; card.style.opacity = '1'; card.style.transform = 'translateX(0)'; }, 10);
}

function createOptionBtn(opt, letter, q) {
  const btn = document.createElement('button');
  btn.className = 'option-btn';
  btn.innerHTML = `<span class="option-letter">${letter}</span>${opt}`;
  btn.setAttribute('role', 'radio');
  btn.setAttribute('aria-checked', 'false');

  btn.addEventListener('click', () => {
    const isCorrect = opt === q.answer;
    // Disable all options
    $$('.option-btn').forEach(b => { b.disabled = true; b.setAttribute('aria-checked', 'false'); });
    btn.setAttribute('aria-checked', 'true');

    // Mark answers
    $$('.option-btn').forEach(b => {
      if (b.textContent.includes(q.answer)) b.classList.add('correct');
    });
    if (!isCorrect) btn.classList.add('wrong');
    else btn.classList.add('correct');

    if (isCorrect) { quiz.score++; sounds.correct(); }
    else { sounds.wrong(); }

    quiz.answered.push({ question: q.question, yourAnswer: opt, correctAnswer: q.answer, correct: isCorrect, explanation: q.explanation });
    quiz.answered_flags.push(isCorrect);

    $('#quiz-score-live').textContent = `Score: ${quiz.score}`;
    setTimeout(() => { $('#quiz-next-btn').style.display = 'block'; }, 600);
  });
  return btn;
}

function nextQuestion() {
  quiz.currentIdx++;
  renderQuestion();
  sounds.click();
}

function showResults() {
  const elapsed = Math.round((Date.now() - quiz.startTime) / 1000);
  const pct = Math.round((quiz.score / quiz.questions.length) * 100);
  const grade = pct >= 95 ? 'A+' : pct >= 85 ? 'A' : pct >= 75 ? 'B' : pct >= 65 ? 'C' : pct >= 55 ? 'D' : 'F';
  const trophy = pct >= 95 ? '🏆' : pct >= 75 ? '🌟' : pct >= 50 ? '🚀' : '🌌';

  $('#quiz-active').style.display = 'none';
  $('#quiz-results').style.display = 'block';

  $('#results-trophy').textContent = trophy;
  $('#results-title').textContent = pct >= 80 ? 'Outstanding Mission!' : pct >= 60 ? 'Mission Complete!' : 'Mission Debriefing';
  $('#results-grade').textContent = grade;
  $('#rs-correct').textContent = quiz.score;
  $('#rs-wrong').textContent = quiz.questions.length - quiz.score;
  $('#rs-time').textContent = elapsed + 's';

  // Animate score ring
  const circle = $('#score-ring-circle');
  const circumference = 339.3;
  const offset = circumference - (pct / 100) * circumference;
  circle.style.strokeDashoffset = circumference;
  circle.style.transition = 'stroke-dashoffset 1.5s ease';
  setTimeout(() => { circle.style.strokeDashoffset = offset; }, 100);
  animateCounter($('#results-percent'), pct, 1500);
  $('#results-percent').dataset.suffix = '%';

  // Answer review
  const review = $('#results-review');
  review.innerHTML = quiz.answered.map(a =>
    `<div class="review-item ${a.correct ? 'correct' : 'wrong'}">
       <div class="review-q">${a.correct ? '✅' : '❌'} ${a.question}</div>
       ${!a.correct ? `<div class="review-a">Your answer: ${a.yourAnswer} | Correct: ${a.correctAnswer}</div>` : ''}
       <div class="review-exp">${a.explanation}</div>
     </div>`
  ).join('');

  // Unlock achievements
  if (pct === 100) unlockAchievement('perfect-score');
  if (pct >= 80) unlockAchievement('master-of-space');

  // Save score
  STATE.quizScores.push({ score: quiz.score, pct, grade, date: new Date().toISOString() });
  save.scores();

  sounds.achieve();
  showToast(`🎓 Quiz complete! You scored ${pct}% (${grade})`, 'success', 5000);
}

// ============================================================
// L. ACHIEVEMENTS SYSTEM
// ============================================================
function initAchievements() {
  renderAchievements();
  updateCompletionProgress();
  // Night owl check
  const hour = new Date().getHours();
  if (hour >= 22 || hour < 4) unlockAchievement('night-owl');
  // First visit
  STATE.visitCount++;
  localStorage.setItem('sm_visits', STATE.visitCount);
  unlockAchievement('first-visit');
  $('#visit-num').textContent = STATE.visitCount.toLocaleString();
}

function renderAchievements() {
  const grid = $('#achievements-grid');
  if (!grid) return;
  grid.innerHTML = ACHIEVEMENTS.map(a => {
    const unlocked = STATE.achievements.includes(a.id);
    return `<div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}" role="listitem" aria-label="${a.title}: ${unlocked ? 'Unlocked' : 'Locked'}">
      ${unlocked ? '<div class="achievement-unlock-badge">✓</div>' : ''}
      <div class="achievement-icon">${a.icon}</div>
      <div class="achievement-title">${a.title}</div>
      <div class="achievement-desc">${a.description}</div>
    </div>`;
  }).join('');
  updateCompletionProgress();
}

function unlockAchievement(id) {
  if (STATE.achievements.includes(id)) return;
  const achieve = ACHIEVEMENTS.find(a => a.id === id);
  if (!achieve) return;
  STATE.achievements.push(id);
  save.achieves();
  renderAchievements();
  showToast(`🏅 Achievement Unlocked: <strong>${achieve.icon} ${achieve.title}</strong>`, 'achievement', 5000);
  sounds.achieve();
}

function checkAchievements() {
  const viewed = STATE.exhibitsViewed.length;
  if (viewed >= 1)  unlockAchievement('astronaut');    // rename: 5 viewed
  if (viewed >= 5)  unlockAchievement('astronaut');
  if (viewed >= 15) unlockAchievement('historian');
  if (STATE.exhibitsViewed.includes('apollo-11')) unlockAchievement('moon-walker');
  if (viewed >= TIMELINE_EVENTS.length) unlockAchievement('completionist');
}

function updateCompletionProgress() {
  const pct = Math.round((STATE.achievements.length / ACHIEVEMENTS.length) * 100);
  $('#completion-percent').textContent = pct + '%';
  const fill = $('#ap-fill');
  if (fill) { fill.style.width = '0%'; setTimeout(() => { fill.style.width = pct + '%'; }, 300); }
}

// ============================================================
// M. AI MUSEUM GUIDE — ARIA
// ============================================================
class ARIAGuide {
  constructor() {
    this.open = false;
    this.voiceEnabled = STATE.voiceEnabled;
    this.synth = window.speechSynthesis;
    this.recognition = null;
    this.initRecognition();
  }

  initRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    this.recognition = new SpeechRecognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = false;
    this.recognition.lang = 'en-US';
    this.recognition.onresult = e => {
      const text = e.results[0][0].transcript;
      this.addUserMessage(text);
      this.processInput(text);
      $('#ai-voice-indicator').style.display = 'none';
    };
    this.recognition.onend = () => { $('#ai-voice-indicator').style.display = 'none'; };
    this.recognition.onerror = () => { $('#ai-voice-indicator').style.display = 'none'; showToast('Voice recognition error — try typing instead', 'error'); };
  }

  toggle() {
    this.open = !this.open;
    const win = $('#ai-chat-window');
    win.style.display = this.open ? 'flex' : 'none';
    $('#ai-toggle-btn').setAttribute('aria-expanded', this.open);
    if (this.open && $('#ai-messages').children.length === 0) {
      setTimeout(() => this.greet(), 400);
    }
    unlockAchievement('ai-chat');
    sounds.click();
  }

  greet() {
    this.addARIAMessage(AI_KNOWLEDGE.greet);
    if (this.voiceEnabled) this.speak(AI_KNOWLEDGE.greet.substring(0, 200));
  }

  addARIAMessage(text) {
    const msg = document.createElement('div');
    msg.className = 'ai-msg aria typing-cursor';
    const msgs = $('#ai-messages');
    msgs.appendChild(msg);
    msgs.scrollTop = msgs.scrollHeight;
    this.typeText(msg, text, () => msg.classList.remove('typing-cursor'));
  }

  addUserMessage(text) {
    const msg = document.createElement('div');
    msg.className = 'ai-msg user';
    msg.textContent = text;
    const msgs = $('#ai-messages');
    msgs.appendChild(msg);
    msgs.scrollTop = msgs.scrollHeight;
  }

  typeText(el, text, cb) {
    el.textContent = '';
    let i = 0;
    const speed = Math.max(10, 40 - text.length * 0.1);
    const interval = setInterval(() => {
      el.textContent += text[i++];
      if (i >= text.length) { clearInterval(interval); if (cb) cb(); }
    }, speed);
  }

  speak(text) {
    if (!this.voiceEnabled || !this.synth) return;
    this.synth.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.rate = 1.0; utt.pitch = 1.1; utt.volume = 0.8;
    const voices = this.synth.getVoices();
    const preferred = voices.find(v => v.name.includes('Google') && v.lang.startsWith('en')) || voices[0];
    if (preferred) utt.voice = preferred;
    this.synth.speak(utt);
  }

  processInput(text) {
    const lower = text.toLowerCase().trim();

    // Navigation commands
    const navKey = Object.keys(AI_KNOWLEDGE.navigation).find(k => lower.includes(k));
    if (navKey) {
      const eventId = AI_KNOWLEDGE.navigation[navKey];
      const event = TIMELINE_EVENTS.find(e => e.id === eventId);
      const el = document.getElementById(eventId);
      if (el && event) {
        this.addARIAMessage(`Taking you to: **${event.title}** (${event.year})`);
        setTimeout(() => { scrollToEl(el); toggleExhibit(eventId, el, event.title); }, 800);
        if (this.voiceEnabled) this.speak(`Taking you to ${event.title}`);
        return;
      }
    }

    // Quiz command
    if (lower.includes('quiz') || lower.includes('test') || lower.includes('challenge')) {
      this.addARIAMessage("Starting the Space Knowledge Challenge! Scroll down to the quiz section, or I'll take you there now. 🚀");
      setTimeout(() => scrollToEl($('#quiz-section')), 800);
      if (this.voiceEnabled) this.speak("Let's test your space knowledge!");
      return;
    }

    // Year query
    const yearMatch = lower.match(/\b(1[6-9]\d{2}|20[0-3]\d)\b/);
    if (yearMatch) {
      const year = parseInt(yearMatch[0]);
      const events = TIMELINE_EVENTS.filter(e => Math.abs(e.year - year) <= 2);
      if (events.length > 0) {
        const summary = events.map(e => `**${e.year}: ${e.title}**`).join('; ');
        this.addARIAMessage(`Around ${year}, these events occurred: ${summary}. Ask me for more details on any of them!`);
        if (this.voiceEnabled) this.speak(`Around ${year}, ${events[0].title} was a key moment.`);
        return;
      }
    }

    // Knowledge lookup
    const knowledgeKey = Object.keys(AI_KNOWLEDGE.keywords).find(k => lower.includes(k));
    if (knowledgeKey) {
      const response = AI_KNOWLEDGE.keywords[knowledgeKey];
      this.addARIAMessage(response);
      if (this.voiceEnabled) this.speak(response.substring(0, 300));
      return;
    }

    // Greet / hello
    if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
      this.addARIAMessage("Hello, space explorer! 👋 I'm ARIA, your AI Museum Guide. You can ask me about any mission, astronaut, or event in the museum. What would you like to know?");
      return;
    }

    // Help
    if (lower.includes('help') || lower.includes('what can you do') || lower.includes('commands')) {
      this.addARIAMessage("I can help you with:\n• **Navigate**: 'Take me to Apollo 11'\n• **Learn**: 'Tell me about Sputnik'\n• **Quiz**: 'Start the quiz'\n• **Year**: 'What happened in 1969?'\n• **Person**: 'Who was first in space?'\n\nTry speaking or typing any question about space history!");
      return;
    }

    // Fallback
    const fallbacks = [
      "That's a fascinating question! While I may not have that specific answer, you can explore our full timeline for comprehensive information on all space missions from 1609 to today.",
      "I'm still learning! Try asking about specific missions like 'Tell me about Hubble', astronauts like 'Who was Valentina Tereshkova?', or navigate with 'Take me to the ISS'.",
      "Great question! You can find detailed information in our timeline exhibits. Try 'Take me to [mission name]' or ask about any specific event or astronaut.",
    ];
    this.addARIAMessage(fallbacks[rndInt(0, fallbacks.length - 1)]);
    if (this.voiceEnabled) this.speak("Try asking about a specific mission or astronaut!");
  }
}

let aria;
function initAIGuide() {
  aria = new ARIAGuide();
  $('#ai-toggle-btn')?.addEventListener('click', () => aria.toggle());
  $('#ai-close-btn')?.addEventListener('click',  () => { aria.open = false; $('#ai-chat-window').style.display = 'none'; $('#ai-toggle-btn').setAttribute('aria-expanded', 'false'); });

  $('#ai-send-btn')?.addEventListener('click', sendAIMessage);
  $('#ai-input')?.addEventListener('keydown', e => { if (e.key === 'Enter') sendAIMessage(); });

  $('#ai-voice-btn')?.addEventListener('click', () => {
    aria.voiceEnabled = !aria.voiceEnabled;
    STATE.voiceEnabled = aria.voiceEnabled;
    localStorage.setItem('sm_voice', aria.voiceEnabled);
    $('#ai-voice-btn').textContent = aria.voiceEnabled ? '🔈' : '🔇';
    if (!aria.voiceEnabled && window.speechSynthesis) window.speechSynthesis.cancel();
    showToast(aria.voiceEnabled ? '🔈 Voice responses on' : '🔇 Voice responses off');
  });

  $('#ai-mic-btn')?.addEventListener('click', () => {
    if (!aria.recognition) { showToast('Voice recognition not supported in this browser', 'error'); return; }
    $('#ai-voice-indicator').style.display = 'flex';
    try { aria.recognition.start(); }
    catch(e) { aria.recognition.stop(); setTimeout(() => aria.recognition.start(), 300); }
    sounds.click();
  });

  $$('.ai-quick-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const prompt = btn.dataset.prompt;
      aria.addUserMessage(prompt);
      aria.processInput(prompt);
      sounds.click();
    });
  });
}

function sendAIMessage() {
  const input = $('#ai-input');
  const text = input.value.trim();
  if (!text) return;
  aria.addUserMessage(text);
  input.value = '';
  setTimeout(() => aria.processInput(text), 300);
  sounds.click();
}

// ============================================================
// N. FOOTER & MISC
// ============================================================
function initFooter() {
  // Last exhibit tracking
  let lastExhibit = localStorage.getItem('sm_last_exhibit');
  if (lastExhibit) {
    const event = TIMELINE_EVENTS.find(e => e.id === lastExhibit);
    if (event) $('#last-exhibit').textContent = `${event.year}: ${event.title}`;
  }

  // Track last scrolled exhibit
  window.addEventListener('scroll', () => {
    const visible = TIMELINE_EVENTS.find(ev => {
      const el = document.getElementById(ev.id);
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.7 && r.bottom > 0;
    });
    if (visible) {
      localStorage.setItem('sm_last_exhibit', visible.id);
      $('#last-exhibit').textContent = `${visible.year}: ${visible.title}`;
    }
  }, { passive: true });
}

// Begin Journey CTA smooth scroll
function initCTAButtons() {
  $('#begin-journey-btn')?.addEventListener('click', e => {
    e.preventDefault(); scrollToEl($('#timeline')); sounds.click();
  });
}

// ============================================================
// O. MAIN INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Loading screen
  initLoadingScreen();

  // Canvas backgrounds
  initStarfield();
  initNebula();

  // Core UI
  initNav();
  initCTAButtons();

  // Content
  initTimeline();

  // Simulations
  initSimulations();

  // Quiz
  initQuiz();

  // Achievements
  initAchievements();

  // AI Guide
  initAIGuide();

  // Footer
  initFooter();

  // Audio init on first interaction
  document.addEventListener('click', () => {
    if (!audioCtx) initAudio();
  }, { once: true });

  // Last scroll position restore
  const lastPos = localStorage.getItem('sm_scroll_pos');
  if (lastPos) {
    setTimeout(() => window.scrollTo({ top: parseInt(lastPos), behavior: 'smooth' }), 1500);
  }
  window.addEventListener('beforeunload', () => {
    localStorage.setItem('sm_scroll_pos', window.scrollY);
  });

  // Keyboard navigation support
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      $$('.modal-overlay').forEach(m => m.style.display = 'none');
      if (aria?.open) aria.toggle();
    }
  });

  // Resize handler for simulations
  window.addEventListener('resize', () => {
    // Re-draw planet scale on resize
    if (STATE.activeSimulation === 'planets') {
      // Will be handled by ResizeObserver
    }
  });

  console.log('%c🚀 THE ONLINE SPACE MUSEUM', 'font-size:1.5rem;color:#a29bfe;font-weight:bold;font-family:monospace;');
  console.log('%cWelcome, Space Explorer! Explore the cosmos from your browser.', 'color:#4fc3f7;font-family:monospace;');
  console.log('%cCommands: scrollToEl(), unlockAchievement(id), quiz.generate()', 'color:#f9ca24;font-size:0.8rem;');
});

// ============================================================
// P. GLOBAL HELPERS (used in HTML onclick attributes)
// ============================================================
window.scrollToEl = scrollToEl;
window.unlockAchievement = unlockAchievement;
window.toggleExhibit = toggleExhibit;
