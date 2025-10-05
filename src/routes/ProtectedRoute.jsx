import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";

export function AdminRoute({ children }) {
  const { user } = useAuth();
  if (!user || user.role !== "admin") return <Navigate to="/courses" replace />;
  return children;
}

export function CreatorRoute({ children }) {
  const { user } = useAuth();
  if (!user || user.role !== "creator")
    return <Navigate to="/courses" replace />;
  return children;
}
