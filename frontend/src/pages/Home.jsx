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

        <main className="home-page">

            {/* HERO SECTION */}

            <section className="hero-section">

                <img
                    src="/public/images/main.avif"
                    alt="Fashion Collection"
                    className="hero-image"
                />

                <div className="hero-content">

                    <h1 className="hero-title">
                        Style, Redefined
                    </h1>
                    <p>
                        Uncomplicated, essential pieces <br></br>you'll reach for again and again
                    </p>

                    <a href="/new-arrivals" className="hero-button">
                        DISCOVER NOW
                    </a>

                </div>

            </section>            

            {/* CATEGORY SECTION */}

            <section className="category-section">

                <div className="section-heading">
                    <h2>The Collections</h2>
                    <p>Explore Our latest arrivals in men, women and accessories</p>
                </div>


                <div className="category-grid">
                    <div className="category-card">
                        <img
                            src="/public/images/hero-men.avif"
                            alt="Men Collection"
                        />
                        <div className="category-content">
                            <a href="/men">SHOP MEN</a>
                        </div>
                    </div>

                    <div className="category-card">
                        <img
                            src="/public/images/socks_ootd.avif"
                            alt="Accesories"
                        />
                        <div className="category-content">
                            <a href="/accessories">SHOP ACCESSORIES</a>
                        </div>
                    </div>

                    <div className="category-card">
                        <img
                            src="/public/images/hero-women.avif"
                            alt="Women Collection"
                        />
                        <div className="category-content">
                            <a href="/women">SHOP WOMEN</a>
                        </div>
                    </div>
                </div>

            </section>

            {/* CATEGORY SECTION */}
            <section className="category2-section">

                <div className="section-heading">
                    <h2>Most Coveted</h2>
                </div>


                <div className="category2-grid">
                    <div className="category2-card">
                        <img
                            src="/public/images/category1.avif"
                            alt="Men Collection"
                        />
                        <div className="category2-content">
                            <p>The Perfect Trouser</p>
                            <p>Impeccably tailored for a modern fit. The<br></br> cornerstone of a versatile wardrobe.</p>
                            <a href="/men">SHOP MEN</a>
                        </div>
                    </div>

                    <div className="category2-card">
                        <img
                            src="/public/images/category2.avif"
                            alt="Women Collection"
                        />
                        <div className="category2-content">
                            <p>The Statement Dress</p>
                            <p>A study in modern elegance. Effortlessly<br></br> transitions from work to evening.</p>
                            <a href="/women">SHOP WOMEN</a>
                        </div>
                    </div>
                </div>

            </section>

            <section className="collection-section">

                {/* Left Large Card */}
                <div className="card-left">
                    <img src="/public/images/ootd.avif" alt="Collection" />
                    <div className="shop-look-text">Shop the look</div>
                </div>

                {/* Right Side - 4 Cards */}
                <div className="card-right">

                    <div className="collection-card">
                        <img src="/public/images/bottom_ootd.avif" className="image-one" alt="Women" />
                        <img src="/public/images/bottom.avif" className="image-two" alt="Women" />
                        <div className="collection-card-text">
                            <h3>Relaxed Straight-Leg Trousers</h3>
                            <span>$78.00</span>
                        </div>
                    </div>

                    <div className="collection-card">
                        <img src="/public/images/top_ootd.avif" className="image-one" alt="Men" />
                        <img src="/public/images/top.avif" className="image-two" alt="Men" />
                        <div className="collection-card-text">
                            <h3>Classic Cotton Baby Tee</h3>
                            <span>$29.00</span>
                        </div>  
                    </div>

                    <div className="collection-card">
                        <img src="/public/images/coat_ootd.avif" className="image-one" alt="Accessories" />
                        <img src="/public/images/coat.avif" className="image-two" alt="Accessories" />
                        <div className="collection-card-text">
                            <h3>Classic Trench Coat</h3>
                            <span>$129.00</span>
                        </div>
                    </div>

                    <div className="collection-card">
                        <img src="/public/images/socks_ootd.avif" className="image-one" alt="New Arrivals" />
                        <img src="/public/images/socks.avif" className="image-two" alt="New Arrivals" />
                        <div className="collection-card-text">
                            <h3>Ribbed wool socks</h3>
                            <span>$30.00</span>
                        </div>
                    </div>

                </div>

            </section>

            <section className="hero-section" style={{ height:'fit-content' }}>

                <img
                    src="/public/images/hero.avif"
                    alt="Fashion Collection"
                    className="hero-image"
                />

                <div className="Btm_hero-content">

                    <div className="hero-title">
                        Our Story  
                    </div>
                    <p>
                        <span className="hero-subtitle">Veilux is about effortless sophistication.<br></br> We create the foundational pieces that<br></br> simplify dressing, so you can focus on<br></br> what matters.</span>      
                    </p>

                </div>

            </section>

            {/* NEW ARRIVALS

            <section className="new-arrivals-section">

                <div className="section-heading">

                    <p>JUST LANDED</p>

                    <h2>New Arrivals</h2>

                </div>


                <div className="product-grid">

                    {products.map((product) => (

                        <ProductCard
                            key={product.id}
                            product={product}
                        />

                    ))}

                </div>


                <div className="view-all-container">

                    <a href="/new-arrivals">
                        VIEW ALL PRODUCTS
                    </a>

                </div>

            </section>


            {/* FEATURED COLLECTION */}

            {/* <section className="featured-section">

                <img
                    src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1800"
                    alt="Featured Fashion Collection"
                />

                <div className="featured-content">

                    <p>THE ART OF DRESSING</p>

                    <h2>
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

            <section className="brand-section">

                <p>OUR PHILOSOPHY</p>

                <h2>
                    DRESS LIKE YOU
                    <br />
                    MEAN BUSINESS.
                </h2>

                <p className="brand-description">
                    Discover timeless designs, modern silhouettes
                    and exceptional style for every occasion.
                </p>

            </section>


        </main>

    );

};

export default Home;