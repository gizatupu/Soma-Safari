# Soma Safari — Learn, Play, Grow 🦁

An offline-first learning app for **Grades 2–6** learners following the **Kenyan CBC curriculum**.
Every topic is a guided lesson (teach → practise → prove), followed by multiple-choice quizzes,
stars, XP, badges and a daily challenge. Built for low-end Android phones and shared tablets:
no accounts, no network calls, no external assets.

- **232 topics** across **all CBC learning areas** for Grades 2–6
- **1,466 multiple-choice questions** with instant feedback and explanations
- **87 hand-drawn SVG diagram types** (no image files, nothing to download)
- **5 learner profiles** — one per grade, switchable from the top bar
- Works fully offline; installs as an Android APK or runs as a web page

---

## Contents

- [Quick start](#quick-start)
- [Curriculum coverage](#curriculum-coverage)
- [Features](#features)
- [User flow](#user-flow)
- [Data model](#data-model)
- [Progress and reward rules](#progress-and-reward-rules)
- [Project structure](#project-structure)
- [Android build](#android-build)
- [Design decisions](#design-decisions)
- [Roadmap](#roadmap)

---

## Quick start

```bash
node server.js          # zero dependencies, serves on http://localhost:12000
```

Then open <http://localhost:12000>. Any static file server works; the app is plain
ES modules with hash routing (`#/learn`, `#/topic/4.maths.2`, …).

```bash
npm install             # only needed for the Android build (esbuild)
./android/build.sh      # produces SomaSafari.apk
```

---

## Curriculum coverage

| Grade | Learning areas | Topics | Questions |
|-------|----------------|--------|-----------|
| 2 | 9 | 38 | 244 |
| 3 | 9 | 38 | 244 |
| 4 | 11 | 52 | 326 |
| 5 | 11 | 52 | 326 |
| 6 | 11 | 52 | 326 |
| **Total** | **15 distinct areas** | **232** | **1,466** |

**Grades 2–3 areas:** English Language Activities · Kiswahili Language Activities ·
Mathematics Activities · Environmental Activities · Hygiene and Nutrition ·
Christian Religious Education · Movement and Creative Activities ·
Indigenous Language Activities · Digital Literacy

**Grades 4–6 areas:** English · Kiswahili · Mathematics · Science and Technology ·
Social Studies · Agriculture and Nutrition · Christian Religious Education · Creative Arts ·
Physical and Health Education · Digital Literacy · Financial Literacy

Each topic carries: a goal card, 3+ teaching sections, numbered steps, a misconception
("Watch out"), a pro tip, worked examples, a 3-level mastery ladder, an inline quick check,
key facts, new vocabulary, and a 5-question quiz.

---

## Features

**Learn**
- Grade-specific home with a "continue where you left off" card and daily goal ring
- Learning-area grid → topic list with per-topic stars and completion ticks
- Guided lesson pages with diagrams, examples and a quick check that explains the answer

**Play**
- Quiz engine: shuffled options, instant feedback, progress dots, per-question explanations
- Daily challenge: 5 questions mixed across learning areas, one bonus per day
- Stars (1–3), XP, coins, level titles ("Curious Cub" → "Learning Legend"), 16 badges

**Grow**
- Progress dashboard: coverage per learning area, accuracy, stars, time on task
- Weak-topic list with one-tap retry
- Rewards gallery showing earned and locked badges
- Sound effects toggle, confetti and emoji bursts on wins (all local, all optional)

**For the classroom**
- 5 profiles with names and avatars — one per grade, so siblings share a device
- No text input required anywhere in the learner flow
- No ads, no links out, no external requests

---

## User flow

```mermaid
flowchart TD
    A[Open app] --> B{Profile chosen?}
    B -- first run --> C[Auto-create 5 grade profiles<br/>Amani G2 · Zuri G3 · Kito G4 · Neema G5 · Jabari G6]
    B -- returning --> D[Active profile restored<br/>from localStorage]
    C --> E[Home]
    D --> E

    E --> F[Learn: pick a learning area]
    F --> G[Topic list<br/>stars · learned ticks]
    G --> H[Topic lesson<br/>goal · sections · steps · notes · figures]
    H --> I[Quick check<br/>instant feedback]
    H --> J[Mark as learned<br/>+15 XP]
    I --> K[Take quiz]
    J --> K

    K --> L[5 MCQs<br/>shuffled options]
    L --> M[Results<br/>score · stars · XP · coins]
    M --> N{New badge or level?}
    N -- yes --> O[Badge toast / level-up modal]
    N -- no --> P[Next topic suggestion]
    O --> P
    P --> H

    E --> Q[Daily challenge<br/>5 mixed questions]
    Q --> R[Complete once per day<br/>+30 XP · +15 coins]

    E --> S[Progress dashboard<br/>coverage · accuracy · weak topics]
    E --> T[Rewards gallery<br/>16 badges]
    E --> U[Profile switcher<br/>change grade · avatar · reset]

    S --> G
    T --> G
    U --> E
```

Every screen is reachable from the bottom tab bar (Home · Learn · Challenge · Progress · Rewards)
or from the top bar (grade/profile switcher, sound toggle).

---

## Data model

The app has **no server database**. All learner state is one JSON document in
`localStorage`, keyed `soma.safari.v1`. Curriculum content is static ES-module data
shipped with the app. Two models matter:

### 1. Learner state (persisted)

```mermaid
erDiagram
    APP_STATE ||--o{ PROFILE : holds
    PROFILE ||--o{ PROGRESS_ENTRY : "one per attempted topic"
    PROFILE ||--o{ QUIZ_LOG_ENTRY : "last 400 attempts"
    PROFILE ||--o{ DAY_LOG : "activity per day"
    PROFILE }o--o{ BADGE : earns

    APP_STATE {
        int version "1"
        string activeId FK
    }
    PROFILE {
        string id PK
        string name
        int grade "2-6"
        string avatar "emoji"
        int xp
        int coins
        int streak
        int bestStreak
        string lastDay "YYYY-MM-DD"
        float minutes
        string_array badges
        string dailyDone "YYYY-MM-DD or null"
        string createdAt
    }
    PROGRESS_ENTRY {
        string topicId PK "e.g. 4.maths.2"
        bool learned
        int attempts
        int bestPct
        int bestScore
        int bestTotal
        int stars "0-3"
        int seconds
        int learnedAt
        int lastPlayed
    }
    QUIZ_LOG_ENTRY {
        string topicId FK
        int score
        int total
        int pct
        int ts
    }
    DAY_LOG {
        string date PK
        int events
    }
    BADGE {
        string id PK "16 defined in store.js"
        string icon
        string name
    }
```

Also stored: `soma.sound` (`true`/`false`) for the sound-effects preference.

### 2. Curriculum content (static, read-only)

```mermaid
erDiagram
    GRADE ||--o{ SUBJECT : "has 9-11"
    SUBJECT ||--o{ TOPIC : "3-6 each"
    TOPIC ||--o{ SECTION : "teaching blocks"
    TOPIC ||--o{ QUESTION : "5 each"
    TOPIC ||--|| DIAGRAM : "one primary figure"
    TOPIC ||--|| DEEP_NOTES : "steps + misconception + pro tip"
    QUESTION ||--o{ OPTION : "4 choices, one correct"

    GRADE {
        int id PK "2-6"
    }
    SUBJECT {
        string id PK "e.g. maths"
        int grade FK
        string name
        string emoji
        string color
    }
    TOPIC {
        string id PK "grade.subject.index"
        string title
        string summary
        string emoji
        string level "Starter/Core/Stretch"
        int minutes
    }
    SECTION {
        string heading
        string body
    }
    DIAGRAM {
        string type "one of 87 renderers"
        string_array labels
        string caption
    }
    DEEP_NOTES {
        string_array steps
        string watch "misconception"
        string pro "pro tip"
        object fig "optional second figure"
    }
    QUESTION {
        string q
        int a "index of correct option"
        string e "explanation"
    }
    OPTION {
        string text
    }
```

Topic IDs are deterministic — `grade.subject.index` — so progress survives content edits
as long as a topic keeps its position.

---

## Progress and reward rules

| Event | XP | Coins | Notes |
|-------|----|-------|-------|
| Mark a topic learned (first time) | +15 | — | idempotent per topic |
| Finish a quiz | `score × 5 + 10` | `score × 2` | +20 XP / +10 coins instead of 10 if 100% |
| New personal best on a topic | +5 | — | compared with `bestPct` |
| Daily challenge | +30 | +15 | once per calendar day |

| Stars | Condition |
|-------|-----------|
| ★★★ | 90–100% |
| ★★☆ | 60–89% |
| ★☆☆ | 1–59% |
| — | 0% |

| Level | Formula |
|-------|---------|
| Level *n* | `1 + floor(sqrt(xp / 80))` |
| Titles | Curious Cub, Bright Star, Clever Cheetah, Wise Elephant, Super Scholar, Knowledge Lion, Safari Sage, Learning Legend |

Streaks advance once per calendar day of activity (learning, quizzing or the daily
challenge). Coverage is `learned topics ÷ topics in the active grade`.

---

## Project structure

```
index.html              app shell: topbar, view container, tab bar
server.js               zero-dependency static server (Node http)
assets/
  styles.css            design system: tokens, cards, quizzes, lesson blocks
  nunito.woff2          bundled font (works offline)
  emoji.woff2           bundled emoji font
js/
  main.js               hash router + tab bar + chrome
  store.js              profiles, XP, coins, streaks, badges, progress
  quiz-engine.js        reusable MCQ engine with feedback and results
  diagrams.js           87 SVG illustration renderers
  components.js         subject cards, topic rows, page heads
  util.js               storage, dates, shuffle, sounds, confetti
  views/
    home.js learn.js subject.js topic.js quiz.js
    progress.js rewards.js challenge.js profile.js
  data/
    index.js            curriculum assembly + lookups
    subjects.js         learning-area definitions per grade
    grade2.js … grade6.js   topics, sections, quizzes, diagrams
    expand2.js … expand6.js extra learning areas
    deep2.js … deep6.js     teaching notes (steps, misconception, pro tip)
    deep.js             merges deep notes by topic id
    helpers.js          authoring helpers (t, x, d)
android/
  build.sh              Gradle-free build: aapt2 → javac → d8 → zipalign → apksigner
  app/                  manifest, resources, MainActivity (WebView)
SomaSafari.apk          signed debug build for sideloading
```

---

## Android build

`./android/build.sh` needs a JDK 17 and an Android SDK with `build-tools;34.0.0` and
`platforms;android-34`, at `~/tools/jdk` and `~/tools/sdk` by default (override with
`JAVA_HOME` / `ANDROID_SDK_ROOT`). The script:

1. copies the web app into `android/app/assets/www`
2. bundles `js/main.js` into one IIFE with esbuild
3. compiles resources and the manifest with `aapt2`
4. compiles `MainActivity.java`, dexes with `d8`
5. zipaligns and signs with a local debug key → `android/SomaSafari.apk`

The APK loads `file:///android_asset/www/index.html` in a WebView with JavaScript and
DOM storage enabled, so everything above works with no network.

> The committed APK is **debug-signed**. Android will warn about an unknown developer;
> installing requires allowing "install unknown apps" for the browser or file manager.
> Play Store distribution needs a release keystore.

---

## Design decisions

- **No framework.** ~60 KB of plain ES modules; no build step for the web version.
- **No external assets.** Diagrams are generated SVG, fonts are bundled, sounds are
  synthesised with WebAudio. The app makes zero network requests at runtime.
- **Hash routing** so it works from `file://` inside the WebView and from any static host.
- **Deterministic IDs** (`grade.subject.index`) keep progress stable across content edits.
- **One storage document** keeps reads/writes cheap on low-end devices and makes reset,
  export and profile switching trivial.
- **Content as data.** Adding a topic means adding an object to `js/data/grade*.js`;
  no view code changes. Deep notes live separately in `deep*.js`, so the base
  curriculum stays readable.

---

## Roadmap

- [ ] Release-signed APK and GitHub Release with a stable download URL
- [ ] Kiswahili UI translation toggle
- [ ] Read-aloud (TTS) for early grades and learners with reading difficulties
- [ ] Teacher view: class roster and per-learner coverage export (CSV)
- [ ] Offline sync to a school server for shared progress
- [ ] More question types: matching, ordering, short answer

---

## License

Content follows the Kenyan CBC curriculum framework for reference and teaching support.
Code is provided as-is for educational use. Add a license file before redistributing
commercially.
