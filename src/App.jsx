import { useEffect, useState } from 'react';
import { api } from './api.js';

export default function App() {
  const [tasks, setTasks]       = useState([]);
  const [title, setTitle]       = useState('');
  const [editingId, setEditing] = useState(null);
  const [editValue, setEditVal] = useState('');
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    setError('');
    try {
      setTasks(await api.list());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function addTask(e) {
    e.preventDefault();
    const t = title.trim();
    if (!t) return;
    try {
      const created = await api.create(t);
      setTasks((prev) => [created, ...prev]);
      setTitle('');
    } catch (e) { setError(e.message); }
  }

  async function toggle(task) {
    try {
      const updated = await api.update(task.id, { completed: !task.completed });
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
    } catch (e) { setError(e.message); }
  }

  async function remove(id) {
    try {
      await api.remove(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (e) { setError(e.message); }
  }

  function startEdit(task) {
    setEditing(task.id);
    setEditVal(task.title);
  }

  async function saveEdit(task) {
    const next = editValue.trim();
    if (!next) return;
    if (next === task.title) { setEditing(null); return; }
    try {
      const updated = await api.update(task.id, { title: next });
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
      setEditing(null);
    } catch (e) { setError(e.message); }
  }

  return (
    <div className="app">
      <h1>Todo</h1>

      <form onSubmit={addTask} className="add-form">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs doing?"
        />
        <button type="submit">Add</button>
      </form>

      {error && <div className="error">{error}</div>}
      {loading ? (
        <p>Loading…</p>
      ) : tasks.length === 0 ? (
        <p className="empty">No tasks yet.</p>
      ) : (
        <ul className="list">
          {tasks.map((t) => (
            <li key={t.id} className={t.completed ? 'done' : ''}>
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggle(t)}
              />
              {editingId === t.id ? (
                <input
                  className="edit-input"
                  value={editValue}
                  autoFocus
                  onChange={(e) => setEditVal(e.target.value)}
                  onBlur={() => saveEdit(t)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') saveEdit(t);
                    if (e.key === 'Escape') setEditing(null);
                  }}
                />
              ) : (
                <span className="title" onDoubleClick={() => startEdit(t)}>
                  {t.title}
                </span>
              )}
              <div className="actions">
                <button onClick={() => startEdit(t)}>Edit</button>
                <button onClick={() => remove(t.id)} className="danger">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
