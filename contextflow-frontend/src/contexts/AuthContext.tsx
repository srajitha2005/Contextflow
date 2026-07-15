import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { userService } from '../services/userService';

interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// For development purposes, we will fetch the first user from the DB to act as the current user,
// or provide a dummy user if none exist, since no JWT authentication is implemented yet.
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const users = await userService.getAll();
        if (users && users.length > 0) {
          setUser(users[0]);
        } else {
          // Dummy fallback just in case DB is empty
          setUser({
            userId: 1,
            name: 'Demo User',
            email: 'demo@contextflow.com',
            role: 'ENGINEER',
            createdAt: new Date().toISOString(),
          });
        }
      } catch (error) {
        console.error('Error fetching mock user:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
