import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthResponse, LoginFormData, RegisterFormData } from '../types';
import { authAPI } from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  unreadMessages: number;
  login: (data: LoginFormData) => Promise<void>;
  register: (data: RegisterFormData) => Promise<void>;
  logout: () => void;
  loading: boolean;
  updateUnreadMessages: (count: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [unreadMessages, setUnreadMessages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  const login = async (data: LoginFormData) => {
    try {
      const response: AuthResponse = await authAPI.login(data);
      setToken(response.token);
      setUser(response.user);
      setUnreadMessages(response.unreadMessages);
      localStorage.setItem('token', response.token);
    } catch (error: any) {
      throw new Error(error.response?.data?.error || 'Login failed');
    }
  };

  const register = async (data: RegisterFormData) => {
    try {
      await authAPI.register(data);
    } catch (error: any) {
      throw new Error(error.response?.data?.error || 'Registration failed');
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setUnreadMessages(0);
    localStorage.removeItem('token');
    authAPI.logout().catch(console.error);
  };

  const updateUnreadMessages = (count: number) => {
    setUnreadMessages(count);
  };

  useEffect(() => {
    const initializeAuth = async () => {
      if (token) {
        try {
          const response = await authAPI.me();
          setUser(response.user);
          setUnreadMessages(response.unreadMessages);
        } catch (error) {
          // Token is invalid, clear it
          setToken(null);
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, [token]);

  const value: AuthContextType = {
    user,
    token,
    unreadMessages,
    login,
    register,
    logout,
    loading,
    updateUnreadMessages,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};