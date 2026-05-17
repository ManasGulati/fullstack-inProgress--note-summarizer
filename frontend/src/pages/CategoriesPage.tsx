import React, { useEffect, useState } from 'react';
import api from '../lib/apiClient';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [name, setName] = useState('');

  async function load() {
    const res = await api.get('/categories');
    setCategories(res.data);
  }

  useEffect(() => { load(); }, []);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    try {
      await api.post('/categories', { name });
      setName('');
      load();
    } finally {
      setCreating(false);
    }
  }

  const [creating, setCreating] = useState(false);
  return (
    <div>
      <h2>Categories</h2>
      <form onSubmit={create}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New category" />
        <button disabled={creating}>{creating ? 'Creating...' : 'Create'}</button>
      </form>
      <ul>
        {categories.map(c => <li key={c._id}>{c.name}</li>)}
      </ul>
    </div>
  );
}
