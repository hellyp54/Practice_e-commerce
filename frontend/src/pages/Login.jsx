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

        <div className="auth_page auth_wrapper">

            <div className="auth_container">

                <div className="auth_heading">

                    <p className="auth_subtitle detail_box">
                        WELCOME BACK
                    </p>

                    <h1 className="heading_box">Sign In</h1>

                    <p className="auth_description detail_box">
                        Sign in to access your account and enjoy
                        a personalized shopping experience.
                    </p>

                </div>

                <form onSubmit={handleSubmit} className="auth_form">

                    {/* Email */}

                    <div className="form_group">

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

                    <div className="form_group">

                        <label htmlFor="password">
                            Password
                        </label>

                        <div className="password_wrapper">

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
                                className="password_toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label="Toggle password visibility"
                            >
                                {showPassword ? <EyeOff /> : <Eye />}
                            </button>

                        </div>

                    </div>

                    {/* Error Message */}

                    {error && (
                        <p className="login_error detail_box">
                            {error}
                        </p>
                    )}

                    {/* Remember Me */}

                    <div className="login_options">

                        <label className="remember_me">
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
                        className="auth_button"
                        disabled={loading}
                    >
                        {loading ? "SIGNING IN..." : "SIGN IN"}
                    </button>

                    {/* Register Link */}

                    <div className="auth_footer">

                        <p className="detail_box">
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