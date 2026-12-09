/* App state: grade profiles, XP, coins, streaks, topic progress, badges */
import { storage, persist, todayKey, daysBetween } from './util.js?v=25';
import { CURRICULUM, GRADES, allTopics, totalsForGrade, subjectById } from './data/index.js?v=25';

const KEY = 'soma.safari.v1';

export const AVATARS = ['🦁','🐘','🐆','🦒','🦓','🐃','🐐','🦅','🐢','🐒','🐠','🦋','🐝','🌻','🚀','🎨'];
export const GRADE_LABEL = { 2: 'Grade 2', 3: 'Grade 3', 4: 'Grade 4', 5: 'Grade 5', 6: 'Grade 6' };
export const LEVEL_TITLES = ['Curious Cub','Bright Star','Clever Cheetah','Wise Elephant','Super Scholar','Knowledge Lion','Safari Sage','Learning Legend'];

const DEFAULT_PROFILES = [
  { name: 'Amani', grade: 2, avatar: '🦁' },
  { name: 'Zuri', grade: 3, avatar: '🦒' },
  { name: 'Kito', grade: 4, avatar: '🐆' },
  { name: 'Neema', grade: 5, avatar: '🐘' },
  { name: 'Jabari', grade: 6, avatar: '🦅' },
];

function blankProfile(def, i) {
  return {
    id: 'p' + (i + 1) + '-' + Math.random().toString(36).slice(2, 7),
    name: def.name, grade: def.grade, avatar: def.avatar,
    xp: 0, coins: 0, streak: 0, bestStreak: 0, lastDay: null,
    minutes: 0, badges: [], progress: {}, quizLog: [], days: {},
    dailyDone: null, createdAt: todayKey(),
  };
}

function freshState() {
  const profiles = DEFAULT_PROFILES.map(blankProfile);
  return { version: 1, activeId: profiles[0].id, profiles };
}

let state = storage(KEY, null);
if (!state || !state.profiles || !state.profiles.length) {
  state = freshState();
  persist(KEY, state);
}

function save() { persist(KEY, state); }

export function getState() { return state; }

export function getProfile() {
  return state.profiles.find(p => p.id === state.activeId) || state.profiles[0];
}

export function listProfiles() { return state.profiles; }

export function setActiveProfile(id) {
  if (state.profiles.some(p => p.id === id)) {
    state.activeId = id;
    save();
  }
}

export function updateProfile(patch) {
  Object.assign(getProfile(), patch);
  save();
}

export function createProfile({ name, grade, avatar }) {
  const p = blankProfile({ name: name || 'Learner', grade: Number(grade) || 2, avatar: avatar || '🦁' }, state.profiles.length);
  state.profiles.push(p);
  state.activeId = p.id;
  save();
  return p;
}

export function deleteProfile(id) {
  if (state.profiles.length <= 1) return false;
  state.profiles = state.profiles.filter(p => p.id !== id);
  if (!state.profiles.some(p => p.id === state.activeId)) state.activeId = state.profiles[0].id;
  save();
  return true;
}

export function resetProfile() {
  const p = getProfile();
  const keep = { id: p.id, name: p.name, grade: p.grade, avatar: p.avatar };
  Object.assign(p, blankProfile(keep, 0), keep);
  save();
}

/* ------------------------------------------------------------ levels */
export function levelInfo(xp) {
  const level = 1 + Math.floor(Math.sqrt(Math.max(0, xp) / 80));
  const curBase = 80 * (level - 1) ** 2;
  const nextBase = 80 * level ** 2;
  const pct = Math.round(((xp - curBase) / (nextBase - curBase)) * 100);
  return {
    level, title: LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)],
    curBase, nextBase, pct: Math.max(0, Math.min(100, pct)),
    toNext: Math.max(0, nextBase - xp),
  };
}

/* ------------------------------------------------------------ streaks */
function touchStreak(p) {
  const today = todayKey();
  if (p.lastDay === today) return;
  if (p.lastDay && daysBetween(p.lastDay, today) === 1) p.streak += 1;
  else p.streak = 1;
  p.lastDay = today;
  p.bestStreak = Math.max(p.bestStreak || 0, p.streak);
  p.days = p.days || {};
  p.days[today] = (p.days[today] || 0) + 1;
}

