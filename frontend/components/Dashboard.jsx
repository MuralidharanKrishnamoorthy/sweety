import { useState } from 'react';
import ReadingsView from './ReadingsView.jsx';
import ReportsView from './ReportsView.jsx';
import LogoutDialog from './LogoutDialog.jsx';

const Dashboard = ({ onLogout }) => {
  const [view, setView] = useState('readings');
  const [showLogout, setShowLogout] = useState(false);

  return (
    <div className="dashboard">
      <aside className="dashboard-sidebar">
        <div className="dashboard-brand">
          <span className="dashboard-brand-mark" aria-hidden="true" />
          <div>
            <p className="wordmark">Sweety</p>
            <p className="dashboard-brand-description">Blood glucose tracker</p>
          </div>
        </div>
        <nav aria-label="Dashboard" className="dashboard-nav">
          <button type="button" aria-pressed={view === 'readings'} onClick={() => setView('readings')}>
            <span className="dashboard-nav-icon nav-icon-readings" aria-hidden="true" />
            Readings
          </button>
          <button type="button" aria-pressed={view === 'reports'} onClick={() => setView('reports')}>
            <span className="dashboard-nav-icon nav-icon-reports" aria-hidden="true" />
            Reports
          </button>
        </nav>
        <button className="dashboard-logout" type="button" onClick={() => setShowLogout(true)}>Log out</button>
      </aside>
      <main className="dashboard-workspace">
        {view === 'readings' ? <ReadingsView /> : <ReportsView />}
      </main>
      {showLogout && <LogoutDialog onLogout={onLogout} onCancel={() => setShowLogout(false)} />}
    </div>
  );
};

export default Dashboard;
