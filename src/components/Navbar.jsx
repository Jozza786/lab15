import { NavLink, Link } from "react-router-dom";
import { useSessions } from "../context/SessionsContext";
import { useTasks } from "../context/TasksContext";

export default function Navbar() {
  const { sessions } = useSessions();
  const { tasks } = useTasks();

  const wrapperStyle = {
    maxWidth: "1360px",
    margin: "1rem auto 1.75rem",
    padding: "0 1.5rem",
    boxSizing: "border-box",
  };

  const barStyle = {
    background: "linear-gradient(135deg, #0d7a6c 0%, #0f9685 100%)",
    color: "#fff",
    padding: "0.8rem 1.5rem",
    borderRadius: "14px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 10px 25px -5px rgba(13, 122, 108, 0.35)",
  };

  const linkStyle = ({ isActive }) => ({
    color: "#fff",
    textDecoration: "none",
    padding: "0.45rem 0.85rem",
    borderRadius: "999px",
    background: isActive ? "rgba(255, 255, 255, 0.22)" : "transparent",
    fontWeight: 500,
    fontSize: "0.9rem",
    transition: "background 0.15s ease",
  });

  const badgeStyle = {
    background: "#fbbf24",
    color: "#111827",
    borderRadius: "999px",
    padding: "0.1rem 0.5rem",
    fontSize: "0.75rem",
    fontWeight: "700",
    marginLeft: "0.35rem",
  };

  return (
    <div style={wrapperStyle}>
      <header style={barStyle}>
        <Link
          to="/"
          style={{
            color: "#fff",
            textDecoration: "none",
            fontWeight: "700",
            fontSize: "1.15rem",
            letterSpacing: "-0.01em",
          }}
        >
          Sprint &amp; Study Planner
        </Link>

        <nav style={{ display: "flex", gap: "0.4rem", alignItems: "center", flexWrap: "wrap" }}>
          <NavLink to="/board" style={linkStyle}>
            Sprint Board <span style={badgeStyle}>{tasks.length}</span>
          </NavLink>
          <NavLink to="/tasks/new" style={linkStyle}>
            + Sprint Task
          </NavLink>
          <NavLink to="/sessions" style={linkStyle}>
            Sessions <span style={badgeStyle}>{sessions.length}</span>
          </NavLink>
          <NavLink to="/new" style={linkStyle}>
            + Study Session
          </NavLink>
          <NavLink to="/stats" style={linkStyle}>
            Stats
          </NavLink>
        </nav>
      </header>
    </div>
  );
}