/* ------------------------------------------------------------ badges */
export const BADGES = [
  { id: 'first-topic', icon: '🌱', name: 'First Steps', desc: 'Learn your first topic', check: s => s.learned >= 1 },
  { id: 'five-topics', icon: '📚', name: 'Bookworm', desc: 'Learn 5 topics', check: s => s.learned >= 5 },
  { id: 'twenty-topics', icon: '🧠', name: 'Brainy', desc: 'Learn 20 topics', check: s => s.learned >= 20 },
  { id: 'first-quiz', icon: '🎯', name: 'Quiz Rookie', desc: 'Finish your first quiz', check: s => s.quizzes >= 1 },
  { id: 'ten-quizzes', icon: '🏅', name: 'Quiz Star', desc: 'Finish 10 quizzes', check: s => s.quizzes >= 10 },
  { id: 'perfect', icon: '💯', name: 'Perfect!', desc: 'Score 100% in a quiz', check: s => s.perfect >= 1 },
  { id: 'three-perfect', icon: '🌟', name: 'Triple Ace', desc: '3 perfect quizzes', check: s => s.perfect >= 3 },
  { id: 'streak-3', icon: '🔥', name: 'On Fire', desc: '3-day learning streak', check: s => s.streak >= 3 },
  { id: 'streak-7', icon: '🚀', name: 'Week Warrior', desc: '7-day learning streak', check: s => s.streak >= 7 },
  { id: 'xp-500', icon: '⚡', name: 'Power Up', desc: 'Earn 500 XP', check: s => s.xp >= 500 },
  { id: 'xp-1500', icon: '👑', name: 'XP Champion', desc: 'Earn 1,500 XP', check: s => s.xp >= 1500 },
  { id: 'explorer', icon: '🧭', name: 'Explorer', desc: 'Try 3 learning areas', check: s => s.subjects >= 3 },
  { id: 'half-way', icon: '🗺️', name: 'Half Way', desc: 'Cover 50% of your grade', check: s => s.coverage >= 50 },
  { id: 'star-15', icon: '⭐', name: 'Star Collector', desc: 'Collect 15 stars', check: s => s.stars >= 15 },
  { id: 'subject-master', icon: '🏆', name: 'Area Master', desc: 'Finish every topic in one area', check: s => s.masteredArea },
  { id: 'daily', icon: '📅', name: 'Daily Hero', desc: 'Complete a daily challenge', check: s => s.daily },
];

function computeStats(p) {
  const grade = p.grade;
  const topics = allTopics(grade);
  const prog = p.progress || {};
  let learned = 0, stars = 0, perfect = 0;
  const touched = new Set();
  topics.forEach(t => {
    const e = prog[t.id];
    if (!e) return;
    if (e.learned) { learned++; touched.add(t.subjectId); }
    if (e.stars) stars += e.stars;
    if (e.bestPct === 100) perfect++;
  });
  const quizzes = (p.quizLog || []).length;
  const totals = totalsForGrade(grade);
  return {
    learned, stars, perfect, quizzes, xp: p.xp, streak: p.streak,
    subjects: touched.size, coverage: totals.topics ? Math.round((learned / totals.topics) * 100) : 0,
    masteredArea: topics.length > 0 && [...new Set(topics.map(t => t.subjectId))].some(sid => {
      const list = topics.filter(t => t.subjectId === sid);
      return list.length > 0 && list.every(t => prog[t.id]?.learned);
    }),
    daily: !!p.dailyDone && p.dailyDone === todayKey(),
  };
}

function checkBadges(p) {
  const stats = computeStats(p);
  const earned = [];
  BADGES.forEach(b => {
    if (!p.badges.includes(b.id) && b.check(stats)) {
      p.badges.push(b.id);
      earned.push(b);
    }
  });
  return earned;
}

/* ------------------------------------------------------------ progress */
export function entryFor(topicId) {
  const p = getProfile();
  return p.progress[topicId] || null;
}

export function markLearned(topicId) {
  const p = getProfile();
  const e = p.progress[topicId] || (p.progress[topicId] = { attempts: 0, seconds: 0 });
  let gained = 0;
  if (!e.learned) {
    e.learned = true;
    e.learnedAt = Date.now();
    p.xp += 15;
    gained = 15;
  }
  touchStreak(p);
  const newBadges = checkBadges(p);
  save();
  return { gained, newBadges };
}

export function addSeconds(topicId, seconds) {
  if (!seconds || seconds < 1) return;
  const p = getProfile();
  const e = p.progress[topicId] || (p.progress[topicId] = { attempts: 0, seconds: 0 });
  e.seconds = (e.seconds || 0) + seconds;
  p.minutes = (p.minutes || 0) + seconds / 60;
  save();
}

