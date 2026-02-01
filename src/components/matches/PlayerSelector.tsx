import { useState } from 'react';
import { useStore } from '../../store';
import { Search, Plus, Check } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

interface PlayerSelectorProps {
  selected: string[];
  maxSelect: number;
  onChange: (ids: string[]) => void;
  placeholder: string;
}

export function PlayerSelector({ selected, maxSelect, onChange, placeholder }: PlayerSelectorProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [newName, setNewName] = useState('');
  const [showNew, setShowNew] = useState(false);
  const players = useStore((s) => s.players);
  const addPlayer = useStore((s) => s.addPlayer);

  const filtered = players.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter((s) => s !== id));
    } else if (selected.length < maxSelect) {
      onChange([...selected, id]);
    }
  };

  const handleAddNew = () => {
    if (!newName.trim()) return;
    const player = addPlayer({
      name: newName.trim(),
      playingStyle: [],
    });
    onChange([...selected, player.id]);
    setNewName('');
    setShowNew(false);
  };

  const getNames = () => {
    return selected
      .map((id) => players.find((p) => p.id === id)?.name ?? '?')
      .join(', ');
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-left
                   hover:border-gray-600 transition-colors flex items-center justify-between"
      >
        <span className={`text-sm ${selected.length > 0 ? 'text-white' : 'text-gray-500'}`}>
          {selected.length > 0 ? getNames() : placeholder}
        </span>
        <Search size={16} className="text-gray-500" />
      </button>

      <Modal isOpen={open} onClose={() => { setOpen(false); setShowNew(false); setSearch(''); }} title="Select Player">
        {/* Search */}
        <div className="flex items-center gap-2 bg-gray-700 rounded-xl px-3 py-2 mb-3">
          <Search size={16} className="text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search players..."
            className="bg-transparent text-white text-sm flex-1 focus:outline-none placeholder-gray-500"
            autoFocus
          />
        </div>

        {/* Player list */}
        <div className="flex flex-col gap-1 max-h-64 overflow-y-auto">
          {filtered.map((player) => {
            const isSelected = selected.includes(player.id);
            return (
              <button
                key={player.id}
                onClick={() => toggle(player.id)}
                className={`
                  flex items-center justify-between px-3 py-3 rounded-xl transition-colors
                  ${isSelected
                    ? 'bg-emerald-500/15 border border-emerald-500/30'
                    : 'hover:bg-gray-700 border border-transparent'
                  }
                `}
              >
                <span className={`text-sm font-medium ${isSelected ? 'text-emerald-400' : 'text-gray-200'}`}>
                  {player.name}
                  {player.nickname && <span className="text-gray-500 font-normal ml-1.5">({player.nickname})</span>}
                </span>
                {isSelected && <Check size={16} className="text-emerald-400" />}
              </button>
            );
          })}

          {filtered.length === 0 && !showNew && (
            <p className="text-gray-500 text-sm text-center py-4">No players found</p>
          )}
        </div>

        {/* Add new player */}
        {!showNew ? (
          <button
            onClick={() => setShowNew(true)}
            className="flex items-center gap-2 text-emerald-400 text-sm mt-3 hover:text-emerald-300 transition-colors"
          >
            <Plus size={16} /> Add new player
          </button>
        ) : (
          <div className="mt-3 flex flex-col gap-2">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Player name..."
              className="bg-gray-700 border border-gray-600 rounded-xl px-3 py-2 text-white text-sm
                         focus:outline-none focus:border-emerald-500"
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && handleAddNew()}
            />
            <div className="flex gap-2">
              <Button variant="primary" size="sm" onClick={handleAddNew} disabled={!newName.trim()}>
                Add
              </Button>
              <Button variant="ghost" size="sm" onClick={() => { setShowNew(false); setNewName(''); }}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
