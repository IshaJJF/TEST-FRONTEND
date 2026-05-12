const API_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');
const BASE = `${API_URL}/tasks`;

async function handle(res) {
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || 'Request failed');
  }
  return res.json();
}

export const api = {
  list: () => fetch(BASE).then(handle),
  create: (title) =>
    fetch(BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    }).then(handle),
  update: (id, patch) =>
    fetch(`${BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    }).then(handle),
  remove: (id) =>
    fetch(`${BASE}/${id}`, { method: 'DELETE' }).then(handle),
};
