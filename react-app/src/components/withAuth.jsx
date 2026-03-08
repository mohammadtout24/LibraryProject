import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

function withAuth(Component) {
  return function ProtectedComponent() {
    const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
    return isLoggedIn ? <Component /> : <Navigate to="/login" />;
  };
}

export default withAuth;