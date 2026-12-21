import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import "../styles/Register.css";

const Register = () => {

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        console.log("Registration Data:", formData);

        // Backend API integration will come later

    };

    return (

        <div className="register-page">

            <div className="register-container">

                {/* Heading */}

                <div className="register-heading">

                    <p className="register-subtitle">
                        JOIN OUR WORLD
                    </p>

                    <h1>Create Account</h1>

                    <p>
                        Create an account to discover our collections
                        and enjoy a personalized shopping experience.
                    </p>

                </div>


                <form
                    className="register-form"
                    onSubmit={handleSubmit}
                >

                    {/* First and Last Name */}

                    <div className="name-fields">

                        <div className="form-group">

                            <label>First Name</label>

                            <input
                                type="text"
                                name="firstName"
                                placeholder="First name"
                                value={formData.firstName}
                                onChange={handleChange}
                                required
                            />

                        </div>


                        <div className="form-group">

                            <label>Last Name</label>

                            <input
                                type="text"
                                name="lastName"
                                placeholder="Last name"
                                value={formData.lastName}
                                onChange={handleChange}
                                required
                            />

                        </div>

                    </div>


                    {/* Email */}

                    <div className="form-group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* Password */}

                    <div className="form-group">

                        <label>Password</label>

                        <div className="password-wrapper">

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Create a password"
                                value={formData.password}
                                onChange={handleChange}
                                minLength="8"
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff /> : <Eye />}
                            </button>

                        </div>

                    </div>


                    {/* Confirm Password */}

                    <div className="form-group">

                        <label>Confirm Password</label>

                        <div className="password-wrapper">

                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                placeholder="Confirm your password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                minLength="8"
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            >
                                {showConfirmPassword ? <EyeOff /> : <Eye />}
                            </button>

                        </div>

                    </div>


                    {/* Terms */}

                    <div className="terms-checkbox">

                        <input
                            type="checkbox"
                            id="terms"
                            required
                        />

                        <label htmlFor="terms">
                            I agree to the Terms & Conditions and Privacy Policy.
                        </label>

                    </div>


                    {/* Submit */}

                    <button
                        type="submit"
                        className="register-button"
                    >
                        CREATE ACCOUNT
                    </button>


                    {/* Login Link */}

                    <div className="register-footer">

                        <p>
                            Already have an account?
                        </p>

                        <Link to="/login">
                            SIGN IN
                        </Link>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default Register;