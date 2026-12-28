import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/OrderSuccess.css";

const OrderSuccess = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const response = await api.get(`/orders/${id}`);
                setOrder(response.data.order);
            } catch (error) {
                console.error("Order Fetch Error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [id]);

    if (loading) {
        return <div className="orderSuccess_loading_box">Loading order...</div>;
    }

    if (!order) {
        return (
            <div className="orderSuccess_error_box orderSuccess_error_box_wrapper">
                <h2 className="heading_box">Order not found</h2>
                <button onClick={() => navigate("/")}>GO TO HOME</button>
            </div>
        );
    }

    return (
        <div className="orderSuccess_page_wrapper">

            <div className="orderSuccess_icon_box">✓</div>

            <h1 className="heading_box">THANK YOU FOR YOUR ORDER!</h1>
            <p className="orderSuccess_message detail_box">
                Your order has been placed successfully.
            </p>

            <div className="orderSuccess_details_wrapper">

                <div className="orderSuccess_order_info_box">
                    <p className="detail_box">ORDER NUMBER</p>
                    <h3 className="heading_box">#{order.id}</h3>
                </div>

                <div className="orderSuccess_order_info_box">
                    <p className="detail_box">ORDER STATUS</p>
                    <h3 className="heading_box">{order.orderStatus}</h3>
                </div>

                <div className="orderSuccess_order_info_box">
                    <p className="detail_box">PAYMENT METHOD</p>
                    <h3 className="heading_box">{order.paymentMethod}</h3>
                </div>

            </div>

            <div className="orderSuccess_content_wrapper">

                <div className="orderSuccess_products_box">
                    <h2 className="heading_box">ORDERED PRODUCTS</h2>

                    {order.OrderItems?.map((item) => (
                        <div className="orderSuccess_product_box" key={item.id}>

                            <img
                                src={`http://localhost:5000${item.productImage}`}
                                alt={item.productName}
                            />

                            <div>
                                <h3 className="heading_box">{item.productName}</h3>

                                {item.selectedSize && (
                                    <p className="detail_box">Size: {item.selectedSize}</p>
                                )}

                                <p className="detail_box">Quantity: {item.quantity}</p>

                                <strong>
                                    ₹{Number(item.price).toLocaleString("en-IN")}
                                </strong>
                            </div>

                        </div>
                    ))}
                </div>

                <div className="orderSuccess_address_box">
                    <h2 className="heading_box">DELIVERY ADDRESS</h2>

                    <p className="detail_box">{order.shippingAddress}</p>
                    <p className="detail_box">{order.city}, {order.state}</p>
                    <p className="detail_box">{order.postalCode}</p>
                    <p className="detail_box">Phone: {order.phone}</p>

                    <hr />

                    <div className="orderSuccess_total_box">
                        <span>Total Amount</span>
                        <strong>
                            ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                        </strong>
                    </div>
                </div>

            </div>

            <button
                className="orderSuccess_continue_button"
                onClick={() => navigate("/")}
            >
                CONTINUE SHOPPING
            </button>

        </div>
    );
};

export default OrderSuccess;