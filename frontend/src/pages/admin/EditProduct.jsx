import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import "../../styles/admin/EditProduct.css";

const EditProduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();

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
    const [currentImage, setCurrentImage] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // GET PRODUCT DETAILS
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await api.get(`/products/${id}`);

                const product = response.data.product;

                setFormData({
                    name: product.name || "",
                    description: product.description || "",
                    price: product.price || "",
                    gender: product.gender || "men",
                    category: product.category || "",
                    subcategory: product.subcategory || "",
                    color: product.color || "",
                    size: Array.isArray(product.size)
                        ? product.size.join(", ")
                        : "",
                    fit: product.fit || "",
                    stock: product.stock || 0,
                    isNew: Boolean(product.isNew)
                });

                setCurrentImage(product.image || "");
            } catch (err) {
                console.error("Fetch Product Error:", err);
                setError("Unable to load product details.");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    // HANDLE INPUT
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value
        });
    };

    // UPDATE PRODUCT
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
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

            const sizes = formData.size
                .split(",")
                .map(size => size.trim())
                .filter(Boolean);

            data.append("size", JSON.stringify(sizes));
            data.append("fit", formData.fit);
            data.append("stock", formData.stock);
            data.append("isNew", formData.isNew);

            if (image) {
                data.append("image", image);
            }

            const token = localStorage.getItem("token");

            await api.put(`/products/${id}`, data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data"
                }
            });

            alert("Product updated successfully!");

            navigate("/admin/products");

        } catch (err) {
            console.error("Update Product Error:", err);

            setError(
                err.response?.data?.message || "Failed to update product."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p>Loading product details...</p>;
    }

    return (
        <div className="edit-product-page">

            <div className="edit-product-heading">
                <p>PRODUCT MANAGEMENT</p>
                <h1>Edit Product</h1>
                <span>Update your product information.</span>
            </div>

            <form className="edit-product-form" onSubmit={handleSubmit}>

                <div className="edit-form-group full-width">
                    <label>Product Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="edit-form-group full-width">
                    <label>Description</label>
                    <textarea
                        name="description"
                        rows="4"
                        value={formData.description}
                        onChange={handleChange}
                    />
                </div>

                <div className="edit-form-group">
                    <label>Price</label>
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

                <div className="edit-form-group">
                    <label>Gender</label>
                    <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                    >
                        <option value="men">Men</option>
                        <option value="women">Women</option>
                    </select>
                </div>

                <div className="edit-form-group">
                    <label>Category</label>
                    <input
                        type="text"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        placeholder="e.g. clothing"
                        required
                    />
                </div>

                <div className="edit-form-group">
                    <label>Subcategory</label>
                    <input
                        type="text"
                        name="subcategory"
                        value={formData.subcategory}
                        onChange={handleChange}
                        placeholder="e.g. shirts"
                        required
                    />
                </div>

                <div className="edit-form-group">
                    <label>Color</label>
                    <input
                        type="text"
                        name="color"
                        value={formData.color}
                        onChange={handleChange}
                    />
                </div>

                <div className="edit-form-group">
                    <label>Available Sizes</label>
                    <input
                        type="text"
                        name="size"
                        value={formData.size}
                        onChange={handleChange}
                        placeholder="S, M, L, XL"
                    />
                </div>

                <div className="edit-form-group">
                    <label>Fit</label>
                    <input
                        type="text"
                        name="fit"
                        value={formData.fit}
                        onChange={handleChange}
                        placeholder="Regular Fit"
                    />
                </div>

                <div className="edit-form-group">
                    <label>Stock</label>
                    <input
                        type="number"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        min="0"
                    />
                </div>

                <div className="edit-form-group full-width">
                    <label>Current Product Image</label>

                    {currentImage && (
                        <img
                            src={`http://localhost:5000${currentImage}`}
                            alt="Current product"
                            className="edit-current-image"
                        />
                    )}

                    <label>Replace Image (Optional)</label>

                    <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => setImage(e.target.files[0])}
                    />

                    {image && (
                        <small>Selected: {image.name}</small>
                    )}
                </div>

                <div className="edit-form-group full-width">
                    <label className="edit-new-arrival-label">
                        <input
                            type="checkbox"
                            name="isNew"
                            checked={formData.isNew}
                            onChange={handleChange}
                        />
                        Mark as New Arrival
                    </label>
                </div>

                {error && (
                    <p className="edit-product-error full-width">
                        {error}
                    </p>
                )}

                <div className="edit-product-actions full-width">

                    <button
                        type="button"
                        className="cancel-edit-button"
                        onClick={() => navigate("/admin/products")}
                    >
                        CANCEL
                    </button>

                    <button
                        type="submit"
                        className="save-edit-button"
                        disabled={saving}
                    >
                        {saving ? "UPDATING..." : "UPDATE PRODUCT"}
                    </button>

                </div>

            </form>
        </div>
    );
};

export default EditProduct;