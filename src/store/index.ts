import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Player, Match, Tournament } from '../types';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

interface StoreState {
  players: Player[];
  matches: Match[];
  tournaments: Tournament[];
  myName: string;
  myPlayerId: string | null;
  currentPage: string;

  // Navigation
  setPage: (page: string) => void;

  // Setup
  setMyName: (name: string) => void;
  setMyPlayerId: (id: string | null) => void;

  // Players
  addPlayer: (player: Omit<Player, 'id' | 'createdAt' | 'eloRating'>) => Player;
  updatePlayer: (id: string, updates: Partial<Player>) => void;
  deletePlayer: (id: string) => void;
  getPlayer: (id: string) => Player | undefined;

  // Matches
  addMatch: (match: Omit<Match, 'id'>) => Match;
  deleteMatch: (id: string) => void;
  getMatchesSorted: () => Match[];

  // Tournaments
  addTournament: (tournament: Omit<Tournament, 'id'>) => Tournament;
  updateTournament: (id: string, updates: Partial<Tournament>) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      players: [],
      matches: [],
      tournaments: [],
      myName: 'Maxi',
      myPlayerId: null,
      currentPage: 'dashboard',

      setPage: (page: string) => set({ currentPage: page }),

      setMyName: (name: string) => set({ myName: name }),
      setMyPlayerId: (id: string | null) => set({ myPlayerId: id }),

      addPlayer: (player) => {
        const newPlayer: Player = {
          ...player,
          id: generateId(),
          eloRating: 1500,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ players: [...state.players, newPlayer] }));
        return newPlayer;
      },

      updatePlayer: (id, updates) => {
        set((state) => ({
          players: state.players.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        }));
      },

      deletePlayer: (id) => {
        set((state) => ({
          players: state.players.filter((p) => p.id !== id),
        }));
      },

      getPlayer: (id) => {
        return get().players.find((p) => p.id === id);
      },

      addMatch: (match) => {
        const newMatch: Match = {
          ...match,
          id: generateId(),
        };
        set((state) => ({ matches: [...state.matches, newMatch] }));
        return newMatch;
      },

      deleteMatch: (id) => {
        set((state) => ({
          matches: state.matches.filter((m) => m.id !== id),
        }));
      },

      getMatchesSorted: () => {
        const { matches } = get();
        return [...matches].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
      },

      addTournament: (tournament) => {
        const newTournament: Tournament = {
          ...tournament,
          id: generateId(),
        };
        set((state) => ({
          tournaments: [...state.tournaments, newTournament],
        }));
        return newTournament;
      },

      updateTournament: (id, updates) => {
        set((state) => ({
          tournaments: state.tournaments.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        }));
      },
    }),
    {
      name: 'foosball-stats-store',
      version: 1,
    }
  )
);
