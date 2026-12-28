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
        return <p className="wishlist_loading detail_box">Loading wishlist...</p>;
    }

    if (error) {
        return <p className="wishlist_error detail_box">{error}</p>;
    }

    return (

        <div className="wishlist_page wishlist_wrapper">

            <div className="wishlist_heading">

                <Heart size={25} />

                <h1 className="heading_box">MY WISHLIST</h1>

                <p className="detail_box">
                    {wishlist.length} {wishlist.length === 1 ? "ITEM" : "ITEMS"}
                </p>

            </div>


            {wishlist.length === 0 ? (

                <div className="empty_wishlist">

                    <Heart size={45} />

                    <h2 className="heading_box">Your wishlist is empty</h2>

                    <p className="detail_box">
                        Save your favourite pieces and find them here.
                    </p>

                    <Link to="/men" className="wishlist_shop_button">
                        CONTINUE SHOPPING
                    </Link>

                </div>

            ) : (

                <div className="wishlist_grid">

                    {wishlist.map((item) => {

                        const product = item.Product;

                        if (!product) return null;

                        return (

                            <div className="wishlist_card" key={item.id}>

                                <Link
                                    to={`/product/${product.id}`}
                                    className="wishlist_product_link"
                                >

                                    <div className="wishlist_image">

                                        <img
                                            src={`http://localhost:5000${product.image}`}
                                            alt={product.name}
                                        />

                                    </div>

                                    <div className="wishlist_product_info">

                                        <h3 className="heading_box">{product.name}</h3>

                                        <p className="detail_box">
                                            ${Number(product.price).toLocaleString("en-IN")}
                                        </p>

                                    </div>

                                </Link>


                                <button
                                    className="wishlist_remove_button"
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