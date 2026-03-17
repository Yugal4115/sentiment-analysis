import React, { createContext, useContext, useState, useEffect } from 'react';

type Role = 'admin' | 'user' | null;

interface AuthContextType {
  isLoggedIn: boolean;
  userRole: Role;
  userEmail: string | null;
  userName: string | null;
  login: (email: string, name: string, role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<Role>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    const storedIsLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const storedRole = localStorage.getItem('userRole') as Role;
    const storedEmail = localStorage.getItem('userEmail');
    const storedName = localStorage.getItem('userName');

    if (storedIsLoggedIn && storedEmail) {
      setIsLoggedIn(true);
      setUserRole(storedRole);
      setUserEmail(storedEmail);
      setUserName(storedName);
    }
  }, []);

  const login = (email: string, name: string, role: Role) => {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userRole', role || '');
    localStorage.setItem('userEmail', email);
    localStorage.setItem('userName', name);
    setIsLoggedIn(true);
    setUserRole(role);
    setUserEmail(email);
    setUserName(name);
  };

  const logout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    setIsLoggedIn(false);
    setUserRole(null);
    setUserEmail(null);
    setUserName(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, userRole, userEmail, userName, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
