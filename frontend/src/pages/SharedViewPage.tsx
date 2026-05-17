import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

export default function SharedViewPage() {
  const { shareId } = useParams();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const res = await axios.get(`/api/shared/${shareId}`);
      setData(res.data);
    }
    load();
  }, [shareId]);

  if (!data) return <div>Loading shared note...</div>;
  return (
    <div style={{ padding: 20 }}>
      <h1>{data.title}</h1>
      <div>{data.content}</div>
      <div style={{ marginTop: 12, color: '#666' }}>Shared at: {new Date(data.createdAt).toLocaleString()}</div>
    </div>
  );
}
