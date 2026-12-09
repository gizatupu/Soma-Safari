# Soma Safari — project notes

Interactive CBC learning app for Kenyan Grades 2–6. Vanilla ES modules, no framework, no build step for the web app.

## Layout
- `index.html` + `assets/styles.css` — shell and all styling. Asset imports use a `?v=N` cache-buster; bump it in `index.html`, `js/**` together when changing JS/CSS.
- `js/main.js` — hash router (`#/learn`, `#/subject/:g/:id`, `#/topic/:id`, `#/quiz/:id`, `#/progress`, `#/rewards`, `#/challenge`). Routes take the grade from the active profile, not the URL.
- `js/views/` — one module per screen; each returns `{ html }`.
- `js/quiz-engine.js` — `startQuiz(root, cfg)`; questions are shuffled per attempt, feedback + explanation per answer, results screen awards XP/coins/stars.
- `js/diagrams.js` — inline SVG diagrams keyed by name; `MAP` holds bespoke art, `ALIAS` maps extra names to `steps`/`bullets`, anything unknown falls back to `generic` (concept map).
- `js/data/` — curriculum content. `helpers.js` exports `t(title, emoji, summary, sections, facts, vocab, diagram, quiz)` and `subject(id, name, blurb, topics)`; quiz rows are `[question, [options], answerIndex, explanation]`. Base grade files (`grade2.js`…`grade6.js`) are merged with `expand2.js`…`expand6.js` in `index.js`.

## Content rules
- 9 learning areas for Grades 2–3, 11 for Grades 4–6 (extra: Digital Literacy, Financial Literacy; Grade 2 also has Indigenous Language).
- Base topics: 5 questions. Expansion topics: 4 sections, 2 worked examples, 8 questions, `level` 2–3 for difficulty chips.
- Diagram labels: keep under ~28 characters; long labels are auto-shrunk and can overflow fixed-width shapes.

## Running
```
node server.js        # static server on 0.0.0.0:12000
```

## Android APK
`android/build.sh` builds `SomaSafari.apk` without Gradle: esbuild bundles `js/main.js` into one IIFE (import `?v=` stripped), aapt2 compiles resources and links assets, javac+d8 produce `classes.dex`, then zipalign + apksigner with a local debug key. Requires JDK 17 and Android build-tools 34 at `~/tools/jdk` and `~/tools/sdk` (override with `JAVA_HOME` / `ANDROID_SDK_ROOT`).

The APK loads `file:///android_asset/www/index.html`, so the web app must stay a single classic script bundle; the "Get the Android app" link in the profile modal only renders over http(s).

## Lesson content system (added later)
- `js/views/topic.js` renders a guided lesson: goal card, sections, numbered steps,
  teacher notes (misconception + pro move), optional second figure, examples,
  3-level mastery ladder, inline quick check, facts, vocab.
- Teaching notes live in `js/data/deep2..deep6.js`, keyed by topic id, built with the
  `d(steps, watch, pro, fig)` helper from `js/data/helpers.js`. Merged by `js/data/deep.js`
  and attached to each topic as `topic.deep` in `js/data/index.js`.
- Every one of the 232 topics has a record. `goal` falls back to `topic.summary`.
- Diagram types must exist in `js/diagrams.js` MAP/ALIAS; run the validator snippet in
  the repo notes before adding new figure types (steps/bullets are registered).
- Cache-busting: bump `?v=` in every import + index.html when editing shared modules.
- APK: `./android/build.sh` needs `~/tools/jdk` and `~/tools/sdk` (build-tools 34.0.0,
  platform android-34). Rebuild after content changes; it bundles via esbuild.
- Language diagrams: `reading` (passage + highlighted main idea), `sentence-strip`
  (word chips), `proverb` (quote + meaning) were added and applied to English/Kiswahili
  topics that previously reused maths charts. Keep diagram labels in the same language
  as the subject.
