import { subjectsFor, subjectById, searchTopics, totalsForGrade } from '../data/index.js?v=25';
import { getProfile, subjectStats } from '../store.js?v=25';
import { subjectCard, pageHead, topicRow } from '../components.js?v=25';
import { esc } from '../util.js?v=25';

const EXTRA = ['digital', 'financial', 'indigenous'];

export default function learn(params, ctx) {
  const p = getProfile();
  const subjects = subjectsFor(p.grade);
  const totals = totalsForGrade(p.grade);
  const core = subjects.filter(s => !EXTRA.includes(s.id));
  const extra = subjects.filter(s => EXTRA.includes(s.id));
  const learned = subjects.reduce((a, s) => a + subjectStats(p.grade, s.id).learned, 0);

  const html = `
    ${pageHead('Grade ' + p.grade, 'Learning areas', `${subjects.length} areas · ${totals.topics} topics · ${totals.questions} quiz questions`)}
    <div class="card tight" style="margin-bottom:16px">
      <div class="hstack" style="gap:10px">
        <span style="font-size:20px">🔍</span>
        <input id="learnSearch" type="search" placeholder="Search a topic, e.g. fractions, water, greetings…"
          style="flex:1;border:none;outline:none;background:transparent;font-family:inherit;font-size:15px;font-weight:700;color:var(--ink)" />
      </div>
    </div>

    <div id="learnBody">
      <div class="hstack" style="justify-content:space-between;margin:0 2px 10px">
        <h2 style="font-size:17px">Core learning areas</h2>
        <span class="chip gray">${learned}/${totals.topics} learned</span>
      </div>
      <div class="subject-grid">
        ${core.map(s => subjectCard(s, subjectStats(p.grade, s.id))).join('')}
      </div>

      ${extra.length ? `<div class="section-head"><h2>Extra learning areas</h2><span class="chip sun">✨ Beyond the syllabus</span></div>
      <div class="subject-grid">
        ${extra.map(s => subjectCard(s, subjectStats(p.grade, s.id))).join('')}
      </div>` : ''}

      <div class="card" style="margin-top:18px;background:linear-gradient(135deg,#F4F0FF,#FFF6FB)">
        <div class="hstack" style="gap:10px;margin-bottom:8px"><span style="font-size:22px">🧠</span><b>Learning tip</b></div>
        <p class="small" style="color:var(--ink-2);font-weight:700;line-height:1.55">
          Study one topic at a time. Read the lesson, look at the diagram, then take the quiz.
          You earn XP for every correct answer and a star for each topic you master.
        </p>
      </div>
    </div>
  `;

  return {
    html,
    mount(root) {
      const input = root.querySelector('#learnSearch');
      const body = root.querySelector('#learnBody');
      let timer;
      input.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          const q = input.value.trim();
          if (!q) { ctx.rerender(); return; }
          const results = searchTopics(p.grade, q);
          body.innerHTML = results.length
            ? `<div class="hstack" style="justify-content:space-between;margin:0 2px 10px">
                 <h2 style="font-size:17px">${results.length} result${results.length === 1 ? '' : 's'} for “${esc(q)}”</h2>
                 <button class="btn btn-ghost btn-sm" id="clearSearch">Clear</button>
               </div>
               <div class="topic-list">
                 ${results.map(t => topicRow(t, p.progress[t.id], subjectById(p.grade, t.subjectId), t.index + 1)).join('')}
               </div>`
            : `<div class="empty"><span class="e-ico">🔎</span><b>No topics found</b><div class="small">Try another word, like “plants” or “money”.</div></div>`;
          const clear = body.querySelector('#clearSearch');
          if (clear) clear.addEventListener('click', () => { input.value = ''; ctx.rerender(); });
        }, 160);
      });
    },
  };
}
