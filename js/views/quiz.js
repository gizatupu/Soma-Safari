import { topicById, subjectById } from '../data/index.js?v=25';
import { recordQuiz, markLearned } from '../store.js?v=25';
import { startQuiz } from '../quiz-engine.js?v=25';
import { esc, openModal, toast, confetti } from '../util.js?v=25';

export function levelUpModal(level) {
  confetti(110);
  openModal(`<div class="center" style="padding:8px 4px">
    <div style="font-size:64px;line-height:1;margin-bottom:6px">🏆</div>
    <h2 style="font-size:26px">Level up!</h2>
    <p class="sub" style="margin-bottom:6px">You reached Level ${level.level}</p>
    <div class="chip" style="font-size:13px;padding:8px 16px">${esc(level.title)}</div>
    <p class="small muted" style="margin-top:14px">Keep learning to unlock the next level.</p>
    <button class="btn btn-primary btn-block" style="margin-top:18px" onclick="this.closest('.modal-back').remove()">Let's go 🚀</button>
  </div>`);
}

export function badgeToast(badges) {
  badges.forEach((b, i) => setTimeout(() => toast(`Badge unlocked: ${b.name}`, b.icon, 3200), i * 700));
}

export default function quiz(params, ctx) {
  const topic = topicById(params[0]);
  if (!topic) {
    return { html: `<div class="empty"><span class="e-ico">🔍</span><b>Quiz not found</b><div class="small">Go back and choose a topic.</div></div>` };
  }
  const subject = subjectById(topic.grade, topic.subjectId);
  const idx = subject.topics.findIndex(t => t.id === topic.id);
  const next = subject.topics[idx + 1] || null;

  const html = `<div class="quiz-wrap">
    <div class="hstack" style="margin-bottom:12px;flex-wrap:wrap">
      <button class="btn btn-ghost btn-sm" data-nav="#/topic/${topic.id}">← Lesson</button>
      <span class="chip" style="background:${subject.soft};color:${subject.color}">${subject.emoji} ${esc(subject.short)}</span>
      <span class="chip gray">${topic.quiz.length} questions</span>
    </div>
    <div id="quizRoot"></div>
  </div>`;

  return {
    html,
    mount(root) {
      startQuiz(root.querySelector('#quizRoot'), {
        questions: topic.quiz,
        emoji: topic.emoji,
        eyebrow: `${subject.short} · ${topic.title}`,
        backHref: `#/topic/${topic.id}`,
        nextHref: next ? `#/topic/${next.id}` : '#/home',
        nextLabel: next ? 'Next topic' : 'Back home',
        onQuit: () => { location.hash = `#/topic/${topic.id}`; },
        onComplete(res) {
          const out = recordQuiz({ topicId: topic.id, score: res.score, total: res.total, seconds: res.seconds });
          if (res.pct >= 60) markLearned(topic.id);
          ctx.refreshChrome();
          if (out.leveledUp) setTimeout(() => levelUpModal(out.level), 350);
          if (out.newBadges?.length) badgeToast(out.newBadges);
          return {
            xp: out.xp,
            coins: out.coins,
            extraHtml: out.isBest && res.pct > 0
              ? `<div class="card tight" style="margin-top:12px;text-align:center"><b style="color:#059669">✨ New personal best!</b><div class="small muted">You improved your score for this topic.</div></div>`
              : '',
          };
        },
      });
    },
  };
}
