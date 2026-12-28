import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Trash2 } from "lucide-react";

import api from "../../services/api";
import "../../styles/admin/EditProduct.css";

const CLOTHING_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
const SHOE_SIZES = ["39", "40", "41", "42", "43", "44"];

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
        size: [],
        fit: "",
        stock: 0,
        isNew: false
    });

    const [currentImages, setCurrentImages] = useState([]);
    const [newImages, setNewImages] = useState([]);

    const [draggedCurrentIndex, setDraggedCurrentIndex] = useState(null);
    const [draggedNewIndex, setDraggedNewIndex] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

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

    // GET PRODUCT DETAILS
    useEffect(() => {

        const fetchProduct = async () => {

            try {

                const response = await api.get(`/products/${id}`);

                const product = response.data.product;

                let productSizes = [];

                if (Array.isArray(product.size)) {
                    productSizes = product.size;
                } else if (typeof product.size === "string") {
                    try {
                        productSizes = JSON.parse(product.size);
                    } catch {
                        productSizes = [];
                    }
                }

                setFormData({
                    name: product.name || "",
                    description: product.description || "",
                    price: product.price || "",
                    gender: product.gender || "men",
                    category: product.category || "",
                    subcategory: product.subcategory || "",
                    color: product.color || "",
                    size: productSizes,
                    fit: product.fit || "",
                    stock: product.stock || 0,
                    isNew: Boolean(product.isNew)
                });

                // SUPPORT OLD AND NEW PRODUCTS

                const images = product.images?.length
                    ? product.images
                    : product.image
                        ? [product.image]
                        : [];

                setCurrentImages(images);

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

        if (selectedImages.some(image => !allowedTypes.includes(image.type))) {

            alert("Only JPG, PNG and WEBP images are allowed.");

            e.target.value = "";

            return;

        }

        if (selectedImages.some(image => image.size > 5 * 1024 * 1024)) {

            alert("Each image must be smaller than 5MB.");

            e.target.value = "";

            return;

        }

        setNewImages(selectedImages);

    };

    // DELETE EXISTING IMAGE
    const removeCurrentImage = (index) => {

        setCurrentImages(prevImages =>
            prevImages.filter((_, i) => i !== index)
        );

    };

    // DELETE NEW IMAGE
    const removeNewImage = (index) => {

        setNewImages(prevImages =>
            prevImages.filter((_, i) => i !== index)
        );

    };

    // DRAG EXISTING IMAGE
    const handleCurrentDragStart = (index) => {
        setDraggedCurrentIndex(index);
    };

    // DROP EXISTING IMAGE
    const handleCurrentDrop = (index) => {

        if (
            draggedCurrentIndex === null ||
            draggedCurrentIndex === index
        ) {
            return;
        }

        setCurrentImages(prevImages => {

            const updatedImages = [...prevImages];

            const [draggedImage] = updatedImages.splice(
                draggedCurrentIndex,
                1
            );

            updatedImages.splice(index, 0, draggedImage);

            return updatedImages;

        });

        setDraggedCurrentIndex(null);

    };

    // DRAG NEW IMAGE
    const handleNewDragStart = (index) => {
        setDraggedNewIndex(index);
    };

    // DROP NEW IMAGE
    const handleNewDrop = (index) => {

        if (
            draggedNewIndex === null ||
            draggedNewIndex === index
        ) {
            return;
        }

        setNewImages(prevImages => {

            const updatedImages = [...prevImages];

            const [draggedImage] = updatedImages.splice(
                draggedNewIndex,
                1
            );

            updatedImages.splice(index, 0, draggedImage);

            return updatedImages;

        });

        setDraggedNewIndex(null);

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

            data.append("size", JSON.stringify(formData.size));

            data.append("fit", formData.fit);
            data.append("stock", formData.stock);
            data.append("isNew", formData.isNew);

            // SAVE EXISTING IMAGES IN CURRENT ORDER

            data.append(
                "existingImages",
                JSON.stringify(currentImages)
            );

            // APPEND NEW IMAGES

            newImages.forEach(image => {
                data.append("images", image);
            });

            const token = localStorage.getItem("token");

            await api.put(`/products/${id}`, data, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Product updated successfully!");

            navigate("/admin/products");

        } catch (err) {

            console.error("Update Product Error:", err);

            setError(
                err.response?.data?.message ||
                "Failed to update product."
            );

        } finally {

            setSaving(false);

        }

    };

    if (loading) {
        return <p className="detail_box">Loading product details...</p>;
    }

    return (

        <div className="edit_product_page edit_product_wrapper">

            <div className="edit_product_heading">

                <p className="detail_box">PRODUCT MANAGEMENT</p>

                <h1 className="heading_box">Edit Product</h1>

                <span>Update your product information.</span>

            </div>

            <form
                className="edit_product_form"
                onSubmit={handleSubmit}
            >

                {/* PRODUCT NAME */}

                <div className="edit_form_group full_width">

                    <label>Product Name</label>

                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                </div>

                {/* DESCRIPTION */}

                <div className="edit_form_group full_width">

                    <label>Description</label>

                    <textarea
                        name="description"
                        rows="4"
                        value={formData.description}
                        onChange={handleChange}
                    />

                </div>

                {/* PRICE */}

                <div className="edit_form_group">

                    <label>Price</label>

                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        min="0"
                        step="0.01"
                        required
                    />

                </div>

                {/* GENDER */}

                <div className="edit_form_group">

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

                {/* CATEGORY */}

                <div className="edit_form_group">

                    <label>Category</label>

                    <input
                        type="text"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    />

                </div>

                {/* SUBCATEGORY */}

                <div className="edit_form_group">

                    <label>Subcategory</label>

                    <input
                        type="text"
                        name="subcategory"
                        value={formData.subcategory}
                        onChange={handleChange}
                        required
                    />

                </div>

                {/* COLOR */}

                <div className="edit_form_group">

                    <label>Color</label>

                    <input
                        type="text"
                        name="color"
                        value={formData.color}
                        onChange={handleChange}
                    />

                </div>

                {/* SIZE */}

                {getAvailableSizes().length > 0 && (

                    <div className="edit_form_group full_width">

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

                <div className="edit_form_group">

                    <label>Fit</label>

                    <input
                        type="text"
                        name="fit"
                        value={formData.fit}
                        onChange={handleChange}
                    />

                </div>

                {/* STOCK */}

                <div className="edit_form_group">

                    <label>Stock</label>

                    <input
                        type="number"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        min="0"
                    />

                </div>

                {/* EXISTING IMAGES */}

                <div className="edit_form_group full_width">

                    <label>Existing Product Images</label>

                    <small>
                        Drag images to rearrange them.
                        Use the trash icon to delete.
                    </small>

                    <div className="admin_image_grid">

                        {currentImages.map((image, index) => (

                            <div
                                className="admin_image_item"
                                key={`${image}-${index}`}
                                draggable
                                onDragStart={() => handleCurrentDragStart(index)}
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={() => handleCurrentDrop(index)}
                            >

                                <img
                                    src={`http://localhost:5000${image}`}
                                    alt={`Product ${index + 1}`}
                                />

                                <span className="admin_image_number">
                                    {index + 1}
                                </span>

                                <button
                                    type="button"
                                    className="delete_image_button"
                                    onClick={() => removeCurrentImage(index)}
                                    title="Delete image"
                                >
                                    <Trash2 size={17} />
                                </button>

                            </div>

                        ))}

                    </div>

                </div>

                {/* NEW IMAGES */}

                <div className="edit_form_group full_width">

                    <label>Replace Product Images (Optional)</label>

                    <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple
                        onChange={handleImageChange}
                    />

                    <small>
                        Select multiple images to replace the existing gallery.
                    </small>

                    {newImages.length > 0 && (

                        <div className="admin_image_grid">

                            {newImages.map((image, index) => (

                                <div
                                    className="admin_image_item"
                                    key={`${image.name}-${index}`}
                                    draggable
                                    onDragStart={() => handleNewDragStart(index)}
                                    onDragOver={(e) => e.preventDefault()}
                                    onDrop={() => handleNewDrop(index)}
                                >

                                    <img
                                        src={URL.createObjectURL(image)}
                                        alt={`New product ${index + 1}`}
                                    />

                                    <span className="admin_image_number">
                                        {index + 1}
                                    </span>

                                    <button
                                        type="button"
                                        className="delete_image_button"
                                        onClick={() => removeNewImage(index)}
                                        title="Delete image"
                                    >
                                        <Trash2 size={17} />
                                    </button>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

                {/* NEW ARRIVAL */}

                <div className="edit_form_group full_width">

                    <label className="edit_new_arrival_label">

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
                    <p className="edit_product_error full_width detail_box">
                        {error}
                    </p>
                )}

                {/* BUTTONS */}

                <div className="edit_product_actions full_width">

                    <button
                        type="button"
                        className="cancel_edit_button"
                        onClick={() => navigate("/admin/products")}
                    >
                        CANCEL
                    </button>

                    <button
                        type="submit"
                        className="save_edit_button"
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