import { useStore } from '../../store';
import { computeOverallStats } from '../../utils/stats';
import { Card } from '../ui/Card';
import { StatsCard } from '../dashboard/StatsCard';
import { Flame, TrendingUp } from 'lucide-react';

export function OverviewTab() {
  const matches = useStore((s) => s.getMatchesSorted());
  const stats = computeOverallStats(matches);

  if (matches.length === 0) {
    return (
      <Card className="p-6 text-center">
        <p className="text-gray-500 text-sm">No matches to analyze yet</p>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Key metrics */}
      <div className="grid grid-cols-3 gap-3">
        <StatsCard label="Wins" value={stats.wins} color="emerald" />
        <StatsCard label="Losses" value={stats.losses} color="rose" />
        <StatsCard
          label="Win Rate"
          value={`${Math.round(stats.winRate)}%`}
          color={stats.winRate >= 50 ? 'emerald' : 'rose'}
        />
      </div>

      {/* Goals */}
      <div className="grid grid-cols-2 gap-3">
        <StatsCard
          label="Goals For"
          value={stats.goalsFor}
          color="emerald"
          sub={`${(stats.goalsFor / stats.totalMatches).toFixed(1)} per match`}
        />
        <StatsCard
          label="Goals Against"
          value={stats.goalsAgainst}
          color="rose"
          sub={`${(stats.goalsAgainst / stats.totalMatches).toFixed(1)} per match`}
        />
      </div>

      {/* Avg margin */}
      <StatsCard
        label="Avg Goal Margin"
        value={stats.avgMargin >= 0 ? `+${stats.avgMargin.toFixed(1)}` : stats.avgMargin.toFixed(1)}
        color={stats.avgMargin >= 0 ? 'emerald' : 'rose'}
        sub="goals per match"
      />

      {/* Streaks */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4">
          <p className="text-gray-500 text-xs font-medium mb-1.5 flex items-center gap-1">
            <Flame size={12} /> CURRENT STREAK
          </p>
          <p className={`text-xl font-bold ${stats.currentStreak.type === 'win' ? 'text-emerald-400' : 'text-rose-400'}`}>
            {stats.currentStreak.count} {stats.currentStreak.type}s
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-gray-500 text-xs font-medium mb-1.5 flex items-center gap-1">
            <TrendingUp size={12} /> BEST STREAK
          </p>
          <p className="text-xl font-bold text-emerald-400">
            {stats.longestWinStreak} wins
          </p>
          <p className="text-gray-600 text-xs">Worst: {stats.longestLossStreak} losses</p>
        </Card>
      </div>

      {/* By match type */}
      <Card className="p-4">
        <p className="text-gray-400 text-sm font-semibold mb-3">By Match Type</p>
        <div className="flex flex-col gap-2">
          {Object.entries(stats.byType).map(([type, typeStats]) => (
            <div key={type} className="flex items-center justify-between">
              <span className="text-gray-300 text-sm capitalize">{type}</span>
              <div className="flex items-center gap-3">
                <span className="text-gray-500 text-xs">{typeStats.wins}W {typeStats.losses}L</span>
                <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${typeStats.winRate}%`,
                      background: typeStats.winRate >= 50 ? '#10b981' : '#f43f5e',
                    }}
                  />
                </div>
                <span className={`text-xs font-semibold w-10 text-right ${typeStats.winRate >= 50 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {Math.round(typeStats.winRate)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* By format */}
      <Card className="p-4">
        <p className="text-gray-400 text-sm font-semibold mb-3">By Format</p>
        <div className="flex flex-col gap-2">
          {Object.entries(stats.byFormat).map(([fmt, fmtStats]) => (
            <div key={fmt} className="flex items-center justify-between">
              <span className="text-gray-300 text-sm">{fmt}</span>
              <div className="flex items-center gap-3">
                <span className="text-gray-500 text-xs">{fmtStats.wins}W {fmtStats.losses}L</span>
                <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${fmtStats.winRate}%`,
                      background: fmtStats.winRate >= 50 ? '#10b981' : '#f43f5e',
                    }}
                  />
                </div>
                <span className={`text-xs font-semibold w-10 text-right ${fmtStats.winRate >= 50 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {Math.round(fmtStats.winRate)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
