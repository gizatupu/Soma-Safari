import { allTopics, subjectById, totalsForGrade } from '../data/index.js?v=25';
import { getProfile, completeDaily, awardBonus } from '../store.js?v=25';
import { startQuiz } from '../quiz-engine.js?v=25';
import { shuffle, esc, toast, todayKey } from '../util.js?v=25';
import { badgeToast, levelUpModal } from './quiz.js?v=25';
import { pageHead } from '../components.js?v=25';

function buildQuestions(grade) {
  const topics = shuffle(allTopics(grade)).slice(0, 5);
  return topics.map(t => {
    const q = t.quiz[Math.floor(Math.random() * t.quiz.length)];
    const subj = subjectById(grade, t.subjectId);
    return { ...q, eyebrow: subj.short, emoji: t.emoji };
  });
}

export default function challenge(params, ctx) {
  const p = getProfile();
  const totals = totalsForGrade(p.grade);
  const doneToday = p.dailyDone === todayKey();
  const questions = buildQuestions(p.grade);

  const html = `<div class="quiz-wrap">
    ${pageHead('Daily challenge', 'Five questions. One bonus.', `A quick mix of ${totals.areas} learning areas from Grade ${p.grade}.`)}
    <div id="challengeRoot"></div>
  </div>`;

  return {
    html,
    mount(root) {
      const holder = root.querySelector('#challengeRoot');
      holder.innerHTML = `
        <div class="card" style="text-align:center;padding:28px 20px">
          <div style="font-size:60px;line-height:1;margin-bottom:8px">🎯</div>
          <h2 style="font-size:22px">Today's challenge</h2>
          <p class="small muted" style="max-width:420px;margin:8px auto 18px">
            5 questions from different learning areas. Answer carefully — every correct answer earns XP and coins.
          </p>
          <div class="result-grid" style="max-width:420px;margin:0 auto 18px">
            <div class="rstat"><b>5</b><span>Questions</span></div>
            <div class="rstat"><b>+30</b><span>Bonus XP</span></div>
            <div class="rstat"><b>${doneToday ? '✓' : '—'}</b><span>Today</span></div>
          </div>
          ${doneToday ? `<div class="chip ok" style="margin-bottom:14px">✓ Bonus already earned today — practice still counts!</div>` : ''}
          <button class="btn btn-coral btn-lg btn-block" id="startChallenge" style="max-width:360px;margin:0 auto">Start challenge 🚀</button>
        </div>`;

      holder.querySelector('#startChallenge').addEventListener('click', () => {
        holder.innerHTML = '<div id="quizInner"></div>';
        startQuiz(holder.querySelector('#quizInner'), {
          questions,
          emoji: '🎯',
          eyebrow: 'Daily challenge',
          backHref: '#/challenge',
          nextHref: '#/progress',
          nextLabel: 'See my progress',
          onQuit: () => ctx.rerender(),
          masteredMsg: "You have mastered today's challenge.",
          onComplete(res) {
            const daily = completeDaily();
            const bonus = awardBonus(res.score * 3, res.score * 2);
            ctx.refreshChrome();
            if (daily.newBadges?.length) badgeToast(daily.newBadges);
            if (bonus.newBadges?.length) badgeToast(bonus.newBadges);
            return {
              xp: daily.xp + bonus.xp,
              coins: daily.coins + bonus.coins,
              extraHtml: `<div class="card tight" style="margin-top:12px;text-align:center">
                <b>${daily.already ? 'Daily bonus already claimed today' : '🎁 Daily bonus claimed: +30 XP'}</b>
                <div class="small muted">Come back tomorrow for a new challenge.</div>
              </div>`,
            };
          },
        });
      });
    },
  };
}
