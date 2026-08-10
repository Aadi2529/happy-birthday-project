# 🎂 Happy Birthday — A Premium Interactive React Birthday Website

A production-quality, **multi-page React website** built from scratch by intelligently combining the best ideas from **two separate vanilla HTML/CSS/JS birthday projects**, plus original functionality.

Built with **React + Vite + React Router + Framer Motion**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
# → open http://localhost:5173

# 3. Production build
npm run build
```

---

## 📁 Project Structure

```
HAPPY-BIRTHDAY/
├── index.html                  # Vite entry point
├── package.json               # Dependencies & scripts
├── vite.config.js             # Vite + React plugin config
├── public/
│   ├── assets/                # Reused assets (Project 2)
│   ├── images/                 # Reused assets (Project 1)
│   └── assets/music/           # ← put your birthday song here
└── src/
    ├── main.jsx                # App bootstrap + Router + MusicProvider
    ├── App.jsx                 # Routes + page transitions
    ├── config/
    │   └── birthdayConfig.js   # 🔑 Edit this to personalize EVERYTHING
    ├── context/
    │   └── MusicContext.jsx    # Global audio state (persists across routes)
    ├── hooks/
    │   ├── useCountdown.js     # Dynamic birthday countdown logic
    │   ├── useTypingEffect.js  # Native typing animation
    │   └── useAudio.js         # Audio play/pause/progress/volume
    ├── styles/
    │   ├── variables.css       # Design tokens (colors, fonts, spacing)
    │   ├── animations.css       # Reusable keyframes
    │   └── globals.css          # All component/base styles
    ├── components/
    │   ├── layout/             # Navbar, Footer, PageTransition
    │   ├── effects/            # Confetti, HeartRain, FloatingParticles
    │   ├── birthday/           # Countdown, GiftBox, BirthdayCake, ScratchCard, MusicPlayer
    │   ├── gallery/            # MemoryGallery, Lightbox
    │   └── timeline/           # Timeline
    └── pages/
        ├── Home.jsx
        ├── Intro.jsx
        ├── Birthday.jsx
        ├── Memories.jsx
        ├── TimelinePage.jsx
        ├── Messages.jsx
        ├── Surprise.jsx
        ├── Final.jsx
        └── NotFound.jsx
```

---

## 🗺️ Routes

| Route | Page | Purpose |
|-------|------|---------|
| `/` | Home | Cinematic landing + teaser |
| `/intro` | Intro | Interactive heart intro → message flow |
| `/birthday` | Birthday | Animated hero + live countdown |
| `/memories` | Memories | Photo gallery + lightbox |
| `/timeline` | Timeline | Alternating story timeline |
| `/messages` | Messages | Typing-animated message cards |
| `/surprise` | Surprise | Gift + 3D cake + scratch card |
| `/final` | Final | Celebration + heart rain + confetti |
| `*` | NotFound | Friendly 404 |

---

## 🔑 How to Personalize (`src/config/birthdayConfig.js`)

Everything is centralized in `src/config/birthdayConfig.js`. Edit it and save — no component changes needed.

### Name, Nickname, Birthday
```js
person: {
  name: 'Aradhya',          // <-- the person's name
  nickname: 'My Love',      // <-- nickname
  birthday: '1995-04-25',   // <-- YYYY-MM-DD (drives countdown)
},
```

### Photos / Memories (gallery)
```js
memories: [
  { id: 1, title: 'First Memory', date: 'DATE',
    description: '...', image: '/assets/g5.gif' },
  // add more...
]
```

### Timeline
```js
timeline: [
  { id: 1, date: 'DATE', title: 'Special Moment',
    description: '...', image: '/assets/pandapanah.gif' },
]
```

### Messages
```js
messages: [
  { id: 1, title: 'A Special Wish', text: 'YOUR MESSAGE' },
]
```

### Final message
```js
finalMessage: {
  title: 'Happy Birthday ❤️',
  text: 'YOUR FINAL MESSAGE',
  closing: 'Wish You All The Best ✨',
}
```

### Music
```js
music: {
  enabled: true,
  src: '/assets/music/birthday-song.mp3',  // ← point to your audio
  title: 'Birthday Song',
}
```
> If the music file is missing, the player shows "Music unavailable" but the site **never crashes**.

### Hero / landing / intro / cake / scratch text
All editable in the same file (`hero`, `landing`, `intro`, `cake`, `scratch`, `surprise`).

---

## ✨ Features

- **Multi-page React app** with smooth Framer Motion route transitions
- **Cinematic landing** with floating particles
- **Interactive heart intro** with message slider + confetti
- **Animated "Happy Birthday"** hero with balloons, circle text, shimmer, party hat
- **Live countdown** (DD:HH:MM:SS) that auto-handles upcoming / today / next-year
- **Memories gallery** with hover captions + fullscreen lightbox (arrows + keyboard)
- **Alternating timeline** (stacks on mobile) with scroll reveals
- **Typing-animated message cards** with heart rain
- **Gift box** open interaction with confetti + message reveal
- **3D cake** with candle blow-out + cinematic lights + wish typing
- **Scratch card** to reveal a hidden message
- **Final celebration** with typing message, confetti, heart rain
- **Global floating music player** (persists across routes): play/pause, progress, volume, restart, minimize
- **Reusable effects** (Confetti, HeartRain, FloatingParticles)
- **Global design system** with CSS variables
- **Responsive** (320px → 1440px+) with no horizontal overflow
- **Accessible**: semantic HTML, aria labels, keyboard nav, focus states, `prefers-reduced-motion`
- **Graceful error handling**: missing music/images never crash the app

---

## 📦 Dependencies

| Package | Why |
|---------|-----|
| `react`, `react-dom` | Core UI library |
| `react-router-dom` | Multi-page routing |
| `framer-motion` | Smooth page transitions & animations |
| `lucide-react` | Lightweight icon set |
| `canvas-confetti` | Confetti effects |
| `vite`, `@vitejs/plugin-react` | Build tool & dev server |

**Deliberately NOT used:** TypeScript, jQuery, SweetAlert, TypeIt (all recreated natively).

---

## 🎁 Assets You Should Add

| What | Where |
|------|-------|
| Birthday song | `public/assets/music/birthday-song.mp3` |
| Real photos | Replace images in `public/assets/` & `public/images/` (or update paths in config) |

Reused artwork from both original projects is already present in `public/`.

---

## ✅ Validation

- `npm run build` **passes successfully**
- `npm run dev` serves the app at `http://localhost:5173`
- All 8 routes + 404 render without errors
- All major interactions implemented and functional
