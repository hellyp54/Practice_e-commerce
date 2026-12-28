import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import "../../styles/admin/ManageCategories.css";

const ManageCategories = () => {
    const [categories, setCategories] = useState([]);
    const [gender, setGender] = useState("men");
    const [loading, setLoading] = useState(true);

    // FETCH CATEGORIES
    const fetchCategories = async () => {
        try {
            setLoading(true);

            const response = await api.get(`/categories/${gender}`);

            setCategories(response.data.categories || []);

        } catch (error) {
            console.error("Fetch Categories Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, [gender]);

    // DELETE CATEGORY
    const handleDelete = async (id) => {
        const category = categories.find(
            (item) => item.id === id
        );

        const confirmDelete = window.confirm(
            `Are you sure you want to delete "${category?.name}"?\n\nThis action cannot be undone.`
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");

            const response = await api.delete(`/categories/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success) {
                setCategories((prev) =>
                    prev.filter((item) => item.id !== id)
                );

                alert("Category deleted successfully!");
            }

        } catch (error) {
            console.error("Delete Category Error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to delete category."
            );
        }
    };

    return (
        <div className="manage_categories_page manage_categories_wrapper">

            <div className="categories_heading">
                <div>
                    <p className="detail_box">CATEGORY MANAGEMENT</p>
                    <h1 className="heading_box">Manage Categories</h1>
                    <span>Manage your store categories and subcategories.</span>
                </div>

                <Link
                    to="/admin/categories/add"
                    className="add_category_button"
                >
                    + ADD CATEGORY
                </Link>
            </div>

            {/* GENDER FILTER */}
            <div className="category_filter_tabs">

                <button
                    className={gender === "men" ? "active" : ""}
                    onClick={() => setGender("men")}
                >
                    MEN
                </button>

                <button
                    className={gender === "women" ? "active" : ""}
                    onClick={() => setGender("women")}
                >
                    WOMEN
                </button>

            </div>

            {/* CATEGORY TABLE */}
            <div className="categories_table_container">

                {loading ? (
                    <p className="category_loading detail_box">Loading categories...</p>
                ) : categories.length === 0 ? (
                    <p className="category_loading detail_box">No categories found.</p>
                ) : (

                    <table className="categories_table">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>IMAGE</th>
                                <th>CATEGORY</th>
                                <th>SLUG</th>
                                <th>GENDER</th>
                                <th>SUBCATEGORIES</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>

                        <tbody>
                            {categories.map(category => (

                                <tr key={category.id}>

                                    <td>{category.id}</td>

                                    <td>
                                        <img
                                            src={`http://localhost:5000${category.image}`}
                                            alt={category.name}
                                            className="category_table_image"
                                        />
                                    </td>

                                    <td>{category.name}</td>

                                    <td>{category.slug}</td>

                                    <td>{category.gender}</td>

                                    <td>
                                        <div className="subcategory_list">
                                            {category.subcategories?.length > 0 ? (
                                                category.subcategories.map((sub, index) => (
                                                    <span key={index}>
                                                        {sub.name}
                                                    </span>
                                                ))
                                            ) : (
                                                "No subcategories"
                                            )}
                                        </div>
                                    </td>

                                    <td>
                                        <div className="category_action_buttons">

                                            <Link
                                                to={`/admin/categories/edit/${category.id}`}
                                                className="edit_category_button"
                                            >
                                                EDIT
                                            </Link>

                                            <button
                                                onClick={() => handleDelete(category.id)}
                                                className="delete_category_button"
                                            >
                                                DELETE
                                            </button>

                                        </div>
                                    </td>

                                </tr>

                            ))}
                        </tbody>

                    </table>
                )}

            </div>

        </div>
    );
};

export default ManageCategories;