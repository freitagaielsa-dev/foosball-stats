import { useState } from 'react';
import { OverviewTab } from './OverviewTab';
import { PartnersTab } from './PartnersTab';
import { OpponentsTab } from './OpponentsTab';
import { TrendsTab } from './TrendsTab';

const TABS = ['Overview', 'Partners', 'Opponents', 'Trends'] as const;
type Tab = typeof TABS[number];

export function StatsView() {
  const [activeTab, setActiveTab] = useState<Tab>('Overview');

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold text-white">Stats</h1>
        <p className="text-gray-500 text-sm mt-0.5">Your performance analytics</p>
      </div>

      {/* Tab selector */}
      <div className="flex gap-1 bg-gray-800 rounded-xl p-1">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
              flex-1 py-2 rounded-lg text-xs font-semibold transition-colors
              ${activeTab === tab
                ? 'bg-gray-700 text-white'
                : 'text-gray-500 hover:text-gray-300'
              }
            `}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div>
        {activeTab === 'Overview' && <OverviewTab />}
        {activeTab === 'Partners' && <PartnersTab />}
        {activeTab === 'Opponents' && <OpponentsTab />}
        {activeTab === 'Trends' && <TrendsTab />}
      </div>
    </div>
  );
}
