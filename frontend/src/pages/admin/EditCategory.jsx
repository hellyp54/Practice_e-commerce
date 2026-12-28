import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import "../../styles/admin/AddCategory.css";

const EditCategory = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        slug: "",
        gender: "men"
    });

    const [subcategories, setSubcategories] = useState([]);
    const [image, setImage] = useState(null);
    const [currentImage, setCurrentImage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // GENERATE SLUG
    const generateSlug = (value) => {
        return value
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");
    };

    // FETCH CATEGORY DETAILS
    useEffect(() => {
        const fetchCategory = async () => {
            try {
                const response = await api.get(`/categories/details/${id}`);

                const category = response.data.category;

                setFormData({
                    name: category.name,
                    slug: category.slug,
                    gender: category.gender
                });

                setSubcategories(category.subcategories || []);
                setCurrentImage(category.image || "");

            } catch (err) {
                console.error("Fetch Category Error:", err);
                setError("Failed to load category details.");
            } finally {
                setLoading(false);
            }
        };

        fetchCategory();
    }, [id]);

    // CATEGORY INPUT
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

    // SUBCATEGORY INPUT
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

    // IMAGE INPUT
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
            return;
        }

        if (selectedFile.size > 5 * 1024 * 1024) {
            setError("Image size must be less than 5MB.");
            e.target.value = "";
            return;
        }

        setError("");
        setImage(selectedFile);
    };

    // UPDATE CATEGORY
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setError("");

        try {
            const data = new FormData();

            data.append("name", formData.name.trim());
            data.append("slug", formData.slug.trim().toLowerCase());
            data.append("gender", formData.gender);

            const validSubcategories = subcategories
                .filter((sub) => sub.name.trim() && sub.slug.trim())
                .map((sub) => ({
                    name: sub.name.trim(),
                    slug: sub.slug.trim().toLowerCase()
                }));

            data.append(
                "subcategories",
                JSON.stringify(validSubcategories)
            );

            // ADD NEW IMAGE ONLY IF SELECTED
            if (image instanceof File) {
                data.append("image", image);
            }

            const token = localStorage.getItem("token");

            const response = await api.put(
                `/categories/${id}`,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log("Update Category:", response.data);

            alert("Category updated successfully!");

            navigate("/admin/categories");

        } catch (err) {
            console.error("Update Category Error:", err);

            setError(
                err.response?.data?.message ||
                err.message ||
                "Failed to update category."
            );

        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p className="detail_box">Loading category details...</p>;
    }

    return (
        <div className="add_category_page add_category_wrapper">

            <div className="add_category_heading">
                <p className="detail_box">CATEGORY MANAGEMENT</p>
                <h1 className="heading_box">Edit Category</h1>
                <span>Update category information and subcategories.</span>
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

                {/* CURRENT IMAGE */}
                <div className="category_form_group">
                    <label>Current Category Image</label>

                    {currentImage ? (
                        <img
                            src={`http://localhost:5000${currentImage}`}
                            alt="Category"
                            style={{
                                width: "150px",
                                height: "120px",
                                objectFit: "cover"
                            }}
                        />
                    ) : (
                        <small>No image available</small>
                    )}
                </div>

                {/* NEW IMAGE */}
                <div className="category_form_group">
                    <label>Change Category Image</label>

                    <input
                        type="file"
                        name="image"
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        onChange={handleImageChange}
                    />

                    {image && (
                        <small>Selected: {image.name}</small>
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
                        {saving ? "UPDATING..." : "UPDATE CATEGORY"}
                    </button>

                </div>

            </form>

        </div>
    );
};

export default EditCategory;