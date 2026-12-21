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
        return <h3>Loading categories...</h3>;
    }

    if (error) {
        return <h3>{error}</h3>;
    }


    return (

        <div className="category-landing-page">

            <div className="category-landing-header">

                <h1>{gender.toUpperCase()}</h1>

                <p>Explore our latest collection</p>

            </div>


            <div className="category-landing-grid">

                {categories.length > 0 ? (

                    categories.map((category) => (

                        <Link
                            to={`/${gender}/${category.slug}`}
                            className="category-landing-card"
                            key={category.id}
                        >

                            <div className="category-landing-image">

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

                            <div className="category-landing-info">

                                <h2>{category.name}</h2>

                                <span>EXPLORE NOW →</span>

                            </div>

                        </Link>

                    ))

                ) : (

                    <p>No categories available.</p>

                )}

            </div>

        </div>

    );

};

export default CategoryLandingPage;