import { getProfile, levelInfo } from './store.js?v=25';
import { esc, toast, isSoundOn, setSound, sfx } from './util.js?v=25';
import home from './views/home.js?v=25';
import learn from './views/learn.js?v=25';
import subjectView from './views/subject.js?v=25';
import topicView from './views/topic.js?v=25';
import quizView from './views/quiz.js?v=25';
import progressView from './views/progress.js?v=25';
import rewardsView from './views/rewards.js?v=25';
import challengeView from './views/challenge.js?v=25';
import { openProfileModal } from './views/profile.js?v=25';

const viewEl = document.getElementById('view');
const topbarEl = document.getElementById('topbar');
const tabbarEl = document.getElementById('tabbar');

const TABS = [
  { id: 'home', icon: '🏠', label: 'Home', href: '#/home' },
  { id: 'learn', icon: '📚', label: 'Learn', href: '#/learn' },
  { id: 'challenge', icon: '🎯', label: 'Challenge', href: '#/challenge' },
  { id: 'progress', icon: '📊', label: 'Progress', href: '#/progress' },
  { id: 'rewards', icon: '🏆', label: 'Rewards', href: '#/rewards' },
];

const ROUTES = [
  { name: 'home', match: p => !p.length || p[0] === 'home', view: home },
  { name: 'learn', match: p => p[0] === 'learn', view: learn },
  { name: 'subject', match: p => p[0] === 'subject', view: subjectView },
  { name: 'topic', match: p => p[0] === 'topic', view: topicView },
  { name: 'quiz', match: p => p[0] === 'quiz', view: quizView },
  { name: 'progress', match: p => p[0] === 'progress', view: progressView },
  { name: 'rewards', match: p => p[0] === 'rewards', view: rewardsView },
  { name: 'challenge', match: p => p[0] === 'challenge', view: challengeView },
];

let leaveHooks = [];

function go(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}

function onLeave(fn) { leaveHooks.push(fn); }

function runLeaveHooks() {
  leaveHooks.forEach(fn => { try { fn(); } catch (e) { console.warn(e); } });
  leaveHooks = [];
}

export function renderTopbar() {
  const p = getProfile();
  const lvl = levelInfo(p.xp);
  topbarEl.innerHTML = `
    <button class="brand" data-nav="#/home" aria-label="Soma Safari home">
      <span class="logo">🦁</span>
      <span class="name">Soma Safari<small>Learn · Play · Grow</small></span>
    </button>
    <div class="spacer"></div>
    <div class="stat-pill streak" title="Day streak">🔥 ${p.streak}</div>
    <div class="stat-pill coins hide-sm" title="Coins">🪙 ${p.coins}</div>
    <div class="stat-pill xp" title="Experience points">⚡ ${p.xp}</div>
    <button class="stat-pill" data-action="sound" title="Sound ${isSoundOn() ? 'on' : 'off'}" aria-label="Toggle sound">${isSoundOn() ? '🔊' : '🔇'}</button>
    <button class="avatar-btn" data-action="profile" title="${esc(p.name)} · Level ${lvl.level}" aria-label="Switch profile">${p.avatar}</button>
  `;
}

function renderTabbar(active) {
  tabbarEl.innerHTML = TABS.map(t => `
    <button class="tab ${t.id === active ? 'active' : ''}" data-nav="${t.href}" aria-current="${t.id === active ? 'page' : 'false'}">
      <span class="t-ico">${t.icon}</span><span>${t.label}</span>
    </button>`).join('');
}

function parseRoute() {
  const raw = location.hash.replace(/^#/, '') || '/home';
  return raw.split('/').filter(Boolean).map(decodeURIComponent);
}

function render() {
  runLeaveHooks();
  const parts = parseRoute();
  const route = ROUTES.find(r => r.match(parts)) || ROUTES[0];
  const params = parts.slice(1);
  const ctx = { go, rerender: render, refreshChrome: renderTopbar, onLeave };
  let out;
  try {
    out = route.view(params, ctx);
  } catch (err) {
    console.error(err);
    out = { html: `<div class="empty"><span class="e-ico">😵</span><b>Something went wrong</b><div class="small">${esc(err.message)}</div></div>` };
  }
  renderTopbar();
  renderTabbar(route.name === 'subject' || route.name === 'topic' || route.name === 'quiz' ? 'learn' : route.name);
  viewEl.innerHTML = out.html;
  if (out.mount) out.mount(viewEl, ctx);
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}

/* global navigation */
document.addEventListener('click', e => {
  const nav = e.target.closest('[data-nav]');
  if (nav) {
    e.preventDefault();
    sfx.tap();
    go(nav.getAttribute('data-nav'));
    return;
  }
  const act = e.target.closest('[data-action]');
  if (act) {
    const action = act.getAttribute('data-action');
    if (action === 'profile') { sfx.tap(); openProfileModal(); }
    if (action === 'sound') {
      setSound(!isSoundOn());
      if (isSoundOn()) sfx.tap();
      renderTopbar();
      toast(isSoundOn() ? 'Sound on' : 'Sound off', isSoundOn() ? '🔊' : '🔇', 1200);
    }
  }
});

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', render);
if (document.readyState !== 'loading') render();

/* service worker-free offline hint */
window.addEventListener('online', () => toast('Back online', '🌐', 1500));
