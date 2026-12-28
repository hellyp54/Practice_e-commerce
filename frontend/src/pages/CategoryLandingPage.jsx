import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import categoryService from "../services/categoryService";
import "../styles/CategoryLandingPage.css";

const CategoryLandingPage = () => {

    const { gender } = useParams();
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchCategories = async () => {

            try {

                setLoading(true);
                setError("");

                const data = await categoryService.getCategories(gender);
                
                // console.log("Gender:", gender);
                // console.log("Category API Response:", data);
                // console.log("Categories:", data.categories);

                setCategories(data.categories || []);

            } catch (error) {

                console.error(error);

                setError("Unable to load categories.");

            } finally {
                setLoading(false);
            }

        };

        fetchCategories();

    }, [gender]);


    if (loading) {
        return <h3 className="heading_box">Loading categories...</h3>;
    }

    if (error) {
        return <h3 className="heading_box">{error}</h3>;
    }


    return (

        <div className="category_landing_page category_landing_wrapper">

            <div className="category_landing_header">

                <h1 className="heading_box">{gender.toUpperCase()}</h1>

                <p className="detail_box">Explore our latest collection</p>

            </div>


            <div className="category_landing_grid">

                {categories.length > 0 ? (

                    categories.map((category) => (

                        <Link
                            to={`/${gender}/${category.slug}`}
                            className="category_landing_card"
                            key={category.id}
                        >

                            <div className="category_landing_image">

                                <img
                                    src={
                                        category.image?.startsWith("http")
                                            ? category.image
                                            : `http://localhost:5000${category.image}`
                                    }
                                    alt={category.name}
                                    onError={(e) => {
                                    console.log("Image not found:", category.image);
                                    }}
                                />

                            </div>

                            <div className="category_landing_info">

                                <h2 className="heading_box">{category.name}</h2>

                                <span>EXPLORE NOW →</span>

                            </div>

                        </Link>

                    ))

                ) : (

                    <p className="detail_box">No categories available.</p>

                )}

            </div>

        </div>

    );

};

export default CategoryLandingPage;