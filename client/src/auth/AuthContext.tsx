import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../lib/api';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  avatar: string;
  templates: Record<string, any>[];
}

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  isGuest: boolean;
  login: () => void;
  loginAsGuest: () => void;
  logout: () => void;
  setTokenAndFetchUser: (token: string) => Promise<void>;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// ─── Provider ─────────────────────────────────────────────────────────────────

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * On mount, check if a token is already stored in localStorage.
   * If yes, validate it against /auth/me and rehydrate the user state.
   */
  useEffect(() => {
    const stored = localStorage.getItem('token');
    if (!stored) {
      setIsLoading(false);
      return;
    }

    setToken(stored);
    api
      .get<AuthUser>('/auth/me')
      .then((res) => setUser(res.data))
      .catch(() => {
        // Token is invalid or expired — clear it
        localStorage.removeItem('token');
        setToken(null);
      })
      .finally(() => setIsLoading(false));
  }, []);

  /** Kick off the Google OAuth redirect. */
  const login = useCallback(() => {
    window.location.href = `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/auth/google`;
  }, []);

  /** Enter the app as a guest (no backend, no persistence). */
  const loginAsGuest = useCallback(() => {
    setUser({
      id: 'guest',
      email: '',
      name: 'אורח',
      avatar: '',
      templates: [],
    });
    setIsGuest(true);
    setToken(null);
  }, []);

  /** Clear all auth state. */
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setIsGuest(false);
  }, []);

  /**
   * Called by AuthCallbackPage after Google redirects back with ?token=.
   * Stores the token, then fetches the user profile.
   */
  const setTokenAndFetchUser = useCallback(async (newToken: string) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    const res = await api.get<AuthUser>('/auth/me', {
      headers: { Authorization: `Bearer ${newToken}` },
    });
    setUser(res.data);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, isLoading, isGuest, login, loginAsGuest, logout, setTokenAndFetchUser }}>
      {children}
    </AuthContext.Provider>
  );
};

// ─── Hook ─────────────────────────────────────────────────────────────────────

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
  return ctx;
};
