import React, { useEffect, useState } from "react";
import cartService from "../services/cartService";
import "../styles/Cart.css";

const Cart = () => {

    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);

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
        return <div className="cart-loading">Loading your shopping bag...</div>;
    }

    return (
        <div className="cart-page">

            <h1>SHOPPING BAG</h1>

            {cartItems.length === 0 ? (

                <div className="empty-cart">
                    <h2>Your shopping bag is empty</h2>
                    <p>Discover something you'll love.</p>
                    <a href="/men">CONTINUE SHOPPING</a>
                </div>

            ) : (

                <div className="cart-container">

                    <div className="cart-items">

                        {cartItems.map((item) => {

                            const product = item.Product;

                            if (!product) return null;

                            return (
                                <div className="cart-item" key={item.id}>

                                    <div className="cart-product-image">
                                        <img
                                            src={`http://localhost:5000${product.image}`}
                                            alt={product.name}
                                        />
                                    </div>

                                    <div className="cart-product-details">

                                        <h3>{product.name}</h3>

                                        <p className="cart-price">
                                            ${Number(product.price).toLocaleString("en-IN")}
                                        </p>

                                        {item.selectedSize && (
                                            <p>Size: {item.selectedSize}</p>
                                        )}

                                        <div className="cart-quantity">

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
                                            className="cart-remove"
                                            onClick={() => handleRemove(item.id)}
                                        >
                                            REMOVE
                                        </button>

                                    </div>

                                </div>
                            );
                        })}

                    </div>

                    <div className="cart-summary">

                        <h2>ORDER SUMMARY</h2>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${subtotal.toLocaleString("en-IN")}</span>
                        </div>

                        <div className="summary-row">
                            <span>Delivery</span>
                            <span>FREE</span>
                        </div>

                        <hr />

                        <div className="summary-row summary-total">
                            <span>Total</span>
                            <span>${subtotal.toLocaleString("en-IN")}</span>
                        </div>

                        <button className="checkout-button">
                            PROCEED TO CHECKOUT
                        </button>

                        <a href="/men" className="continue-shopping">
                            CONTINUE SHOPPING
                        </a>

                    </div>

                </div>

            )}

        </div>
    );
};

export default Cart;    