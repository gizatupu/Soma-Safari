/* Shared UI utilities: DOM, sound, confetti, toasts, modals, storage */

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export function node(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

export function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function storage(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}

export function persist(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* quota */ }
}

/* ------------------------------------------------------------------ audio */
let audioCtx = null;
let soundOn = storage('soma.sound', true);

export function isSoundOn() { return soundOn; }

export function setSound(on) {
  soundOn = on;
  persist('soma.sound', on);
}

function ctx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = ctx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime + start);
  g.gain.setValueAtTime(0.0001, ac.currentTime + start);
  g.gain.exponentialRampToValueAtTime(gain, ac.currentTime + start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + start + dur);
  osc.connect(g); g.connect(ac.destination);
  osc.start(ac.currentTime + start);
  osc.stop(ac.currentTime + start + dur + 0.02);
}

export const sfx = {
  tap() { if (soundOn) tone(620, 0, 0.06, 'triangle', 0.06); },
  correct() { if (!soundOn) return; tone(659, 0, 0.12, 'triangle'); tone(880, 0.1, 0.18, 'triangle'); },
  wrong() { if (!soundOn) return; tone(200, 0, 0.16, 'sawtooth', 0.08); tone(150, 0.12, 0.2, 'sawtooth', 0.07); },
  coin() { if (!soundOn) return; tone(988, 0, 0.07, 'square', 0.05); tone(1319, 0.06, 0.1, 'square', 0.05); },
  level() { if (!soundOn) return; [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.22, 'triangle', 0.14)); },
  star() { if (!soundOn) return; [784, 988, 1175].forEach((f, i) => tone(f, i * 0.08, 0.2, 'sine', 0.1)); },
};

/* --------------------------------------------------------------- confetti */
const COLORS = ['#6C4DF6', '#FF7A59', '#FFC53D', '#22C7A9', '#3DA5F4', '#FF6FB5', '#8AC926'];

export function confetti(count = 70) {
  const root = document.getElementById('fx-root');
  if (!root) return;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('i');
    p.className = 'confetti';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.top = '-20px';
    p.style.background = COLORS[i % COLORS.length];
    p.style.setProperty('--dx', (Math.random() * 260 - 130) + 'px');
    p.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
    p.style.animationDelay = (Math.random() * 0.4) + 's';
    p.style.opacity = 0.9;
    if (i % 3 === 0) p.style.borderRadius = '50%';
    root.appendChild(p);
    setTimeout(() => p.remove(), 3800);
  }
}

export function emojiBurst(emoji = '⭐', count = 8) {
  const root = document.getElementById('fx-root');
  if (!root) return;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.className = 'pop-emoji';
    s.textContent = emoji;
    s.style.left = (30 + Math.random() * 40) + 'vw';
    s.style.bottom = (20 + Math.random() * 20) + 'vh';
    s.style.animationDelay = (Math.random() * 0.3) + 's';
    root.appendChild(s);
    setTimeout(() => s.remove(), 1600);
  }
}

/* ------------------------------------------------------------------ toast */
export function toast(msg, icon = '✨', ms = 2400) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const t = node(`<div class="toast"><span>${icon}</span><span>${esc(msg)}</span></div>`);
  root.appendChild(t);
  setTimeout(() => {
    t.classList.add('out');
    setTimeout(() => t.remove(), 320);
  }, ms);
}

/* ------------------------------------------------------------------ modal */
export function openModal(html, opts = {}) {
  closeModal();
  const back = node(`<div class="modal-back"><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`);
  back.addEventListener('click', e => { if (e.target === back && opts.dismissible !== false) closeModal(); });
  document.getElementById('modal-root').appendChild(back);
  if (opts.onMount) opts.onMount(back);
  const focusable = back.querySelector('button, input, select, [tabindex]');
  if (focusable) setTimeout(() => focusable.focus(), 60);
  document.addEventListener('keydown', escHandler);
  return back;
}

function escHandler(e) { if (e.key === 'Escape') closeModal(); }

export function closeModal() {
  const root = document.getElementById('modal-root');
  if (root) root.innerHTML = '';
  document.removeEventListener('keydown', escHandler);
}

/* ------------------------------------------------------------- formatting */
export function stars(score, total) {
  if (!total) return 0;
  const p = score / total;
  if (p >= 0.9) return 3;
  if (p >= 0.6) return 2;
  if (p > 0) return 1;
  return 0;
}

export function starString(n, max = 3) {
  return '★'.repeat(n) + '☆'.repeat(Math.max(0, max - n));
}

export function fmtMinutes(mins) {
  if (mins < 1) return '0m';
  if (mins < 60) return Math.round(mins) + 'm';
  const h = Math.floor(mins / 60), m = Math.round(mins % 60);
  return `${h}h ${m}m`;
}

export function todayKey(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

export function daysBetween(a, b) {
  return Math.round((new Date(b) - new Date(a)) / 86400000);
}
