<div align="center">

<img src="./public/connect-four-icon.svg" alt="Connect Four Board" width="220" />

# Connect Four - Arcade Edition

> *"Four in a row sounds easy until a 10-second turn timer starts ticking and the app publicly calls out the winning move you just missed."* ⚡🎮

A modular, responsive **React + OOP Connect Four** web application built for **B.Sc. Computer Science (Year 2)** to practice **clean software architecture**, **strict separation of concerns**, **zero-hardcoding rules**, and **silky Framer Motion animations** with zero spaghetti code allowed.

### [⚡ Play Live on GitHub Pages ⚡](https://sergey2334.github.io/Connect_Four/)

</div>

---

## 🎯 Why This Isn't Just Another `App.jsx` Spaghetti File

Instead of dumping 800 lines of `useState` chaos into one file and praying nothing breaks, **`connect_four`** separates its pure game engine from the React UI:

- **Pure OOP Game Engine (`ConnectFourGame`):** Board physics, gravity drops, 4-direction win detection, missed-win scanning, and undo history live in a standalone JavaScript class-zero React imports inside the rules engine.
- **Zero Hardcoding:** Board limits, default colors, timer caps, and storage keys live inside `config/gameConfig.js` and CSS variables.
- **Code-Split & Theme-Aware:** Uses `React.lazy` + `<Suspense>` with a pre-paint theme script so Dark & Light modes load with zero flash.
- **Desktop & Mobile Ready:** Dynamic `ResizeObserver` scaling keeps discs 100% circular from 4K monitors down to 320px phone screens.

---

## ✨ Implemented Features

| # | Feature | How It Works |
| :-: | :--- | :--- |
| **1** | **Non-Blocking 5s Undo** | Dropped a disc in the wrong column? Hit **Undo** within the countdown window before your opponent moves. |
| **2** | **Custom Board Dimensions** | Resize the grid anywhere from **4×4 up to 10×12** with live preview before the match starts. |
| **3** | **Play vs. Computer (AI)** | Challenge a built-in AI opponent that simulates thinking before dropping its move. |
| **4** | **Live Names & Unique Colors** | Customize player names, disc colors (with duplicate-color lock), and board frame colors, even mid-game! |
| **5** | **Post-Game Step Replay** | Watch a step-by-step animated replay of the entire match after game over at customizable speed. |
| **6** | **10-Second Turn Countdown** | Hesitate too long and the turn automatically passes to your opponent (with audio warning ticks). |
| **7** | **Persistent Stats & Points** | Wins and cumulative placed-disc points persist across refreshes in `localStorage` (with a confirmation modal to reset). |
| **8** | **Spring Drop & Win Aura** | Framer Motion drop physics, column landing previews, a 3D coin-flip turn indicator, and a pixel-accurate SVG winning beam. |
| **9** | **Missed-Win (Blunder) Detector** | Simulates every column before your move and alerts you if you overlooked an immediate winning drop. |
| **10** | **Advanced Timer Sliders** | Fine-tune Turn Limit, Undo Window, AI Delay, and Replay Speed live inside **Advanced Settings**. |

---

## 🏗️ Project Architecture

```text
src/
├── apps/connect-four/
│   ├── components/         # Dumb UI views (Board, WinningLineOverlay, StatsPanel, SettingsPanel, AdvancedTimersSection, GameTitlePanel)
│   ├── config/             # Single source of truth (gameConfig.js)
│   ├── hooks/              # State & timer orchestration (useConnectFour, useGameConfig, useGameTimers)
│   ├── models/             # Pure OOP game engine (ConnectFourGame.js)
│   ├── services/           # LocalStorage persistence (StatsStorage.js)
│   └── ConnectFour.css     # Dark & Vite-inspired Light theme tokens + responsive layout
├── shared/
│   ├── hooks/              # Cross-app hooks (useTheme, useSound)
│   ├── services/           # Zero-dependency Web Audio synthesizer (SoundService.js)
│   └── ui/                 # Reusable UI (ThemeSwitch, ConfirmModal, PageLoader)
└── App.jsx                 # Lazy-loaded entry point with Suspense
```

---

## 🚀 Getting Started

This project uses **[pnpm](https://pnpm.io)** for fast, disk-efficient dependency management.

```bash
# 1. Clone the repository
git clone https://github.com/Sergey2334/Connect_Four

# 2. Enter the project folder
cd connect_four

# 3. Install dependencies
pnpm install

# 4. Start the local dev server
pnpm dev
```

*(Need `pnpm`? Install it once globally with `npm install -g pnpm`.)*

---

<div align="center">
  <sub>Built with React, pure OOP, Web Audio synths, and an embarrassing amount of AI pair-programming help (don't tell the professor) 🙈🤖⚡</sub>
</div>