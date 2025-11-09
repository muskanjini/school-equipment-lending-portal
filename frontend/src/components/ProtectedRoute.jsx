import React, { useContext } from "react";
import { AuthContext } from "../App";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, adminOnly=false }) {
  const { user } = useContext(AuthContext);
  if(!user) return <Navigate to="/login" />;
  if(adminOnly && user.role !== "admin") return <Navigate to="/" />;
  return children;
}

export default ProtectedRoute;
