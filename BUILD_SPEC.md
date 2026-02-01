# Foosball Stats Tracker - MVP Build Spec

## Overview
Build a complete Foosball Stats Tracker PWA — a React + TypeScript + Vite + Tailwind app for tracking competitive foosball matches. The user (Maxi) plays in a foosball club every Wednesday at 8pm in Munich. This app tracks matches, partners, opponents, and provides stats dashboards.

## Tech Stack (already installed)
- React 18 + TypeScript
- Vite (configured with tailwindcss vite plugin)
- Tailwind CSS 4 (via @tailwindcss/vite — just `@import "tailwindcss"` in index.css)
- Recharts (for charts)
- date-fns
- Zustand (state management)
- Lucide React (icons)

## File Structure to Create
```
src/
├── types/index.ts           # All TypeScript types
├── store/
│   ├── index.ts             # Zustand store with localStorage persistence
│   └── computed.ts          # Computed stats selectors
├── components/
│   ├── layout/
│   │   ├── Layout.tsx       # App shell with bottom nav
│   │   └── BottomNav.tsx    # Mobile-friendly bottom navigation
│   ├── dashboard/
│   │   ├── Dashboard.tsx    # Main dashboard view
│   │   ├── StatsCard.tsx    # Individual stat card component
│   │   └── RecentMatches.tsx # Last 5 matches list
│   ├── matches/
│   │   ├── MatchEntry.tsx   # Quick match entry form
│   │   ├── MatchList.tsx    # All matches with filters
│   │   └── MatchCard.tsx    # Individual match display
│   ├── players/
│   │   ├── PlayerList.tsx   # All players
│   │   └── PlayerForm.tsx   # Add/edit player form
│   ├── stats/
│   │   ├── StatsView.tsx    # Main stats page with tabs
│   │   ├── OverviewTab.tsx  # Overall stats
│   │   ├── PartnersTab.tsx  # Partner analysis
│   │   ├── OpponentsTab.tsx # Head-to-head analysis
│   │   └── TrendsTab.tsx    # Charts/trends over time
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Badge.tsx
│       └── Modal.tsx
├── utils/
│   ├── elo.ts               # Elo rating calculation
│   ├── stats.ts             # Stats computation utilities
│   └── storage.ts           # LocalStorage helpers
├── App.tsx                  # Root app with routing (use hash router or state-based nav)
├── main.tsx                 # Entry point (already exists)
└── index.css                # Already configured with Tailwind
```

## Types (src/types/index.ts)
```typescript
export type MatchType = 'casual' | 'club' | 'tournament' | 'league';
export type MatchFormat = '1v1' | '2v2';
export type Position = 'offense' | 'defense';

export interface Player {
  id: string;
  name: string;
  nickname?: string;
  skillLevel?: number; // 1-10
  playingStyle: string[];
  club?: string;
  eloRating: number;
  notes?: string;
  createdAt: string;
}

export interface Team {
  players: string[]; // player IDs
  score: number;
}

export interface Match {
  id: string;
  date: string; // ISO timestamp
  matchType: MatchType;
  format: MatchFormat;
  team1: Team;
  team2: Team;
  myTeam: 1 | 2; // which team the user is on
  myPosition?: Position; // for 2v2
  venue?: string;
  duration?: number; // minutes
  notes?: string;
  tournamentId?: string;
}

export interface Tournament {
  id: string;
  name: string;
  date: string;
  venue: string;
  format: MatchFormat;
  placement?: number;
  totalParticipants?: number;
  matchIds: string[];
  notes?: string;
}

// The "me" player — the app user
export interface AppState {
  players: Player[];
  matches: Match[];
  tournaments: Tournament[];
  myName: string;
  myPlayerId: string | null;
}
```

## Zustand Store (src/store/index.ts)
- Use `zustand` with `persist` middleware for localStorage
- Store: players, matches, tournaments, myName, myPlayerId
- CRUD actions for each entity
- Initial state: myName = "Me", empty arrays
- Auto-generate IDs with `crypto.randomUUID()` or `Date.now().toString(36) + Math.random().toString(36)`

