# 🏓 Foosball Stats Tracker

A mobile-first PWA for tracking competitive foosball matches, analyzing performance, and improving your game. Built for club players and tournament participants.

## Features

### 📊 Dashboard
- At-a-glance stats: win rate, current streak, goals
- Recent matches overview
- **Wednesday tournament reminder** (shows automatically on Wednesdays!)
- Quick "Add Match" button

### ➕ Match Tracking
- Fast match entry with touch-friendly controls
- Support for **1v1** and **2v2** formats
- Match types: Casual, Club, Tournament, League
- Position tracking (Offense/Defense for 2v2)
- Venue and notes fields
- Score counter with +/− buttons

### 👥 Player Management
- Add opponents and partners with profiles
- Skill level ratings (1-10)
- Playing style tags (aggressive, defensive, technical, etc.)
- Club affiliation
- ELO rating tracking

### 📈 Stats & Analytics
- **Overview**: Win/Loss breakdown, goals, streaks, by match type and format
- **Partners**: Win rate with each partner, best partnership detection
- **Opponents**: Head-to-head records, nemesis detection, dominance tracking
- **Trends**: Interactive charts — win rate over time, weekly goals, results

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** — Fast build tool
- **Tailwind CSS 4** — Utility-first styling (dark theme)
- **Zustand** — Lightweight state management with localStorage persistence
- **Recharts** — Interactive data visualizations
- **Lucide React** — Icon library
- **date-fns** — Date utilities

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## PWA Support

The app includes a `manifest.json` for Progressive Web App installation. On mobile, use "Add to Home Screen" from your browser menu for a native app experience.

## Data Persistence

All data is stored in `localStorage` via Zustand's persist middleware — no backend needed. Your match history and player data survive page refreshes and browser restarts.

## Project Structure

```
src/
├── types/           # TypeScript interfaces
├── store/           # Zustand state management
├── utils/           # Stats computation, ELO calculations
├── components/
│   ├── layout/      # App shell & bottom navigation
│   ├── ui/          # Reusable UI components
│   ├── dashboard/   # Home screen
│   ├── matches/     # Match entry & history
│   ├── players/     # Player management
│   └── stats/       # Analytics & charts
├── App.tsx          # Root component with page routing
└── main.tsx         # Entry point
```

## Roadmap

- [ ] Tournament bracket tracking
- [ ] ELO rating system (live updates)
- [ ] Data export (CSV/JSON)
- [ ] Match photo/video attachments
- [ ] Cloud sync (optional backend)
- [ ] Voice input for quick match logging

---

*Built for competitive foosball players. Track every Wednesday tournament. 🏆*
