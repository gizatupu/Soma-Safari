/* Compact authoring helpers for curriculum content */
export const t = (title, emoji, summary, sections, facts, vocab, diagram, quiz) => ({
  title, emoji, summary,
  sections: sections.map(([h, p]) => ({ h, p })),
  facts,
  vocab: vocab || [],
  diagram: Array.isArray(diagram)
    ? { type: diagram[0], labels: diagram[1] || [], caption: diagram[2] || '' }
    : diagram,
  quiz: quiz.map(([q, o, a, e]) => ({ q, o, a, e })),
});

/* Rich topic authoring: adds worked examples and a difficulty level (1-3) */
export const x = (title, emoji, summary, spec = {}) => ({
  ...t(title, emoji, summary, spec.sections || [], spec.facts || [], spec.vocab || [], spec.diagram, spec.quiz || []),
  level: spec.level || 1,
  examples: (spec.examples || []).map(([h, p]) => ({ h, p })),
});

export const subject = (id, name, blurb, topics) => ({ id, name, blurb, topics });

/* Teaching note: three steps, a misconception, a pro move, optional second figure */
export const d = (steps, watch, pro, fig) => ({ steps, watch, pro, fig });
