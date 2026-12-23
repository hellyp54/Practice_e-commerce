import React, { useEffect, useState } from "react";
import {
    Search,
    UserRound,
    Heart,
    ShoppingBag,
    Menu,
    X,
} from "lucide-react";

import MegaMenu from "./MegaMenu";
import "../styles/Navbar.css";
import { Link, useLocation } from "react-router-dom";
import wishlistService from "../services/wishlistService";
import cartService from "../services/cartService";

const Navbar = () => {

    const [activeMenu, setActiveMenu] = useState(null);
    const [mobileMenu, setMobileMenu] = useState(false);
    const [wishlistCount, setWishlistCount] = useState(0);
    const [cartCount, setCartCount] = useState(0);

    const location = useLocation();

    const handleMenuEnter = (menu) => {
        setActiveMenu(menu);
    };

    const handleMenuLeave = () => {
        setActiveMenu(null);
    };

    // FETCH WISHLIST COUNT
    useEffect(() => {

        const fetchWishlistCount = async () => {

            const token = localStorage.getItem("token");

            if (!token) {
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

            const token = localStorage.getItem("token");

            if (!token) {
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


    return (
        <header
            className="header"
            onMouseLeave={handleMenuLeave}
        >

            {/* Announcement Bar */}
            <div className="announcement-bar">
                FREE SHIPPING ON ORDERS ABOVE $10
            </div>


            {/* Main Navbar */}
            <nav className="navbar-container">

                {/* Mobile Menu Icon */}
                <button
                    className="mobile-menu-btn"
                    onClick={() => setMobileMenu(!mobileMenu)}
                >
                    {mobileMenu ? <X /> : <Menu />}
                </button>


                {/* Logo */}
                <div>
                    <a href="/">
                        <img
                            src="/images/logo.png"
                            alt="Logo"
                            height="36"
                            width={73}
                        />
                    </a>
                </div>


                {/* Navigation Links */}
                <div className={`nav-links ${mobileMenu ? "show" : ""}`}>

                    <div
                        className="nav-item"
                        onMouseEnter={() => handleMenuEnter("men")}
                    >
                        <a href="/men">MEN</a>
                    </div>

                    <div
                        className="nav-item"
                        onMouseEnter={() => handleMenuEnter("women")}
                    >
                        <a href="/women">WOMEN</a>
                    </div>

                    <div
                        className="nav-item"
                        onMouseEnter={() => handleMenuEnter("new")}
                    >
                        <a href="/new-arrivals">NEW ARRIVALS</a>
                    </div>

                    <div
                        className="nav-item sale-link"
                        onMouseEnter={() => handleMenuEnter("sale")}
                    >
                        <a href="/sale">SALE</a>
                    </div>

                </div>


                {/* Right Side Icons */}
                <div className="navbar-icons">

                    <Link to="/Search" aria-label="Search">
                        <Search />
                    </Link>

                    <Link to="/login" aria-label="Account">
                        <UserRound />
                    </Link>

                    {/* Wishlist */}
                    <Link
                        to="/wishlist"
                        className="navbar-wishlist"
                        aria-label="Wishlist"
                    >
                        <Heart />

                        {wishlistCount > 0 && (
                            <span className="wishlist-count">
                                {wishlistCount}
                            </span>
                        )}
                    </Link>

                    {/* Shopping Bag */}
                    <Link
                        to="/cart"
                        className="navbar-cart"
                        aria-label="Shopping bag"
                    >
                        <ShoppingBag />

                        {cartCount > 0 && (
                            <span className="cart-count">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                </div>

            </nav>


            {/* Mega Menu */}
            {activeMenu && (
                <MegaMenu activeMenu={activeMenu} />
            )}

        </header>
    );
};

export default Navbar;