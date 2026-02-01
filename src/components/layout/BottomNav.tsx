import { Home, Plus, List, Users, BarChart2 } from 'lucide-react';
import { useStore } from '../../store';

const navItems = [
  { id: 'dashboard', label: 'Home', icon: Home },
  { id: 'add-match', label: 'Match', icon: Plus },
  { id: 'matches', label: 'History', icon: List },
  { id: 'players', label: 'Players', icon: Users },
  { id: 'stats', label: 'Stats', icon: BarChart2 },
] as const;

export function BottomNav() {
  const currentPage = useStore((s) => s.currentPage);
  const setPage = useStore((s) => s.setPage);

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-md border-t border-gray-700 z-40">
      <div className="max-w-lg mx-auto flex justify-around px-2 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`
                flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl
                transition-colors duration-150 min-w-0
                ${isActive
                  ? 'text-emerald-400'
                  : 'text-gray-500 hover:text-gray-300'
                }
              `}
            >
              <div className={`relative ${isActive ? 'text-emerald-400' : ''}`}>
                {item.id === 'add-match' && !isActive ? (
                  <div className="bg-emerald-500 rounded-full p-2 -mt-4 shadow-lg shadow-emerald-500/30">
                    <Icon size={22} className="text-white" />
                  </div>
                ) : (
                  <Icon size={item.id === 'add-match' && isActive ? 22 : 20} />
                )}
              </div>
              <span className={`text-xs font-medium ${item.id === 'add-match' && !isActive ? 'mt-0' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
