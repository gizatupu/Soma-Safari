import { topicById, subjectById } from '../data/index.js?v=25';
import { getProfile, markLearned, addSeconds } from '../store.js?v=25';
import { diagramSVG } from '../diagrams.js?v=25';
import { esc, toast, confetti, sfx } from '../util.js?v=25';
import { badgeToast } from './quiz.js?v=25';

const LEVEL_LABEL = { 1: 'Starter', 2: 'Building up', 3: 'Challenge' };

function figure(spec) {
  if (!spec) return '';
  return `<div class="diagram-card">
    <div class="d-title">🖼️ ${esc(spec.caption || 'Look closely')}</div>
    ${diagramSVG(spec)}
  </div>`;
}

export default function topicView(params, ctx) {
  const p = getProfile();
  const topic = topicById(params[0]);
  if (!topic) {
    return { html: `<div class="empty"><span class="e-ico">📭</span><b>Topic not found</b><button class="btn btn-primary" style="margin-top:14px" data-nav="#/learn">Back to learning areas</button></div>` };
  }
  const subject = subjectById(topic.grade, topic.subjectId);
  const entry = p.progress[topic.id] || {};
  const idx = subject.topics.findIndex(t => t.id === topic.id);
  const prev = subject.topics[idx - 1];
  const next = subject.topics[idx + 1];

  const deep = topic.deep || {};
  const goal = deep.goal || (topic.summary.endsWith('.') ? topic.summary : `${topic.summary}.`);
  const steps = (deep.steps && deep.steps.length) ? deep.steps : topic.sections.map(s => s.h);
  const watch = deep.watch || '';
  const pro = deep.pro || '';
  const fig2 = deep.fig
    ? (Array.isArray(deep.fig)
      ? { type: deep.fig[0], labels: deep.fig[1] || [], caption: deep.fig[2] || '' }
      : deep.fig)
    : null;

  const minutes = Math.max(3, Math.round(topic.sections.length * 1.2 + (topic.examples?.length || 0) * 0.8));
  const check = topic.quiz[0];

  const sectionsHtml = topic.sections.map((sec, i) => `
    <section class="lesson-section">
      <h3><span class="n" style="background:${subject.color}">${i + 1}</span>${esc(sec.h)}</h3>
      <p>${esc(sec.p)}</p>
    </section>
    ${i === 0 ? figure(topic.diagram) : ''}
  `).join('');

  const html = `
    <button class="btn btn-ghost btn-sm" style="margin-bottom:14px" data-nav="#/subject/${subject.id}">← ${esc(subject.short)}</button>

    <section class="lesson-hero" style="--sc:${subject.color}">
      <span class="lh-emoji">${topic.emoji}</span>
      <h1>${esc(topic.title)}</h1>
      <p>${esc(topic.summary)}</p>
      <div class="meta">
        <span>${subject.emoji} ${esc(subject.short)}</span>
        <span>🎚️ ${LEVEL_LABEL[topic.level] || 'Starter'}</span>
        <span>⏱️ ${minutes} min</span>
        ${topic.examples?.length ? `<span>✏️ ${topic.examples.length} examples</span>` : ''}
        <span>❓ ${topic.quiz.length} questions</span>
        ${entry.learned ? '<span>✅ Learned</span>' : ''}
        ${entry.bestPct != null ? `<span>🏅 Best ${entry.bestPct}%</span>` : ''}
      </div>
    </section>

    <div class="lesson-body">
      <section class="goal-card" style="--sc:${subject.color}">
        <div class="g-ico">🎯</div>
        <div>
          <b>By the end of this lesson you can:</b>
          <p>${esc(goal)}</p>
        </div>
      </section>

      <h2 class="stage-h"><span>1</span>Understand it</h2>
      ${sectionsHtml}

      <section class="lesson-section">
        <h3><span class="n" style="background:${subject.color}">2</span>How to do it, step by step</h3>
        <ol class="steps-list">
          ${steps.map((s, i) => `<li><span class="sn">${i + 1}</span><span>${esc(s)}</span></li>`).join('')}
        </ol>
      </section>

      ${(watch || pro) ? `<section class="lesson-section">
        <h3><span class="n" style="background:${subject.color}">3</span>Teacher's notes</h3>
        ${watch ? `<div class="note bad"><span class="ni">⚠️</span><div><b>Watch out</b><p>${esc(watch)}</p></div></div>` : ''}
        ${pro ? `<div class="note good"><span class="ni">💡</span><div><b>Pro move</b><p>${esc(pro)}</p></div></div>` : ''}
      </section>` : ''}

      ${fig2 ? figure(fig2) : ''}

      ${topic.examples?.length ? `<section class="lesson-section">
        <h3><span class="n" style="background:${subject.color}">4</span>Practise with examples</h3>
        <div class="examples">
          ${topic.examples.map((ex, i) => `<div class="ex-card"><b>${i + 1}. ${esc(ex.h)}</b><p>${esc(ex.p)}</p></div>`).join('')}
        </div>
      </section>` : ''}

      <section class="lesson-section">
        <h3><span class="n" style="background:${subject.color}">5</span>Master it — three levels</h3>
        <div class="ladder">
          <div class="tier t1">
            <span class="badge">Level 1 · Start</span>
            <p>Read the lesson once. Point at each part of the picture and name it. Say these words aloud: <b>${esc((topic.vocab || []).slice(0, 3).join(', ') || topic.title)}</b>.</p>
          </div>
          <div class="tier t2">
            <span class="badge">Level 2 · Practise</span>
            <p>Cover the worked examples and do them again on paper. Then answer the quick check below without looking back.</p>
          </div>
          <div class="tier t3">
            <span class="badge">Level 3 · Go pro</span>
            <p>${esc(pro || 'Use this idea in a new situation.')} Then explain it to someone at home in your own words.</p>
          </div>
        </div>
      </section>

      ${check ? `<section class="lesson-section quickcheck" data-answer="${check.a}">
        <h3><span class="n" style="background:${subject.color}">✓</span>Quick check</h3>
        <p class="qc-q">${esc(check.q)}</p>
        <div class="qc-opts">
          ${check.o.map((o, i) => `<button class="qc-opt" data-i="${i}"><span class="l">${'ABCD'[i]}</span><span>${esc(o)}</span></button>`).join('')}
        </div>
        <div class="qc-fb" hidden></div>
      </section>` : ''}

      <section class="lesson-section">
        <h3><span class="n" style="background:${subject.color}">★</span>Key facts to remember</h3>
        <div class="facts">
          ${topic.facts.map(f => `<div class="fact ok"><span class="fi">✅</span><span>${esc(f)}</span></div>`).join('')}
        </div>
      </section>

      ${topic.vocab?.length ? `<section class="lesson-section">
        <h3><span class="n" style="background:${subject.color}">Aa</span>New words</h3>
        <div class="vocab">${topic.vocab.map(w => `<span class="word">${esc(w)}</span>`).join('')}</div>
      </section>` : ''}
    </div>

    <div class="lesson-actions">
      <div class="inner">
        <button class="btn btn-ghost" id="learnBtn">${entry.learned ? '✅ Learned' : 'Mark as learned'}</button>
        <button class="btn btn-primary" data-nav="#/quiz/${topic.id}">Take quiz 🎯</button>
      </div>
    </div>

    <div class="hstack" style="margin-top:18px;justify-content:space-between;gap:10px;flex-wrap:wrap">
      ${prev ? `<button class="btn btn-ghost btn-sm" data-nav="#/topic/${prev.id}">← ${esc(prev.title)}</button>` : '<span></span>'}
      ${next ? `<button class="btn btn-ghost btn-sm" data-nav="#/topic/${next.id}">${esc(next.title)} →</button>` : ''}
    </div>
    <div style="height:18px"></div>
  `;

  return {
    html,
    mount(root) {
      const started = Date.now();
      ctx.onLeave(() => addSeconds(topic.id, Math.round((Date.now() - started) / 1000)));

      root.querySelector('#learnBtn').addEventListener('click', () => {
        const res = markLearned(topic.id);
        ctx.refreshChrome();
        if (res.gained) {
          sfx.star();
          confetti(45);
          toast(`Topic learned! +${res.gained} XP`, '✅', 2000);
          if (res.newBadges?.length) badgeToast(res.newBadges);
        } else {
          toast('Already marked as learned', '👍', 1600);
        }
        ctx.rerender();
      });

      const qc = root.querySelector('.quickcheck');
      if (qc) {
        const answer = Number(qc.dataset.answer);
        const fb = qc.querySelector('.qc-fb');
        qc.querySelectorAll('.qc-opt').forEach(btn => {
          btn.addEventListener('click', () => {
            if (qc.classList.contains('done')) return;
            qc.classList.add('done');
            const picked = Number(btn.dataset.i);
            qc.querySelectorAll('.qc-opt').forEach((b, i) => {
              b.disabled = true;
              if (i === answer) b.classList.add('right');
              else if (i === picked) b.classList.add('wrong');
            });
            const ok = picked === answer;
            ok ? sfx.correct?.() : sfx.wrong?.();
            fb.hidden = false;
            fb.className = `qc-fb ${ok ? 'ok' : 'bad'}`;
            fb.innerHTML = `<b>${ok ? 'Correct!' : 'Not quite.'}</b> ${esc(check.e || '')}`;
          });
        });
      }
    },
  };
}
