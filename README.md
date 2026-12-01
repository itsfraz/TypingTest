<div align="center">
  <img src="public/favicon.svg" alt="KeyPulse Logo" width="84" height="84" />

  <h1>KeyPulse</h1>
  <p><strong>Precision Typing Speed &amp; Accuracy Trainer</strong></p>

  <p>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" /></a>
    <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-7.3-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 7" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" /></a>
    <img src="https://img.shields.io/badge/Responsive-Mobile%20%7C%20Desktop-10B981?style=for-the-badge" alt="Responsive" />
    <img src="https://img.shields.io/badge/Vulnerabilities-0-success?style=for-the-badge" alt="Zero Vulnerabilities" />
  </p>

  <p>
    A fast, distraction-free, 60fps typing speed and accuracy trainer built with React, Vite, and Tailwind CSS — engineered with real-time keystroke analytics, weakest-key diagnostics, WPM consistency sparklines, and a dedicated mobile touchscreen experience.
  </p>
</div>

---

## ✨ Key Features

### 📚 Practice Library & Modes
- **6 Curated Categories:**
  - 📝 **General Prose** — 16 engaging paragraphs of varying lengths
  - ⚡ **Speed Drills** — High-frequency English word sets for raw speed building
  - 🎯 **Accuracy & Tough Words** — Commonly misspelled words & tricky letter combinations
  - 🔢 **Punctuation & Numbers** — Realistic sentences with symbols, dates, currencies, and percentages
  - 💻 **Code Snippets** — Clean JavaScript, Python, and HTML syntax for developers
  - ✍️ **Custom Text Mode** — Paste your own articles, notes, or snippets (up to 5,000 characters)
- **Flexible Test Modes:**
  - **Timed Mode (`15s`, `30s`, `60s`, `120s`)** — Automatically appends fresh passages seamlessly if you finish early
  - **Paragraph Mode** — Complete the full passage at your own pace
- **No-Repeat Shuffle:** Smart passage selection ensures you never get the same passage twice in a row.

---

### 📊 Advanced Typing Analytics
- **Net WPM & Raw WPM:** Tracks both net speed `((correctChars / 5) / minutes)` and raw keystroke speed.
- **True Keystroke Accuracy (%):** Computed from total keystrokes vs. total incorrect keystrokes—so fixing a mistake with Backspace still reflects accurately in your precision score.
- **Error & Spelling Breakdown:**
  - Exact **Backspace Count**
  - **Total Typos** vs. **Uncorrected Errors**
  - **Misspelled Words List** (`typed` → `expected` comparison)
  - **Top 5 Weakest Keys** (with human-readable labels like `Space`, `Shift + ;`)
- **WPM Consistency Chart:** Lightweight, zero-dependency inline **SVG sparkline** plotting Net WPM and Raw WPM over the duration of your session.

---

### 🎨 UI/UX, Animations & Performance
- **60fps Memoized Rendering:** Per-word `React.memo` tokenization (`WordToken`) ensures only the active word re-renders on each keystroke.
- **Smooth Caret & Character Feedback:** Blinking active caret animation (`animate-caret`), subtle red error highlights, emerald correct characters, and auto-centering scroll.
- **Distraction-Free Mode:** Non-essential header and toolbar controls smoothly fade out while you are actively typing and fade back in on pause, blur, or completion.
- **Dark / Light Theme:** Instant theme toggle persisted in `localStorage`.
- **Keyboard Shortcuts:** Press `Esc` or `Tab` + `Enter` anytime for an instant restart.
- **Local Progress Tracking:** Automatically saves your **Personal Best WPM**, **Average Accuracy**, and **last 15 sessions** in `localStorage` with schema validation.

---

### 📱 Dedicated Mobile & Touchscreen Experience
- **Cross-Device Input Engine:** Overlaid focusable `<input>` with `autoComplete="off"`, `autoCorrect="off"`, `autoCapitalize="off"`, `spellCheck={false}`, and Android/iOS IME backspace compatibility.
- **Keyboard-Aware Viewport:** Uses `100dvh` and `window.visualViewport` resize detection to compress layout spacing gracefully when the mobile virtual keyboard opens.
- **No Symbols (Thumb Mode):** One-tap toggle to strip heavy punctuation and symbols for smooth mobile thumb typing.
- **Touch Action Bar:** `44px+` touch targets below the typing box for **Restart Test**, **Next Passage**, and **Keyboard Focus**, plus a horizontally scrollable category bar on `< 640px` screens.

---

## 🗂️ Project Structure

```text
TypingTest/
├── public/
│   └── favicon.svg                 # KeyPulse SVG logo & favicon
├── src/
│   ├── components/
│   │   ├── ControlBar.jsx          # Category tabs, Timed/Paragraph mode, No Symbols & shuffle
│   │   ├── CustomTextModal.jsx     # Modal for pasting custom practice text
│   │   ├── Header.jsx              # KeyPulse branding, PB badge, History & Theme toggles
│   │   ├── HistoryPanel.jsx        # Collapsible/mobile-fullscreen last 15 sessions & stats
│   │   ├── ResultModal.jsx         # Post-session dashboard, SVG sparkline & error breakdown
│   │   ├── StatsPanel.jsx          # Live HUD (Time, Net/Raw WPM, Accuracy, Typos)
│   │   └── TypingArea.jsx          # 60fps memoized word renderer, caret & mobile input
│   ├── data/
│   │   └── practiceTexts.js        # Categorized passages & no-repeat selector
│   ├── utils/
│   │   ├── storage.js              # Validated localStorage persistence (history, theme, custom)
│   │   └── typingMetrics.js        # WPM, true accuracy, weakest keys & word error engine
│   ├── App.jsx                     # Main application state, timer, shortcuts & viewport logic
│   ├── index.css                   # Tailwind base styles & custom scrollbar utilities
│   └── main.jsx                    # React entry point
├── index.html                      # Meta tags, Open Graph & favicon
├── tailwind.config.js              # Dark mode & caretBlink keyframes
└── vite.config.js                  # Vite configuration
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `18+` and **npm**

### Local Development
```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Run ESLint
npm run lint

# 4. Build for production
npm run build
```

---

## ☁️ Deployment

**KeyPulse** is a static React + Vite SPA with zero backend dependencies and builds cleanly to `dist/`.

### Deploy on Vercel
- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

### Deploy on Render (Static Site)
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
