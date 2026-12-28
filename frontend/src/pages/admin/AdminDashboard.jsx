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

        <div className="admin_dashboard dashboard_wrapper">

            <div className="admin_dashboard_heading">

                <p className="detail_box">OVERVIEW</p>

                <h1 className="heading_box">Dashboard</h1>

                <span>
                    Welcome to your fashion store administration panel.
                </span>

            </div>

            <div className="admin_dashboard_cards">

                <div className="admin_stat_card">

                    <h3 className="heading_box">Total Products</h3>

                    <p className="detail_box">
                        {loading ? "Loading..." : totalProducts}
                    </p>

                </div>

                <div className="admin_stat_card">

                    <h3 className="heading_box">Store Management</h3>

                    <p className="detail_box">Active</p>

                </div>

            </div>

        </div>

    );

};

export default AdminDashboard;