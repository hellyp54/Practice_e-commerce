import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import api from "../../services/api";
import "../../styles/admin/AdminLogin.css";

const AdminLogin = () => {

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

        setError("");
        setLoading(true);

        try {

            const response = await api.post("/users/login", formData);

            const data = response.data;

            const token = data.token || data.accessToken;
            const user = data.user;

            if (!token || !user) {
                throw new Error("Invalid login response from server.");
            }

            if (user.role !== "admin") {
                setError("Access denied. Admin account required.");
                return;
            }

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            navigate("/admin/dashboard");

        } catch (error) {

            setError(
                error.response?.data?.message ||
                error.message ||
                "Login failed. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="admin_login_page admin_login_wrapper">

            <div className="admin_login_container">

                <div className="admin_login_heading">

                    <p className="detail_box">ADMINISTRATION</p>

                    <h1 className="heading_box">Admin Sign In</h1>

                    <span>
                        Sign in to manage your fashion store.
                    </span>

                </div>

                <form onSubmit={handleSubmit}>

                    <div className="admin_form_group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter admin email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="admin_form_group">

                        <label>Password</label>

                        <div className="admin_password_wrapper">

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Enter password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff /> : <Eye />}
                            </button>

                        </div>

                    </div>

                    {error && (
                        <p className="admin_login_error detail_box">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="admin_login_button"
                        disabled={loading}
                    >
                        {loading ? "SIGNING IN..." : "SIGN IN"}
                    </button>

                </form>

            </div>

        </div>

    );

};

export default AdminLogin;