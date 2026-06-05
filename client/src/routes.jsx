import React from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import CreatorDashboard from "./pages/CreatorDashboard";
import ReviewerDashboard from "./pages/ReviewerDashboard";
import WorkerDashboard from "./pages/WorkerDashboard";
import TrackingDashboard from "./pages/TrackingDashboard";

import ProtectedRoute from "./components/ProtectedRoute";

function AppRoutes() {

    return (
        <Routes>

            <Route
                path="/"
                element={<Login />}
            />

            <Route
                path="/creator"
                element={
                    <ProtectedRoute role="creator">
                        <CreatorDashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/reviewer"
                element={
                    <ProtectedRoute role="reviewer">
                        <ReviewerDashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/worker"
                element={
                    <ProtectedRoute role="worker">
                        <WorkerDashboard />
                    </ProtectedRoute>
                }
            />

          <Route
    path="/tracking"
    element={<TrackingDashboard />}
/>

        </Routes>
    );
}

export default AppRoutes;