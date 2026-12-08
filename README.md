<div align="center">
<img src="./public/connect-four-icon.svg" alt="Connect Four Board" width="220" />

# Connect Four - Arcade Edition

*"Four in a row sounds easy until a 10-second turn timer starts ticking and the app publicly calls out the winning move you just missed."* ⚡🎮

A modular, responsive **React + OOP Connect Four** web application built for **B.Sc. Computer Science (Year 2)** to practice **clean software architecture**, **strict separation of concerns**, **zero-hardcoding rules**, **unit testing with Vitest**, and **silky Framer Motion animations** with zero spaghetti code allowed.

## [⚡ Play Live on GitHub Pages ⚡](https://sergey2334.github.io/Connect_Four/)
</div>

---

## 🎯 Why This Isn't Just Another `App.jsx` Spaghetti File

Instead of dumping 800 lines of `useState` chaos into one file and praying nothing breaks, `connect_four` separates its pure game engine and AI from the React UI:

- **Pure OOP Game Engine & Minimax AI (`ConnectFourGame.js` & `ConnectFourAI.js`):** Board physics, gravity drops, 4-direction win detection, missed-win scanning, undo history, and a Minimax + Alpha-Beta pruning AI live in standalone JavaScript classes—zero React imports inside the rules or AI engine.
- **20 Passing Unit Tests (`Vitest`):** Automated test suites verify board gravity, win/draw edge cases, blunder detection, state immutability, and AI tactical blocking/winning moves.
- **Zero Hardcoding:** Board limits, default colors, timer caps, and storage keys live inside `config/gameConfig.js` and CSS variables.
- **Code-Split & Theme-Aware:** Uses `React.lazy` + `<Suspense>` with a pre-paint theme script so Dark & Twilight-Lavender Light modes load with zero flash.
- **Desktop & Mobile Ready:** Dual-axis viewport scaling (`ResizeObserver` + viewport height capping) and responsive flex reordering keep discs circular and action buttons above the fold on mobile.

---

## ✨ Implemented Features

| # | Feature | How It Works |
| :--- | :--- | :--- |
| **1** | **Non-Blocking & Unlimited (`∞`) Undo** | Dropped a disc in the wrong column? Hit **Undo** within the countdown window-or drag the Undo slider all the way right for Unlimited (`∞`) undos. |
| **2** | **Custom Board Dimensions** | Resize the grid anywhere from **4×4 up to 10×12** with live preview and tactile keycap column numbers before the match starts. |
| **3** | **Smart Minimax + Alpha-Beta AI** | Challenge a tactical AI opponent with center-first move ordering, window heuristic scoring, and adaptive lookahead depth. |
| **4** | **Live Names & Unique Colors** | Customize player names, disc colors (with duplicate-color lock), and board frame colors, even mid-game! |
| **5** | **Post-Game Step Replay** | Watch a step-by-step animated replay of the entire match after game over at customizable speed. |
| **6** | **Turn Countdown & Unlimited (`∞`) Mode** | Hesitate too long and the turn automatically passes to your opponent (with audio warning ticks)-or set Turn Time to `∞` for casual play. |
| **7** | **Persistent Stats, Streaks & Draws** | Wins, cumulative placed-disc points, dual-player win streaks (`🔥`), and draws persist across refreshes in `localStorage`. |
| **8** | **Spring Drop & Win Aura** | Framer Motion drop physics, column landing previews, a 3D coin-flip turn indicator, and a pixel-accurate SVG winning beam. |
| **9** | **Missed-Win (Blunder) Detector** | Simulates every column before your move and alerts you if you overlooked an immediate winning drop. |
| **10** | **Advanced Timer Sliders** | Fine-tune Turn Limit (`3s–∞`), Undo Window (`1s–∞`), AI Delay, and Replay Speed live inside **Advanced Settings**. |

---

## 🏗️ Project Architecture

```text
src/
├── apps/connect-four/
│   ├── components/         # Scoped UI views (Board, WinningLineOverlay, StatsPanel, SettingsPanel, AdvancedTimersSection, GameTitlePanel)
│   ├── config/             # Single source of truth (gameConfig.js)
│   ├── hooks/              # State & timer orchestration (useConnectFour, useGameConfig, useGameTimers)
│   ├── models/             # Pure OOP game engine, Minimax AI & Vitest suites (ConnectFourGame, ConnectFourAI)
│   ├── services/           # LocalStorage persistence (StatsStorage.js)
│   └── ConnectFour.css     # Dark & Light theme tokens + responsive cockpit layout
├── shared/
│   ├── hooks/              # Cross-app hooks (useTheme, useSound, useUwuMode)
│   ├── services/           # Zero-dependency Web Audio synthesizer (SoundService.js)
│   └── ui/                 # Reusable UI (ThemeSwitch, ConfirmModal, PageLoader)
└── App.jsx                 # Lazy-loaded entry point with Suspense
```

---

## 🚀 Getting Started

This project uses **pnpm** for fast, disk-efficient dependency management.

```bash
# 1. Clone the repository
git clone https://github.com/Sergey2334/Connect_Four

# 2. Enter the project folder
cd connect_four

# 3. Install dependencies
pnpm install

# 4. Run the Vitest unit test suite
pnpm test --run

# 5. Start the local dev server
pnpm dev
```

*(Need **pnpm**? Install it once globally with `npm install -g pnpm`.)*

---

<div align="center">
    Built with React, pure OOP, Minimax AI, Web Audio synths, and an embarrassing amount of AI pair-programming help (don't tell the professor) 🙈🤖⚡<br>
    <sub>P.S. Just like Vue and React, this app might have an Easter Egg... ✨</sub>
</div>