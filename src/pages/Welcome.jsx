import React from 'react';
import './Welcome.css';

export default function Welcome({ onLogin, onRegister }) {
  return (
    <div className="welcome-screen">
      <section className="welcome-content">
        <h1 className="welcome-title">Welcome to PopX</h1>
        <p className="welcome-subtitle">
          Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
        </p>
      </section>

      <section className="welcome-actions">
        <button className="btn-primary" onClick={onRegister}>
          Create Account
        </button>
        <button className="btn-secondary" onClick={onLogin}>
          Already Registered? Login
        </button>
      </section>
    </div>
  );
}
