import React from "react";
import { Outlet } from "react-router-dom";

import AdminSidebar from "./AdminSidebar";

import "../../styles/admin/AdminLayout.css";

const AdminLayout = () => {

    return (

        <div className="admin_layout admin_wrapper">

            <AdminSidebar />

            <main className="admin_main_content">
                <Outlet />
            </main>

        </div>

    );

};

export default AdminLayout;