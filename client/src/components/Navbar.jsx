import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const logout = () => {

        localStorage.clear();

        navigate("/");
    };

    return (
        <div className="navbar">

            {role === "creator" && (
                <>
                    <Link
                        className="nav-link"
                        to="/creator"
                    >
                        Creator
                    </Link>

                    <Link
                        className="nav-link"
                        to="/tracking"
                    >
                        Tracking
                    </Link>
                </>
            )}

            {role === "reviewer" && (
                <>
                    <Link
                        className="nav-link"
                        to="/reviewer"
                    >
                        Reviewer
                    </Link>

                    <Link
                        className="nav-link"
                        to="/tracking"
                    >
                        Tracking
                    </Link>
                </>
            )}

            {role === "worker" && (
                <>
                    <Link
                        className="nav-link"
                        to="/worker"
                    >
                        Worker
                    </Link>

                    <Link
                        className="nav-link"
                        to="/tracking"
                    >
                        Tracking
                    </Link>
                </>
            )}

            <button
                className="logout-btn"
                onClick={logout}
            >
                Logout
            </button>

        </div>
    );
}

export default Navbar;