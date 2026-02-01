import { useStore } from '../../store';
import { computeWeeklyStats } from '../../utils/stats';
import { Card } from '../ui/Card';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { format } from 'date-fns';

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl px-3 py-2 shadow-lg">
      <p className="text-gray-400 text-xs mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-xs font-semibold" style={{ color: entry.color }}>
          {entry.name}: {typeof entry.value === 'number' && entry.name === 'Win Rate'
            ? `${Math.round(entry.value)}%`
            : entry.value}
        </p>
      ))}
    </div>
  );
}

export function TrendsTab() {
  const matches = useStore((s) => s.getMatchesSorted());
  const weeklyStats = computeWeeklyStats(matches);

  if (weeklyStats.length === 0) {
    return (
      <Card className="p-6 text-center">
        <p className="text-gray-500 text-sm">No trend data yet</p>
        <p className="text-gray-600 text-xs mt-1">Play a few matches to see trends</p>
      </Card>
    );
  }

  const winRateData = weeklyStats.map((w) => ({
    week: format(new Date(w.week), 'MMM d'),
    'Win Rate': w.winRate,
    Wins: w.wins,
    Losses: w.losses,
  }));

  const goalsData = weeklyStats.map((w) => ({
    week: format(new Date(w.week), 'MMM d'),
    'Goals For': w.goalsFor,
    'Goals Against': w.goalsAgainst,
  }));

  return (
    <div className="flex flex-col gap-5">
      {/* Win Rate Trend */}
      <Card className="p-4">
        <p className="text-gray-400 text-sm font-semibold mb-4">📈 Win Rate Trend</p>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={winRateData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="week" stroke="#6b7280" tick={{ fontSize: 11 }} />
            <YAxis stroke="#6b7280" tick={{ fontSize: 11 }} domain={[0, 100]} unit="%" />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="Win Rate"
              stroke="#10b981"
              strokeWidth={2.5}
              dot={{ fill: '#10b981', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Goals For vs Against */}
      <Card className="p-4">
        <p className="text-gray-400 text-sm font-semibold mb-4">⚽ Goals Per Week</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={goalsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="week" stroke="#6b7280" tick={{ fontSize: 11 }} />
            <YAxis stroke="#6b7280" tick={{ fontSize: 11 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: '11px', color: '#9ca3af' }}
            />
            <Bar dataKey="Goals For" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Goals Against" fill="#f43f5e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Wins/Losses per week */}
      <Card className="p-4">
        <p className="text-gray-400 text-sm font-semibold mb-4">🏆 Weekly Results</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={winRateData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="week" stroke="#6b7280" tick={{ fontSize: 11 }} />
            <YAxis stroke="#6b7280" tick={{ fontSize: 11 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: '11px', color: '#9ca3af' }} />
            <Bar dataKey="Wins" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Losses" fill="#f43f5e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
