/* Small reusable HTML builders */
import { esc } from './util.js?v=25';

export function ring(pct, color = 'var(--brand)', size = 54) {
  return `<div class="ring" style="--p:${pct};--rc:${color};--sz:${size}px"><span>${pct}%</span></div>`;
}

export function progressBar(pct, cls = '') {
  return `<div class="progress ${cls}"><i style="width:${Math.min(100, Math.max(0, pct))}%"></i></div>`;
}

export function subjectCard(s, st) {
  return `<button class="subject-card" style="--sc:${s.color};--sc-soft:${s.soft}" data-nav="#/subject/${s.grade}/${s.id}">
    <div class="sc-top">
      <div class="sc-emoji">${s.emoji}</div>
      ${ring(st.pct, s.color, 48)}
    </div>
    <div>
      <h3>${esc(s.name)}</h3>
      <div class="sc-sub">${s.topics.length} topic${s.topics.length === 1 ? '' : 's'} · ${st.learned} learned</div>
    </div>
  </button>`;
}

export function chevron(size = 18) {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>`;
}

export function statCard(icon, value, label, soft = '#F1EDFF') {
  return `<div class="stat"><div class="s-ico" style="background:${soft}">${icon}</div><b>${value}</b><span>${label}</span></div>`;
}

export function starsRow(n, max = 3) {
  return `<span class="tr-stars" aria-label="${n} of ${max} stars">${'★'.repeat(n)}${'☆'.repeat(Math.max(0, max - n))}</span>`;
}

export function topicRow(t, entry, subject, num) {
  const learned = entry?.learned;
  const stars = entry?.stars || 0;
  const pct = entry?.bestPct;
  const sub = learned
    ? `Learned${pct != null ? ` · best ${pct}%` : ''}`
    : (entry?.attempts ? `Started · ${entry.attempts} attempt${entry.attempts > 1 ? 's' : ''}` : `${t.quiz.length} questions · ${t.sections.length} sections`);
  return `<button class="topic-row ${learned ? 'done' : ''}" style="--sc:${subject.color};--sc-soft:${subject.soft}" data-nav="#/topic/${t.id}">
    <div class="tr-num">${learned ? '✓' : num}</div>
    <div class="tr-body">
      <b>${esc(t.title)} <i class="tr-lvl l${t.level || 1}">L${t.level || 1}</i></b>
      <span>${sub}</span>
    </div>
    ${stars ? starsRow(stars) : ''}
    <div class="tr-go">${chevron(18)}</div>
  </button>`;
}

export function pageHead(eyebrow, title, sub, right = '') {
  return `<div class="page-head">
    <div><span class="eyebrow">${esc(eyebrow)}</span><h1>${esc(title)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}</div>
    ${right}
  </div>`;
}

export function emptyState(icon, title, text) {
  return `<div class="empty"><span class="e-ico">${icon}</span><b>${esc(title)}</b><div class="small" style="margin-top:6px">${esc(text)}</div></div>`;
}
