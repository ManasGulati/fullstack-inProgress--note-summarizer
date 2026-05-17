import React, { useEffect, useState } from 'react';
import api from '../lib/apiClient';

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const res = await api.get('/dashboard');
      setData(res.data);
    }
    load();
  }, []);

  if (!data) return <div>Loading dashboard...</div>;
  return (
    <div>
      <h2>Dashboard</h2>
      <div>Total notes: {data.totalNotes}</div>
      <div>Total categories: {data.totalCategories}</div>
      <div>Total AI outputs: {data.totalAi}</div>
      <div>Notes created (7d): {data.notesCreated}</div>
      <div>Note edits (7d): {data.noteEdits}</div>
      <h3>Top categories</h3>
      <ul>
        {data.categories.map((c: any) => <li key={c._id}>{c._id || 'Uncategorized'} — {c.count}</li>)}
      </ul>
    </div>
  );
}
