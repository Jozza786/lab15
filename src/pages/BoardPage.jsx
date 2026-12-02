import { useCallback, useMemo, useState } from 'react';
import { useTasks } from '../context/TasksContext.jsx';
import Status from '../components/Status.jsx';
import Column from '../components/Column.jsx';

export default function BoardPage() {
  const { tasks, loading, error, actionError, reload, moveTask, removeTask } = useTasks();

  // Task 2: controlled search input
  const [search, setSearch] = useState('');

  const handleMove = useCallback((id, status) => moveTask(id, status), [moveTask]);
  const handleDelete = useCallback((id) => removeTask(id), [removeTask]);

  const { total, done, percent } = useMemo(() => {
    const t = tasks.reduce((sum, x) => sum + x.points, 0);
    const d = tasks.filter((x) => x.status === 'done').reduce((sum, x) => sum + x.points, 0);
    return { total: t, done: d, percent: t === 0 ? 0 : Math.round((d / t) * 100) };
  }, [tasks]);

  // Task 2: title contains the text, case-insensitive
  const visible = tasks.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <h1>Sprint 1 board</h1>
      <p className="muted">{done} of {total} story points done ({percent}%)</p>
      <div className="bar"><div style={{ width: percent + '%' }} /></div>

      <input type="text" placeholder="Search tasks" value={search}
        onChange={(e) => setSearch(e.target.value)} style={{ marginBottom: 12 }} />

      <Status loading={loading} error={error} onRetry={reload} />
      {actionError && <div className="status error">{actionError}</div>}
      {!loading && !error && visible.length === 0 && <p>No tasks match</p>}
      <div className="board">
        <Column title="To do" tasks={visible.filter((t) => t.status === 'todo')}
          onMove={handleMove} onDelete={handleDelete} />
        <Column title="Doing" tasks={visible.filter((t) => t.status === 'doing')}
          onMove={handleMove} onDelete={handleDelete} />
        <Column title="Done" tasks={visible.filter((t) => t.status === 'done')}
          onMove={handleMove} onDelete={handleDelete} />
      </div>
    </div>
  );
}
