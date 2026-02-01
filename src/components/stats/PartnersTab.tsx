import { useStore } from '../../store';
import { computePartnerStats } from '../../utils/stats';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Users } from 'lucide-react';

export function PartnersTab() {
  const matches = useStore((s) => s.getMatchesSorted());
  const players = useStore((s) => s.players);
  const myPlayerId = useStore((s) => s.myPlayerId);
  const partnerStats = computePartnerStats(matches, players, myPlayerId);

  if (partnerStats.length === 0) {
    return (
      <Card className="p-6 text-center">
        <Users size={28} className="text-gray-600 mx-auto mb-2" />
        <p className="text-gray-500 text-sm">No 2v2 matches yet</p>
        <p className="text-gray-600 text-xs mt-1">Partner stats appear after 2v2 games</p>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {partnerStats.map((partner, index) => (
        <Card key={partner.playerId} className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-white font-semibold">{partner.playerName}</h3>
                {index === 0 && partner.gamesPlayed >= 3 && (
                  <Badge variant="win">🏆 Best Partner</Badge>
                )}
              </div>
              <p className="text-gray-500 text-xs mt-1">
                {partner.gamesPlayed} games together
              </p>
            </div>
            <span
              className={`text-2xl font-bold ${partner.winRate >= 50 ? 'text-emerald-400' : 'text-rose-400'}`}
            >
              {Math.round(partner.winRate)}%
            </span>
          </div>

          {/* Stats bar */}
          <div className="mt-3">
            <div className="flex h-2 rounded-full overflow-hidden bg-gray-700">
              <div
                className="bg-emerald-500 transition-all"
                style={{ width: `${partner.winRate}%` }}
              />
              <div className="bg-rose-500 flex-1" />
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-emerald-400 text-xs font-medium">{partner.wins} wins</span>
              <span className="text-rose-400 text-xs font-medium">{partner.losses} losses</span>
            </div>
          </div>

          {/* Avg margin */}
          <div className="mt-2 pt-2 border-t border-gray-700">
            <span className="text-gray-500 text-xs">
              Avg margin: <span className={partner.avgMargin >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                {partner.avgMargin >= 0 ? '+' : ''}{partner.avgMargin.toFixed(1)}
              </span>
            </span>
          </div>
        </Card>
      ))}
    </div>
  );
}
