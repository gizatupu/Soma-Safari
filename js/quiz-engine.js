/* Reusable multiple-choice quiz engine with instant feedback */
import { esc, shuffle, sfx, confetti, emojiBurst } from './util.js?v=25';

function prepare(q) {
  return {
    q: q.q,
    e: q.e,
    opts: shuffle(q.o.map((text, idx) => ({ text, correct: idx === q.a }))),
  };
}

export function startQuiz(root, cfg) {
  const questions = cfg.questions.map(prepare);
  const total = questions.length;
  let i = 0, score = 0, locked = false;
  const answers = [];
  const started = Date.now();

  function header() {
    return `<div class="quiz-top">
      <span class="qcount">Question ${i + 1} of ${total}</span>
      <div class="dots">${questions.map((_, k) => {
        const cls = k < i ? (answers[k]?.correct ? 'done' : 'bad') : k === i ? 'now' : '';
        return `<i class="${cls}"></i>`;
      }).join('')}</div>
      <button class="btn btn-ghost btn-sm" data-quit>✕</button>
    </div>`;
  }

  function questionView() {
    const item = questions[i];
    root.innerHTML = `${header()}
      <div class="q-card">
        <span class="q-tag">${cfg.emoji || '🎯'} ${esc(cfg.eyebrow || 'Quick quiz')}</span>
        <span class="q-tier ${i < total / 3 ? 't1' : i < (2 * total) / 3 ? 't2' : 't3'}">${i < total / 3 ? 'Warm-up' : i < (2 * total) / 3 ? 'Getting harder' : 'Challenge'}</span>
        <h2>${esc(item.q)}</h2>
        <div class="options">
          ${item.opts.map((o, k) => `<button class="option" data-k="${k}">
            <span class="key">${'ABCD'[k]}</span><span>${esc(o.text)}</span><span class="mark"></span>
          </button>`).join('')}
        </div>
        <div id="feedback"></div>
        <div class="quiz-foot">
          <span class="hint" id="hint">Choose one answer</span>
          <button class="btn btn-primary" id="nextBtn" disabled>${i === total - 1 ? 'See results' : 'Next'} →</button>
        </div>
      </div>`;

    root.querySelectorAll('.option').forEach(btn => btn.addEventListener('click', () => choose(btn)));
    root.querySelector('#nextBtn').addEventListener('click', next);
    root.querySelector('[data-quit]').addEventListener('click', () => {
      if (confirm('Leave this quiz? Your answers so far will not be saved.')) cfg.onQuit ? cfg.onQuit() : (location.hash = cfg.backHref || '#/home');
    });
  }

  function choose(btn) {
    if (locked) return;
    locked = true;
    const item = questions[i];
    const k = Number(btn.dataset.k);
    const correct = item.opts[k].correct;
    answers[i] = { k, correct };
    if (correct) score++;

    root.querySelectorAll('.option').forEach((b, idx) => {
      b.classList.add('locked');
      if (item.opts[idx].correct) {
        b.classList.add('correct');
        b.querySelector('.mark').textContent = '✓';
      }
    });
    if (!correct) {
      btn.classList.add('wrong');
      btn.querySelector('.mark').textContent = '✕';
    }

    const fb = root.querySelector('#feedback');
    fb.innerHTML = `<div class="feedback ${correct ? 'good' : 'bad'}">
      <div class="fi">${correct ? '🎉' : '💡'}</div>
      <div><b>${correct ? 'Correct!' : 'Not quite.'}</b><p>${esc(item.e || '')}</p></div>
    </div>`;

    if (correct) { sfx.correct(); emojiBurst('⭐', 5); }
    else { sfx.wrong(); }

    const nextBtn = root.querySelector('#nextBtn');
    nextBtn.disabled = false;
    root.querySelector('#hint').textContent = correct ? 'Great job!' : 'Read the explanation, then continue';
    nextBtn.focus({ preventScroll: true });
  }

  function next() {
    if (i < total - 1) {
      i++;
      locked = false;
      questionView();
    } else {
      finish();
    }
  }

  function finish() {
    const seconds = Math.round((Date.now() - started) / 1000);
    const pct = Math.round((score / total) * 100);
    const stars = pct >= 90 ? 3 : pct >= 60 ? 2 : pct > 0 ? 1 : 0;
    const result = cfg.onComplete ? cfg.onComplete({ score, total, pct, seconds, stars }) : {};

    if (pct >= 60) { confetti(90); sfx.star(); }
    if (pct === 100) emojiBurst('🎉', 10);

    const title = pct === 100 ? 'Perfect score!' : pct >= 80 ? 'Brilliant work!' : pct >= 60 ? 'Well done!' : pct > 0 ? 'Good try!' : 'Keep practising';
    const msg = pct >= 90 ? (cfg.masteredMsg || 'You have mastered this topic.') : pct >= 60 ? 'You are getting stronger. Review and try again.' : 'Read the lesson again, then retry the quiz.';

    root.innerHTML = `
      <div class="result-hero">
        <div class="stars">${[0, 1, 2].map(n => `<span class="st ${n < stars ? 'on' : ''}" style="animation-delay:${n * 0.15}s">⭐</span>`).join('')}</div>
        <h1>${title}</h1>
        <p>${msg}</p>
        <div class="score-big">${pct}%<small> · ${score}/${total}</small></div>
      </div>

      <div class="result-grid">
        <div class="rstat"><b style="color:#6C4DF6">+${result.xp || 0}</b><span>XP earned</span></div>
        <div class="rstat"><b style="color:#D97706">+${result.coins || 0}</b><span>Coins</span></div>
        <div class="rstat"><b style="color:#059669">${stars}/3</b><span>Stars</span></div>
      </div>

      ${result.extraHtml || ''}

      <div class="card" style="margin-top:14px">
        <div class="hstack" style="justify-content:space-between;margin-bottom:10px">
          <b style="font-size:14px">Review your answers</b>
          <span class="chip ${pct >= 60 ? 'ok' : 'sun'}">${score} correct</span>
        </div>
        <div class="review">
          ${questions.map((item, k) => {
            const a = answers[k];
            const correctText = item.opts.find(o => o.correct)?.text || '';
            return `<div class="rev ${a?.correct ? 'good' : 'bad'}">
              <div class="ri">${a?.correct ? '✓' : '✕'}</div>
              <div><b>${esc(item.q)}</b><span>Answer: ${esc(correctText)}</span></div>
            </div>`;
          }).join('')}
        </div>
      </div>

      <div class="hstack" style="margin-top:16px;flex-wrap:wrap">
        <button class="btn btn-ghost" id="retryBtn">🔄 Try again</button>
        ${cfg.nextHref ? `<button class="btn btn-primary" id="nextTopicBtn">${esc(cfg.nextLabel || 'Next topic')} →</button>` : ''}
        <button class="btn" id="homeBtn" style="margin-left:auto">🏠 Home</button>
      </div>
      <div style="height:10px"></div>`;

    root.querySelector('#retryBtn').addEventListener('click', () => startQuiz(root, cfg));
    const nt = root.querySelector('#nextTopicBtn');
    if (nt) nt.addEventListener('click', () => { location.hash = cfg.nextHref; });
    root.querySelector('#homeBtn').addEventListener('click', () => { location.hash = '#/home'; });
  }

  questionView();
}
