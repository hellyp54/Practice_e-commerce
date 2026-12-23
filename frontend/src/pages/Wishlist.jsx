import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Trash2 } from "lucide-react";

import wishlistService from "../services/wishlistService";
import "../styles/Wishlist.css";

function Wishlist() {

    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch wishlist products
    const fetchWishlist = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await wishlistService.getWishlist();

            setWishlist(response.wishlist || []);

        } catch (error) {
            console.error("Wishlist Error:", error);
            setError("Unable to load your wishlist.");

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWishlist();
    }, []);

    // Remove product from wishlist
    const handleRemove = async (productId) => {
        try {
            await wishlistService.removeFromWishlist(productId);

            setWishlist((previousWishlist) =>
                previousWishlist.filter(
                    item => Number(item.productId) !== Number(productId)
                )
            );

        } catch (error) {
            console.error("Remove Wishlist Error:", error);
            alert("Unable to remove product from wishlist.");
        }
    };

    if (loading) {
        return <p className="wishlist-loading">Loading wishlist...</p>;
    }

    if (error) {
        return <p className="wishlist-error">{error}</p>;
    }

    return (

        <div className="wishlist-page">

            <div className="wishlist-heading">

                <Heart size={25} />

                <h1>MY WISHLIST</h1>

                <p>
                    {wishlist.length} {wishlist.length === 1 ? "ITEM" : "ITEMS"}
                </p>

            </div>


            {wishlist.length === 0 ? (

                <div className="empty-wishlist">

                    <Heart size={45} />

                    <h2>Your wishlist is empty</h2>

                    <p>
                        Save your favourite pieces and find them here.
                    </p>

                    <Link to="/men" className="wishlist-shop-button">
                        CONTINUE SHOPPING
                    </Link>

                </div>

            ) : (

                <div className="wishlist-grid">

                    {wishlist.map((item) => {

                        const product = item.Product;

                        if (!product) return null;

                        return (

                            <div className="wishlist-card" key={item.id}>

                                <Link
                                    to={`/product/${product.id}`}
                                    className="wishlist-product-link"
                                >

                                    <div className="wishlist-image">

                                        <img
                                            src={`http://localhost:5000${product.image}`}
                                            alt={product.name}
                                        />

                                    </div>

                                    <div className="wishlist-product-info">

                                        <h3>{product.name}</h3>

                                        <p>
                                            ${Number(product.price).toLocaleString("en-IN")}
                                        </p>

                                    </div>

                                </Link>


                                <button
                                    className="wishlist-remove-button"
                                    onClick={() => handleRemove(product.id)}
                                    aria-label="Remove from wishlist"
                                >
                                    <Trash2 size={18} />
                                    REMOVE
                                </button>

                            </div>

                        );

                    })}

                </div>

            )}

        </div>

    );

}

export default Wishlist;