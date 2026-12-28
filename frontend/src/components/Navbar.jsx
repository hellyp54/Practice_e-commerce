import React, { useEffect, useState } from "react";
import {
    Search,
    UserRound,
    Heart,
    ShoppingBag,
    Menu,
    X,
    ChevronDown
} from "lucide-react";

import MegaMenu from "./MegaMenu";
import "../styles/Navbar.css";

import {
    Link,
    useLocation,
    useNavigate
} from "react-router-dom";

import wishlistService from "../services/wishlistService";
import cartService from "../services/cartService";
import api from "../services/api";

const Navbar = () => {

    const [activeMenu, setActiveMenu] = useState(null);
    const [mobileMenu, setMobileMenu] = useState(false);

    const [wishlistCount, setWishlistCount] = useState(0);
    const [cartCount, setCartCount] = useState(0);

    const [accountOpen, setAccountOpen] = useState(false);

    const [searchOpen, setSearchOpen] = useState(false);
    const [searchText, setSearchText] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [searchLoading, setSearchLoading] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();

    const token = localStorage.getItem("token");
    const isLoggedIn = Boolean(token);

    const handleMenuEnter = (menu) => {
        setActiveMenu(menu);
    };

    const handleMenuLeave = () => {
        setActiveMenu(null);
    };

    // FETCH WISHLIST COUNT
    useEffect(() => {

        const fetchWishlistCount = async () => {

            if (!localStorage.getItem("token")) {
                setWishlistCount(0);
                return;
            }

            try {
                const response = await wishlistService.getWishlist();
                setWishlistCount(response.wishlist?.length || 0);
            } catch (error) {
                console.error("Wishlist Count Error:", error);
            }
        };

        fetchWishlistCount();

        window.addEventListener("wishlistUpdated", fetchWishlistCount);

        return () => {
            window.removeEventListener("wishlistUpdated", fetchWishlistCount);
        };

    }, [location.pathname]);

    // FETCH CART COUNT
    useEffect(() => {

        const fetchCartCount = async () => {

            if (!localStorage.getItem("token")) {
                setCartCount(0);
                return;
            }

            try {
                const response = await cartService.getCart();

                const totalQuantity = (response.cart || []).reduce(
                    (total, item) => total + Number(item.quantity),
                    0
                );

                setCartCount(totalQuantity);

            } catch (error) {
                console.error("Cart Count Error:", error);
            }
        };

        fetchCartCount();

        window.addEventListener("cartUpdated", fetchCartCount);

        return () => {
            window.removeEventListener("cartUpdated", fetchCartCount);
        };

    }, [location.pathname]);

    // SEARCH PRODUCTS
    useEffect(() => {

        if (!searchText.trim()) {
            setSearchResults([]);
            return;
        }

        const delaySearch = setTimeout(async () => {

            try {
                setSearchLoading(true);

                const response = await api.get("/products", {
                    params: {
                        search: searchText
                    }
                });

                setSearchResults(response.data.products || []);

            } catch (error) {
                console.error("Search Error:", error);
                setSearchResults([]);
            } finally {
                setSearchLoading(false);
            }

        }, 400);

        return () => clearTimeout(delaySearch);

    }, [searchText]);

    // LOGOUT
    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setAccountOpen(false);
        setWishlistCount(0);
        setCartCount(0);

        navigate("/login");
    };

    // CLOSE DROPDOWNS ON NAVIGATION
    useEffect(() => {
        setAccountOpen(false);
        setSearchOpen(false);
        setSearchText("");
        setSearchResults([]);
        setMobileMenu(false);
    }, [location.pathname]);

    return (

        <header
            className="header"
            onMouseLeave={handleMenuLeave}
        >

            <div className="announcement_bar">
                FREE SHIPPING ON ORDERS ABOVE ₹999
            </div>

            <nav className="navbar_container">

                {/* MOBILE MENU */}
                <button
                    className="mobile_menu_btn"
                    onClick={() => setMobileMenu(!mobileMenu)}
                >
                    {mobileMenu ? <X /> : <Menu />}
                </button>

                {/* LOGO */}
                <div className="navbar_logo">
                    <Link to="/">
                        <img
                            src="/images/logo.png"
                            alt="Logo"
                            height="36"
                            width={73}
                        />
                    </Link>
                </div>

                {/* NAVIGATION */}
                <div className={`nav_links ${mobileMenu ? "show" : ""}`}>

                    <div
                        className="nav_item"
                        onMouseEnter={() => handleMenuEnter("men")}
                    >
                        <Link to="/men">MEN</Link>
                    </div>

                    <div
                        className="nav_item"
                        onMouseEnter={() => handleMenuEnter("women")}
                    >
                        <Link to="/women">WOMEN</Link>
                    </div>

                    <div
                        className="nav_item"
                        onMouseEnter={() => handleMenuEnter("new")}
                    >
                        <Link to="/new-arrivals">NEW ARRIVALS</Link>
                    </div>

                    <div
                        className="nav_item sale_link"
                        onMouseEnter={() => handleMenuEnter("sale")}
                    >
                        <Link to="/sale">SALE</Link>
                    </div>

                </div>

                {/* RIGHT SIDE ICONS */}
                <div className="navbar_icons">

                    {/* SEARCH */}
                    <button
                        className="navbar_icon_button"
                        aria-label="Search"
                        onClick={() => {
                            setSearchOpen(!searchOpen);
                            setAccountOpen(false);
                        }}
                    >
                        {searchOpen ? <X /> : <Search />}
                    </button>

                    {/* ACCOUNT */}
                    <div className="navbar_account_wrapper">

                        <button
                            className="navbar_icon_button"
                            aria-label="Account"
                            onClick={() => {
                                setAccountOpen(!accountOpen);
                                setSearchOpen(false);
                            }}
                        >
                            <UserRound />
                            {isLoggedIn && <ChevronDown size={13} />}
                        </button>

                        {accountOpen && (

                            <div className="navbar_account_dropdown">

                                <h3 className="heading_box">
                                    {isLoggedIn ? "MY ACCOUNT" : "WELCOME"}
                                </h3>

                                {!isLoggedIn ? (

                                    <>
                                        <Link to="/login">LOGIN</Link>
                                        <Link to="/register">CREATE ACCOUNT</Link>
                                    </>

                                ) : (

                                    <>
                                        <Link to="/my-account">
                                            MY PROFILE
                                        </Link>

                                        <Link to="/my-orders">
                                            MY ORDERS
                                        </Link>

                                        <Link to="/wishlist">
                                            MY WISHLIST
                                        </Link>

                                        <Link to="/cart">
                                            MY SHOPPING BAG
                                        </Link>

                                        <button onClick={handleLogout}>
                                            LOG OUT
                                        </button>
                                    </>

                                )}

                            </div>

                        )}

                    </div>

                    {/* WISHLIST */}
                    <Link
                        to="/wishlist"
                        className="navbar_wishlist"
                        aria-label="Wishlist"
                    >
                        <Heart />

                        {wishlistCount > 0 && (
                            <span className="wishlist_count">
                                {wishlistCount}
                            </span>
                        )}
                    </Link>

                    {/* CART */}
                    <Link
                        to="/cart"
                        className="navbar_cart"
                        aria-label="Shopping bag"
                    >
                        <ShoppingBag />

                        {cartCount > 0 && (
                            <span className="cart_count">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                </div>

            </nav>

            {/* SEARCH PANEL */}
            {searchOpen && (

                <div className="navbar_search_wrapper">

                    <div className="navbar_search_box">

                        <Search />

                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            autoFocus
                        />

                        <button onClick={() => {
                            setSearchText("");
                            setSearchResults([]);
                        }}>
                            CLEAR
                        </button>

                    </div>

                    <div className="navbar_search_results">

                        {searchLoading && <p className="detail_box">Searching...</p>}

                        {!searchLoading && searchText.trim() && searchResults.length === 0 && (
                            <p className="detail_box">No products found.</p>
                        )}

                        {searchResults.map((product) => (

                            <div
                                className="navbar_search_product_box"
                                key={product.id}
                                onClick={() => navigate(`/product/${product.id}`)}
                            >

                                <img
                                    src={`http://localhost:5000${product.image}`}
                                    alt={product.name}
                                />

                                <div>
                                    <h4 className="heading_box">{product.name}</h4>
                                    <p className="detail_box">
                                        ₹{Number(product.price).toLocaleString("en-IN")}
                                    </p>
                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            )}

            {/* MEGA MENU */}
            {activeMenu && (
                <MegaMenu activeMenu={activeMenu} />
            )}

        </header>
    );
};

export default Navbar;