import { getProfile, gradeStats, levelInfo, weakTopics, activityLast14, BADGES, subjectStats } from '../store.js?v=25';
import { allTopics, subjectById, totalsForGrade } from '../data/index.js?v=25';
import { pageHead, statCard, progressBar, chevron } from '../components.js?v=25';
import { esc, fmtMinutes } from '../util.js?v=25';

export default function progressView() {
  const p = getProfile();
  const gs = gradeStats(p.grade);
  const lvl = levelInfo(p.xp);
  const totals = totalsForGrade(p.grade);
  const weak = weakTopics(p.grade, 4);
  const activity = activityLast14();
  const maxAct = Math.max(1, ...activity.map(a => a.count));
  const earnedBadges = BADGES.filter(b => p.badges.includes(b.id));
  const nextTopics = allTopics(p.grade).filter(t => !p.progress[t.id]?.learned).slice(0, 3);

  const donutColor = gs.accuracy >= 80 ? '#17B26A' : gs.accuracy >= 50 ? '#FFC53D' : '#FF7A59';

  const html = `
    ${pageHead('Performance', 'Your progress', `Grade ${p.grade} · ${lvl.title} · Level ${lvl.level}`,
      `<span class="chip">${p.avatar} ${esc(p.name)}</span>`)}

    <div class="stat-grid">
      ${statCard('🗺️', gs.coverage + '%', 'Syllabus coverage', '#EFEBFF')}
      ${statCard('📘', gs.learned + '/' + totals.topics, 'Topics learned', '#E7FAF1')}
      ${statCard('🎯', gs.accuracy + '%', 'Quiz accuracy', '#E9F0FF')}
      ${statCard('⏱️', fmtMinutes(p.minutes || 0), 'Time learning', '#FFF4E5')}
      ${statCard('⭐', gs.stars, 'Stars collected', '#FFF9E0')}
      ${statCard('🏅', earnedBadges.length + '/' + BADGES.length, 'Badges earned', '#FDEFF7')}
    </div>

    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));margin-top:16px">
      <div class="chart-card">
        <h3>Coverage of Grade ${p.grade}</h3>
        <div class="sub">${gs.learned} of ${totals.topics} topics learned</div>
        <div class="donut" style="--p:${gs.coverage};--dc:#6C4DF6"><div class="d-in"><b>${gs.coverage}%</b><span>Covered</span></div></div>
        <div class="hstack" style="justify-content:center;gap:16px;margin-top:14px;font-size:11px;font-weight:800;color:var(--muted)">
          <span>📘 ${gs.learned} learned</span><span>⏳ ${totals.topics - gs.learned} to go</span>
        </div>
      </div>
      <div class="chart-card">
        <h3>Quiz accuracy</h3>
        <div class="sub">${gs.quizzes} quiz${gs.quizzes === 1 ? '' : 'zes'} completed</div>
        <div class="donut" style="--p:${gs.accuracy};--dc:${donutColor}"><div class="d-in"><b>${gs.accuracy}%</b><span>Correct</span></div></div>
        <div class="hstack" style="justify-content:center;margin-top:14px;font-size:11px;font-weight:800;color:var(--muted)">
          <span>${gs.accuracy >= 80 ? 'Excellent — keep it up!' : gs.accuracy >= 50 ? 'Good — review tricky topics' : 'Read lessons again to improve'}</span>
        </div>
      </div>
    </div>

    <div class="section-head"><h2>Coverage by learning area</h2><span class="chip gray">${gs.subjects.length} areas</span></div>
    <div class="chart-card">
      ${gs.subjects.map(({ subject: s, learned, pct, stars }) => `
        <div class="coverage-row">
          <div class="cr-ico" style="background:${s.soft}">${s.emoji}</div>
          <div class="cr-body">
            <div class="hstack" style="justify-content:space-between;gap:8px">
              <b>${esc(s.name)}</b>
              <span class="tiny" style="color:${s.color};font-weight:900">${learned}/${s.topics.length}</span>
            </div>
            ${progressBar(pct)}
          </div>
          <div class="cr-val">${pct}%</div>
        </div>`).join('')}
    </div>

    <div class="section-head"><h2>Activity</h2><span class="chip gray">Last 14 days</span></div>
    <div class="chart-card">
      <div class="sub">Quizzes completed each day</div>
      <div class="bars">
        ${activity.map(a => `<div class="bar-col">
          <div class="bar ${a.count ? '' : 'empty'}" style="height:${a.count ? Math.max(8, (a.count / maxAct) * 100) : 3}%" title="${a.count} quiz${a.count === 1 ? '' : 'zes'}"></div>
          <span class="bl">${a.day}</span>
        </div>`).join('')}
      </div>
    </div>

    ${weak.length ? `<div class="section-head"><h2>Needs practice</h2><span class="chip sun">Focus here</span></div>
    <div>
      ${weak.map(w => {
        const s = subjectById(p.grade, w.topic.subjectId);
        return `<div class="weak-item">
          <span class="wi">${w.topic.emoji}</span>
          <div style="flex:1;min-width:0"><b>${esc(w.topic.title)}</b><span>${esc(s.short)} · best ${w.pct}%</span></div>
          <button class="btn btn-coral btn-sm" data-nav="#/quiz/${w.topic.id}">Retry</button>
        </div>`;
      }).join('')}
    </div>` : ''}

    ${nextTopics.length ? `<div class="section-head"><h2>Recommended next</h2><span class="chip ok">Fresh topics</span></div>
    <div class="topic-list">
      ${nextTopics.map(t => {
        const s = subjectById(p.grade, t.subjectId);
        return `<button class="topic-row" style="--sc:${s.color};--sc-soft:${s.soft}" data-nav="#/topic/${t.id}">
          <div class="tr-num">${t.emoji}</div>
          <div class="tr-body"><b>${esc(t.title)}</b><span>${esc(s.short)} · ${t.quiz.length} questions</span></div>
          <div class="tr-go">${chevron(18)}</div>
        </button>`;
      }).join('')}
    </div>` : ''}

    <div class="card" style="margin-top:18px;display:flex;align-items:center;gap:14px;flex-wrap:wrap">
      <div style="font-size:34px">🏆</div>
      <div style="flex:1;min-width:180px">
        <b>${earnedBadges.length} badge${earnedBadges.length === 1 ? '' : 's'} unlocked</b>
        <div class="small muted">${earnedBadges.length ? earnedBadges.slice(0, 5).map(b => b.icon).join(' ') : 'Complete quizzes and keep a streak to earn badges.'}</div>
      </div>
      <button class="btn btn-ghost btn-sm" data-nav="#/rewards">View rewards →</button>
    </div>
    <div style="height:20px"></div>
  `;

  return { html };
}
