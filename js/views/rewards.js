import { getProfile, levelInfo, BADGES, gradeStats, AVATARS, updateProfile, subjectStats } from '../store.js?v=25';
import { subjectsFor } from '../data/index.js?v=25';
import { pageHead, statCard } from '../components.js?v=25';
import { esc, toast, sfx } from '../util.js?v=25';

export default function rewardsView(params, ctx) {
  const p = getProfile();
  const lvl = levelInfo(p.xp);
  const gs = gradeStats(p.grade);
  const earned = new Set(p.badges);
  const subjects = subjectsFor(p.grade);

  const html = `
    ${pageHead('Rewards', 'Your trophy shelf', 'Earn XP, stars and badges as you learn.')}

    <div class="level-card">
      <div class="lv-badge">${['🐣', '🌟', '🐆', '🐘', '🎓', '🦁', '🧭', '👑'][Math.min(lvl.level - 1, 7)]}</div>
      <div style="flex:1;min-width:180px">
        <h2>Level ${lvl.level} · ${esc(lvl.title)}</h2>
        <p>${p.xp} XP earned · ${lvl.toNext} XP to the next level</p>
        <div class="lv-prog">
          <div class="track"><i style="width:${lvl.pct}%"></i></div>
          <div class="hstack" style="justify-content:space-between;margin-top:6px;font-size:10.5px;font-weight:800;opacity:.9">
            <span>${p.xp} XP</span><span>${lvl.nextBase} XP</span>
          </div>
        </div>
      </div>
    </div>

    <div class="stat-grid" style="margin-top:14px">
      ${statCard('🏅', earned.size + '/' + BADGES.length, 'Badges', '#FDEFF7')}
      ${statCard('⭐', gs.stars, 'Stars', '#FFF9E0')}
      ${statCard('🪙', p.coins, 'Coins', '#FFF6D6')}
      ${statCard('🔥', p.bestStreak || p.streak, 'Best streak', '#FFE9D6')}
    </div>

    <div class="section-head"><h2>Badges</h2><span class="chip gray">${earned.size} unlocked</span></div>
    <div class="badge-grid">
      ${BADGES.map(b => {
        const has = earned.has(b.id);
        return `<div class="badge ${has ? '' : 'locked'}">
          ${has ? '<span class="ribbon">EARNED</span>' : ''}
          <div class="b-ico">${has ? b.icon : '🔒'}</div>
          <b>${esc(b.name)}</b>
          <span>${esc(b.desc)}</span>
        </div>`;
      }).join('')}
    </div>

    <div class="section-head"><h2>Stars by learning area</h2><span class="chip gray">Mastery</span></div>
    <div class="chart-card">
      ${subjects.map(s => {
        const st = subjectStats(p.grade, s.id);
        const maxStars = s.topics.length * 3;
        const pct = maxStars ? Math.round((st.stars / maxStars) * 100) : 0;
        return `<div class="coverage-row">
          <div class="cr-ico" style="background:${s.soft}">${s.emoji}</div>
          <div class="cr-body">
            <div class="hstack" style="justify-content:space-between;gap:8px">
              <b>${esc(s.name)}</b>
              <span class="tiny" style="font-weight:900;color:${s.color}">${st.stars}/${maxStars} ⭐</span>
            </div>
            <div class="progress thin" style="margin-top:6px"><i style="width:${pct}%;background:${s.color}"></i></div>
          </div>
        </div>`;
      }).join('')}
    </div>

    <div class="section-head"><h2>Choose your avatar</h2><span class="chip gray">Just for fun</span></div>
    <div class="card">
      <p class="small muted" style="margin-bottom:12px">Tap a character to make it yours.</p>
      <div class="avatar-pick">
        ${AVATARS.map(a => `<button data-avatar="${a}" class="${a === p.avatar ? 'sel' : ''}" aria-label="Choose ${a}">${a}</button>`).join('')}
      </div>
    </div>
    <div style="height:20px"></div>
  `;

  return {
    html,
    mount(root) {
      root.querySelectorAll('[data-avatar]').forEach(btn => {
        btn.addEventListener('click', () => {
          updateProfile({ avatar: btn.dataset.avatar });
          sfx.coin();
          toast('Avatar updated!', btn.dataset.avatar, 1400);
          ctx.refreshChrome();
          ctx.rerender();
        });
      });
    },
  };
}
