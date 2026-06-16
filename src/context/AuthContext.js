import React, { createContext, useState } from 'react';
import { Navigate } from 'react-router-dom';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (credentials) => {
    // mock login: accept any username/password and set role based on username
    const role = credentials.username?.startsWith('owner')
      ? 'owner' : credentials.username?.startsWith('admin') ? 'admin' : 'user';
    const mockUser = { name: credentials.username || 'Guest', role };
    setUser(mockUser);
    return mockUser;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function ProtectedRoute({ children, roles }) {
  return (
    <AuthContext.Consumer>
      {({ user }) => {
        if (!user) return <Navigate to="/login" replace />;
        if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
        return children;
      }}
    </AuthContext.Consumer>
  );
}

export default AuthProvider;
