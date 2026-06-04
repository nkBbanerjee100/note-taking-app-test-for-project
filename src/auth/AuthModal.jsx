import React, { useState, useEffect } from 'react';
import { useAuth } from './AuthContext.jsx';
import './auth.css';

function AuthModal({ mode, onClose, onSwitch }) {
  const { login, signup } = useAuth();
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (mode) {
      setFormData({ username: '', email: '', password: '' });
      setErrorMsg('');
    }
  }, [mode]);

  if (!mode) return null;
  const isLogin = mode === 'login';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');
    const result = isLogin
      ? await login(formData.username, formData.password)
      : await signup(formData.username, formData.email, formData.password);
    setSubmitting(false);
    if (result.success) onClose();
    else setErrorMsg(result.error);

  };



  const renderError = () => (

    <div style={{

      padding: '10px 14px',

      background: 'rgba(239, 68, 68, 0.12)',

      border: '1px solid rgba(239, 68, 68, 0.3)',

      borderRadius: '10px',

      color: '#fca5a5',

      fontSize: '13px'

    }}>

      {errorMsg}

    </div>

  );



  return (

    <div className="auth-modal-overlay" onClick={onClose}>

      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>

              <label>Email</label>
              <input type="email" name="email" placeholder="john@example.com"
                value={formData.email} onChange={handleChange} required />
            </div>
          )}

          <div className="auth-field">
            <label>Password</label>
            <input type="password" name="password" placeholder="••••••••"
              value={formData.password} onChange={handleChange} required />

          </div>















          {errorMsg && renderError()}



          <div className="auth-actions">
  );

}



export default AuthModal;
