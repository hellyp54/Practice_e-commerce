import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/MyOrders.css";

const MyOrders = () => {
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await api.get("/orders/my-orders");
                setOrders(response.data.orders || []);
            } catch (error) {
                console.error("My Orders Error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) {
        return <div className="myOrders_loading_box">Loading orders...</div>;
    }

    return (
        <div className="myOrders_page_wrapper">
            <h1 className="heading_box">MY ORDERS</h1>

            {orders.length === 0 ? (
                <div className="myOrders_empty_box">
                    <h2 className="heading_box">You haven't placed any orders yet.</h2>
                    <button onClick={() => navigate("/men")}>
                        START SHOPPING
                    </button>
                </div>
            ) : (
                <div className="myOrders_list_wrapper">
                    {orders.map((order) => (
                        <div className="myOrders_card_box" key={order.id}>

                            <div className="myOrders_header_box">
                                <div>
                                    <p className="detail_box">ORDER NUMBER</p>
                                    <h3 className="heading_box">#{order.id}</h3>
                                </div>

                                <div>
                                    <p className="detail_box">ORDER DATE</p>
                                    <h3 className="heading_box">
                                        {new Date(order.createdAt).toLocaleDateString("en-IN")}
                                    </h3>
                                </div>

                                <div>
                                    <p className="detail_box">ORDER STATUS</p>
                                    <h3 className={`myOrders_status_${order.orderStatus?.toLowerCase()}`}>
                                        {order.orderStatus}
                                    </h3>
                                </div>
                            </div>

                            <div className="myOrders_body_box">
                                <div>
                                    <p className="detail_box">PAYMENT METHOD</p>
                                    <strong>{order.paymentMethod}</strong>
                                </div>

                                <div>
                                    <p className="detail_box">TOTAL AMOUNT</p>
                                    <strong>
                                        ${Number(order.totalAmount).toLocaleString("en-IN")}
                                    </strong>
                                </div>

                                <div>
                                    <p className="detail_box">PRODUCTS</p>
                                    <strong>{order.OrderItems?.length || 0} Items</strong>
                                </div>

                                <button
                                    onClick={() => navigate(`/order-success/${order.id}`)}
                                >
                                    VIEW ORDER
                                </button>
                            </div>

                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyOrders;