import api from "./api";

// GET CART
const getCart = async () => {
    const response = await api.get("/cart");
    return response.data;
};

// ADD TO CART
const addToCart = async (productId, quantity = 1, selectedSize = null) => {
    const response = await api.post("/cart", {
        productId,
        quantity,
        selectedSize
    });

    window.dispatchEvent(new Event("cartUpdated"));

    return response.data;
};

// UPDATE CART QUANTITY
const updateCartQuantity = async (cartId, quantity) => {
    const response = await api.put(`/cart/${cartId}`, {
        quantity
    });

    window.dispatchEvent(new Event("cartUpdated"));

    return response.data;
};

// REMOVE FROM CART
const removeFromCart = async (cartId) => {
    const response = await api.delete(`/cart/${cartId}`);

    window.dispatchEvent(new Event("cartUpdated"));

    return response.data;
};

export default {
    getCart,
    addToCart,
    updateCartQuantity,
    removeFromCart
};