import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Heart } from "lucide-react";

import api from "../services/api";
import wishlistService from "../services/wishlistService";
import "../styles/ProductDetails.css";
import cartService from "../services/cartService";

function ProductDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [selectedImage, setSelectedImage] = useState("");
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [addingToCart, setAddingToCart] = useState(false);
    const [selectedSize, setSelectedSize] = useState("");

    useEffect(() => {
        if (product) {
            localStorage.setItem(`quantity_${id}`, quantity);
        }
    }, [quantity, id, product]);

    useEffect(() => {

        const fetchProduct = async () => {

            try {

                setLoading(true);

                const response = await api.get(`/products/${id}`);
                const productData = response.data.product;

                setProduct(productData);

                const savedQuantity = localStorage.getItem(`quantity_${id}`);

                setQuantity(
                    savedQuantity
                        ? Math.min(Number(savedQuantity), productData.stock)
                        : 1
                );

                // Supports multiple images and the existing single image
                const images = productData.images?.length
                    ? productData.images
                    : [productData.image];

                setSelectedImage(images[0]);

                // Check wishlist
                const token = localStorage.getItem("token");

                if (token) {
                    const wishlistResponse = await wishlistService.getWishlist();

                    const wishlistItems = wishlistResponse.wishlist || [];

                    setIsWishlisted(
                        wishlistItems.some(
                            item => Number(item.productId) === Number(productData.id)
                        )
                    );
                }

            } catch (error) {

                console.error("Product Details Error:", error);
                setError("Unable to load product details.");

            } finally {

                setLoading(false);

            }

        };

        fetchProduct();

    }, [id]);


    const handleWishlist = async () => {

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login to add products to your wishlist.");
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

    const handleAddToCart = async () => {

        const token = localStorage.getItem("token");
        console.log("Selected Size:", selectedSize);
        console.log("Product Sizes:", product.size);

        if (!token) {
            alert("Please login to add products to your cart.");
            navigate("/login");
            return;
        }

        // Check size selection
        const availableSizes = Array.isArray(product.size)
            ? product.size
            : typeof product.size === "string"
                ? JSON.parse(product.size)
                : [];

        if (availableSizes.length > 0 && !selectedSize) {
            alert("Please select a size before adding to bag.");
            return;
        }

        try {

            setAddingToCart(true);

            await cartService.addToCart(
                product.id,
                quantity,
                selectedSize
            );

            alert("Product added to your shopping bag!");

        } catch (error) {
            console.error("Add to Cart Error:", error);
            console.log("Backend Error Response:", error.response?.data);

            alert(
                error.response?.data?.message ||
                "Unable to add product to cart."
            );
        } finally {

            setAddingToCart(false);

        }
    };

    if (loading) {
        return <p className="product_loading detail_box">Loading product...</p>;
    }

    if (error || !product) {
        return <p className="product_error detail_box">{error || "Product not found."}</p>;
    }


    const images = product.images?.length
        ? product.images
        : [product.image];


    return (

        <div className="product_details_page product_details_wrapper">

            {/* PRODUCT IMAGE GALLERY */}

            <div className="product_gallery">

                <div className="product_thumbnail_list">

                    {images.map((image, index) => (

                        <button
                            key={index}
                            className={`product_thumbnail ${
                                selectedImage === image ? "active" : ""
                            }`}
                            onClick={() => setSelectedImage(image)}
                        >

                            <img
                                src={`http://localhost:5000${image}`}
                                alt={`${product.name} ${index + 1}`}
                            />

                        </button>

                    ))}

                </div>


                <div className="product_details_image">

                    <img
                        src={`http://localhost:5000${selectedImage}`}
                        alt={product.name}
                    />

                </div>

            </div>


            {/* PRODUCT INFORMATION */}

            <div className="product_details_info">

                {/* <p className="product_details_category detail_box">
                    {product.gender} / {product.category} / {product.subcategory}
                </p> */}

                <h1 className="heading_box">{product.name}</h1>

                <h2 className="heading_box">
                    ${Number(product.price).toLocaleString("en-IN")}
                </h2>


                <button
                    className={`wishlist_button ${
                        isWishlisted ? "wishlisted" : ""
                    }`}
                    onClick={handleWishlist}
                >

                    <Heart
                        size={20}
                        fill={isWishlisted ? "currentColor" : "none"}
                    />

                    {isWishlisted ? "ADDED TO WISHLIST" : "ADD TO WISHLIST"}

                </button>


                <p className="product_details_description detail_box">
                    {product.description || "No description available."}
                </p>


                {product.color && (
                    <div className="product_details_option">
                        <strong>Color:</strong> {product.color}
                    </div>
                )}


                {product.fit && (
                    <div className="product_details_option">
                        <strong>Fit:</strong> {product.fit}
                    </div>
                )}


                {product.size && (

                    <div className="product_details_option">

                        <strong>Select Size:</strong>

                        <div className="product_size_list">

                            {(Array.isArray(product.size)
                                ? product.size
                                : JSON.parse(product.size)
                            ).map(size => (

                                <button
                                    type="button"
                                    key={size}
                                    className={selectedSize === size ? "selected" : ""}
                                    onClick={() => setSelectedSize(size)}
                                >
                                    {size}
                                </button>

                            ))}

                        </div>

                    </div>

                )}


                <p className="product_stock detail_box">
                    {product.stock > 0 ? "In Stock" : "Out of Stock"}
                </p>

                {product.stock > 0 && (
                    <div className="product_quantity">
                        <strong>Quantity:</strong>

                        <button
                            type="button"
                            onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                            disabled={quantity <= 1}
                        >
                            -
                        </button>

                        <span>{quantity}</span>

                        <button
                            type="button"
                            onClick={() => setQuantity(prev =>
                                Math.min(product.stock, prev + 1)
                            )}
                            disabled={quantity >= product.stock}
                        >
                            +
                        </button>
                    </div>
                )}


                <button
                    className="add_to_bag_button"
                    disabled={product.stock <= 0 || addingToCart}
                    onClick={handleAddToCart}
                >
                    {addingToCart
                        ? "ADDING..."
                        : product.stock <= 0
                            ? "OUT OF STOCK"
                            : "ADD TO BAG"
                    }
                </button>

            </div>

        </div>

    );

}

export default ProductDetails;