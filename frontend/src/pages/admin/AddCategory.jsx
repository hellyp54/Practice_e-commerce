import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import "../../styles/admin/AddCategory.css";

const AddCategory = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        slug: "",
        gender: "men"
    });

    const [subcategories, setSubcategories] = useState([
        { name: "", slug: "" }
    ]);

    const [image, setImage] = useState(null);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    // GENERATE SLUG
    const generateSlug = (value) => {
        return value
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");
    };

    // HANDLE CATEGORY INPUT
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
            ...(name === "name" && {
                slug: generateSlug(value)
            })
        }));
    };

    // ADD SUBCATEGORY
    const addSubcategory = () => {
        setSubcategories((prev) => [
            ...prev,
            { name: "", slug: "" }
        ]);
    };

    // REMOVE SUBCATEGORY
    const removeSubcategory = (index) => {
        setSubcategories((prev) =>
            prev.filter((_, i) => i !== index)
        );
    };

    // HANDLE SUBCATEGORY INPUT
    const handleSubcategoryChange = (index, field, value) => {
        setSubcategories((prev) =>
            prev.map((sub, i) => {
                if (i !== index) return sub;

                return {
                    ...sub,
                    [field]: value,
                    ...(field === "name" && {
                        slug: generateSlug(value)
                    })
                };
            })
        );
    };

    // HANDLE IMAGE
    const handleImageChange = (e) => {
        const selectedFile = e.target.files[0];

        if (!selectedFile) {
            setImage(null);
            return;
        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
            "image/avif"
        ];

        if (!allowedTypes.includes(selectedFile.type)) {
            setError("Only JPG, PNG, WEBP and AVIF images are allowed.");
            e.target.value = "";
            setImage(null);
            return;
        }

        if (selectedFile.size > 5 * 1024 * 1024) {
            setError("Image size must be less than 5MB.");
            e.target.value = "";
            setImage(null);
            return;
        }

        setError("");
        setImage(selectedFile);
    };

    // SUBMIT CATEGORY
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setError("");

        try {
            if (!formData.name.trim() || !formData.slug.trim()) {
                throw new Error("Category name and slug are required.");
            }

            const validSubcategories = subcategories
                .filter(
                    (sub) => sub.name.trim() && sub.slug.trim()
                )
                .map((sub) => ({
                    name: sub.name.trim(),
                    slug: sub.slug.trim().toLowerCase()
                }));

            // CREATE FORMDATA
            const data = new FormData();

            data.append("name", formData.name.trim());
            data.append("slug", formData.slug.trim().toLowerCase());
            data.append("gender", formData.gender);

            data.append(
                "subcategories",
                JSON.stringify(validSubcategories)
            );

            // APPEND IMAGE
            if (image instanceof File) {
                data.append("image", image);
            } else {
                console.log("No valid image file selected:", image);
            }

            // DEBUG FORMDATA
            console.log("========== CATEGORY DATA ==========");

            for (const [key, value] of data.entries()) {
                console.log(
                    key,
                    value instanceof File
                        ? {
                            name: value.name,
                            type: value.type,
                            size: value.size
                        }
                        : value
                );
            }

            console.log("===================================");

            // API REQUEST
            const token = localStorage.getItem("token");

            const response = await api.post("/categories", data, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            console.log("Category API Response:", response.data);

            alert("Category added successfully!");

            navigate("/admin/categories");

        } catch (err) {
            console.error("Add Category Error:", err);

            setError(
                err.response?.data?.message ||
                err.message ||
                "Failed to add category."
            );

        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="add_category_page add_category_wrapper">

            <div className="add_category_heading">
                <p className="detail_box">CATEGORY MANAGEMENT</p>
                <h1 className="heading_box">Add Category</h1>
                <span>
                    Create a new store category and its subcategories.
                </span>
            </div>

            <form
                className="add_category_form"
                onSubmit={handleSubmit}
            >

                {/* CATEGORY NAME */}
                <div className="category_form_group">
                    <label>Category Name</label>

                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Clothing"
                        required
                    />
                </div>

                {/* CATEGORY SLUG */}
                <div className="category_form_group">
                    <label>Category Slug</label>

                    <input
                        type="text"
                        name="slug"
                        value={formData.slug}
                        onChange={handleChange}
                        placeholder="e.g. clothing"
                        required
                    />
                </div>

                {/* GENDER */}
                <div className="category_form_group">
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

                {/* CATEGORY IMAGE */}
                <div className="category_form_group">
                    <label>Category Image</label>

                    <input
                        type="file"
                        name="image"
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        onChange={(e) => {
                            setImage(e.target.files[0]);
                            handleImageChange(e);
                        }}
                    />

                    {image && (
                        <small>
                            Selected: {image.name}
                        </small>
                    )}
                </div>

                {/* SUBCATEGORIES */}
                <div className="subcategory_section">

                    <div className="subcategory_heading">
                        <h3 className="heading_box">Subcategories</h3>

                        <button
                            type="button"
                            onClick={addSubcategory}
                        >
                            + ADD SUBCATEGORY
                        </button>
                    </div>

                    {subcategories.map((subcategory, index) => (

                        <div className="subcategory_row" key={index}>

                            <input
                                type="text"
                                placeholder="Subcategory name"
                                value={subcategory.name}
                                onChange={(e) =>
                                    handleSubcategoryChange(
                                        index,
                                        "name",
                                        e.target.value
                                    )
                                }
                            />

                            <input
                                type="text"
                                placeholder="Subcategory slug"
                                value={subcategory.slug}
                                onChange={(e) =>
                                    handleSubcategoryChange(
                                        index,
                                        "slug",
                                        e.target.value
                                    )
                                }
                            />

                            <button
                                type="button"
                                className="remove_subcategory_button"
                                onClick={() => removeSubcategory(index)}
                            >
                                REMOVE
                            </button>

                        </div>

                    ))}

                </div>

                {/* ERROR */}
                {error && (
                    <p className="add_category_error detail_box">
                        {error}
                    </p>
                )}

                {/* ACTIONS */}
                <div className="add_category_actions">

                    <button
                        type="button"
                        className="cancel_category_button"
                        onClick={() => navigate("/admin/categories")}
                    >
                        CANCEL
                    </button>

                    <button
                        type="submit"
                        className="save_category_button"
                        disabled={saving}
                    >
                        {saving ? "SAVING..." : "ADD CATEGORY"}
                    </button>

                </div>

            </form>

        </div>
    );
};

export default AddCategory;