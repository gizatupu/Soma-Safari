import { subjectById } from '../data/index.js?v=25';
import { getProfile, subjectStats } from '../store.js?v=25';
import { topicRow, progressBar } from '../components.js?v=25';
import { esc } from '../util.js?v=25';

const EXTRA = ['digital', 'financial', 'indigenous'];

export default function subjectView(params, ctx) {
  const p = getProfile();
  const id = params.length >= 2 ? params[1] : params[0];
  const s = subjectById(p.grade, id);
  if (!s) {
    return { html: `<div class="empty"><span class="e-ico">📭</span><b>Learning area not found</b><div class="small">It may belong to another grade.</div><button class="btn btn-primary" style="margin-top:14px" data-nav="#/learn">Back to learning areas</button></div>` };
  }
  const st = subjectStats(p.grade, s.id);
  const firstUnlearned = s.topics.find(t => !(p.progress[t.id]?.learned)) || s.topics[0];

  const html = `
    <button class="btn btn-ghost btn-sm" style="margin-bottom:14px" data-nav="#/learn">← All learning areas</button>

    <section class="lesson-hero" style="--sc:${s.color}">
      <span class="lh-emoji">${s.emoji}</span>
      <h1>${esc(s.name)}</h1>
      <p>${esc(s.blurb)}</p>
      <div class="meta">
        <span>📚 ${s.topics.length} topics</span>
        <span>✅ ${st.learned} learned</span>
        <span>⭐ ${st.stars} stars</span>
        <span>🎯 ${st.bestAvg}% best average</span>
        ${EXTRA.includes(s.id) ? '<span>✨ Extra area</span>' : ''}
      </div>
      <div style="margin-top:16px;position:relative;z-index:1">
        <div class="hstack" style="justify-content:space-between;font-size:11.5px;font-weight:800;margin-bottom:6px"><span>Coverage</span><span>${st.pct}%</span></div>
        <div class="progress" style="background:rgba(255,255,255,.25)"><i style="width:${st.pct}%;background:#fff"></i></div>
      </div>
    </section>

    <div class="hstack" style="margin:18px 2px 10px;justify-content:space-between">
      <h2 style="font-size:18px">Topics in this area</h2>
      <button class="btn btn-primary btn-sm" data-nav="#/topic/${firstUnlearned.id}">${st.learned ? 'Review' : 'Start'} →</button>
    </div>

    <div class="topic-list">
      ${s.topics.map((t, i) => topicRow(t, p.progress[t.id], s, i + 1)).join('')}
    </div>

    <div class="card" style="margin-top:16px;background:linear-gradient(135deg,#FFFDF5,#FFF8E6)">
      <div class="hstack" style="gap:10px;margin-bottom:8px"><span style="font-size:22px">💡</span><b>How to learn this area well</b></div>
      <div class="facts">
        <div class="fact"><span class="fi num">1</span><span>Read each lesson and study the diagram carefully.</span></div>
        <div class="fact"><span class="fi num">2</span><span>Say the key words aloud and explain them in your own words.</span></div>
        <div class="fact"><span class="fi num">3</span><span>Take the quiz. If you score below 60%, read the lesson again and retry.</span></div>
      </div>
    </div>
    <div style="height:16px"></div>
  `;

  return { html };
}
