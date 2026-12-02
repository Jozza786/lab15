// Ahb - REGNO
import { useNavigate } from "react-router-dom";
import { useSessions } from "../context/SessionsContext";
import SessionForm from "../components/SessionForm";

export default function NewPage() {
  const { create } = useSessions();
  const nav = useNavigate();
  return (
    <div>
      <h1>Add session</h1>
      <SessionForm label="Add session" onSubmit={async f => { await create(f); nav("/"); }} />
    </div>
  );
}
