import React, { useState, useEffect } from 'react';

import { useAuth } from './AuthContext.jsx';

import './auth.css';



// Small presentational components to keep AuthModal concise

function ModalHeader({ isLogin }) {

  return (

    <div className="auth-modal-header">

      <div className="auth-modal-icon">{isLogin ? '🔐' : '✨'}</div>

      <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>

      <p className="auth-modal-subtitle">

        {isLogin ? 'Sign in to continue to your notes' : 'Join us and start taking notes'}

      </p>

    </div>

  );

}



function FormField({ label, type, name, placeholder, value, onChange, required, autoFocus }) {

  return (

    <div className="auth-field">

      <label>{label}</label>

      <input

        type={type}

        name={name}

        placeholder={placeholder}

        value={value}

        onChange={onChange}

        required={required}

        autoFocus={autoFocus}

      />

    </div>

  );

}



function ErrorBox({ message }) {

  if (!message) return null;

  return (

    <div style={{

      padding: '10px 14px',

      background: 'rgba(239, 68, 68, 0.12)',

      border: '1px solid rgba(239, 68, 68, 0.3)',

      borderRadius: '10px',

      color: '#fca5a5',

      fontSize: '13px'

    }}>

      {message}

    </div>

  );

}



function ActionButtons({ onClose, submitting, isLogin }) {

  return (

    <div className="auth-actions">

      <button type="button" className="auth-btn auth-btn-ghost" onClick={onClose} disabled={submitting}>
    <div className="auth-modal-overlay" onClick={onClose}>

      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>

        <button className="auth-modal-close" onClick={onClose} aria-label="Close">×</button>










        <ModalHeader isLogin={isLogin} />

        <form onSubmit={handleSubmit}>







          <FormField

            label="Username"

            type="text"

            name="username"

            placeholder="johndoe"

            value={formData.username}

            onChange={handleChange}

            required

            autoFocus

          />

          {!isLogin && (






            <FormField

              label="Email"

              type="email"

              name="email"

              placeholder="john@example.com"

              value={formData.email}

              onChange={handleChange}

              required

            />

          )}





























          <FormField

            label="Password"

            type="password"

            name="password"

            placeholder="••••••••"

            value={formData.password}

            onChange={handleChange}

            required

          />

          <ErrorBox message={errorMsg} />

          <ActionButtons onClose={onClose} submitting={submitting} isLogin={isLogin} />

        </form>








        <SwitchPrompt isLogin={isLogin} onSwitch={onSwitch} />

      </div>

    </div>

  );

}



export default AuthModal;
