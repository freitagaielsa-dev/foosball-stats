import { useState } from 'react';
import { useStore } from '../../store';
import type { MatchType, MatchFormat, Position } from '../../types';
import { Button } from '../ui/Button';
import { PlayerSelector } from './PlayerSelector';

export function MatchEntry() {
  const addMatch = useStore((s) => s.addMatch);
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 16),
    matchType: 'club' as MatchType,
    format: '2v2' as MatchFormat,
    myPartners: [] as string[],
    opponents: [] as string[],
    myScore: 10,
    oppScore: 7,
    myPosition: undefined as Position | undefined,
    venue: '',
    notes: '',
  });

  const handleSubmit = () => {
    if (form.opponents.length === 0) return;
    if (form.format === '2v2' && form.myPartners.length === 0) return;

    addMatch({
      date: new Date(form.date).toISOString(),
      matchType: form.matchType,
      format: form.format,
      team1: {
        players: ['__me__', ...form.myPartners],
        score: form.myScore,
      },
      team2: {
        players: form.opponents,
        score: form.oppScore,
      },
      myTeam: 1,
      myPosition: form.myPosition,
      venue: form.venue || undefined,
      notes: form.notes || undefined,
    });

    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setForm({
        date: new Date().toISOString().slice(0, 16),
        matchType: 'club',
        format: '2v2',
        myPartners: [],
        opponents: [],
        myScore: 10,
        oppScore: 7,
        myPosition: undefined,
        venue: '',
        notes: '',
      });
    }, 1500);
  };

  const isValid =
    form.opponents.length > 0 &&
    (form.format === '1v1' || form.myPartners.length > 0);

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold text-white">Add Match</h1>
        <p className="text-gray-500 text-sm mt-0.5">Record your latest game</p>
      </div>

      {saved && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 text-center">
          <p className="text-emerald-400 font-semibold">✓ Match saved!</p>
        </div>
      )}

      {/* Date */}
      <div className="flex flex-col gap-2">
        <label className="text-gray-400 text-sm font-medium">Date & Time</label>
        <input
          type="datetime-local"
          value={form.date}
          onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
          className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm
                     focus:outline-none focus:border-emerald-500 transition-colors"
        />
      </div>

      {/* Match Type */}
      <div className="flex flex-col gap-2">
        <label className="text-gray-400 text-sm font-medium">Match Type</label>
        <div className="grid grid-cols-4 gap-2">
          {(['casual', 'club', 'tournament', 'league'] as MatchType[]).map((type) => (
            <button
              key={type}
              onClick={() => setForm((f) => ({ ...f, matchType: type }))}
              className={`
                py-2 px-1 rounded-xl text-xs font-semibold capitalize transition-colors
                ${form.matchType === type
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  : 'bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600'
                }
              `}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Format */}
      <div className="flex flex-col gap-2">
        <label className="text-gray-400 text-sm font-medium">Format</label>
        <div className="grid grid-cols-2 gap-3">
          {(['1v1', '2v2'] as MatchFormat[]).map((fmt) => (
            <button
              key={fmt}
              onClick={() => {
                setForm((f) => ({
                  ...f,
                  format: fmt,
                  myPartners: fmt === '1v1' ? [] : f.myPartners,
                  opponents: fmt === '1v1' ? f.opponents.slice(0, 1) : f.opponents,
                }));
              }}
              className={`
                py-3 rounded-xl text-sm font-bold transition-colors
                ${form.format === fmt
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  : 'bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600'
                }
              `}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      {/* Position (2v2 only) */}
      {form.format === '2v2' && (
        <div className="flex flex-col gap-2">
          <label className="text-gray-400 text-sm font-medium">Your Position</label>
          <div className="grid grid-cols-3 gap-2">
            {([undefined, 'offense', 'defense'] as (Position | undefined)[]).map((pos) => (
              <button
                key={pos ?? 'any'}
                onClick={() => setForm((f) => ({ ...f, myPosition: pos }))}
                className={`
                  py-2 rounded-xl text-xs font-semibold capitalize transition-colors
                  ${form.myPosition === pos
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                    : 'bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600'
                  }
                `}
              >
                {pos ?? 'Any'}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Partner (2v2 only) */}
      {form.format === '2v2' && (
        <div className="flex flex-col gap-2">
          <label className="text-gray-400 text-sm font-medium">Partner</label>
          <PlayerSelector
            selected={form.myPartners}
            maxSelect={1}
            onChange={(ids) => setForm((f) => ({ ...f, myPartners: ids }))}
            placeholder="Select partner..."
          />
        </div>
      )}

      {/* Opponents */}
      <div className="flex flex-col gap-2">
        <label className="text-gray-400 text-sm font-medium">
          Opponent{form.format === '2v2' ? 's' : ''}
        </label>
        <PlayerSelector
          selected={form.opponents}
          maxSelect={form.format === '2v2' ? 2 : 1}
          onChange={(ids) => setForm((f) => ({ ...f, opponents: ids }))}
          placeholder={form.format === '2v2' ? 'Select 2 opponents...' : 'Select opponent...'}
        />
      </div>

      {/* Score */}
      <div className="flex flex-col gap-2">
        <label className="text-gray-400 text-sm font-medium">Score</label>
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 text-center">
              <p className="text-gray-500 text-xs mb-2 font-medium">YOUR TEAM</p>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => setForm((f) => ({ ...f, myScore: Math.max(0, f.myScore - 1) }))}
                  className="bg-gray-700 hover:bg-gray-600 w-9 h-9 rounded-lg text-white text-xl font-bold transition-colors"
                >−</button>
                <span className="text-3xl font-bold text-white w-10 text-center">{form.myScore}</span>
                <button
                  onClick={() => setForm((f) => ({ ...f, myScore: Math.min(15, f.myScore + 1) }))}
                  className="bg-gray-700 hover:bg-gray-600 w-9 h-9 rounded-lg text-white text-xl font-bold transition-colors"
                >+</button>
              </div>
            </div>
            <span className="text-gray-600 text-xl font-bold">–</span>
            <div className="flex-1 text-center">
              <p className="text-gray-500 text-xs mb-2 font-medium">OPPONENT</p>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => setForm((f) => ({ ...f, oppScore: Math.max(0, f.oppScore - 1) }))}
                  className="bg-gray-700 hover:bg-gray-600 w-9 h-9 rounded-lg text-white text-xl font-bold transition-colors"
                >−</button>
                <span className="text-3xl font-bold text-white w-10 text-center">{form.oppScore}</span>
                <button
                  onClick={() => setForm((f) => ({ ...f, oppScore: Math.min(15, f.oppScore + 1) }))}
                  className="bg-gray-700 hover:bg-gray-600 w-9 h-9 rounded-lg text-white text-xl font-bold transition-colors"
                >+</button>
              </div>
            </div>
          </div>
          {form.myScore === form.oppScore && form.myScore > 0 && (
            <p className="text-amber-400 text-xs text-center mt-3">⚠️ Tied — one team should reach 10</p>
          )}
        </div>
      </div>

      {/* Venue */}
      <div className="flex flex-col gap-2">
        <label className="text-gray-400 text-sm font-medium">Venue (optional)</label>
        <input
          type="text"
          value={form.venue}
          onChange={(e) => setForm((f) => ({ ...f, venue: e.target.value }))}
          placeholder="e.g. KC München"
          className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600
                     focus:outline-none focus:border-emerald-500 transition-colors"
        />
      </div>

      {/* Notes */}
      <div className="flex flex-col gap-2">
        <label className="text-gray-400 text-sm font-medium">Notes (optional)</label>
        <textarea
          value={form.notes}
          onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
          placeholder="Key moments, strategies..."
          rows={3}
          className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600
                     focus:outline-none focus:border-emerald-500 transition-colors resize-none"
        />
      </div>

      {/* Submit */}
      <Button
        variant="primary"
        size="lg"
        fullWidth
        disabled={!isValid}
        onClick={handleSubmit}
      >
        Save Match
      </Button>
    </div>
  );
}
