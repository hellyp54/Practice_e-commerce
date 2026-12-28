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

        <div className="register_page register_wrapper">

            <div className="register_container">

                {/* Heading */}

                <div className="register_heading">

                    <p className="register_subtitle detail_box">
                        JOIN OUR WORLD
                    </p>

                    <h1 className="heading_box">Create Account</h1>

                    <p className="detail_box">
                        Create an account to discover our collections
                        and enjoy a personalized shopping experience.
                    </p>

                </div>


                <form
                    className="register_form"
                    onSubmit={handleSubmit}
                >

                    {/* First and Last Name */}

                    <div className="name_fields">

                        <div className="form_group">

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


                        <div className="form_group">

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

                    <div className="form_group">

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

                    <div className="form_group">

                        <label>Password</label>

                        <div className="password_wrapper">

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
                                className="password_toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff /> : <Eye />}
                            </button>

                        </div>

                    </div>


                    {/* Confirm Password */}

                    <div className="form_group">

                        <label>Confirm Password</label>

                        <div className="password_wrapper">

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
                                className="password_toggle"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            >
                                {showConfirmPassword ? <EyeOff /> : <Eye />}
                            </button>

                        </div>

                    </div>


                    {/* Terms */}

                    <div className="terms_checkbox">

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
                        className="register_button"
                    >
                        CREATE ACCOUNT
                    </button>


                    {/* Login Link */}

                    <div className="register_footer">

                        <p className="detail_box">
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