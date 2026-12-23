import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import api from "../services/api";
import "../styles/Login.css";

const Login = () => {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const response = await api.post("/users/login", formData);

            const { token, user } = response.data;

            // Save login information
            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            // Redirect after login
            navigate("/");

        } catch (error) {
            console.error("Login Error:", error);

            setError(
                error.response?.data?.message ||
                "Login failed. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="auth-page">

            <div className="auth-container">

                <div className="auth-heading">

                    <p className="auth-subtitle">
                        WELCOME BACK
                    </p>

                    <h1>Sign In</h1>

                    <p className="auth-description">
                        Sign in to access your account and enjoy
                        a personalized shopping experience.
                    </p>

                </div>

                <form onSubmit={handleSubmit} className="auth-form">

                    {/* Email */}

                    <div className="form-group">

                        <label htmlFor="email">
                            Email Address
                        </label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter your email address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    {/* Password */}

                    <div className="form-group">

                        <label htmlFor="password">
                            Password
                        </label>

                        <div className="password-wrapper">

                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label="Toggle password visibility"
                            >
                                {showPassword ? <EyeOff /> : <Eye />}
                            </button>

                        </div>

                    </div>

                    {/* Error Message */}

                    {error && (
                        <p className="login-error">
                            {error}
                        </p>
                    )}

                    {/* Remember Me */}

                    <div className="login-options">

                        <label className="remember-me">
                            <input type="checkbox" />
                            <span>Remember me</span>
                        </label>

                        <Link to="/forgot-password">
                            Forgot Password?
                        </Link>

                    </div>

                    {/* Submit */}

                    <button
                        type="submit"
                        className="auth-button"
                        disabled={loading}
                    >
                        {loading ? "SIGNING IN..." : "SIGN IN"}
                    </button>

                    {/* Register Link */}

                    <div className="auth-footer">

                        <p>
                            Don't have an account?
                        </p>

                        <Link to="/register">
                            CREATE ACCOUNT
                        </Link>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default Login;