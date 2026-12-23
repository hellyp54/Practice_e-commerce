import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import CategorySidebar from "../components/shop/CategorySidebar";
import ProductCard from "../components/shop/ProductCard";

import productService from "../services/productService";
import categoryService from "../services/categoryService";

import "../styles/ShopPage.css";

function ShopPage() {

    const { gender, category, subcategory } = useParams();

    const [products, setProducts] = useState([]);
    const [subcategories, setSubcategories] = useState([]);
    const [loading, setLoading] = useState(true);

    // FILTER STATES
    const [filters, setFilters] = useState({
        color: [],
        fit: [],
        size: [],
        minPrice:1,
        maxPrice: 200
    });

    // HANDLE SIDEBAR FILTER CHANGES
    const handleFilterChange = (updatedFilters) => {
        setFilters(updatedFilters);
    };

    // FETCH PRODUCTS
    useEffect(() => {

        const fetchProducts = async () => {

            try {

                setLoading(true);

                const productResponse = await productService.getProducts({

                    gender,
                    category,
                    subcategory,

                    color: filters.color.join(","),
                    fit: filters.fit.join(","),
                    size: filters.size.join(","),
                    minPrice: filters.minPrice,
                    maxPrice: filters.maxPrice

                });

                const productList = Array.isArray(productResponse)
                    ? productResponse
                    : productResponse.products || [];

                setProducts(productList);

            } catch (error) {

                console.error("Shop Products Error:", error);
                setProducts([]);

            } finally {

                setLoading(false);

            }

        };

        fetchProducts();

    }, [gender, category, subcategory, filters]);

    // FETCH CATEGORY INFORMATION
    useEffect(() => {

        const fetchCategoryInfo = async () => {

            try {

                const response = await categoryService.getCategories(gender);

                const selectedCategory = response.categories?.find(
                    item => item.slug === category
                );

                setSubcategories(
                    selectedCategory?.subcategories || []
                );

            } catch (error) {

                console.error("Category Information Error:", error);

            }

        };

        if (gender && category) {
            fetchCategoryInfo();
        }

    }, [gender, category]);

    // RESET FILTERS WHEN CATEGORY CHANGES
    useEffect(() => {

        setFilters({
            color: [],
            fit: [],
            size: [],
            maxPrice: 10000
        });

    }, [gender, category, subcategory]);

    return (

        <div className="shop-page">

            <div className="shop-breadcrumb">

                {subcategory && (
                    <>
                        <span>/</span>
                        <span>{subcategory}</span>
                    </>
                )}

            </div>

            <div className="shop-page-header">

                <h1>
                    {subcategory || category}
                </h1>

            </div>

            {/* PRODUCTS AND SIDEBAR */}

            <div className="shop-layout">

                <CategorySidebar
                    filters={filters}
                    onFilterChange={handleFilterChange}
                />

                <div className="shop-products">

                    {loading ? (

                        <p>Loading products...</p>

                    ) : products.length > 0 ? (

                        <div className="shop-products-grid">

                            {products.map(product => (

                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />

                            ))}

                        </div>

                    ) : (

                        <p>No products found.</p>

                    )}

                </div>

            </div>

        </div>

    );

}

export default ShopPage;