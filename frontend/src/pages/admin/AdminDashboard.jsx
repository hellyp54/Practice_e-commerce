import React, { useEffect, useState } from "react";

import api from "../../services/api";

import "../../styles/admin/AdminDashboard.css";

const AdminDashboard = () => {

    const [totalProducts, setTotalProducts] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchDashboardData = async () => {

            try {

                const response = await api.get("/products");

                const products = response.data.products || [];

                setTotalProducts(products.length);

            } catch (error) {

                console.error("Dashboard Error:", error);

            } finally {

                setLoading(false);

            }

        };

        fetchDashboardData();

    }, []);

    return (

        <div className="admin-dashboard">

            <div className="admin-dashboard-heading">

                <p>OVERVIEW</p>

                <h1>Dashboard</h1>

                <span>
                    Welcome to your fashion store administration panel.
                </span>

            </div>

            <div className="admin-dashboard-cards">

                <div className="admin-stat-card">

                    <h3>Total Products</h3>

                    <p>
                        {loading ? "Loading..." : totalProducts}
                    </p>

                </div>

                <div className="admin-stat-card">

                    <h3>Store Management</h3>

                    <p>Active</p>

                </div>

            </div>

        </div>

    );

};

export default AdminDashboard;