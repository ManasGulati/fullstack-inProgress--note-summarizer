import React, { useEffect, useState } from 'react';
import api from '../lib/apiClient';
import UploadPdf from '../components/UploadPdf';

export default function NotesPage() {
  const [notes, setNotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<any[]>([]);
  const [q, setQ] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [archived, setArchived] = useState('false');
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  async function load() {
    setLoading(true);
    const res = await api.get('/notes', { params: { q, categoryId, archived } });
    setNotes(res.data);
    // load categories for selector
    try { const c = await api.get('/categories'); setCategories(c.data); } catch (_e) {}
    // try loading AI outputs for each note
    res.data.forEach((note: any) => loadAiForNote(note._id));
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function createNote() {
    try {
      const res = await api.post('/notes', { title: newTitle, content: newContent, categoryId: categoryId || undefined });
      setNewTitle('');
      setNewContent('');
      load();
      alert('Note created');
    } catch (err: any) {
      alert(err?.response?.data?.error || 'Failed to create note');
    }
  }

  const [aiLoading, setAiLoading] = useState<Record<string, boolean>>({});
  const [shareLoading, setShareLoading] = useState<Record<string, boolean>>({});
  const [aiByNote, setAiByNote] = useState<Record<string, any>>({});

  async function generateAi(noteId: string) {
    setAiLoading((s) => ({ ...s, [noteId]: true }));
    try {
      const res = await api.post(`/notes/${noteId}/generate-summary`);
      setAiByNote((s) => ({ ...s, [noteId]: res.data }));
    } finally {
      setAiLoading((s) => ({ ...s, [noteId]: false }));
    }
  }

  async function loadAiForNote(noteId: string) {
    try {
      const res = await api.get(`/ai/${noteId}/ai`);
      setAiByNote((s) => ({ ...s, [noteId]: res.data }));
    } catch (_err) {}
  }

  async function share(noteId: string) {
    setShareLoading((s) => ({ ...s, [noteId]: true }));
    try {
      const res = await api.post(`/shared/${noteId}`);
      const url = res.data.url;
      try { await navigator.clipboard.writeText(window.location.origin + url); alert('Share link copied to clipboard'); }
      catch { alert('Share link: ' + window.location.origin + url); }
    } finally {
      setShareLoading((s) => ({ ...s, [noteId]: false }));
    }
  }

  return (
    <div>
      <h2>Your Notes</h2>
      <div className="card" style={{ marginBottom: 12 }}>
        <h3>Create note</h3>
        <div style={{ marginBottom: 8 }}>
          <input className="input" placeholder="Title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <textarea className="input textarea" placeholder="Content" value={newContent} onChange={(e) => setNewContent(e.target.value)} />
        </div>
        <div style={{ marginBottom: 8 }} className="form-row">
          <label style={{ marginRight: 8 }}>Category</label>
          <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="">(none)</option>
            {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
          <div className="muted">{categories.length} categories</div>
        </div>
        <div>
          <button className="btn" onClick={createNote} disabled={!newContent && !newTitle}>Create</button>
        </div>
      </div>

      <UploadPdf onUploaded={load} />

      <div style={{ marginBottom: 8 }}>
        <input placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={archived} onChange={(e) => setArchived(e.target.value)} style={{ marginLeft: 8 }}>
          <option value="false">Active</option>
          <option value="true">Archived</option>
        </select>
        <button onClick={load} style={{ marginLeft: 8 }}>Search</button>
      </div>
      {loading ? <div>Loading...</div> : (
        <ul>
          {notes.map(n => (
            <li key={n._id} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div>
                  <strong>{n.title || '(untitled)'}{n.categoryId && (<> — <span className="muted">{(categories.find(c=>c._id===n.categoryId)||{}).name}</span></>)}</strong>
                  <div className="muted">{new Date(n.updatedAt).toLocaleString()}</div>
                </div>
                <div>
                  <button onClick={() => generateAi(n._id)} disabled={!!aiLoading[n._id]}>{aiLoading[n._id] ? 'Generating...' : 'Generate AI'}</button>
                  <button onClick={() => share(n._id)} style={{ marginLeft: 8 }} disabled={!!shareLoading[n._id]}>{shareLoading[n._id] ? 'Sharing...' : 'Share'}</button>
                </div>
              </div>
              {aiByNote[n._id] && (
                <div style={{ marginTop: 8, padding: 12, borderRadius: 8, background: '#fbfbff', border: '1px solid #eef' }}>
                  <h4>AI Summary</h4>
                  <div style={{ whiteSpace: 'pre-wrap' }}>{aiByNote[n._id].summary}</div>
                  {aiByNote[n._id].action_items?.length > 0 && (
                    <div style={{ marginTop: 8 }}>
                      <strong>Action Items</strong>
                      <ul>
                        {aiByNote[n._id].action_items.map((a: string, idx: number) => <li key={idx}>{a}</li>)}
                      </ul>
                    </div>
                  )}
                  <div style={{ marginTop: 8 }}>
                    <button onClick={() => { navigator.clipboard.writeText(aiByNote[n._id].summary); alert('Summary copied'); }}>Copy Summary</button>
                    <button onClick={async () => {
                      try {
                        const res = await api.post(`/shared/ai/${n._id}`);
                        const url = res.data.url;
                        try { await navigator.clipboard.writeText(window.location.origin + url); alert('Share link copied to clipboard'); }
                        catch { alert('Share link: ' + window.location.origin + url); }
                      } catch (err: any) { alert(err?.response?.data?.error || 'Failed to create share'); }
                    }} style={{ marginLeft: 8 }}>Share AI</button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
