import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";

import categoryService from "../../services/categoryService";
import "../../styles/CategorySidebar.css";

function CategorySidebar() {

    const { gender, category, subcategory } = useParams();

    const [categories, setCategories] = useState([]);
    const [subcategories, setSubcategories] = useState([]);
    const [openCategory, setOpenCategory] = useState(category || "");
    const [loading, setLoading] = useState(true);

    // FETCH CATEGORIES
    useEffect(() => {

        const fetchCategories = async () => {
            try {
                setLoading(true);

                const response = await categoryService.getCategories(gender);

                setCategories(response.categories || []);

            } catch (error) {
                console.error("Category Error:", error);
                setCategories([]);
            } finally {
                setLoading(false);
            }
        };

        if (gender) {
            fetchCategories();
        }

    }, [gender]);

    // KEEP CURRENT CATEGORY OPEN WHEN ROUTE CHANGES
    useEffect(() => {
        setOpenCategory(category || "");
    }, [category]);

    // FETCH SUBCATEGORIES WHEN CATEGORY EXPANDS
    useEffect(() => {

        const fetchSubcategories = async () => {

            if (!openCategory) {
                setSubcategories([]);
                return;
            }

            try {

                const response = await categoryService.getSubcategories(
                    gender,
                    openCategory
                );

                setSubcategories(response.subcategories || []);

            } catch (error) {
                console.error("Subcategory Error:", error);
                setSubcategories([]);
            }

        };

        if (gender && openCategory) {
            fetchSubcategories();
        }

    }, [gender, openCategory]);

    // TOGGLE CATEGORY
    const handleCategoryClick = (slug) => {

        setOpenCategory((previous) =>
            previous === slug ? "" : slug
        );

    };

    if (loading) {
        return <aside className="shop-sidebar">Loading categories...</aside>;
    }

    return (

        <aside className="shop-sidebar">

            {/* CATEGORIES */}

            <div className="sidebar-section">

                <h3>CATEGORIES</h3>

                {categories.map((item) => (

                    <div className="sidebar-category" key={item.id}>

                        <div className="sidebar-category-heading">

                            <Link
                                to={`/${gender}/${item.slug}`}
                                className={
                                    category === item.slug
                                        ? "active-category"
                                        : ""
                                }
                            >
                                {item.name}
                            </Link>

                            <button
                                type="button"
                                onClick={() => handleCategoryClick(item.slug)}
                                aria-label={`Toggle ${item.name}`}
                            >
                                {openCategory === item.slug
                                    ? <ChevronUp size={16} />
                                    : <ChevronDown size={16} />
                                }
                            </button>

                        </div>

                        {/* SUBCATEGORIES */}

                        {openCategory === item.slug && (

                            <div className="sidebar-subcategories">

                                {subcategories.map((sub) => (

                                    <Link
                                        key={sub.slug}
                                        to={`/${gender}/${item.slug}/${sub.slug}`}
                                        className={
                                            subcategory === sub.slug
                                                ? "active-subcategory"
                                                : ""
                                        }
                                    >
                                        {sub.name}
                                    </Link>

                                ))}

                                {subcategories.length === 0 && (
                                    <span className="no-subcategories">
                                        No subcategories found
                                    </span>
                                )}

                            </div>

                        )}

                    </div>

                ))}

            </div>

            {/* PRICE FILTER */}

            <div className="sidebar-section">

                <h3>PRICE</h3>

                <input
                    type="range"
                    min="1000"
                    max="10000"
                    step="500"
                    className="price-range"
                    defaultValue="10000"
                />

                <div className="price-labels">
                    <span>₹1,000</span>
                    <span>₹10,000</span>
                </div>

            </div>

            {/* SIZE FILTER */}

            <div className="sidebar-section">

                <h3>SIZE</h3>

                <div className="filter-options">

                    {["S", "M", "L", "XL", "XXL"].map(size => (
                        <label key={size}>
                            <input type="checkbox" value={size} />
                            {size}
                        </label>
                    ))}

                </div>

            </div>

            {/* COLOR FILTER */}

            <div className="sidebar-section">

                <h3>COLOR</h3>

                {["Black", "White", "Blue"].map(color => (
                    <label className="filter-checkbox" key={color}>
                        <input type="checkbox" value={color} />
                        {color}
                    </label>
                ))}

            </div>

            {/* FIT FILTER */}

            <div className="sidebar-section">

                <h3>FIT</h3>

                {["Regular", "Slim", "Relaxed"].map(fit => (
                    <label className="filter-checkbox" key={fit}>
                        <input type="checkbox" value={fit} />
                        {fit}
                    </label>
                ))}

            </div>

        </aside>

    );

}

export default CategorySidebar;