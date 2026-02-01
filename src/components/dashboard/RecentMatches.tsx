import { format } from 'date-fns';
import { useStore } from '../../store';
import { didIWin, getMyScore, getOppScore } from '../../utils/stats';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { Swords } from 'lucide-react';

export function RecentMatches() {
  const matches = useStore((s) => s.getMatchesSorted());
  const players = useStore((s) => s.players);
  const recent = matches.slice(0, 5);

  const getPlayerName = (id: string): string => {
    const p = players.find((pl) => pl.id === id);
    return p?.name ?? 'Unknown';
  };

  if (recent.length === 0) {
    return (
      <Card className="p-6 text-center">
        <Swords size={32} className="text-gray-600 mx-auto mb-2" />
        <p className="text-gray-500 text-sm">No matches yet. Start tracking!</p>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {recent.map((match) => {
        const won = didIWin(match);
        const myScore = getMyScore(match);
        const oppScore = getOppScore(match);
        const oppTeam = match.myTeam === 1 ? match.team2 : match.team1;
        const oppNames = oppTeam.players.map(getPlayerName).join(' & ');
        const matchDate = format(new Date(match.date), 'EEE, MMM d');

        return (
          <Card
            key={match.id}
            className={`p-4 border-l-4 ${won ? 'border-l-emerald-500' : 'border-l-rose-500'}`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <Badge variant={won ? 'win' : 'loss'}>{won ? 'WIN' : 'LOSS'}</Badge>
                <Badge variant="neutral">{match.matchType}</Badge>
              </div>
              <span className="text-gray-500 text-xs">{matchDate}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm truncate">vs {oppNames}</span>
              <span className={`font-bold text-lg ${won ? 'text-emerald-400' : 'text-rose-400'}`}>
                {myScore} – {oppScore}
              </span>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
