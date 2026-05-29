import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { appLogger } from '../modules/logger.js';

const AuthContext = createContext(null);
const API_URL = '';

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Restore session on page load
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      setLoading(false);
      return;
    }
    fetch(`${API_URL}/me`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => setCurrentUser(data.user))
      .catch(() => localStorage.removeItem('auth_token'))
      .finally(() => setLoading(false));

  }, []);



  const handleAuthResponse = useCallback(async (res) => {

    const data = await res.json();

    if (!res.ok) throw new Error(data.error || 'Authentication failed');

    localStorage.setItem('auth_token', data.token);

    setCurrentUser(data.user);

        headers: { 'Content-Type': 'application/json' },

        body: JSON.stringify({ username, password })

      });






      const user = await handleAuthResponse(res);

      appLogger.info(`Login success: ${user.username}`);

      return { success: true };

    } catch (err) {
        headers: { 'Content-Type': 'application/json' },

        body: JSON.stringify({ username, email, password })

      });






      const user = await handleAuthResponse(res);

      appLogger.info(`Signup success: ${user.username}`);

      return { success: true };

    } catch (err) {

      appLogger.error(`Signup failed: ${err.message}`);

      setError(err.message);

      return { success: false, error: err.message };

    }


  }, [handleAuthResponse]);



  const logout = useCallback(() => {

    appLogger.info(`Logout: ${currentUser?.username}`);
