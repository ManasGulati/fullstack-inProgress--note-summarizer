// Requires Node 18+ (global fetch) or run with a fetch polyfill
;(async function(){
  const BASE = process.env.API_BASE || 'http://localhost:5000/api';
  const out = (label, data) => console.log(`\n=== ${label} ===\n`, data);

  try {
    const health = await fetch(`${BASE}/health`);
    out('health', await health.json());

    const email = `qa+${Date.now()}@example.com`;
    const password = 'Test1234';

    // Signup
    let res = await fetch(`${BASE}/auth/signup`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const signup = await res.json();
    out('signup', signup);

    // Login
    res = await fetch(`${BASE}/auth/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const login = await res.json();
    out('login', login);
    const token = login.token;
    if (!token) throw new Error('Login did not return token');

    const authHeaders = { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` };

    // Create category
    res = await fetch(`${BASE}/categories`, { method: 'POST', headers: authHeaders, body: JSON.stringify({ name: 'QA Category' }) });
    const cat = await res.json();
    out('create category', cat);

    // Create note
    res = await fetch(`${BASE}/notes`, { method: 'POST', headers: authHeaders, body: JSON.stringify({ title: 'QA Note', content: 'This is a note created during QA.\n- item1\n- item2' }) });
    const note = await res.json();
    out('create note', note);

    // Generate AI
    res = await fetch(`${BASE}/notes/${note._id}/generate-summary`, { method: 'POST', headers: authHeaders });
    const ai = await res.json();
    out('ai output', ai);

    // Create share
    res = await fetch(`${BASE}/shared/${note._id}`, { method: 'POST', headers: authHeaders });
    const share = await res.json();
    out('share created', share);

    // Fetch shared (public)
    res = await fetch(`${BASE}/shared/${share.shareId}`);
    const sharedView = await res.json();
    out('public shared fetch', sharedView);

    // Dashboard
    res = await fetch(`${BASE}/dashboard`, { headers: { Authorization: `Bearer ${token}` } });
    const dashboard = await res.json();
    out('dashboard', dashboard);

    console.log('\nSmoke test completed successfully');
  } catch (err) {
    console.error('Smoke test failed', err);
    process.exit(1);
  }
})();
