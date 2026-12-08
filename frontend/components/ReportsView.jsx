import { lazy, Suspense, useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import { reportsApi } from '../service/api.service.js';
import LoadingStatus from './LoadingStatus.jsx';

const MonthlyReadingsChart = lazy(() => import('./MonthlyReadingsChart.jsx'));

const ReportsView = () => {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [type, setType] = useState('daily');
  const url = date ? reportsApi.url(type, date) : null;
  const { data: report, error, loading } = useFetch(url);

  return (
    <section className="dashboard-panel" aria-labelledby="reports-heading">
      <header className="dashboard-hero section-heading">
        <h1 id="reports-heading">Reports</h1>
      </header>
      <div className="dashboard-card report-controls">
        <div>
          <label htmlFor="report-date">Date</label>
          <input id="report-date" type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
        </div>
        <div>
          <label htmlFor="report-type">Report</label>
          <select id="report-type" value={type} onChange={(event) => setType(event.target.value)}>
            <option value="daily">Daily</option>
            <option value="month-to-date">Month-to-date</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>
      </div>
      {loading && <LoadingStatus>Loading report…</LoadingStatus>}
      {error && <p className="dashboard-error" role="alert">
        {error.response?.data?.message || 'Could not load the report. Please try again.'}
      </p>}
      {report && (
        <>
          <div className="section-heading report-heading">
            <h2>Glucose summary</h2>
            <p className="dashboard-meta">
              {report.startDate === report.endDate ? report.startDate : `${report.startDate} – ${report.endDate}`}
            </p>
          </div>
          <dl className="report-summary">
            {[
              ['Average', report.average?.toFixed(1)],
              ['Highest', report.highest],
              ['Lowest', report.lowest],
            ].map(([label, value]) => (
              <div className="dashboard-card" key={label}>
                <dt>{label}</dt>
                <dd>{value ?? '—'}{value != null && <span> mg/dl</span>}</dd>
              </div>
            ))}
            <div className="dashboard-card"><dt>Readings</dt><dd>{report.count}</dd></div>
          </dl>
          {report.count === 0 && <p className="dashboard-status">{report.message}</p>}
          {type === 'monthly' && report.readings?.length > 0 && (
            <Suspense fallback={<LoadingStatus>Loading chart…</LoadingStatus>}>
              <MonthlyReadingsChart readings={report.readings} startDate={report.startDate} endDate={report.endDate} />
            </Suspense>
          )}
          {type === 'daily' && report.readings?.length > 0 && (
            <section className="dashboard-card report-detail" aria-labelledby="daily-readings-heading">
              <div className="dashboard-card-heading"><h2 id="daily-readings-heading">Daily readings</h2></div>
              <ul className="daily-readings">
                {report.readings.map(({ slot, value }) => <li key={slot}><span>{slot}</span><strong>{value} mg/dl</strong></li>)}
              </ul>
            </section>
          )}
        </>
      )}
    </section>
  );
};

export default ReportsView;
