import React, { useEffect, useState } from "react";
import cartService from "../services/cartService";
import "../styles/Cart.css";
import { useNavigate } from "react-router-dom";

const Cart = () => {

    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // FETCH CART
    const fetchCart = async () => {
        try {
            setLoading(true);

            const response = await cartService.getCart();

            setCartItems(response.cart || []);

        } catch (error) {
            console.error("Cart Fetch Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    // UPDATE QUANTITY
    const handleQuantityChange = async (cartId, quantity) => {
        if (quantity < 1) return;

        try {
            await cartService.updateCartQuantity(cartId, quantity);
            fetchCart();
        } catch (error) {
            alert(error.response?.data?.message || "Unable to update quantity.");
        }
    };

    // REMOVE PRODUCT
    const handleRemove = async (cartId) => {
        try {
            await cartService.removeFromCart(cartId);
            fetchCart();
        } catch (error) {
            console.error("Remove Cart Error:", error);
        }
    };

    // TOTAL PRICE
    const subtotal = cartItems.reduce((total, item) => {
        return total + Number(item.Product?.price || 0) * item.quantity;
    }, 0);

    if (loading) {
        return <div className="cart_loading">Loading your shopping bag...</div>;
    }

    return (
        <div className="cart_page cart_wrapper">

            <h1 className="heading_box">SHOPPING BAG</h1>

            {cartItems.length === 0 ? (

                <div className="empty_cart">
                    <h2 className="heading_box">Your shopping bag is empty</h2>
                    <p className="detail_box">Discover something you'll love.</p>
                    <a href="/men">CONTINUE SHOPPING</a>
                </div>

            ) : (

                <div className="cart_container">

                    <div className="cart_items">

                        {cartItems.map((item) => {

                            const product = item.Product;

                            if (!product) return null;

                            return (
                                <div className="cart_item" key={item.id}>

                                    <div className="cart_product_image">
                                        <img
                                            src={`http://localhost:5000${product.image}`}
                                            alt={product.name}
                                        />
                                    </div>

                                    <div className="cart_product_details">

                                        <h3 className="heading_box">{product.name}</h3>

                                        <p className="cart_price detail_box">
                                            ${Number(product.price).toLocaleString("en-IN")}
                                        </p>

                                        {item.selectedSize && (
                                            <p className="detail_box">Size: {item.selectedSize}</p>
                                        )}

                                        <div className="cart_quantity">

                                            <button
                                                onClick={() =>
                                                    handleQuantityChange(
                                                        item.id,
                                                        item.quantity - 1
                                                    )
                                                }
                                                disabled={item.quantity <= 1}
                                            >
                                                −
                                            </button>

                                            <span>{item.quantity}</span>

                                            <button
                                                onClick={() =>
                                                    handleQuantityChange(
                                                        item.id,
                                                        item.quantity + 1
                                                    )
                                                }
                                            >
                                                +
                                            </button>

                                        </div>

                                        <button
                                            className="cart_remove"
                                            onClick={() => handleRemove(item.id)}
                                        >
                                            REMOVE
                                        </button>

                                    </div>

                                </div>
                            );
                        })}

                    </div>

                    <div className="cart_summary">

                        <h2 className="heading_box">ORDER SUMMARY</h2>

                        <div className="summary_row">
                            <span>Subtotal</span>
                            <span>${subtotal.toLocaleString("en-IN")}</span>
                        </div>

                        <div className="summary_row">
                            <span>Delivery</span>
                            <span>FREE</span>
                        </div>

                        <hr />

                        <div className="summary_row summary_total">
                            <span>Total</span>
                            <span>${subtotal.toLocaleString("en-IN")}</span>
                        </div>

                        <button
                            className="checkout_button"
                            onClick={() => navigate("/checkout")}
                        >
                            PROCEED TO CHECKOUT
                        </button>

                        <a href="/men" className="continue_shopping">
                            CONTINUE SHOPPING
                        </a>

                    </div>

                </div>

            )}

        </div>
    );
};

export default Cart;    