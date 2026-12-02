// Ahb - REGNO
import { useMemo } from "react";
import { useSessions } from "../context/SessionsContext";
import Status from "../components/Status";

export default function StatsPage() {
  const { sessions, loading, error, reload } = useSessions();
  const stats = useMemo(() => { // recalculated only when sessions change
    const total = sessions.reduce((a, s) => a + s.minutes, 0);
    const done = sessions.filter(s => s.done).reduce((a, s) => a + s.minutes, 0);
    return { total, done, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
  }, [sessions]);

  return (
    <div>
      <h1>Stats</h1>
      <Status loading={loading} error={error} onRetry={reload} />
      <div className="stats">
        <div className="stat"><b>{stats.total}</b>Total minutes</div>
        <div className="stat"><b>{stats.done}</b>Minutes done</div>
      </div>
      <div className="bar"><div style={{ width: stats.percent + "%" }} /></div>
      <p className="meta">{stats.percent}% of your planned time is done</p>
    </div>
  );
}
