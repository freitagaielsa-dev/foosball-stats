import type { Match, Player, PartnerStats, OpponentStats, WeeklyStats } from '../types';
import { format, startOfWeek } from 'date-fns';

export function didIWin(match: Match): boolean {
  const myScore = match.myTeam === 1 ? match.team1.score : match.team2.score;
  const oppScore = match.myTeam === 1 ? match.team2.score : match.team1.score;
  return myScore > oppScore;
}

export function getMyScore(match: Match): number {
  return match.myTeam === 1 ? match.team1.score : match.team2.score;
}

export function getOppScore(match: Match): number {
  return match.myTeam === 1 ? match.team2.score : match.team1.score;
}

export function getMyPartners(match: Match, myPlayerId: string | null): string[] {
  const myTeam = match.myTeam === 1 ? match.team1 : match.team2;
  return myTeam.players.filter((id) => id !== myPlayerId);
}

export function getMyOpponents(match: Match): string[] {
  const oppTeam = match.myTeam === 1 ? match.team2 : match.team1;
  return oppTeam.players;
}

export interface OverallStats {
  totalMatches: number;
  wins: number;
  losses: number;
  winRate: number;
  goalsFor: number;
  goalsAgainst: number;
  avgMargin: number;
  currentStreak: { type: 'win' | 'loss'; count: number };
  longestWinStreak: number;
  longestLossStreak: number;
  byType: Record<string, { wins: number; losses: number; winRate: number }>;
  byFormat: Record<string, { wins: number; losses: number; winRate: number }>;
}

export function computeOverallStats(matches: Match[]): OverallStats {
  const sorted = [...matches].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  let wins = 0;
  let losses = 0;
  let goalsFor = 0;
  let goalsAgainst = 0;

  const byType: Record<string, { wins: number; losses: number }> = {};
  const byFormat: Record<string, { wins: number; losses: number }> = {};

  let currentStreak: { type: 'win' | 'loss'; count: number } = { type: 'win', count: 0 };
  let longestWinStreak = 0;
  let longestLossStreak = 0;
  let tempStreak = 0;
  let lastResult: boolean | null = null;

  for (const match of sorted) {
    const won = didIWin(match);
    if (won) wins++;
    else losses++;

    goalsFor += getMyScore(match);
    goalsAgainst += getOppScore(match);

    // By type
    if (!byType[match.matchType]) byType[match.matchType] = { wins: 0, losses: 0 };
    if (won) byType[match.matchType].wins++;
    else byType[match.matchType].losses++;

    // By format
    if (!byFormat[match.format]) byFormat[match.format] = { wins: 0, losses: 0 };
    if (won) byFormat[match.format].wins++;
    else byFormat[match.format].losses++;

    // Streaks
    if (lastResult === null) {
      tempStreak = 1;
    } else if (lastResult === won) {
      tempStreak++;
    } else {
      if (lastResult) longestWinStreak = Math.max(longestWinStreak, tempStreak);
      else longestLossStreak = Math.max(longestLossStreak, tempStreak);
      tempStreak = 1;
    }
    lastResult = won;
  }

  // Finalize last streak
  if (lastResult !== null) {
    if (lastResult) longestWinStreak = Math.max(longestWinStreak, tempStreak);
    else longestLossStreak = Math.max(longestLossStreak, tempStreak);
  }

  // Current streak (from most recent)
  const reversed = [...sorted].reverse();
  if (reversed.length > 0) {
    const firstResult = didIWin(reversed[0]);
    currentStreak = { type: firstResult ? 'win' : 'loss', count: 1 };
    for (let i = 1; i < reversed.length; i++) {
      if (didIWin(reversed[i]) === firstResult) {
        currentStreak.count++;
      } else {
        break;
      }
    }
  }

  const total = wins + losses;
  const winRate = total > 0 ? (wins / total) * 100 : 0;
  const avgMargin =
    total > 0 ? (goalsFor - goalsAgainst) / total : 0;

  const formatByType = Object.fromEntries(
    Object.entries(byType).map(([type, stats]) => [
      type,
      {
        ...stats,
        winRate: stats.wins + stats.losses > 0
          ? (stats.wins / (stats.wins + stats.losses)) * 100
          : 0,
      },
    ])
  );

  const formatByFormat = Object.fromEntries(
    Object.entries(byFormat).map(([fmt, stats]) => [
      fmt,
      {
        ...stats,
        winRate: stats.wins + stats.losses > 0
          ? (stats.wins / (stats.wins + stats.losses)) * 100
          : 0,
      },
    ])
  );

  return {
    totalMatches: total,
    wins,
    losses,
    winRate,
    goalsFor,
    goalsAgainst,
    avgMargin,
    currentStreak,
    longestWinStreak,
    longestLossStreak,
    byType: formatByType,
    byFormat: formatByFormat,
  };
}

