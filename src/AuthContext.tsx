import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { authenticateUser, type AuthSessionUser } from './utils/authUsers';

interface AuthContextProps {
  user: AuthSessionUser | null;
  login: (username: string, password: string) => AuthSessionUser | null;
  logout: () => void;
}

const STORAGE_KEY = 'bridgyx_auth_session';

function readStoredSession(): AuthSessionUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthSessionUser>;
    if (
      typeof parsed.username === 'string' &&
      (parsed.role === 'admin' || parsed.role === 'customer')
    ) {
      return { username: parsed.username, role: parsed.role };
    }
    return null;
  } catch {
    return null;
  }
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthSessionUser | null>(() => readStoredSession());

  const login = useCallback((username: string, password: string): AuthSessionUser | null => {
    const authenticated = authenticateUser(username, password);
    if (!authenticated) return null;

    setUser(authenticated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(authenticated));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
    return authenticated;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextProps {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
