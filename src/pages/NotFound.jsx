// Ahb - REGNO
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="empty">
      <h1>404 - Page not found</h1>
      <Link className="link" to="/">Back to sessions</Link>
    </div>
  );
}
