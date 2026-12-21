import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import CategorySidebar from "../components/shop/CategorySidebar";
import ProductCard from "../components/shop/ProductCard";

import productService from "../services/productService";
import { categories } from "../data/ShopData";
import categoryService from "../services/categoryService";

import "../styles/ShopPage.css";

function ShopPage() {

    const { gender, category, subcategory } = useParams();

    const [products, setProducts] = useState([]);
    const [subcategories, setSubcategories] = useState([]);
    const [loading, setLoading] = useState(true);


    useEffect(() => {

        const fetchShopData = async () => {

            try {

                setLoading(true);

                // FETCH PRODUCTS

                const productResponse = await productService.getProducts({

                    gender,
                    category,
                    subcategory

                });

                const productList = Array.isArray(productResponse)
                    ? productResponse
                    : productResponse.products || [];

                setProducts(productList);


                // FETCH CATEGORY INFORMATION

                const categoryResponse =
                    await categoryService.getCategories(gender);

                const selectedCategory =
                    categoryResponse.categories.find(
                        item => item.slug === category
                    );

                setSubcategories(
                    selectedCategory?.subcategories || []
                );

            } catch (error) {

                console.error("Shop Page Error:", error);

                setProducts([]);

            } finally {

                setLoading(false);

            }

        };

        fetchShopData();

    }, [gender, category, subcategory]);



    return (

        <div className="shop-page">

            <div className="shop-breadcrumb">

                {/* <Link to="/">Home</Link>

                <span>/</span>

                <Link to={`/${gender}`}>
                    {gender.toUpperCase()}
                </Link>

                <span>/</span>
                    
                <span>{category}</span> */}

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


            {/* SUBCATEGORIES */}

            {/* {!subcategory && (

                <div className="subcategory-list">

                    {subcategories.map((item) => (

                        <Link
                            key={item.slug}
                            to={`/${gender}/${category}/${item.slug}`}
                        >
                            {item.name}
                        </Link>

                    ))}

                </div>

            )} */}


            {/* PRODUCTS */}

            <div className="shop-layout">

                <CategorySidebar />

                <div className="shop-products">

                    {loading ? (

                        <p>Loading products...</p>

                    ) : products.length > 0 ? (

                        <div className="shop-products-grid">

                            {products.map((product) => (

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