export function computePartnerStats(
  matches: Match[],
  players: Player[],
  myPlayerId: string | null
): PartnerStats[] {
  const partnerMap = new Map<string, { wins: number; losses: number; margins: number[] }>();

  for (const match of matches) {
    if (match.format !== '2v2') continue;
    const partners = getMyPartners(match, myPlayerId);
    const won = didIWin(match);
    const margin = getMyScore(match) - getOppScore(match);

    for (const partnerId of partners) {
      if (!partnerMap.has(partnerId)) {
        partnerMap.set(partnerId, { wins: 0, losses: 0, margins: [] });
      }
      const stats = partnerMap.get(partnerId)!;
      if (won) stats.wins++;
      else stats.losses++;
      stats.margins.push(margin);
    }
  }

  const result: PartnerStats[] = [];
  for (const [playerId, stats] of partnerMap) {
    const player = players.find((p) => p.id === playerId);
    const total = stats.wins + stats.losses;
    result.push({
      playerId,
      playerName: player?.name ?? 'Unknown',
      gamesPlayed: total,
      wins: stats.wins,
      losses: stats.losses,
      winRate: total > 0 ? (stats.wins / total) * 100 : 0,
      avgMargin: stats.margins.length > 0
        ? stats.margins.reduce((a, b) => a + b, 0) / stats.margins.length
        : 0,
    });
  }

  return result.sort((a, b) => b.winRate - a.winRate);
}

export function computeOpponentStats(
  matches: Match[],
  players: Player[]
): OpponentStats[] {
  const oppMap = new Map<string, { wins: number; losses: number; margins: number[] }>();

  for (const match of matches) {
    const opponents = getMyOpponents(match);
    const won = didIWin(match);
    const margin = getMyScore(match) - getOppScore(match);

    for (const oppId of opponents) {
      if (!oppMap.has(oppId)) {
        oppMap.set(oppId, { wins: 0, losses: 0, margins: [] });
      }
      const stats = oppMap.get(oppId)!;
      if (won) stats.wins++;
      else stats.losses++;
      stats.margins.push(margin);
    }
  }

  const result: OpponentStats[] = [];
  for (const [playerId, stats] of oppMap) {
    const player = players.find((p) => p.id === playerId);
    const total = stats.wins + stats.losses;
    const winRate = total > 0 ? (stats.wins / total) * 100 : 0;
    result.push({
      playerId,
      playerName: player?.name ?? 'Unknown',
      gamesPlayed: total,
      wins: stats.wins,
      losses: stats.losses,
      winRate,
      avgMargin: stats.margins.length > 0
        ? stats.margins.reduce((a, b) => a + b, 0) / stats.margins.length
        : 0,
      isNemesis: total >= 3 && winRate < 40,
    });
  }

  return result.sort((a, b) => a.winRate - b.winRate);
}

export function computeWeeklyStats(matches: Match[]): WeeklyStats[] {
  const weekMap = new Map<string, { wins: number; losses: number; goalsFor: number; goalsAgainst: number }>();

  for (const match of matches) {
    const date = new Date(match.date);
    const weekStart = startOfWeek(date, { weekStartsOn: 1 });
    const weekKey = format(weekStart, 'yyyy-MM-dd');

    if (!weekMap.has(weekKey)) {
      weekMap.set(weekKey, { wins: 0, losses: 0, goalsFor: 0, goalsAgainst: 0 });
    }
    const stats = weekMap.get(weekKey)!;
    if (didIWin(match)) stats.wins++;
    else stats.losses++;
    stats.goalsFor += getMyScore(match);
    stats.goalsAgainst += getOppScore(match);
  }

  const result: WeeklyStats[] = [];
  for (const [week, stats] of weekMap) {
    const total = stats.wins + stats.losses;
    result.push({
      week,
      wins: stats.wins,
      losses: stats.losses,
      winRate: total > 0 ? (stats.wins / total) * 100 : 0,
      goalsFor: stats.goalsFor,
      goalsAgainst: stats.goalsAgainst,
    });
  }

  return result.sort((a, b) => a.week.localeCompare(b.week));
}
