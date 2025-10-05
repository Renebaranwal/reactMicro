import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

// Demo users for quick switching
const DEMO_USERS = {
  admin: {
    id: "user-admin",
    name: "Admin",
    email: "admin@example.com",
    role: "admin",
  },
  creator: {
    id: "user-creator",
    name: "Creator Alice",
    email: "alice.creator@example.com",
    role: "creator",
  },
  learner: {
    id: "user-learner",
    name: "Rene Learner",
    email: "rene.learner@example.com",
    role: "learner",
  },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(DEMO_USERS.learner);

  function loginAs(key) {
    if (DEMO_USERS[key]) setUser(DEMO_USERS[key]);
  }
  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loginAs, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
