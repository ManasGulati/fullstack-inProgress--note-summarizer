import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';

export default function App() {
  const navigate = useNavigate();
  function logout() {
    try { localStorage.removeItem('token'); } catch (_) {}
    navigate('/login');
  }

  return (
    <div className="container">
      <header>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1>Collaborative AI Notes Workspace</h1>
            <nav>
              <Link to="/notes">Notes</Link> | <Link to="/categories">Categories</Link> | <Link to="/dashboard">Dashboard</Link> | <Link to="/signup">Sign up</Link> | <Link to="/login">Login</Link>
            </nav>
          </div>
          <div>
            <button onClick={logout}>Logout</button>
          </div>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
