import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/login.css";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post(
                "/auth/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "userId",
                response.data.user
            );

            localStorage.setItem(
                "role",
                response.data.role
            );

            if (response.data.role === "creator") {
                navigate("/creator");
            }

            else if (
                response.data.role === "reviewer"
            ) {
                navigate("/reviewer");
            }

            else if (
                response.data.role === "worker"
            ) {
                navigate("/worker");
            }

        } catch (error) {

            alert("Invalid Email or Password");
        }
    };

    return (

        <div className="login-container">

            <div className="login-card">

                <h1 className="login-title">
                    Cybersecurity Workflow System
                </h1>

                <form onSubmit={handleLogin}>

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                    />

                    <br /><br />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                    />

                    <br /><br />

                    <button
                        type="submit"
                        className="login-btn"
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Login;