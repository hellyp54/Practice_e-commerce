import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";

import wishlistService from "../../services/wishlistService";
import "../../styles/ProductCard.css";

function ProductCard({ product }) {

    const navigate = useNavigate();

    const [isWishlisted, setIsWishlisted] = useState(false);

    // Check whether product already exists in wishlist
    useEffect(() => {

        const checkWishlist = async () => {

            const token = localStorage.getItem("token");

            if (!token) {
                setIsWishlisted(false);
                return;
            }

            try {

                const response = await wishlistService.getWishlist();

                const wishlistItems = response.wishlist || [];

                const exists = wishlistItems.some(
                    item => Number(item.productId) === Number(product.id)
                );

                setIsWishlisted(exists);

            } catch (error) {
                console.error("Wishlist Check Error:", error);
            }

        };

        checkWishlist();

    }, [product.id]);


    // Add or remove product from wishlist
    const handleWishlist = async (e) => {

        e.preventDefault();
        e.stopPropagation();

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login to manage your wishlist.");
            navigate("/login");
            return;
        }

        try {

            if (isWishlisted) {

                await wishlistService.removeFromWishlist(product.id);
                setIsWishlisted(false);

            } else {

                await wishlistService.addToWishlist(product.id);
                setIsWishlisted(true);

            }

        } catch (error) {

            console.error("Wishlist Error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to update wishlist."
            );

        }

    };


    return (

        <div className="shop-product-card">

            <Link
                to={`/product/${product.id}`}
                className="shop-product-link"
            >

                <div className="shop-product-image">

                    <img
                        src={`http://localhost:5000${product.image}`}
                        alt={product.name}
                    />

                    {product.isNew && (
                        <span className="product-badge">
                            NEW
                        </span>
                    )}

                </div>

                <div className="shop-product-info">

                    <h3>{product.name}</h3>

                    <p>
                        ${Number(product.price).toLocaleString("en-IN")}
                    </p>

                </div>

            </Link>


            <button
                className={`product-wishlist-btn ${
                    isWishlisted ? "active" : ""
                }`}
                onClick={handleWishlist}
                aria-label="Toggle wishlist"
            >

                <Heart
                    size={21}
                    fill={isWishlisted ? "currentColor" : "none"}
                />

            </button>

        </div>

    );

}

export default ProductCard;