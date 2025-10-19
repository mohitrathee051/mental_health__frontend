import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthContextType } from '../lib/firebase';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('mindbuddy_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const signIn = async (email: string, password: string) => {
    const mockUser: User = {
      uid: `user_${Date.now()}`,
      email,
      displayName: email.split('@')[0],
    };
    setUser(mockUser);
    localStorage.setItem('mindbuddy_user', JSON.stringify(mockUser));
  };

  const signUp = async (email: string, password: string) => {
    const mockUser: User = {
      uid: `user_${Date.now()}`,
      email,
      displayName: email.split('@')[0],
    };
    setUser(mockUser);
    localStorage.setItem('mindbuddy_user', JSON.stringify(mockUser));
  };

  const signOut = async () => {
    setUser(null);
    localStorage.removeItem('mindbuddy_user');
  };

  const signInWithGoogle = async () => {
    const mockUser: User = {
      uid: `user_${Date.now()}`,
      email: 'user@gmail.com',
      displayName: 'Google User',
    };
    setUser(mockUser);
    localStorage.setItem('mindbuddy_user', JSON.stringify(mockUser));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signIn,
        signUp,
        signOut,
        signInWithGoogle,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
