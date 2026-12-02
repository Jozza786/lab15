// Ahb - REGNO
import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { sessionsApi } from "../api/client";

const Ctx = createContext();
export const useSessions = () => useContext(Ctx);

export function SessionsProvider({ children }) {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => { // also used by Retry button
    setLoading(true); setError("");
    try { setSessions(await sessionsApi.list()); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { reload(); }, [reload]);

  // these throw on error so the form/page can show it
  const create = async (b) => { const s = await sessionsApi.create(b); setSessions(p => [...p, s]); };
  const update = async (id, b) => { const s = await sessionsApi.update(id, b); setSessions(p => p.map(x => x.id === s.id ? s : x)); };
  const toggleDone = async (s) => { const n = await sessionsApi.patch(s.id, { done: !s.done }); setSessions(p => p.map(x => x.id === n.id ? n : x)); };
  const remove = async (id) => { await sessionsApi.remove(id); setSessions(p => p.filter(x => x.id !== Number(id))); };

  return (
    <Ctx.Provider value={{ sessions, loading, error, reload, create, update, toggleDone, remove }}>
      {children}
    </Ctx.Provider>
  );
}
