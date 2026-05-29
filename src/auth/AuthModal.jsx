
import React, { useState, useEffect, useCallback } from 'react';

import { useAuth } from './AuthContext.jsx';

import './auth.css';



const ERROR_STYLE = {

  padding: '10px 14px',

  background: 'rgba(239, 68, 68, 0.12)',

  border: '1px solid rgba(239, 68, 68, 0.3)',

  borderRadius: '10px',

  color: '#fca5a5',

  fontSize: '13px'

};


  if (!mode) return null;

  const isLogin = mode === 'login';






  const handleChange = useCallback((e) => {

    const { name, value } = e.target;

      ? await login(formData.username, formData.password)

      : await signup(formData.username, formData.email, formData.password);

    setSubmitting(false);



    if (result.success) {

      onClose();

    } else {

      setErrorMsg(result.error);

    }

  };



  const stopPropagation = (e) => e.stopPropagation();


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


  );

}



export default AuthModal;
              placeholder="••••••••"

              value={formData.password}

              onChange={handleChange}

              required

            />

          </div>















          {errorMsg && <div style={ERROR_STYLE}>{errorMsg}</div>}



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

