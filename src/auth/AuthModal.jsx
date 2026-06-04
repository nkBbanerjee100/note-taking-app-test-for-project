import React, { useState, useEffect } from 'react';
import { useAuth } from './AuthContext.jsx';
import './auth.css';

function AuthModal({ mode, onClose, onSwitch }) {
  const { login, signup } = useAuth();
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  const [errorMsg, setErrorMsg] = useState('');



  // Reset form when mode changes

  useEffect(() => {

    if (mode) {

  const isLogin = mode === 'login';



  const handleChange = (e) => {


    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));

  };
      ? await login(formData.username, formData.password)

      : await signup(formData.username, formData.email, formData.password);

    setSubmitting(false);



    if (result?.success) {

      onClose();

    } else {

      setErrorMsg(result?.error || 'An unexpected error occurred');

    }

  };



  return (
        <form onSubmit={handleSubmit}>

          <div className="auth-field">

            <label>Username</label>



            <input

              type="text"

              name="username"

              placeholder="johndoe"

              value={formData.username}

              onChange={handleChange}

              required

              autoFocus

            />

          </div>



          {!isLogin && (

            <div className="auth-field">

              <label>Email</label>



              <input

                type="email"

                name="email"

                placeholder="john@example.com"

                value={formData.email}

                onChange={handleChange}

                required

              />

            </div>

          )}



          <div className="auth-field">

            <label>Password</label>



            <input

              type="password"

              name="password"

              placeholder="••••••••"

              value={formData.password}

              onChange={handleChange}

              required

            />

          </div>



          {errorMsg && (









            <div

              style={{

                padding: '10px 14px',

                background: 'rgba(239, 68, 68, 0.12)',

                border: '1px solid rgba(239, 68, 68, 0.3)',

                borderRadius: '10px',

                color: '#fca5a5',

                fontSize: '13px',

              }}

            >

              {errorMsg}

            </div>

          )}



          <div className="auth-actions">


            <button

              type="button"

              className="auth-btn auth-btn-ghost"

              onClick={onClose}

              disabled={submitting}

            >

              Cancel

            </button>

            <button type="submit" className="auth-btn auth-btn-primary" disabled={submitting}>
