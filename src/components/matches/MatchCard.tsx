import { format } from 'date-fns';
import type { Match } from '../../types';
import { didIWin, getMyScore, getOppScore } from '../../utils/stats';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';

interface MatchCardProps {
  match: Match;
  players: { id: string; name: string }[];
  onDelete?: (id: string) => void;
}

export function MatchCard({ match, players, onDelete }: MatchCardProps) {
  const won = didIWin(match);
  const myScore = getMyScore(match);
  const oppScore = getOppScore(match);

  const getNames = (ids: string[]): string => {
    return ids
      .map((id) => {
        if (id === '__me__') return 'You';
        return players.find((p) => p.id === id)?.name ?? 'Unknown';
      })
      .join(' & ');
  };

  const myTeam = match.myTeam === 1 ? match.team1 : match.team2;
  const oppTeam = match.myTeam === 1 ? match.team2 : match.team1;
  const matchDate = format(new Date(match.date), 'EEE, MMM d · HH:mm');

  return (
    <Card className={`border-l-4 ${won ? 'border-l-emerald-500' : 'border-l-rose-500'}`}>
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant={won ? 'win' : 'loss'}>{won ? 'WIN' : 'LOSS'}</Badge>
            <Badge variant="neutral">{match.matchType}</Badge>
            <Badge variant="info">{match.format}</Badge>
            {match.myPosition && <Badge variant="neutral">{match.myPosition}</Badge>}
          </div>
          {onDelete && (
            <button
              onClick={() => onDelete(match.id)}
              className="text-gray-600 hover:text-rose-400 transition-colors p-1"
            >
              ✕
            </button>
          )}
        </div>

        {/* Teams */}
        <div className="flex items-center gap-3 mb-2">
          <div className="flex-1 min-w-0">
            <p className="text-gray-400 text-xs mb-0.5 font-medium">MY TEAM</p>
            <p className="text-white text-sm truncate">{getNames(myTeam.players)}</p>
          </div>
          <span className={`font-bold text-lg min-w-[70px] text-center ${won ? 'text-emerald-400' : 'text-rose-400'}`}>
            {myScore} – {oppScore}
          </span>
          <div className="flex-1 min-w-0 text-right">
            <p className="text-gray-400 text-xs mb-0.5 font-medium">OPPONENT</p>
            <p className="text-white text-sm truncate">{getNames(oppTeam.players)}</p>
          </div>
        </div>

        {/* Meta */}
        <div className="flex items-center justify-between text-gray-500 text-xs mt-3 pt-3 border-t border-gray-700">
          <span>{matchDate}</span>
          <div className="flex gap-3">
            {match.venue && <span>📍 {match.venue}</span>}
            {match.duration && <span>⏱ {match.duration}min</span>}
          </div>
        </div>

        {match.notes && (
          <p className="text-gray-500 text-xs mt-2 italic">"{match.notes}"</p>
        )}
      </div>
    </Card>
  );
}
