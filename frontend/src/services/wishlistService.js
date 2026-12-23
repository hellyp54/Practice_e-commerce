import api from "./api";

const notifyWishlistUpdate = () => {
    window.dispatchEvent(new Event("wishlistUpdated"));
};

const getWishlist = async () => {
    const response = await api.get("/wishlist");
    return response.data;
};

const addToWishlist = async (productId) => {
    const response = await api.post("/wishlist", { productId });
    notifyWishlistUpdate();
    return response.data;
};

const removeFromWishlist = async (productId) => {
    const response = await api.delete(`/wishlist/${productId}`);
    notifyWishlistUpdate();
    return response.data;
};

export default {
    getWishlist,
    addToWishlist,
    removeFromWishlist
};