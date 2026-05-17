import React, { useState } from 'react';
import api from '../lib/apiClient';

export default function UploadPdf({ onUploaded }: { onUploaded?: () => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  async function onUpload() {
    if (!file) return alert('Select a file');
    const fd = new FormData();
    fd.append('file', file);
    fd.append('title', title);

    try {
      setLoading(true);
      // let axios detect multipart boundary; apiClient will remove JSON content-type for FormData
      const res = await api.post('/notes/upload', fd);
      const { note, ai } = res.data;
      alert('Uploaded — note created. AI summary: ' + (ai?.summary ?? 'none'));
      setFile(null);
      setTitle('');
      if (onUploaded) onUploaded();
    } catch (err: any) {
      alert(err?.response?.data?.error || 'Upload failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card" style={{ marginBottom: 16 }}>
      <h3>Upload PDF</h3>
      <div style={{ marginBottom: 8 }}>
        <input className="input" placeholder="Title (optional)" value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div style={{ marginBottom: 8 }}>
        <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      </div>
      <div>
        <button className="btn" onClick={onUpload} disabled={!file || loading}>{loading ? 'Uploading...' : 'Upload & Summarize'}</button>
      </div>
    </div>
  );
}
