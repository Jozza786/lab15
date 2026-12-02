// Ahb - REGNO
import { Link } from "react-router-dom";
import { useSessions } from "../context/SessionsContext";

export default function SessionCard({ s }) {
  const { toggleDone, remove } = useSessions();
  return (
    <div className={"card " + s.priority + (s.done ? " done" : "")}>
      <h3>{s.subject}: {s.topic}</h3>
      <p className="meta">{s.minutes} min <span className={"pill " + s.priority}>{s.priority}</span></p>
      <button className={"btn " + (s.done ? "ghost" : "ok")} onClick={() => toggleDone(s)}>{s.done ? "Undo" : "Done"}</button>
      <button className="btn danger" onClick={() => remove(s.id)}>Delete</button>
      <Link className="link" to={`/session/${s.id}`}>Edit</Link>
    </div>
  );
}
