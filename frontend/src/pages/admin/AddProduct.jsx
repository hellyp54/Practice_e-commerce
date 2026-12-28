import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react";

import api from "../../services/api";
import "../../styles/admin/AddProduct.css";

const CLOTHING_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
const SHOE_SIZES = ["39", "40", "41", "42", "43", "44"];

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
        size: [],
        fit: "",
        stock: 0,
        isNew: false
    });

    const [images, setImages] = useState([]);
    const [draggedIndex, setDraggedIndex] = useState(null);

    // GET AVAILABLE SIZES
    const getAvailableSizes = () => {

        const category = formData.category.trim().toLowerCase();

        if (category === "clothing") {
            return CLOTHING_SIZES;
        }

        if (category === "shoes") {
            return SHOE_SIZES;
        }

        return [];
    };

    // HANDLE INPUT
    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
            ...(name === "category" ? { size: [] } : {})
        }));

    };

    // HANDLE SIZE SELECTION
    const handleSizeChange = (size) => {

        setFormData(prev => ({
            ...prev,
            size: prev.size.includes(size)
                ? prev.size.filter(item => item !== size)
                : [...prev.size, size]
        }));

    };

    // HANDLE MULTIPLE IMAGES
    const handleImageChange = (e) => {

        const selectedImages = Array.from(e.target.files);

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        const invalidImage = selectedImages.find(
            image => !allowedTypes.includes(image.type)
        );

        if (invalidImage) {
            alert("Only JPG, PNG and WEBP images are allowed.");
            e.target.value = "";
            return;
        }

        const oversizedImage = selectedImages.find(
            image => image.size > 5 * 1024 * 1024
        );

        if (oversizedImage) {
            alert("Each image must be smaller than 5MB.");
            e.target.value = "";
            return;
        }

        setImages(selectedImages);

    };

    // DELETE SELECTED IMAGE
    const removeImage = (index) => {

        setImages(prevImages =>
            prevImages.filter((_, i) => i !== index)
        );

    };

    // DRAG START
    const handleDragStart = (index) => {
        setDraggedIndex(index);
    };

    // ALLOW DROP
    const handleDragOver = (e) => {
        e.preventDefault();
    };

    // DROP AND REORDER
    const handleDrop = (index) => {

        if (draggedIndex === null || draggedIndex === index) {
            return;
        }

        setImages(prevImages => {

            const updatedImages = [...prevImages];

            const [draggedImage] = updatedImages.splice(draggedIndex, 1);

            updatedImages.splice(index, 0, draggedImage);

            return updatedImages;

        });

        setDraggedIndex(null);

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

            data.append("size", JSON.stringify(formData.size));

            data.append("fit", formData.fit);
            data.append("stock", formData.stock);
            data.append("isNew", formData.isNew);

            images.forEach(image => {
                data.append("images", image);
            });

            const token = localStorage.getItem("token");

            await api.post("/products", data, {
                headers: {
                    Authorization: `Bearer ${token}`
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

        <div className="add_product_page add_product_wrapper">

            <div className="add_product_heading">

                <p className="detail_box">INVENTORY</p>

                <h1 className="heading_box">Add New Product</h1>

                <span>Add a new product to your fashion store.</span>

            </div>

            <form
                className="add_product_form"
                onSubmit={handleSubmit}
            >

                {/* PRODUCT NAME */}

                <div className="add_form_group full_width">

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

                <div className="add_form_group full_width">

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

                <div className="add_form_group">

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

                <div className="add_form_group">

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

                <div className="add_form_group">

                    <label>Category *</label>

                    <input
                        type="text"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        placeholder="Example: clothing or shoes"
                        required
                    />

                </div>

                {/* SUBCATEGORY */}

                <div className="add_form_group">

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

                <div className="add_form_group">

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

                {getAvailableSizes().length > 0 && (

                    <div className="add_form_group full_width">

                        <label>Available Sizes</label>

                        <div className="admin_size_options">

                            {getAvailableSizes().map(size => (

                                <button
                                    type="button"
                                    key={size}
                                    className={`admin_size_button ${
                                        formData.size.includes(size)
                                            ? "selected"
                                            : ""
                                    }`}
                                    onClick={() => handleSizeChange(size)}
                                >
                                    {size}
                                </button>

                            ))}

                        </div>

                        <small>
                            Select all sizes available for this product.
                        </small>

                    </div>

                )}

                {/* FIT */}

                <div className="add_form_group">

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

                <div className="add_form_group">

                    <label>Stock Quantity</label>

                    <input
                        type="number"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        min="0"
                    />

                </div>

                {/* PRODUCT IMAGES */}

                <div className="add_form_group full_width">

                    <label>Product Images</label>

                    <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple
                        onChange={handleImageChange}
                    />

                    <small>
                        Drag images to change their order.
                        Click the trash icon to remove an image.
                    </small>

                    <div className="admin_image_grid">

                        {images.map((image, index) => (

                            <div
                                className="admin_image_item"
                                key={`${image.name}-${index}`}
                                draggable
                                onDragStart={() => handleDragStart(index)}
                                onDragOver={handleDragOver}
                                onDrop={() => handleDrop(index)}
                            >

                                <img
                                    src={URL.createObjectURL(image)}
                                    alt={`Product ${index + 1}`}
                                />

                                <span className="admin_image_number">
                                    {index + 1}
                                </span>

                                <button
                                    type="button"
                                    className="delete_image_button"
                                    onClick={() => removeImage(index)}
                                    title="Delete image"
                                >
                                    <Trash2 size={17} />
                                </button>

                            </div>

                        ))}

                    </div>

                </div>

                {/* NEW ARRIVAL */}

                <div className="add_form_group full_width">

                    <label className="new_arrival_label">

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
                    <p className="add_product_error full_width detail_box">
                        {error}
                    </p>
                )}

                {/* BUTTONS */}

                <div className="add_product_actions full_width">

                    <button
                        type="button"
                        className="cancel_product_button"
                        onClick={() => navigate("/admin/products")}
                    >
                        CANCEL
                    </button>

                    <button
                        type="submit"
                        className="save_product_button"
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