import { createContext, useState, useContext } from 'react';

// Global auth state shared across the whole app.
// Holds { member, token, role } plus login() and logout().
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [member, setMember] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('fitzone_token') || null);
  const [role, setRole] = useState(localStorage.getItem('fitzone_role') || null);

  // Called by LoginPage after a successful API login
  function login(memberData, authToken, userRole) {
    setMember(memberData);
    setToken(authToken);
    setRole(userRole);
    localStorage.setItem('fitzone_token', authToken);
    localStorage.setItem('fitzone_role', userRole);
  }

  // Called by the Logout button / link
  function logout() {
    setMember(null);
    setToken(null);
    setRole(null);
    localStorage.removeItem('fitzone_token');
    localStorage.removeItem('fitzone_role');
  }

  // Pass the whole value as one object per the hint
  return (
    <AuthContext.Provider value={{ member, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Convenience hook so components can read/update auth state
export function useAuth() {
  return useContext(AuthContext);
}
