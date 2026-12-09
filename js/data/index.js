/* Curriculum registry: normalises every grade into a uniform shape */
import { SUBJECT_META } from './subjects.js?v=25';
import grade2 from './grade2.js?v=25';
import grade3 from './grade3.js?v=25';
import grade4 from './grade4.js?v=25';
import grade5 from './grade5.js?v=25';
import grade6 from './grade6.js?v=25';
import expand2 from './expand2.js?v=25';
import expand3 from './expand3.js?v=25';
import expand4 from './expand4.js?v=25';
import expand5 from './expand5.js?v=25';
import expand6 from './expand6.js?v=25';
import { DEEP } from './deep.js?v=25';

export const GRADES = [2, 3, 4, 5, 6];
export const GRADE_NAMES = { 2: 'Grade 2', 3: 'Grade 3', 4: 'Grade 4', 5: 'Grade 5', 6: 'Grade 6' };

const RAW = { 2: grade2, 3: grade3, 4: grade4, 5: grade5, 6: grade6 };
const EXTRA = { 2: expand2, 3: expand3, 4: expand4, 5: expand5, 6: expand6 };

export const CURRICULUM = {};

GRADES.forEach(g => {
  const meta = SUBJECT_META;
  const subjects = RAW[g].subjects.map(s => {
    const m = meta[s.id] || {};
    return {
      ...s,
      grade: g,
      name: s.name,
      short: s.short || m.short || s.name,
      emoji: s.emoji || m.emoji || '📘',
      color: m.color || '#6C4DF6',
      soft: m.soft || '#EFEBFF',
      topics: [...s.topics, ...((EXTRA[g] || {})[s.id] || [])].map((tp, i, arr) => ({
        ...tp,
        id: `${g}.${s.id}.${i + 1}`,
        subjectId: s.id,
        grade: g,
        index: i,
        level: tp.level || (i < arr.length / 3 ? 1 : i < (2 * arr.length) / 3 ? 2 : 3),
        deep: DEEP[`${g}.${s.id}.${i + 1}`] || null,
      })),
    };
  });
  CURRICULUM[g] = { grade: g, subjects };
});

export function subjectsFor(grade) {
  return CURRICULUM[grade]?.subjects || [];
}

export function subjectById(grade, id) {
  return subjectsFor(grade).find(s => s.id === id) || null;
}

export function allTopics(grade) {
  return subjectsFor(grade).flatMap(s => s.topics);
}

export function topicById(id) {
  const [g] = String(id).split('.');
  return allTopics(Number(g)).find(t => t.id === id) || null;
}

export function totalsForGrade(grade) {
  const subjects = subjectsFor(grade);
  const topics = subjects.reduce((a, s) => a + s.topics.length, 0);
  const questions = subjects.reduce((a, s) => a + s.topics.reduce((b, t) => b + t.quiz.length, 0), 0);
  return { topics, questions, areas: subjects.length };
}

export function searchTopics(grade, query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return allTopics(grade).filter(t =>
    t.title.toLowerCase().includes(q) ||
    t.summary.toLowerCase().includes(q) ||
    t.facts.some(f => f.toLowerCase().includes(q))
  ).slice(0, 12);
}
