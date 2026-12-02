// Ahb - REGNO
import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { sessionsApi } from "../api/client";
import { useSessions } from "../context/SessionsContext";
import SessionForm from "../components/SessionForm";
import Status from "../components/Status";

export default function EditPage() {
  const { id } = useParams(); // id from the URL
  const nav = useNavigate();
  const { update, remove } = useSessions();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { setItem(await sessionsApi.get(id)); }
    catch (e) { setError(e.message); } // includes 404 message
    finally { setLoading(false); }
  }, [id]);
  useEffect(() => { load(); }, [load]);

  async function handleDelete() {
    try { await remove(id); nav("/"); }
    catch (e) { setError(e.message); }
  }

  return (
    <div>
      <h1>Edit session</h1>
      <Status loading={loading} error={error} onRetry={load} />
      {item && (
        <>
          <SessionForm initial={item} label="Save" onSubmit={async f => { await update(id, f); nav("/"); }} />
          <p><button className="btn danger" onClick={handleDelete}>Delete this session</button></p>
        </>
      )}
    </div>
  );
}
