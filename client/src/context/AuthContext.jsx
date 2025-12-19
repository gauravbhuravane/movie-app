import React, { createContext, useContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext();

const normalizeUser = (decoded) => {
  if (
    decoded &&
    decoded.id &&
    decoded.email &&
    decoded.role &&
    (decoded.role === "user" || decoded.role === "admin")
  ) {
    return {
      id: decoded.id,
      name: decoded.name || decoded.email.split("@")[0],
      email: decoded.email,
      role: decoded.role
    };
  }
  return null;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false); // 🔑 KEY

  useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    setUser(null);
    setAuthReady(true);
    return;
  }

  try {
    const decoded = jwtDecode(token);
    const normalizedUser = normalizeUser(decoded);

    // 🔥 AUTO-LOGOUT ADMIN ON PUBLIC ROUTES
    const isAdminRoute = window.location.pathname.startsWith("/admin");

    if (normalizedUser?.role === "admin" && !isAdminRoute) {
      localStorage.removeItem("token");
      setUser(null);
    } else {
      setUser(normalizedUser);
    }
  } catch {
    localStorage.removeItem("token");
    setUser(null);
  } finally {
    setAuthReady(true);
  }
}, []);



  const login = (token) => {
    localStorage.setItem("token", token);

    try {
      const decoded = jwtDecode(token);
      const normalizedUser = normalizeUser(decoded);

      if (normalizedUser) {
        setUser(normalizedUser);
      } else {
        localStorage.removeItem("token");
        setUser(null);
      }
    } catch {
      localStorage.removeItem("token");
      setUser(null);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    window.location.href = "/";
  };

  const logoutAdminIfOnPublicRoute = () => {
  const path = window.location.pathname;
  if (!path.startsWith("/admin")) {
    localStorage.removeItem("token");
    setUser(null);
  }
};


  return (
    <AuthContext.Provider value={{ user, login, logout, authReady }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
