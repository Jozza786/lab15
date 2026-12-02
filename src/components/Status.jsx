// Ahb - REGNO
export default function Status({ loading, error, onRetry }) {
  if (loading) return <div className="status loading">Loading...</div>;
  if (error) return (
    <div className="status error">
      {error}{" "}
      <button className="btn ghost" onClick={onRetry}>Retry</button>
    </div>
  );
  return null;
}
