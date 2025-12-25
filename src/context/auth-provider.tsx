'use client';

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import type { User } from '@/lib/types';
import { mockUser } from '@/lib/mock-data';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
  signup: (name: string, email: string, pass:string) => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for a logged-in user in localStorage
    try {
      const storedUser = localStorage.getItem('equiload-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('equiload-user');
    }
    setLoading(false);
  }, []);

  const login = async (email: string, pass: string) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (email === mockUser.email && pass === 'password') {
      localStorage.setItem('equiload-user', JSON.stringify(mockUser));
      setUser(mockUser);
    } else {
      setLoading(false);
      throw new Error('Invalid email or password');
    }
    setLoading(false);
  };

  const logout = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    localStorage.removeItem('equiload-user');
    setUser(null);
    setLoading(false);
  };
  
  const signup = async (name: string, email: string, pass: string) => {
    setLoading(true);
     // Simulate API call
     await new Promise(resolve => setTimeout(resolve, 1000));
     const newUser = { ...mockUser, name, email };
     localStorage.setItem('equiload-user', JSON.stringify(newUser));
     setUser(newUser);
     setLoading(false);
  }

  const value = {
    user,
    loading,
    login,
    logout,
    signup
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
