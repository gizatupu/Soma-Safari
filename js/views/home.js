import { getProfile, gradeStats, levelInfo, nextTopic, subjectStats, activityLast14 } from '../store.js?v=25';
import { subjectsFor, subjectById, totalsForGrade } from '../data/index.js?v=25';
import { subjectCard, progressBar, chevron } from '../components.js?v=25';
import { esc, starString } from '../util.js?v=25';

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function home() {
  const p = getProfile();
  const lvl = levelInfo(p.xp);
  const stats = gradeStats(p.grade);
  const totals = totalsForGrade(p.grade);
  const next = nextTopic(p.grade);
  const nextSubj = next ? subjectById(p.grade, next.subjectId) : null;
  const dailyDone = p.dailyDone === new Date().toISOString().slice(0, 10);
  const recent = activityLast14();
  const activeDays = recent.filter(d => d.count > 0).length;

  const html = `
    <section class="hero">
      <div class="h-inner">
        <div class="h-avatar">${p.avatar}</div>
        <div>
          <h1>${greeting()}, ${esc(p.name)}! 👋</h1>
          <p>${lvl.title} · Level ${lvl.level} · ${p.grade === 2 ? 'Lower Primary' : p.grade <= 3 ? 'Lower Primary' : 'Upper Primary'}</p>
        </div>
        <div class="h-side"><span class="grade-chip">🎒 Grade ${p.grade}</span></div>
      </div>
      <div class="xpbar">
        <div class="lbl"><span>${p.xp} XP</span><span>${lvl.toNext} XP to Level ${lvl.level + 1}</span></div>
        <div class="track"><i style="width:${lvl.pct}%"></i></div>
      </div>
    </section>

    <div class="stat-grid" style="margin-top:14px">
      <div class="stat"><div class="s-ico" style="background:#FFE9D6">🔥</div><b>${p.streak}</b><span>Day streak</span></div>
      <div class="stat"><div class="s-ico" style="background:#FFF6D6">🪙</div><b>${p.coins}</b><span>Coins</span></div>
      <div class="stat"><div class="s-ico" style="background:#E7FAF1">📘</div><b>${stats.learned}/${totals.topics}</b><span>Topics learned</span></div>
      <div class="stat"><div class="s-ico" style="background:#E9F0FF">🎯</div><b>${stats.accuracy}%</b><span>Quiz accuracy</span></div>
    </div>

    <div class="section-head"><h2>${stats.learned ? 'Continue learning' : 'Start your adventure'}</h2>
      <button class="link" data-nav="#/learn">All areas →</button></div>
    ${next ? `<button class="continue-card" style="--sc-soft:${nextSubj.soft}" data-nav="#/topic/${next.id}">
      <div class="cc-ico" style="background:${nextSubj.soft}">${next.emoji}</div>
      <div class="cc-body">
        <b>${esc(next.title)}</b>
        <span>${esc(nextSubj.name)} · ${next.quiz.length} quiz questions</span>
      </div>
      <div class="go">${chevron(20)}</div>
    </button>` : ''}

    <div class="section-head"><h2>Daily challenge</h2><span class="chip ${dailyDone ? 'ok' : 'sun'}">${dailyDone ? '✓ Done today' : '+30 XP'}</span></div>
    <button class="continue-card" style="background:linear-gradient(135deg,#FF8A66,#FF6B4A);color:#fff" data-nav="#/challenge">
      <div class="cc-ico" style="background:rgba(255,255,255,.22);font-size:30px">🎯</div>
      <div class="cc-body">
        <b style="color:#fff">${dailyDone ? 'Challenge complete — come back tomorrow!' : '5 quick questions from your grade'}</b>
        <span style="color:rgba(255,255,255,.85)">${dailyDone ? 'You earned your daily bonus' : 'Mixed learning areas · 2 minutes'}</span>
      </div>
      <div class="go" style="background:#fff;color:#FF6B4A">${dailyDone ? '✓' : chevron(20)}</div>
    </button>

    <div class="section-head"><h2>Your learning areas</h2><span class="chip gray">${totals.areas} areas · ${totals.topics} topics</span></div>
    <div class="subject-grid">
      ${subjectsFor(p.grade).map(s => subjectCard(s, subjectStats(p.grade, s.id))).join('')}
    </div>

    <div class="section-head"><h2>This fortnight</h2><span class="chip gray">${activeDays} active day${activeDays === 1 ? '' : 's'}</span></div>
    <div class="card tight">
      <div class="heat" aria-label="Activity over the last 14 days">
        ${recent.map(d => `<i class="${d.count === 0 ? '' : d.count < 2 ? 'l2' : 'l4'}" title="${d.count} quiz${d.count === 1 ? '' : 'zes'} on ${d.key}"></i>`).join('')}
      </div>
      <div class="hstack" style="justify-content:space-between;margin-top:10px">
        <span class="tiny muted">14 days ago</span>
        <span class="tiny bold" style="color:var(--brand)">Keep the streak alive 🔥</span>
        <span class="tiny muted">Today</span>
      </div>
    </div>

    <div style="height:20px"></div>
  `;

  return { html };
}
