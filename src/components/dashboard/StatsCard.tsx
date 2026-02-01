import React from 'react';
import { Card } from '../ui/Card';

interface StatsCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  sub?: string;
  color?: 'emerald' | 'rose' | 'blue' | 'amber' | 'default';
}

const colorMap = {
  emerald: 'text-emerald-400',
  rose: 'text-rose-400',
  blue: 'text-blue-400',
  amber: 'text-amber-400',
  default: 'text-white',
};

export function StatsCard({ label, value, icon, sub, color = 'default' }: StatsCardProps) {
  return (
    <Card className="p-4 flex flex-col gap-1 min-w-0">
      <div className="flex items-center gap-2">
        {icon && <span className="text-gray-500">{icon}</span>}
        <span className="text-gray-400 text-xs font-medium uppercase tracking-wider truncate">{label}</span>
      </div>
      <span className={`text-2xl font-bold ${colorMap[color]}`}>{value}</span>
      {sub && <span className="text-gray-500 text-xs">{sub}</span>}
    </Card>
  );
}
