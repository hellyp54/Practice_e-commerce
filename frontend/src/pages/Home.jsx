import React from "react";  

import "../styles/Home.css";


const products = [

    {
        id: 1,
        name: "Regular Fit Cotton Shirt",
        category: "Men's Clothing",
        price: 5999,
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600",
        label: "New"
    },

    {
        id: 2,
        name: "Classic Casual Jacket",
        category: "Men's Clothing",
        price: 8999,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600"
    },

    {
        id: 3,
        name: "Premium White Sneakers",
        category: "Shoes",
        price: 7499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },

    {
        id: 4,
        name: "Classic Women's Handbag",
        category: "Accessories",
        price: 9999,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
    }

];


const Home = () => {

    return (

        <main className="home_page home_wrapper">

            {/* HERO SECTION */}

            <section className="hero_section">

                <img
                    src="/public/images/main.avif"
                    alt="Fashion Collection"
                    className="hero_image"
                />

                <div className="hero_content">

                    <h1 className="hero_title heading_box">
                        Style, Redefined
                    </h1>
                    <p className="detail_box">
                        Uncomplicated, essential pieces <br></br>you'll reach for again and again
                    </p>

                    <a href="/new-arrivals" className="hero_button">
                        DISCOVER NOW
                    </a>

                </div>

            </section>            

            {/* CATEGORY SECTION */}

            <section className="category_section">

                <div className="section_heading">
                    <h2 className="heading_box">The Collections</h2>
                    <p className="detail_box">Explore Our latest arrivals in men, women and accessories</p>
                </div>


                <div className="category_grid">
                    <div className="category_card">
                        <img
                            src="/public/images/hero-men.avif"
                            alt="Men Collection"
                        />
                        <div className="category_content">
                            <a href="/men">SHOP MEN</a>
                        </div>
                    </div>

                    <div className="category_card">
                        <img
                            src="/public/images/socks_ootd.avif"
                            alt="Accesories"
                        />
                        <div className="category_content">
                            <a href="/accessories">SHOP ACCESSORIES</a>
                        </div>
                    </div>

                    <div className="category_card">
                        <img
                            src="/public/images/hero-women.avif"
                            alt="Women Collection"
                        />
                        <div className="category_content">
                            <a href="/women">SHOP WOMEN</a>
                        </div>
                    </div>
                </div>

            </section>

            {/* CATEGORY SECTION */}
            <section className="category2_section">

                <div className="section_heading">
                    <h2 className="heading_box">Most Coveted</h2>
                </div>


                <div className="category2_grid">
                    <div className="category2_card">
                        <img
                            src="/public/images/category1.avif"
                            alt="Men Collection"
                        />
                        <div className="category2_content">
                            <p className="detail_box">The Perfect Trouser</p>
                            <p className="detail_box">Impeccably tailored for a modern fit. The<br></br> cornerstone of a versatile wardrobe.</p>
                            <a href="/men">SHOP MEN</a>
                        </div>
                    </div>

                    <div className="category2_card">
                        <img
                            src="/public/images/category2.avif"
                            alt="Women Collection"
                        />
                        <div className="category2_content">
                            <p className="detail_box">The Statement Dress</p>
                            <p className="detail_box">A study in modern elegance. Effortlessly<br></br> transitions from work to evening.</p>
                            <a href="/women">SHOP WOMEN</a>
                        </div>
                    </div>
                </div>

            </section>

            <section className="collection_section">

                {/* Left Large Card */}
                <div className="card_left">
                    <img src="/public/images/ootd.avif" alt="Collection" />
                    <div className="shop_look_text">Shop the look</div>
                </div>

                {/* Right Side - 4 Cards */}
                <div className="card_right">

                    <div className="collection_card">
                        <img src="/public/images/bottom_ootd.avif" className="image_one" alt="Women" />
                        <img src="/public/images/bottom.avif" className="image_two" alt="Women" />
                        <div className="collection_card_text">
                            <h3 className="heading_box">Relaxed Straight-Leg Trousers</h3>
                            <span>$78.00</span>
                        </div>
                    </div>

                    <div className="collection_card">
                        <img src="/public/images/top_ootd.avif" className="image_one" alt="Men" />
                        <img src="/public/images/top.avif" className="image_two" alt="Men" />
                        <div className="collection_card_text">
                            <h3 className="heading_box">Classic Cotton Baby Tee</h3>
                            <span>$29.00</span>
                        </div>  
                    </div>

                    <div className="collection_card">
                        <img src="/public/images/coat_ootd.avif" className="image_one" alt="Accessories" />
                        <img src="/public/images/coat.avif" className="image_two" alt="Accessories" />
                        <div className="collection_card_text">
                            <h3 className="heading_box">Classic Trench Coat</h3>
                            <span>$129.00</span>
                        </div>
                    </div>

                    <div className="collection_card">
                        <img src="/public/images/socks_ootd.avif" className="image_one" alt="New Arrivals" />
                        <img src="/public/images/socks.avif" className="image_two" alt="New Arrivals" />
                        <div className="collection_card_text">
                            <h3 className="heading_box">Ribbed wool socks</h3>
                            <span>$30.00</span>
                        </div>
                    </div>

                </div>

            </section>

            <section className="hero_section" style={{ height:'fit-content' }}>

                <img
                    src="/public/images/hero.avif"
                    alt="Fashion Collection"
                    className="hero_image"
                />

                <div className="Btm_hero_content">

                    <div className="hero_title">
                        Our Story  
                    </div>
                    <p className="detail_box">
                        <span className="hero_subtitle">Veilux is about effortless sophistication.<br></br> We create the foundational pieces that<br></br> simplify dressing, so you can focus on<br></br> what matters.</span>      
                    </p>

                </div>

            </section>

            {/* NEW ARRIVALS

            <section className="new_arrivals_section">

                <div className="section_heading">

                    <p className="detail_box">JUST LANDED</p>

                    <h2 className="heading_box">New Arrivals</h2>

                </div>


                <div className="product_grid">

                    {products.map((product) => (

                        <ProductCard
                            key={product.id}
                            product={product}
                        />

                    ))}

                </div>


                <div className="view_all_container">

                    <a href="/new-arrivals">
                        VIEW ALL PRODUCTS
                    </a>

                </div>

            </section>


            {/* FEATURED COLLECTION */}

            {/* <section className="featured_section">

                <img
                    src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1800"
                    alt="Featured Fashion Collection"
                />

                <div className="featured_content">

                    <p className="detail_box">THE ART OF DRESSING</p>

                    <h2 className="heading_box">
                        ELEVATE
                        <br />
                        YOUR STYLE
                    </h2>

                    <a href="/collections">
                        EXPLORE COLLECTION
                    </a>

                </div>

            </section>  */}


            {/* BRAND SECTION */}

            <section className="brand_section">

                <p className="detail_box">OUR PHILOSOPHY</p>

                <h2 className="heading_box">
                    DRESS LIKE YOU
                    <br />
                    MEAN BUSINESS.
                </h2>

                <p className="brand_description detail_box">
                    Discover timeless designs, modern silhouettes
                    and exceptional style for every occasion.
                </p>

            </section>


        </main>

    );

};

export default Home;