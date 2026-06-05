import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {

    const userRole = localStorage.getItem("role");

    console.log("User Role:", userRole);
    console.log("Required Role:", role);

    if (!userRole) {
        return <Navigate to="/" replace />;
    }

    if (userRole !== role) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;