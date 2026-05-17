import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import App from './App';
import LoginPage from '../pages/LoginPage';
import SignupPage from '../pages/SignupPage';
import ForgotPasswordPage from '../pages/ForgotPasswordPage';
import ResetPasswordPage from '../pages/ResetPasswordPage';
import NotesPage from '../pages/NotesPage';
import CategoriesPage from '../pages/CategoriesPage';
import SharedViewPage from '../pages/SharedViewPage';
import DashboardPage from '../pages/DashboardPage';

function Protected({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Navigate to="/notes" replace />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="signup" element={<SignupPage />} />
          <Route path="forgot" element={<ForgotPasswordPage />} />
          <Route path="reset" element={<ResetPasswordPage />} />
          <Route path="notes" element={<Protected><NotesPage /></Protected>} />
          <Route path="categories" element={<Protected><CategoriesPage /></Protected>} />
          <Route path="dashboard" element={<Protected><DashboardPage /></Protected>} />
          <Route path="shared/:shareId" element={<SharedViewPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
