import { Link } from 'react-router-dom';
import { useAuth } from '../auth';
import { Alert, APP_STATUSES, Loading, PageHead, useLoad } from '../ui';

interface Summary {
  applications: {
    total: number;
    new: number;
    last30Days: number;
    byStatus: Record<string, number>;
    perDay: { day: string; count: number }[];
    byRole: { role: string; count: number }[];
    sources: { source: string; count: number }[];
  };
  openVacancies: number;
  newMessages: number;
  activeSubscribers: number;
}

function Bars({ rows }: { rows: { label: string; count: number }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.count));
  if (!rows.length) return <p className="adm-muted">No data yet.</p>;
  return (
    <div className="adm-bars">
      {rows.map((r) => (
        <div className="adm-bar" key={r.label}>
          <span title={r.label}>{r.label}</span>
          <div className="adm-bar__track"><div className="adm-bar__fill" style={{ width: `${(r.count / max) * 100}%` }} /></div>
          <span>{r.count}</span>
        </div>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const { request, user } = useAuth();
  const { data, error, loading } = useLoad(() => request<Summary>('/admin/dashboard'), []);

  // Last 30 days, including days with no applications.
  const days = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(Date.now() - (29 - i) * 864e5).toISOString().slice(0, 10);
    return { day: d, count: data?.applications.perDay.find((p) => p.day === d)?.count ?? 0 };
  });
  const maxDay = Math.max(1, ...days.map((d) => d.count));

  return (
    <>
      <PageHead title={`Hello, ${user!.full_name.split(' ')[0]}`} sub="Here is what is happening with recruitment." />
      <Alert>{error}</Alert>
      <Loading show={loading && !data} />
      {data && (
        <>
          <div className="adm-grid adm-grid--stats">
            <Link to="/admin/applications?status=new" className="adm-card adm-stat">
              <small>New applications</small>
              <strong>{data.applications.new}</strong>
            </Link>
            <div className="adm-card adm-stat">
              <small>Applications (30 days)</small>
              <strong>{data.applications.last30Days}</strong>
            </div>
            <Link to="/admin/vacancies" className="adm-card adm-stat">
              <small>Open vacancies</small>
              <strong>{data.openVacancies}</strong>
            </Link>
            <Link to="/admin/messages" className="adm-card adm-stat">
              <small>Unread messages</small>
              <strong>{data.newMessages}</strong>
            </Link>
            <Link to="/admin/subscribers" className="adm-card adm-stat">
              <small>Job alert subscribers</small>
              <strong>{data.activeSubscribers}</strong>
            </Link>
          </div>

          <div className="adm-card">
            <h2>Applications per day (last 30 days)</h2>
            <div className="adm-spark" aria-label="Applications per day chart">
              {days.map((d) => (
                <span key={d.day} title={`${d.day}: ${d.count}`} style={{ height: `${(d.count / maxDay) * 100}%` }} />
              ))}
            </div>
          </div>

          <div className="adm-grid adm-grid--2" style={{ marginTop: '1rem' }}>
            <div className="adm-card">
              <h2>Pipeline</h2>
              <Bars rows={APP_STATUSES.map(([v, label]) => ({ label, count: data.applications.byStatus[v] ?? 0 }))} />
            </div>
            <div className="adm-card">
              <h2>Top roles</h2>
              <Bars rows={data.applications.byRole.map((r) => ({ label: r.role, count: r.count }))} />
            </div>
            <div className="adm-card">
              <h2>How applicants found us</h2>
              <Bars rows={data.applications.sources.map((r) => ({ label: r.source, count: r.count }))} />
            </div>
          </div>
        </>
      )}
    </>
  );
}
