import { useState } from 'react';
import { useStore } from '../../store';
import { MatchCard } from './MatchCard';
import type { MatchType, MatchFormat } from '../../types';
import { Filter } from 'lucide-react';

export function MatchList() {
  const matches = useStore((s) => s.getMatchesSorted());
  const players = useStore((s) => s.players);
  const deleteMatch = useStore((s) => s.deleteMatch);

  const [filterType, setFilterType] = useState<MatchType | 'all'>('all');
  const [filterFormat, setFilterFormat] = useState<MatchFormat | 'all'>('all');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filtered = matches.filter((m) => {
    if (filterType !== 'all' && m.matchType !== filterType) return false;
    if (filterFormat !== 'all' && m.format !== filterFormat) return false;
    return true;
  });

  const handleDelete = (id: string) => {
    if (deleteConfirm === id) {
      deleteMatch(id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold text-white">Match History</h1>
        <p className="text-gray-500 text-sm mt-0.5">{matches.length} total matches</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-1.5 text-gray-500 text-xs font-medium">
          <Filter size={12} /> FILTER
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {(['all', 'casual', 'club', 'tournament', 'league'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`
                px-3 py-1.5 rounded-lg text-xs font-semibold capitalize whitespace-nowrap transition-colors
                ${filterType === type
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  : 'bg-gray-800 text-gray-400 border border-gray-700'
                }
              `}
            >
              {type}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {(['all', '1v1', '2v2'] as const).map((fmt) => (
            <button
              key={fmt}
              onClick={() => setFilterFormat(fmt)}
              className={`
                px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors
                ${filterFormat === fmt
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                  : 'bg-gray-800 text-gray-400 border border-gray-700'
                }
              `}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      {/* Match list */}
      <div className="flex flex-col gap-3">
        {filtered.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 text-sm">No matches found</p>
          </div>
        ) : (
          filtered.map((match) => (
            <div key={match.id}>
              <MatchCard
                match={match}
                players={players}
                onDelete={handleDelete}
              />
              {deleteConfirm === match.id && (
                <div className="mt-2 bg-rose-500/10 border border-rose-500/30 rounded-xl p-3 flex items-center justify-between">
                  <p className="text-rose-400 text-xs">Delete this match?</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => deleteMatch(match.id)}
                      className="text-rose-400 text-xs font-bold hover:text-rose-300"
                    >
                      Yes, delete
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(null)}
                      className="text-gray-500 text-xs hover:text-gray-300"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
