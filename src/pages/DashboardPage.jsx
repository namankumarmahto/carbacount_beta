import { useEffect, useMemo, useState } from 'react';
import CollectSection from '../components/dashboard/CollectSection';
import MeasureSection from '../components/dashboard/MeasureSection';
import ReduceSection from '../components/dashboard/ReduceSection';
import ReportSection from '../components/dashboard/ReportSection';
import { modules } from '../data/dashboardData';
import '../styles/dashboard.css';

export default function DashboardPage() {
  const [active, setActive] = useState('Collect & update data');
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 4000);
    return () => clearInterval(interval);
  }, []);

  const key = useMemo(() => {
    if (active.startsWith('Collect')) return 'collect';
    if (active.startsWith('Measure')) return 'measure';
    if (active.startsWith('Report')) return 'report';
    return 'reduce';
  }, [active]);

  return (
    <div className="dashboard-shell">
      <header className="db-topbar">
        <div className="db-brand">Carbacount</div>
        <nav>
          {modules.map((tab) => (
            <button
              key={tab}
              type="button"
              className={tab === active ? 'active' : ''}
              onClick={() => setActive(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>
        <div className="db-user">CSRD manager</div>
      </header>

      <div className="db-body collect-full">
        <main className="db-main">
          {key === 'collect' && <CollectSection tick={tick} />}
          {key === 'measure' && <MeasureSection tick={tick} />}
          {key === 'report' && <ReportSection tick={tick} />}
          {key === 'reduce' && <ReduceSection />}
        </main>
      </div>
    </div>
  );
}
