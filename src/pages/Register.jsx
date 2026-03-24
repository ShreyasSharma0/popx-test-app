import React, { useState } from 'react';
import './Register.css';

function InputField({ label, id, type = 'text', placeholder, value, onChange }) {
  const [focused, setFocused] = useState(false);
  return (
    <div className="input-wrapper">
      <label htmlFor={id} className="input-label">{label}</label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`input-field ${focused ? 'input-focused' : ''}`}
      />
    </div>
  );
}

export default function Register({ onRegisterSuccess, onBack }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
  });

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));
  const isActive = form.fullName && form.phone && form.email && form.password;

  return (
    <div className="register-screen">
      <button className="back-btn" onClick={onBack}>← Back</button>

      <h1 className="register-title">
        Create your<br />PopX account
      </h1>

      <InputField
        label="Full Name*"
        id="reg-name"
        placeholder="Marry Doe"
        value={form.fullName}
        onChange={set('fullName')}
      />
      <InputField
        label="Phone number*"
        id="reg-phone"
        type="tel"
        placeholder="+91 00000 00000"
        value={form.phone}
        onChange={set('phone')}
      />
      <InputField
        label="Email address*"
        id="reg-email"
        type="email"
        placeholder="marry@email.com"
        value={form.email}
        onChange={set('email')}
      />
      <InputField
        label="Password *"
        id="reg-password"
        type="password"
        placeholder="••••••••"
        value={form.password}
        onChange={set('password')}
      />
      <InputField
        label="Company name"
        id="reg-company"
        placeholder="Your company"
        value={form.company}
        onChange={set('company')}
      />

      <div className="agency-section">
        <p className="agency-label">
          Are you an Agency?<span className="required-star">*</span>
        </p>
        <div className="radio-group">
          {['yes', 'no'].map(val => (
            <label
              key={val}
              className="radio-option"
              onClick={() => setForm(f => ({ ...f, isAgency: val }))}
            >
              <div className={`radio-circle ${form.isAgency === val ? 'radio-selected' : ''}`}>
                {form.isAgency === val && <div className="radio-dot" />}
              </div>
              {val.charAt(0).toUpperCase() + val.slice(1)}
            </label>
          ))}
        </div>
      </div>

      <button
        className={`submit-btn ${isActive ? 'submit-active' : 'submit-inactive'}`}
        onClick={() => isActive && onRegisterSuccess(form)}
      >
        Create Account
      </button>
    </div>
  );
}
