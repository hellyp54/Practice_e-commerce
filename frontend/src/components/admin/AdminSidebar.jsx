import React from "react";
import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    Package,
    PlusCircle,
    Tags,
    LogOut
} from "lucide-react";

import "../../styles/admin/AdminSidebar.css";

const AdminSidebar = () => {

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        window.location.replace("/admin/login");

    };

    return (

        <aside className="admin-sidebar">

            <div className="admin-sidebar-logo">
                <h2>FASHION STORE</h2>
                <span>ADMIN PANEL</span>
            </div>

            <nav className="admin-sidebar-menu">

                <NavLink to="/admin/dashboard">
                    <LayoutDashboard size={19} />
                    Dashboard
                </NavLink>

                <NavLink to="/admin/products">
                    <Package size={19} />
                    Manage Products
                </NavLink>

                <NavLink to="/admin/products/add">
                    <PlusCircle size={19} />
                    Add Product
                </NavLink>

                <NavLink to="/admin/categories">
                    <Tags size={19} />
                    Manage Categories
                </NavLink>

            </nav>

            <button
                className="admin-logout-button"
                onClick={handleLogout}
            >
                <LogOut size={19} />
                Logout
            </button>

        </aside>

    );

};

export default AdminSidebar;