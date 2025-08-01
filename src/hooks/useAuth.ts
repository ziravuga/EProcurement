import { useState, useEffect } from 'react';
import { User } from '../types';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate authentication check
    const token = localStorage.getItem('auth-token');
    if (token) {
      // Mock user data
      setUser({
        id: '1',
        email: 'admin@gov.rw',
        name: 'Jean Baptiste Mukama',
        role: 'admin',
        organization: 'Ministry of Infrastructure',
        isVerified: true,
        createdAt: new Date()
      });
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string, role: User['role']) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: Math.random().toString(36),
      email,
      name: email === 'admin@gov.rw' ? 'Jean Baptiste Mukama' : 'Marie Claire Uwimana',
      role,
      organization: role === 'admin' ? 'Ministry of Infrastructure' : 'Tech Solutions Ltd',
      isVerified: true,
      createdAt: new Date()
    };
    
    setUser(mockUser);
    localStorage.setItem('auth-token', 'mock-token');
    setLoading(false);
    return mockUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth-token');
  };

  return { user, login, logout, loading };
};