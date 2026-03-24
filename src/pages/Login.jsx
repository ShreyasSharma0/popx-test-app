import React, { useState } from 'react';
import './Login.css';

export default function Login({ onLoginSuccess, onBack }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const isActive = email.length > 0 && password.length > 0;

  return (
    <div className="login-screen">
      <button className="back-btn" onClick={onBack}>← Back</button>

      <header className="login-header">
        <h1 className="login-title">
          Signin to your<br />PopX account
        </h1>
        <p className="login-subtitle">
          Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
        </p>
      </header>

      <div className="login-form">
        {/* Email */}
        <div className="input-wrapper">
          <label htmlFor="login-email" className="input-label">Email Address</label>
          <input
            id="login-email"
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onFocus={() => setEmailFocused(true)}
            onBlur={() => setEmailFocused(false)}
            className={`input-field ${emailFocused ? 'input-focused' : ''}`}
          />
        </div>

        {/* Password */}
        <div className="input-wrapper">
          <label htmlFor="login-password" className="input-label">Password</label>
          <input
            id="login-password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onFocus={() => setPasswordFocused(true)}
            onBlur={() => setPasswordFocused(false)}
            className={`input-field ${passwordFocused ? 'input-focused' : ''}`}
          />
        </div>

        <button
          className={`submit-btn ${isActive ? 'submit-active' : 'submit-inactive'}`}
          onClick={() => isActive && onLoginSuccess()}
        >
          Login
        </button>
      </div>
    </div>
  );
}
