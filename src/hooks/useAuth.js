import { useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

const fetchJson = async (url, options = {}) => {
  const response = await fetch(`${API_BASE}${url}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data?.message || 'Unable to complete request');
  }

  return data;
};

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMe = async () => {
    try {
      setLoading(true);
      const result = await fetchJson('/auth/me', { method: 'GET' });
      setUser(result.data);
      setError(null);
    } catch (err) {
      setUser(null);
      setError(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMe();
  }, []);

  const login = async (credentials) => {
    const result = await fetchJson('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    setUser(result.data.user);
    return result;
  };

  const register = async (payload) => {
    const result = await fetchJson('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    setUser(result.data.user);
    return result;
  };

  const logout = async () => {
    await fetchJson('/auth/logout', { method: 'POST' });
    setUser(null);
  };

  return {
    user,
    loading,
    error,
    login,
    register,
    logout,
    refreshUser: fetchMe,
  };
};
