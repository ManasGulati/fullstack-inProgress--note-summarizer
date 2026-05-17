import React, { useState } from 'react';
import api from '../lib/apiClient';

export default function ResetPasswordPage() {
  return (
    <div style={{ maxWidth: 480 }} className="card">
      <h2>Reset Password</h2>
      <div>
        Password reset via OTP has been disabled. Please contact support to reset your account.
      </div>
    </div>
  );
}