## ELO System (src/utils/elo.ts)
```typescript
export function calculateExpectedScore(myRating: number, opponentRating: number): number {
  return 1 / (1 + Math.pow(10, (opponentRating - myRating) / 400));
}

export function calculateNewRating(myRating: number, opponentRating: number, didWin: boolean, kFactor = 32): number {
  const expected = calculateExpectedScore(myRating, opponentRating);
  const actual = didWin ? 1 : 0;
  return Math.round(myRating + kFactor * (actual - expected));
}

// For 2v2: use average of team ratings as the "opponent rating"
export function getTeamRating(playerRatings: number[]): number {
  return playerRatings.reduce((a, b) => a + b, 0) / playerRatings.length;
}
```

## Stats Computation (src/utils/stats.ts)
Compute from matches:
- Total wins/losses/win%
- Goals for/against (sum of team scores)
- Current streak (win/loss from most recent)
- Longest win/loss streak ever
- Average goal differential
- Stats by match type
- Stats by format (1v1 vs 2v2)
- Per-partner stats: for each partner, win%, games played, avg margin
- Per-opponent stats: for each opponent, win%, games played, avg margin
- Weekly trend: group by week, compute win% per week for chart

## Navigation
Use simple state-based navigation (no router needed — just a `page` state):
- "dashboard" — Home/Dashboard
- "add-match" — Add Match form
- "matches" — Match history
- "players" — Player management
- "stats" — Stats & analytics

Bottom nav with icons: Home, +Match, Matches, Players, Stats

## Design Guidelines
- Dark theme by default (dark background like #1a1a2e or similar)
- Green for wins, red/rose for losses
- Card-based layout
- Mobile-first, max-width 480px centered
- Large touch targets
- Clean, modern sports-app aesthetic
- Use Lucide icons throughout

## Dashboard Features
- Greeting card: "Hey Maxi! 👋"
- Key stats row: Total Matches | Win Rate | Current Streak
- Recent matches (last 5)
- Quick "Add Match" button (prominent, green)
- If Wednesday: show "🏆 Tournament tonight!" reminder

## Match Entry Form
- Date picker (defaults to now)
- Match type dropdown (casual/club/tournament/league)
- Format selector (1v1 / 2v2)
- Partner selection (for 2v2, from player list, or "Add new")
- Opponent(s) selection (from player list, or "Add new")
- Score entry: My Team vs Opponent Team (number inputs 0-10)
- Position selector for 2v2 (Offense/Defense)
- Venue text input
- Notes textarea
- "Save Match" button
- Validation: score must be 10 on winning side (or allow any score for non-finished)

## Stats View Tabs
1. **Overview**: Win/Loss/Draw, Win%, Goals For/Against, Avg Margin, Current Streak, Longest Streak, Breakdown by type and format
2. **Partners**: List all partners you've played with, sorted by win%, show games played and avg margin. Cards with partner name and key stats.
3. **Opponents**: Similar to partners but for opponents. Show head-to-head records. Flag "nemesis" (worst win% with 3+ games).
4. **Trends**: Line chart of win% over time (weekly). Bar chart of goals for vs against per month. Use Recharts.

## PWA Support
Add a public/manifest.json:
```json
{
  "name": "Foosball Stats",
  "short_name": "Foosball",
  "icons": [{"src": "/icon.png", "sizes": "192x192", "type": "image/png"}],
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#1a1a2e",
  "background_color": "#1a1a2e"
}
```

## README.md
Create a proper README with:
- What it is
- Features list
- How to run (npm install, npm run dev)
- Tech stack
- Screenshots placeholder

## IMPORTANT NOTES
- Do NOT use any router package — just state-based navigation
- Tailwind is configured via the Vite plugin. index.css already has `@import "tailwindcss"`. Do NOT add any tailwind config file or postcss config.
- Use `zustand` persist middleware for localStorage — data persists between sessions
- Make sure `src/main.tsx` imports `./index.css`
- All components should be properly typed with TypeScript
- Use functional components with hooks only
- Build must succeed with `npm run build`
