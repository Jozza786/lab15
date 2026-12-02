// Ahb - REGNO
import { useState } from "react";
import { useSessions } from "../context/SessionsContext";
import SessionCard from "../components/SessionCard";
import Status from "../components/Status";

export default function ListPage() {
  const { sessions, loading, error, reload } = useSessions();
  const [priority, setPriority] = useState("all");
  const [search, setSearch] = useState("");

  const shown = sessions.filter(s =>
    (priority === "all" || s.priority === priority) &&
    (s.subject + " " + s.topic).toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <h1>My study sessions</h1>
      <div className="toolbar">
        <input type="text" placeholder="Search" value={search} onChange={e => setSearch(e.target.value)} />
        <select style={{ width: 140 }} value={priority} onChange={e => setPriority(e.target.value)}>
          <option value="all">all priorities</option>
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>
      </div>
      <Status loading={loading} error={error} onRetry={reload} />
      {!loading && !error && shown.length === 0 && <p className="empty">No sessions found</p>}
      {shown.map(s => <SessionCard key={s.id} s={s} />)}
    </div>
  );
}
