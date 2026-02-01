import React from 'react';
import { BottomNav } from './BottomNav';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-lg mx-auto pb-24 px-4 pt-4">
        {children}
      </div>
      <BottomNav />
    </div>
  );
}
