import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import "../styles/Login.css";

const Login = () => {

    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Login Data:", formData);

        // Backend API integration will come later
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

                    <button type="submit" className="auth-button">
                        SIGN IN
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