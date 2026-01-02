import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { canAccessRoute } from "../utils/rbac";

/**
 * ProtectedRoute - Protects routes that require authentication
 * @param {ReactNode} children - Component to render if authenticated
 * @param {string|string[]} requiredRole - Role(s) required to access (optional)
 */
const ProtectedRoute = ({ children, requiredRole = "any" }) => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check role-based access if requiredRole is specified
  if (requiredRole !== "any" && !canAccessRoute(user, requiredRole)) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "var(--color2)" }}>
        <div className="text-center">
          <h2 style={{ color: "var(--textcolor)" }} className="text-2xl font-bold mb-4">
            Access Denied
          </h2>
          <p style={{ color: "var(--textcolor)", opacity: 0.7 }}>
            You don't have permission to access this page.
          </p>
          <Navigate to="/" replace />
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
