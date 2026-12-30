import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AuthUser, loginUser, logoutUser, refreshSession, registerUser } from '../services/auth';

interface AuthContextValue {
  user: AuthUser | null;
  accessToken: string;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessToken] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    refreshSession()
      .then((result) => {
        setUser(result.user);
        setAccessToken(result.accessToken);
      })
      .catch(() => {
        setUser(null);
        setAccessToken('');
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    const result = await loginUser(email, password);
    setUser(result.user);
    setAccessToken(result.accessToken);
  };

  const register = async (name: string, email: string, password: string) => {
    const result = await registerUser(name, email, password);
    setUser(result.user);
    setAccessToken(result.accessToken);
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
    setAccessToken('');
  };

  const value = useMemo(() => ({ user, accessToken, loading, login, register, logout }), [user, accessToken, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
