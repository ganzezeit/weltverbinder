# Mission: Weltverbinder v6

A gamified, audio-rich classroom dashboard for a week-long project connecting Berlin primary school students (Anderson-Grundschule, Klasse 5) with children in Kayanga, Tanzania, centered around children's rights (Kinderrechte).

## Tech Stack

- **React 18** — UI framework
- **Tone.js** — Synthesized audio (SFX + procedural music)
- **Vite** — Build tool + dev server

## Commands

```bash
npm install    # Install dependencies
npm run dev    # Start dev server (http://localhost:5173)
npm run build  # Production build to dist/
npm run preview # Preview production build
```

## Project Structure

```
src/
├── main.jsx                    # Entry point — mounts App, imports global CSS
├── App.jsx                     # Main orchestrator — all state, phase routing
│
├── data/                       # Content (easy to edit)
│   ├── energizers.js           # 20 physical classroom activities
│   ├── lernkarten.js           # 8 vocabulary flashcards
│   ├── kennenlernen.js         # 3 icebreaker activities
│   ├── quizzes.js              # Opening quiz (Q_OPEN) + closing quiz (Q_CLOSE)
│   ├── bonus.js                # Bonus quiz cards per day (BONUS_DATA)
│   ├── shop.js                 # 8 reward shop items
│   ├── weekOverview.js         # 5-day week summary (WEEK_OV)
│   └── days.js                 # Full DAYS array — missions, stars, projects
│
├── utils/                      # Reusable logic
│   ├── audio.js                # SND object — all SFX, menu music, energizer music
│   ├── persistence.js          # saveState/loadState via window.storage
│   └── constants.js            # STORE_KEY
│
├── styles/                     # Visual design
│   ├── animations.css          # All @keyframes (floatY, popIn, shake, etc.)
│   ├── global.css              # Reset, fonts, scrollbar, .mc hover class
│   └── theme.js                # Color palette, gradients, font families (JS export)
│
└── components/                 # UI building blocks
    ├── Confetti.jsx            # Confetti particle effect
    ├── Counter.jsx             # Animated number counter
    ├── GoldPop.jsx             # Gold coin popup animation
    ├── EnergyBar.jsx           # Energy percentage bar
    ├── Quiz.jsx                # Full quiz flow (questions, scoring, results)
    ├── EnergizerScreen.jsx     # Energizer picker + countdown timer + music
    ├── LernkartenScreen.jsx    # Flip-card vocabulary viewer
    ├── KennenlernenScreen.jsx  # Icebreaker activity picker + timer
    ├── WeekOverviewScreen.jsx  # 5-day overview before dashboard
    ├── MissionCard.jsx         # Mission/activity card (key, star, project)
    ├── SplashScreen.jsx        # Title screen with start buttons
    ├── Dashboard.jsx           # Main dashboard (top bar, day tabs, missions, modals)
    ├── MissionModal.jsx        # Mission detail + complete button
    ├── ShopModal.jsx           # Reward shop overlay
    └── BonusModal.jsx          # Bonus quiz card overlay
```

## Architecture

### State Management

All app state lives in `App.jsx` via React `useState`. State is passed down as props to child components. There is no context or state management library.

Key state:
- `phase` — current screen (splash, kennenlernen, energizer, lernkarten, weekOverview, dashboard)
- `aDay` — active day index (0-4)
- `done` — Set of completed mission IDs
- `gold` / `spent` — economy system
- `energy` — energy bar (depleted by missions, restored by energizers)
- `tKeys` — total keys earned
- `unlocked` — array of unlocked day indices

### Persistence

State is persisted via `window.storage.get/set` under the key `weltverbinder-v6`. Auto-saves on every state change when in dashboard phase.

### Audio System

`SND` (in `utils/audio.js`) is a singleton object using Tone.js. It provides:
- **SFX**: click, nav, flip, correct, wrong, coin, success, unlock, fanfare, pop, warn, buy
- **Menu music**: Funky bass + pad + clav + drums at 95 BPM
- **Energizer music**: Upbeat bass + lead + percussion at 120 BPM

Audio must be initialized with `SND.init()` after a user gesture (browser policy).

### Gamification

- **Keys** (🔑): Earned by completing key/mandatory missions. Unlock next day.
- **Gold** (🪙): Earned from star missions, quizzes, bonus cards. Spent in shop.
- **Energy** (⚡): Depleted by missions. Below 40% forces an energizer break.
- **Bonus cards**: Unlocked after 2 key + 1 star mission per day.

## Content Language

All user-facing text is in **German**. Do not change any German text unless specifically asked.

## Original Source

Converted from the monolithic `mission-weltverbinder-6.jsx` (790 lines). Every feature, text string, sound, and visual has been preserved.
