import { useStore } from './store';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './components/dashboard/Dashboard';
import { MatchEntry } from './components/matches/MatchEntry';
import { MatchList } from './components/matches/MatchList';
import { PlayerList } from './components/players/PlayerList';
import { StatsView } from './components/stats/StatsView';

function App() {
  const currentPage = useStore((s) => s.currentPage);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'add-match':
        return <MatchEntry />;
      case 'matches':
        return <MatchList />;
      case 'players':
        return <PlayerList />;
      case 'stats':
        return <StatsView />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout>
      {renderPage()}
    </Layout>
  );
}

export default App;
