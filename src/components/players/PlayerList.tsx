import { useState } from 'react';
import { useStore } from '../../store';
import { Card } from '../ui/Card';
import { PlayerForm } from './PlayerForm';
import { Plus, Trash2, Users } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export function PlayerList() {
  const players = useStore((s) => s.players);
  const deletePlayer = useStore((s) => s.deletePlayer);
  const [showForm, setShowForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Players</h1>
          <p className="text-gray-500 text-sm mt-0.5">{players.length} players tracked</p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setShowForm(true)}>
          <span className="flex items-center gap-1.5">
            <Plus size={14} /> Add
          </span>
        </Button>
      </div>

      {showForm && (
        <PlayerForm onSave={() => setShowForm(false)} onCancel={() => setShowForm(false)} />
      )}

      {players.length === 0 ? (
        <Card className="p-8 text-center">
          <Users size={32} className="text-gray-600 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">No players yet</p>
          <p className="text-gray-600 text-xs mt-1">Add players when logging matches, or here</p>
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          {players.map((player) => (
            <Card key={player.id} className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-white font-semibold">{player.name}</h3>
                    {player.nickname && (
                      <span className="text-gray-500 text-sm">({player.nickname})</span>
                    )}
                  </div>
                  {player.playingStyle.length > 0 && (
                    <div className="flex gap-1.5 mt-2 flex-wrap">
                      {player.playingStyle.map((style) => (
                        <Badge key={style} variant="neutral">{style}</Badge>
                      ))}
                    </div>
                  )}
                  {player.club && (
                    <p className="text-gray-500 text-xs mt-1.5">🏢 {player.club}</p>
                  )}
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-gray-500 text-xs">ELO: <span className="text-blue-400 font-semibold">{player.eloRating}</span></span>
                    {player.skillLevel && (
                      <span className="text-gray-500 text-xs">
                        Skill: {'⭐'.repeat(player.skillLevel)}
                      </span>
                    )}
                  </div>
                  {player.notes && (
                    <p className="text-gray-500 text-xs mt-1.5 italic">"{player.notes}"</p>
                  )}
                </div>
                <button
                  onClick={() => setDeleteConfirm(deleteConfirm === player.id ? null : player.id)}
                  className="text-gray-600 hover:text-rose-400 transition-colors p-1"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              {deleteConfirm === player.id && (
                <div className="mt-3 pt-3 border-t border-gray-700 flex items-center justify-between">
                  <p className="text-rose-400 text-xs">Delete {player.name}?</p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => { deletePlayer(player.id); setDeleteConfirm(null); }}
                      className="text-rose-400 text-xs font-bold hover:text-rose-300"
                    >
                      Delete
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
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
