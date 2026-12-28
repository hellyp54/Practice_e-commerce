import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import cartService from "../services/cartService";
import api from "../services/api";
import "../styles/Checkout.css";

const Checkout = () => {

    const navigate = useNavigate();

    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [placingOrder, setPlacingOrder] = useState(false);

    const [formData, setFormData] = useState({
        shippingAddress: "",
        city: "",
        state: "",
        postalCode: "",
        phone: "",
        paymentMethod: "COD"
    });

    // FETCH CART
    useEffect(() => {
        const fetchCart = async () => {
            try {
                const response = await cartService.getCart();
                setCartItems(response.cart || []);
            } catch (error) {
                console.error("Checkout Cart Error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCart();
    }, []);

    // HANDLE INPUT
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // CALCULATE TOTAL
    const subtotal = cartItems.reduce((total, item) => {
        return total + Number(item.Product?.price || 0) * item.quantity;
    }, 0);

    // PLACE ORDER
    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        if (cartItems.length === 0) {
            alert("Your shopping bag is empty.");
            return;
        }

        try {
            setPlacingOrder(true);

            const response = await api.post("/orders", formData);

            const orderId = response.data.order.id;

            navigate(`/order-success/${orderId}`);

        } catch (error) {
            console.error("Place Order Error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to place your order. Please try again."
            );

        } finally {
            setPlacingOrder(false);
        }
    };

    if (loading) {
        return <div className="checkout_loading_box">Loading checkout...</div>;
    }

    if (cartItems.length === 0) {
        return (
            <div className="checkout_empty_box checkout_empty_box_wrapper">
                <h2 className="heading_box">Your shopping bag is empty</h2>
                <button onClick={() => navigate("/men")}>
                    CONTINUE SHOPPING
                </button>
            </div>
        );
    }

    return (
        <div className="checkout_page_wrapper">

            <h1 className="checkout_heading_box heading_box">
                CHECKOUT
            </h1>

            <div className="checkout_content_wrapper">

                {/* DELIVERY FORM */}

                <div className="checkout_form_box">

                    <h2 className="heading_box">DELIVERY INFORMATION</h2>

                    <form onSubmit={handlePlaceOrder}>

                        <div className="checkout_input_group_box">
                            <label>Street Address</label>
                            <textarea
                                name="shippingAddress"
                                value={formData.shippingAddress}
                                onChange={handleChange}
                                placeholder="Enter your street address"
                                required
                            />
                        </div>

                        <div className="checkout_input_row_box">

                            <div className="checkout_input_group_box">
                                <label>City</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    placeholder="City"
                                    required
                                />
                            </div>

                            <div className="checkout_input_group_box">
                                <label>State</label>
                                <input
                                    type="text"
                                    name="state"
                                    value={formData.state}
                                    onChange={handleChange}
                                    placeholder="State"
                                    required
                                />
                            </div>

                        </div>

                        <div className="checkout_input_row_box">

                            <div className="checkout_input_group_box">
                                <label>PIN Code</label>
                                <input
                                    type="text"
                                    name="postalCode"
                                    value={formData.postalCode}
                                    onChange={handleChange}
                                    placeholder="PIN Code"
                                    pattern="[0-9]{6}"
                                    maxLength="6"
                                    required
                                />
                            </div>

                            <div className="checkout_input_group_box">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Phone Number"
                                    pattern="[0-9]{10}"
                                    maxLength="10"
                                    required
                                />
                            </div>

                        </div>

                        {/* PAYMENT METHOD */}

                        <div className="checkout_payment_box">

                            <h2 className="heading_box">PAYMENT METHOD</h2>

                            <label>
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="COD"
                                    checked={formData.paymentMethod === "COD"}
                                    onChange={handleChange}
                                />
                                Cash on Delivery
                            </label>

                        </div>

                        <button
                            type="submit"
                            className="checkout_place_order_button"
                            disabled={placingOrder}
                        >
                            {placingOrder ? "PLACING ORDER..." : "PLACE ORDER"}
                        </button>

                    </form>

                </div>

                {/* ORDER SUMMARY */}

                <div className="checkout_summary_box">

                    <h2 className="heading_box">ORDER SUMMARY</h2>

                    {cartItems.map((item) => {

                        const product = item.Product;

                        if (!product) return null;

                        return (
                            <div className="checkout_product_box" key={item.id}>

                                <img
                                    src={`http://localhost:5000${product.image}`}
                                    alt={product.name}
                                />

                                <div>
                                    <h3 className="heading_box">{product.name}</h3>

                                    {item.selectedSize && (
                                        <p className="detail_box">Size: {item.selectedSize}</p>
                                    )}

                                    <p className="detail_box">Quantity: {item.quantity}</p>

                                    <strong>
                                        ${(
                                            Number(product.price) * item.quantity
                                        ).toLocaleString("en-IN")}
                                    </strong>
                                </div>

                            </div>
                        );
                    })}

                    <div className="checkout_total_row_box">
                        <span>Subtotal</span>
                        <span>${subtotal.toLocaleString("en-IN")}</span>
                    </div>

                    <div className="checkout_total_row_box">
                        <span>Delivery</span>
                        <span>FREE</span>
                    </div>

                    <hr />

                    <div className="checkout_grand_total_box">
                        <span>Total</span>
                        <span>${subtotal.toLocaleString("en-IN")}</span>
                    </div>

                </div>

            </div>

        </div>
    );
};

export default Checkout;