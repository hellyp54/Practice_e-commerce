import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";

import categoryService from "../../services/categoryService";
import "../../styles/CategorySidebar.css";

const SIZE_OPTIONS = {
    clothing: ["XS", "S", "M", "L", "XL", "XXL"],
    shoes: ["39", "40", "41", "42", "43", "44"],
    accessories: ["One Size"]
};

function CategorySidebar({ filters, onFilterChange }) {

    const { gender, category, subcategory } = useParams();

    const [categories, setCategories] = useState([]);
    const [subcategories, setSubcategories] = useState([]);
    const [openCategory, setOpenCategory] = useState(category || "");
    const [loading, setLoading] = useState(true);

    const [selectedSizes, setSelectedSizes] = useState([]);
    const [selectedColors, setSelectedColors] = useState([]);
    const [selectedFits, setSelectedFits] = useState([]);

    const [availableColors, setAvailableColors] = useState([]);
    const [availableFits, setAvailableFits] = useState([]);

    const [maxPrice, setMaxPrice] = useState(10000);

    // GET SIZE OPTIONS BASED ON CATEGORY
    const currentCategory = (category || openCategory || "").toLowerCase();

    const sizeOptions = SIZE_OPTIONS[currentCategory] || [];

    useEffect(() => {

        const fetchFilters = async () => {
            try {
                const response = await categoryService.getProductFilters();

                setAvailableColors(response.colors || []);
                setAvailableFits(response.fits || []);

            } catch (error) {
                console.error("Filter Error:", error);
            }
        };

        fetchFilters();

    }, []);


    useEffect(() => {

        const fetchFilters = async () => {

            try {

                const response = await categoryService.getProductFilters();

                setAvailableColors(response.colors || []);
                setAvailableFits(response.fits || []);

            } catch (error) {

                console.error("Filter Error:", error);

            }

        };

        fetchFilters();

    }, []);

    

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

    // KEEP CATEGORY OPEN
    useEffect(() => {
        setOpenCategory(category || "");
    }, [category]);

    // FETCH SUBCATEGORIES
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

        setOpenCategory(previous =>
            previous === slug ? "" : slug
        );

    };

    // HANDLE FILTER CHECKBOXES
    const handleCheckboxChange = (type, value) => {

        const currentValues = filters[type];

        const updatedValues = currentValues.includes(value)
            ? currentValues.filter(item => item !== value)
            : [...currentValues, value];

        onFilterChange({
            ...filters,
            [type]: updatedValues
        });

    };

    if (loading) {
        return <aside className="shop_sidebar">Loading categories...</aside>;
    }

    return (

        <aside className="shop_sidebar">

            {/* CATEGORIES */}

            <div className="sidebar_section">

                <h3 className="heading_box">CATEGORIES</h3>

                {categories.map(item => (

                    <div className="sidebar_category" key={item.id}>

                        <div className="sidebar_category_heading">

                            <Link
                                to={`/${gender}/${item.slug}`}
                                className={
                                    category === item.slug
                                        ? "active_category"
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

                            <div className="sidebar_subcategories">

                                {subcategories.map(sub => (

                                    <Link
                                        key={sub.slug}
                                        to={`/${gender}/${item.slug}/${sub.slug}`}
                                        className={
                                            subcategory === sub.slug
                                                ? "active_subcategory"
                                                : ""
                                        }
                                    >
                                        {sub.name}
                                    </Link>

                                ))}

                                {subcategories.length === 0 && (
                                    <span className="no_subcategories">
                                        No subcategories found
                                    </span>
                                )}

                            </div>

                        )}

                    </div>

                ))}

            </div>

            {/* PRICE FILTER */}

            {/* PRICE FILTER */}

            <div className="sidebar_section price_filter">

                <h3 className="heading_box">PRICE</h3>

                <div className="price_values">
                    <span>${filters.minPrice}</span>
                    <span>${filters.maxPrice}</span>
                </div>

                <div className="price_slider_container">

                    <div className="price_slider_track"></div>

                    <div
                        className="price_slider_range"
                        style={{
                            left: `${((filters.minPrice - 1) / 199) * 100}%`,
                            right: `${100 - ((filters.maxPrice - 1) / 199) * 100}%`
                        }}
                    ></div>

                    <input
                        type="range"
                        min="1"
                        max="200"
                        value={filters.minPrice}
                        onChange={(e) => {
                            const value = Math.min(
                                Number(e.target.value),
                                filters.maxPrice - 1
                            );

                            onFilterChange({
                                ...filters,
                                minPrice: Math.max(1, value)
                            });
                        }}
                        className="price_slider min_slider"
                    />

                    <input
                        type="range"
                        min="1"
                        max="200"
                        value={filters.maxPrice}
                        onChange={(e) => {
                            const value = Math.max(
                                Number(e.target.value),
                                filters.minPrice + 1
                            );

                            onFilterChange({
                                ...filters,
                                maxPrice: Math.min(200, value)
                            });
                        }}
                        className="price_slider max_slider"
                    />

                </div>

                <div className="price_slider_labels">
                    <span>$1</span>
                    <span>$200</span>
                </div>

            </div>

            {/* SIZE FILTER */}

            {sizeOptions.length > 0 && (

                <div className="sidebar_section">

                <h3 className="heading_box">SIZE</h3>

                <div className="filter_options">

                    {(category === "clothing"
                        ? ["XS", "S", "M", "L", "XL", "XXL"]
                        : category === "shoes"
                            ? ["39", "40", "41", "42", "43", "44"]
                            : category === "accessories"
                                ? ["One Size"]
                                : []
                    ).map(size => (

                        <label key={size}>

                            <input
                                type="checkbox"
                                checked={filters.size.includes(size)}
                                onChange={() => handleCheckboxChange("size", size)}
                            />

                            {size}

                        </label>

                ))}

                </div>

            </div>  

            )}

            {/* COLOR FILTER */}

            <div className="sidebar_section">

                <h3 className="heading_box">COLOR</h3>

                {availableColors.map(color => (

                    <label className="filter_checkbox" key={color}>

                        <input
                            type="checkbox"
                            checked={filters.color.includes(color)}
                            onChange={() => handleCheckboxChange("color", color)}
                        />

                        {color}

                    </label>

                ))}

            </div>

            {/* FIT FILTER */}

            <div className="sidebar_section">

                <h3 className="heading_box">FIT</h3>

                {availableFits.map(fit => (

                    <label className="filter_checkbox" key={fit}>

                        <input
                            type="checkbox"
                            checked={filters.fit.includes(fit)}
                            onChange={() => handleCheckboxChange("fit", fit)}
                        />

                        {fit}

                    </label>

                ))}

            </div>
        </aside>

    );

}

export default CategorySidebar;