import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2 } from "lucide-react";

import api from "../../services/api";

import "../../styles/admin/ManageProducts.css";

const ManageProducts = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // FETCH PRODUCTS
    const fetchProducts = async () => {

        try {

            const response = await api.get("/products");

            setProducts(response.data.products || []);

        } catch (error) {

            console.error("Fetch Products Error:", error);
            setError("Unable to load products.");

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // DELETE PRODUCT
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {

            const token = localStorage.getItem("token");

            await api.delete(`/products/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setProducts(products.filter(product => product.id !== id));

            alert("Product deleted successfully!");

        } catch (error) {

            console.error("Delete Product Error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to delete product."
            );

        }

    };

    return (

        <div className="manage-products-page">

            {/* PAGE HEADER */}

            <div className="manage-products-header">

                <div>
                    <p>INVENTORY</p>
                    <h1>Manage Products</h1>
                    <span>View and manage your store products.</span>
                </div>

                <Link
                    to="/admin/products/add"
                    className="add-product-button"
                >
                    <Plus size={18} color="white" />
                    Add Product
                </Link>

            </div>


            {/* PRODUCT COUNT */}

            <div className="product-count-card">

                <span>Total Products</span>

                <h2>{products.length}</h2>

            </div>


            {/* PRODUCT TABLE */}

            <div className="products-table-container">

                {loading ? (

                    <p className="products-message">
                        Loading products...
                    </p>

                ) : error ? (

                    <p className="products-message error">
                        {error}
                    </p>

                ) : products.length === 0 ? (

                    <p className="products-message">
                        No products found. Add your first product.
                    </p>

                ) : (

                    <table className="admin-products-table">

                        <thead>
                            <tr>
                                <th>#id</th>
                                <th>Image</th>
                                <th>Product Name</th>
                                <th>Category</th>
                                <th>Sub-Category</th>
                                <th>Gender</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {products.map((product) => (

                                <tr key={product.id}>
                                    <td>{product.id}</td>
                                    <td>
                                        <img
                                            src={
                                                product.image
                                                    ? `http://localhost:5000${product.image}`
                                                    : "/placeholder.png"
                                            }
                                            alt={product.name}
                                            className="admin-product-image"
                                        />
                                    </td>

                                    <td className="admin-product-name">
                                        {product.name}
                                    </td>

                                    <td>{product.category}</td>

                                    <td>{product.subcategory}</td>

                                    <td>{product.gender}</td>

                                    <td>₹{product.price}</td>

                                    <td>{product.stock}</td>

                                    <td>

                                        <div className="product-action-buttons">

                                            <Link
                                                to={`/admin/products/edit/${product.id}`}
                                                className="edit-product-button"
                                                title="Edit Product"
                                            >
                                                <Pencil size={17} />
                                            </Link>

                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className="delete-product-button"
                                                title="Delete Product"
                                            >
                                                <Trash2 size={17} />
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

export default ManageProducts;