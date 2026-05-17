import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((cfg) => {
  try {
    const token = localStorage.getItem('token');
    if (token && cfg.headers) cfg.headers.Authorization = `Bearer ${token}`;
    // If sending FormData, allow browser/axios to set the Content-Type with boundary
    if (cfg.data instanceof FormData && cfg.headers) {
      delete cfg.headers['Content-Type'];
      delete cfg.headers['content-type'];
    }
  } catch (_e) {}
  return cfg;
});
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err?.response?.status;
    if (status === 401) {
      try { localStorage.removeItem('token'); } catch (_) {}
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default api;
