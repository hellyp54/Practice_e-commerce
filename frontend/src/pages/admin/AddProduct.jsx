import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../services/api";

import "../../styles/admin/AddProduct.css";

const AddProduct = () => {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        gender: "men",
        category: "",
        subcategory: "",
        color: "",
        size: "",
        fit: "",
        stock: 0,
        isNew: false
    });

    const [image, setImage] = useState(null);

    // HANDLE INPUT
    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value
        });

    };

    // HANDLE IMAGE
    const handleImageChange = (e) => {

        setImage(e.target.files[0]);

    };

    // SUBMIT PRODUCT
    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setError("");

        try {

            const data = new FormData();

            data.append("name", formData.name);
            data.append("description", formData.description);
            data.append("price", formData.price);
            data.append("gender", formData.gender);
            data.append("category", formData.category.toLowerCase());
            data.append("subcategory", formData.subcategory.toLowerCase());
            data.append("color", formData.color);
            data.append(
                "size",
                JSON.stringify(
                    formData.size.split(",").map(size => size.trim()).filter(Boolean)
                )
            );
            data.append("fit", formData.fit);
            data.append("stock", formData.stock);
            data.append("isNew", formData.isNew);

            if (image) {
                data.append("image", image);
            }

            const token = localStorage.getItem("token");

            await api.post("/products", data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data"
                }
            });

            alert("Product added successfully!");

            navigate("/admin/products");

        } catch (error) {

            console.error("Add Product Error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to add product. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="add-product-page">

            <div className="add-product-heading">

                <p>INVENTORY</p>

                <h1>Add New Product</h1>

                <span>Add a new product to your fashion store.</span>

            </div>

            <form
                className="add-product-form"
                onSubmit={handleSubmit}
            >

                {/* PRODUCT NAME */}

                <div className="add-form-group full-width">

                    <label>Product Name *</label>

                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter product name"
                        required
                    />

                </div>


                {/* DESCRIPTION */}

                <div className="add-form-group full-width">

                    <label>Description</label>

                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Enter product description"
                        rows="4"
                    />

                </div>


                {/* PRICE */}

                <div className="add-form-group">

                    <label>Price ($) *</label>

                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        placeholder="Enter price"
                        min="0"
                        step="0.01"
                        required
                    />

                </div>


                {/* GENDER */}

                <div className="add-form-group">

                    <label>Gender *</label>

                    <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                    >
                        <option value="men">Men</option>
                        <option value="women">Women</option>
                    </select>

                </div>


                {/* CATEGORY */}

                <div className="add-form-group">

                    <label>Category *</label>

                    <input
                        type="text"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        placeholder="Example: clothing"
                        required
                    />

                </div>


                {/* SUBCATEGORY */}

                <div className="add-form-group">

                    <label>Subcategory *</label>

                    <input
                        type="text"
                        name="subcategory"
                        value={formData.subcategory}
                        onChange={handleChange}
                        placeholder="Example: shirts"
                        required
                    />

                </div>


                {/* COLOR */}

                <div className="add-form-group">

                    <label>Color</label>

                    <input
                        type="text"
                        name="color"
                        value={formData.color}
                        onChange={handleChange}
                        placeholder="Example: White"
                    />

                </div>


                {/* SIZE */}

                <div className="add-form-group">

                    <label>Sizes</label>

                    <input
                        type="text"
                        name="size"
                        value={formData.size}
                        onChange={handleChange}
                        placeholder="Example: S, M, L, XL"
                    />

                    <small>Separate sizes using commas.</small>

                </div>


                {/* FIT */}

                <div className="add-form-group">

                    <label>Fit</label>

                    <input
                        type="text"
                        name="fit"
                        value={formData.fit}
                        onChange={handleChange}
                        placeholder="Example: Regular Fit"
                    />

                </div>


                {/* STOCK */}

                <div className="add-form-group">

                    <label>Stock Quantity</label>

                    <input
                        type="number"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        min="0"
                    />

                </div>


                {/* IMAGE */}

                <div className="add-form-group full-width">

                    <label>Product Image</label>

                    <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleImageChange}
                    />

                    {image && (
                        <p className="selected-image">
                            Selected: {image.name}
                        </p>
                    )}

                </div>


                {/* NEW ARRIVAL */}

                <div className="add-form-group full-width">

                    <label className="new-arrival-label">

                        <input
                            type="checkbox"
                            name="isNew"
                            checked={formData.isNew}
                            onChange={handleChange}
                        />

                        Mark as New Arrival

                    </label>

                </div>


                {/* ERROR */}

                {error && (
                    <p className="add-product-error full-width">
                        {error}
                    </p>
                )}


                {/* BUTTONS */}

                <div className="add-product-actions full-width">

                    <button
                        type="button"
                        className="cancel-product-button"
                        onClick={() => navigate("/admin/products")}
                    >
                        CANCEL
                    </button>

                    <button
                        type="submit"
                        className="save-product-button"
                        disabled={loading}
                    >
                        {loading ? "SAVING..." : "ADD PRODUCT"}
                    </button>

                </div>

            </form>

        </div>

    );

};

export default AddProduct;