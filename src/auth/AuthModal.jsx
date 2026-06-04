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





    setFormData({ username: '', email: '', password: '' });

    setErrorMsg('');

  }, [mode]);


      ? await login(formData.username, formData.password)

      : await signup(formData.username, formData.email, formData.password);

    setSubmitting(false);



      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>

        <button className="auth-modal-close" onClick={onClose} aria-label="Close">×</button>




        <header className="auth-modal-header">

          <div className="auth-modal-icon">{isLogin ? '🔐' : '✨'}</div>

          <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>

          <p className="auth-modal-subtitle">

            {isLogin ? 'Sign in to continue to your notes' : 'Join us and start taking notes'}

          </p>


        </header>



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









            <div className="auth-error-msg">

              {errorMsg}

            </div>

          )}
