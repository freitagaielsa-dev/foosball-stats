export type MatchType = 'casual' | 'club' | 'tournament' | 'league';
export type MatchFormat = '1v1' | '2v2';
export type Position = 'offense' | 'defense';

export interface Player {
  id: string;
  name: string;
  nickname?: string;
  skillLevel?: number;
  playingStyle: string[];
  club?: string;
  eloRating: number;
  notes?: string;
  createdAt: string;
}

export interface Team {
  players: string[];
  score: number;
}

export interface Match {
  id: string;
  date: string;
  matchType: MatchType;
  format: MatchFormat;
  team1: Team;
  team2: Team;
  myTeam: 1 | 2;
  myPosition?: Position;
  venue?: string;
  duration?: number;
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

export type Page = 'dashboard' | 'add-match' | 'matches' | 'players' | 'stats';

export interface PartnerStats {
  playerId: string;
  playerName: string;
  gamesPlayed: number;
  wins: number;
  losses: number;
  winRate: number;
  avgMargin: number;
}

export interface OpponentStats {
  playerId: string;
  playerName: string;
  gamesPlayed: number;
  wins: number;
  losses: number;
  winRate: number;
  avgMargin: number;
  isNemesis: boolean;
}

export interface WeeklyStats {
  week: string;
  wins: number;
  losses: number;
  winRate: number;
  goalsFor: number;
  goalsAgainst: number;
}