export function recordQuiz({ topicId, score, total, seconds = 0 }) {
  const p = getProfile();
  const pct = total ? Math.round((score / total) * 100) : 0;
  const e = p.progress[topicId] || (p.progress[topicId] = { attempts: 0, seconds: 0 });
  e.attempts = (e.attempts || 0) + 1;
  e.seconds = (e.seconds || 0) + seconds;
  const isBest = pct > (e.bestPct || 0);
  if (isBest) { e.bestPct = pct; e.bestScore = score; e.bestTotal = total; }
  const stars = pct >= 90 ? 3 : pct >= 60 ? 2 : pct > 0 ? 1 : 0;
  e.stars = Math.max(e.stars || 0, stars);
  e.lastPlayed = Date.now();

  const prevLevel = levelInfo(p.xp).level;
  const xp = score * 5 + (pct === 100 ? 20 : 10) + (isBest ? 5 : 0);
  const coins = score * 2 + (pct === 100 ? 10 : 0);
  p.xp += xp;
  p.coins += coins;
  p.minutes = (p.minutes || 0) + seconds / 60;
  p.quizLog.push({ topicId, score, total, pct, ts: Date.now() });
  if (p.quizLog.length > 400) p.quizLog = p.quizLog.slice(-400);

  touchStreak(p);
  const newBadges = checkBadges(p);
  const newLevel = levelInfo(p.xp);
  save();
  return { xp, coins, pct, stars, isBest, newBadges, leveledUp: newLevel.level > prevLevel, level: newLevel };
}

export function awardBonus(xp, coins = 0) {
  const p = getProfile();
  p.xp += xp;
  p.coins += coins;
  touchStreak(p);
  const newBadges = checkBadges(p);
  save();
  return { xp, coins, newBadges };
}

export function completeDaily() {
  const p = getProfile();
  const today = todayKey();
  if (p.dailyDone === today) return { xp: 0, coins: 0, already: true, newBadges: [] };
  p.dailyDone = today;
  p.xp += 30;
  p.coins += 15;
  touchStreak(p);
  const newBadges = checkBadges(p);
  save();
  return { xp: 30, coins: 15, newBadges };
}

/* ------------------------------------------------------------ metrics */
export function subjectStats(grade, subjectId) {
  const p = getProfile();
  const subj = subjectById(grade, subjectId);
  if (!subj) return { total: 0, learned: 0, pct: 0, stars: 0, bestAvg: 0 };
  let learned = 0, stars = 0, bestSum = 0, scored = 0;
  subj.topics.forEach(t => {
    const e = p.progress[t.id];
    if (!e) return;
    if (e.learned) learned++;
    stars += e.stars || 0;
    if (e.bestPct != null) { bestSum += e.bestPct; scored++; }
  });
  return {
    total: subj.topics.length, learned,
    pct: subj.topics.length ? Math.round((learned / subj.topics.length) * 100) : 0,
    stars, bestAvg: scored ? Math.round(bestSum / scored) : 0,
  };
}

export function gradeStats(grade) {
  const p = getProfile();
  const totals = totalsForGrade(grade);
  const subjects = (CURRICULUM[grade]?.subjects || []).map(s => ({
    subject: s, ...subjectStats(grade, s.id),
  }));
  const learned = subjects.reduce((a, s) => a + s.learned, 0);
  const stars = subjects.reduce((a, s) => a + s.stars, 0);
  const quizLog = (p.quizLog || []).filter(q => q.topicId.startsWith(grade + '.'));
  const answered = quizLog.reduce((a, q) => a + q.total, 0);
  const correct = quizLog.reduce((a, q) => a + q.score, 0);
  return {
    subjects, learned, stars,
    topics: totals.topics, questions: totals.questions,
    coverage: totals.topics ? Math.round((learned / totals.topics) * 100) : 0,
    accuracy: answered ? Math.round((correct / answered) * 100) : 0,
    quizzes: quizLog.length,
    minutes: Math.round(p.minutes || 0),
  };
}

export function weakTopics(grade, limit = 4) {
  const p = getProfile();
  const rows = [];
  allTopics(grade).forEach(t => {
    const e = p.progress[t.id];
    if (e && e.bestPct != null && e.bestPct < 60) rows.push({ topic: t, pct: e.bestPct });
  });
  return rows.sort((a, b) => a.pct - b.pct).slice(0, limit);
}

export function nextTopic(grade) {
  const p = getProfile();
  const topics = allTopics(grade);
  const inProgress = topics.find(t => p.progress[t.id] && !p.progress[t.id].learned);
  if (inProgress) return inProgress;
  const unlearned = topics.find(t => !p.progress[t.id]?.learned);
  if (unlearned) return unlearned;
  return topics[0] || null;
}

export function activityLast14() {
  const p = getProfile();
  const out = [];
  const now = new Date();
  for (let i = 13; i >= 0; i--) {
    const d = new Date(now); d.setDate(now.getDate() - i);
    const k = todayKey(d);
    const count = (p.quizLog || []).filter(q => todayKey(new Date(q.ts)) === k).length;
    out.push({ key: k, day: d.toLocaleDateString('en', { weekday: 'narrow' }), count });
  }
  return out;
}
