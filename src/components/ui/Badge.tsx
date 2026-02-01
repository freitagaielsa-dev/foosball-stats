import React from 'react';

interface BadgeProps {
  variant?: 'win' | 'loss' | 'info' | 'warning' | 'neutral';
  children: React.ReactNode;
  className?: string;
}

const variantStyles = {
  win: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
  loss: 'bg-rose-500/20 text-rose-400 border border-rose-500/30',
  info: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
  warning: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
  neutral: 'bg-gray-600/40 text-gray-300 border border-gray-600/50',
};

export function Badge({ variant = 'neutral', children, className = '' }: BadgeProps) {
  return (
    <span className={`
      inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold
      ${variantStyles[variant]} ${className}
    `}>
      {children}
    </span>
  );
}
