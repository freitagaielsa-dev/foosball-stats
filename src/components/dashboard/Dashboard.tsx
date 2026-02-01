import { Trophy, Flame, TrendingUp } from 'lucide-react';
import { useStore } from '../../store';
import { computeOverallStats } from '../../utils/stats';
import { StatsCard } from './StatsCard';
import { RecentMatches } from './RecentMatches';
import { Button } from '../ui/Button';

export function Dashboard() {
  const matches = useStore((s) => s.getMatchesSorted());
  const myName = useStore((s) => s.myName);
  const setPage = useStore((s) => s.setPage);
  const stats = computeOverallStats(matches);

  // Check if today is Wednesday
  const today = new Date();
  const isWednesday = today.getDay() === 3;

  return (
    <div className="flex flex-col gap-5">
      {/* Greeting */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Hey {myName}! 👋</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            {stats.totalMatches > 0
              ? `${stats.totalMatches} matches tracked`
              : 'Start tracking your games!'}
          </p>
        </div>
        {isWednesday && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl px-3 py-2 text-center">
            <Trophy size={18} className="text-amber-400 mx-auto" />
            <span className="text-amber-400 text-xs font-bold block mt-0.5">Tonight!</span>
          </div>
        )}
      </div>

      {/* Wednesday reminder */}
      {isWednesday && (
        <div className="bg-gradient-to-r from-amber-500/10 to-emerald-500/10 border border-amber-500/20 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500/20 rounded-full p-2">
              <Trophy size={22} className="text-amber-400" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">🏆 Tournament Tonight!</p>
              <p className="text-gray-400 text-xs mt-0.5">Club match at 8:00 PM — good luck!</p>
            </div>
          </div>
        </div>
      )}

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-3">
        <StatsCard
          label="Matches"
          value={stats.totalMatches}
          icon={<Swords size={14} />}
        />
        <StatsCard
          label="Win Rate"
          value={`${Math.round(stats.winRate)}%`}
          color={stats.winRate >= 50 ? 'emerald' : 'rose'}
          sub={`${stats.wins}W ${stats.losses}L`}
        />
        <StatsCard
          label="Streak"
          value={stats.currentStreak.count}
          icon={<Flame size={14} />}
          color={stats.currentStreak.type === 'win' ? 'emerald' : 'rose'}
          sub={stats.currentStreak.type === 'win' ? 'wins' : 'losses'}
        />
      </div>

      {/* Goals summary */}
      {stats.totalMatches > 0 && (
        <div className="grid grid-cols-2 gap-3">
          <StatsCard
            label="Goals For"
            value={stats.goalsFor}
            color="emerald"
            sub={`${(stats.goalsFor / stats.totalMatches).toFixed(1)} avg`}
          />
          <StatsCard
            label="Goals Against"
            value={stats.goalsAgainst}
            color="rose"
            sub={`${(stats.goalsAgainst / stats.totalMatches).toFixed(1)} avg`}
          />
        </div>
      )}

      {/* Add match CTA */}
      <Button
        variant="primary"
        size="lg"
        fullWidth
        onClick={() => setPage('add-match')}
        className="shadow-lg shadow-emerald-500/20"
      >
        <span className="flex items-center justify-center gap-2">
          <TrendingUp size={20} />
          Add Match
        </span>
      </Button>

      {/* Recent matches */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-semibold text-lg">Recent Matches</h2>
          {matches.length > 5 && (
            <button
              onClick={() => setPage('matches')}
              className="text-emerald-400 text-sm hover:text-emerald-300"
            >
              See all →
            </button>
          )}
        </div>
        <RecentMatches />
      </div>
    </div>
  );
}

function Swords({ size, className = '' }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 4l5 5L8.5 20.5a2.49 2.49 0 0 1-3.5 0v0a2.49 2.49 0 0 1 0-3.5L15 4z"/>
      <path d="M9 4l5 5"/>
      <path d="M20 15l-5-5"/>
    </svg>
  );
}
