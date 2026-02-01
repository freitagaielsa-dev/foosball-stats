import { useStore } from '../../store';
import { computeOpponentStats } from '../../utils/stats';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Shield } from 'lucide-react';

export function OpponentsTab() {
  const matches = useStore((s) => s.getMatchesSorted());
  const players = useStore((s) => s.players);
  const opponentStats = computeOpponentStats(matches, players);

  if (opponentStats.length === 0) {
    return (
      <Card className="p-6 text-center">
        <Shield size={28} className="text-gray-600 mx-auto mb-2" />
        <p className="text-gray-500 text-sm">No opponent data yet</p>
        <p className="text-gray-600 text-xs mt-1">Opponent stats appear after games</p>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {opponentStats.map((opp) => (
        <Card key={opp.playerId} className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-white font-semibold">{opp.playerName}</h3>
                {opp.isNemesis && <Badge variant="warning">😈 Nemesis</Badge>}
                {opp.winRate >= 70 && opp.gamesPlayed >= 3 && (
                  <Badge variant="win">👑 Dominated</Badge>
                )}
              </div>
              <p className="text-gray-500 text-xs mt-1">
                {opp.gamesPlayed} head-to-head {opp.gamesPlayed === 1 ? 'match' : 'matches'}
              </p>
            </div>
            <div className="text-right">
              <span
                className={`text-2xl font-bold ${opp.winRate >= 50 ? 'text-emerald-400' : 'text-rose-400'}`}
              >
                {Math.round(opp.winRate)}%
              </span>
              <p className="text-gray-600 text-xs">win rate</p>
            </div>
          </div>

          {/* W/L bar */}
          <div className="mt-3">
            <div className="flex h-2 rounded-full overflow-hidden bg-gray-700">
              <div
                className="bg-emerald-500 transition-all"
                style={{ width: `${opp.winRate}%` }}
              />
              <div className="bg-rose-500 flex-1" />
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-emerald-400 text-xs font-medium">{opp.wins} wins</span>
              <span className="text-rose-400 text-xs font-medium">{opp.losses} losses</span>
            </div>
          </div>

          {/* Avg margin */}
          <div className="mt-2 pt-2 border-t border-gray-700">
            <span className="text-gray-500 text-xs">
              Avg margin when playing: <span className={opp.avgMargin >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                {opp.avgMargin >= 0 ? '+' : ''}{opp.avgMargin.toFixed(1)}
              </span>
            </span>
          </div>
        </Card>
      ))}
    </div>
  );
}
