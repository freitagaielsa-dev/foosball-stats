import { useState } from 'react';
import { useStore } from '../../store';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface PlayerFormProps {
  onSave: () => void;
  onCancel: () => void;
}

const STYLE_OPTIONS = ['aggressive', 'defensive', 'technical', 'fast', 'strategic', 'power'];

export function PlayerForm({ onSave, onCancel }: PlayerFormProps) {
  const addPlayer = useStore((s) => s.addPlayer);
  const [form, setForm] = useState({
    name: '',
    nickname: '',
    skillLevel: 5,
    playingStyle: [] as string[],
    club: '',
    notes: '',
  });

  const toggleStyle = (style: string) => {
    setForm((f) => ({
      ...f,
      playingStyle: f.playingStyle.includes(style)
        ? f.playingStyle.filter((s) => s !== style)
        : [...f.playingStyle, style],
    }));
  };

  const handleSave = () => {
    if (!form.name.trim()) return;
    addPlayer({
      name: form.name.trim(),
      nickname: form.nickname.trim() || undefined,
      skillLevel: form.skillLevel,
      playingStyle: form.playingStyle,
      club: form.club.trim() || undefined,
      notes: form.notes.trim() || undefined,
    });
    onSave();
  };

  return (
    <Card className="p-4">
      <h3 className="text-white font-semibold mb-3">New Player</h3>
      <div className="flex flex-col gap-3">
        {/* Name */}
        <div>
          <label className="text-gray-400 text-xs font-medium">Name *</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Player name"
            className="w-full bg-gray-700 border border-gray-600 rounded-xl px-3 py-2 text-white text-sm mt-1
                       focus:outline-none focus:border-emerald-500 placeholder-gray-500"
            autoFocus
          />
        </div>

        {/* Nickname */}
        <div>
          <label className="text-gray-400 text-xs font-medium">Nickname</label>
          <input
            type="text"
            value={form.nickname}
            onChange={(e) => setForm((f) => ({ ...f, nickname: e.target.value }))}
            placeholder="Optional"
            className="w-full bg-gray-700 border border-gray-600 rounded-xl px-3 py-2 text-white text-sm mt-1
                       focus:outline-none focus:border-emerald-500 placeholder-gray-500"
          />
        </div>

        {/* Skill level */}
        <div>
          <label className="text-gray-400 text-xs font-medium">Skill Level: {'⭐'.repeat(form.skillLevel)}</label>
          <input
            type="range"
            min={1}
            max={10}
            value={form.skillLevel}
            onChange={(e) => setForm((f) => ({ ...f, skillLevel: Number(e.target.value) }))}
            className="w-full mt-1 accent-emerald-500"
          />
          <div className="flex justify-between text-gray-600 text-xs">
            <span>Beginner</span>
            <span>Pro</span>
          </div>
        </div>

        {/* Playing style */}
        <div>
          <label className="text-gray-400 text-xs font-medium">Playing Style</label>
          <div className="flex flex-wrap gap-2 mt-1">
            {STYLE_OPTIONS.map((style) => (
              <button
                key={style}
                onClick={() => toggleStyle(style)}
                className={`
                  px-3 py-1 rounded-lg text-xs font-semibold capitalize transition-colors
                  ${form.playingStyle.includes(style)
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                    : 'bg-gray-700 text-gray-400 border border-gray-600'
                  }
                `}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Club */}
        <div>
          <label className="text-gray-400 text-xs font-medium">Club</label>
          <input
            type="text"
            value={form.club}
            onChange={(e) => setForm((f) => ({ ...f, club: e.target.value }))}
            placeholder="e.g. KC München"
            className="w-full bg-gray-700 border border-gray-600 rounded-xl px-3 py-2 text-white text-sm mt-1
                       focus:outline-none focus:border-emerald-500 placeholder-gray-500"
          />
        </div>

        {/* Notes */}
        <div>
          <label className="text-gray-400 text-xs font-medium">Notes</label>
          <textarea
            value={form.notes}
            onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            placeholder="Playing style notes..."
            rows={2}
            className="w-full bg-gray-700 border border-gray-600 rounded-xl px-3 py-2 text-white text-sm mt-1
                       focus:outline-none focus:border-emerald-500 placeholder-gray-500 resize-none"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button variant="primary" size="sm" onClick={handleSave} disabled={!form.name.trim()}>
            Save Player
          </Button>
          <Button variant="ghost" size="sm" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </div>
    </Card>
  );
}
