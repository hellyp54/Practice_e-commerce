import React, { useState } from "react";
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
import { Link } from "react-router-dom";

const Navbar = () => {

    const [activeMenu, setActiveMenu] = useState(null);
    const [mobileMenu, setMobileMenu] = useState(false);

    const handleMenuEnter = (menu) => {
        setActiveMenu(menu);
    };

    const handleMenuLeave = () => {
        setActiveMenu(null);
    };

    return (
        <header
            className="header"
            onMouseLeave={handleMenuLeave}
        >

            {/* Announcement Bar */}
            <div className="announcement-bar">
                FREE SHIPPING ON ORDERS ABOVE ₹5,000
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
                    <a href="/"><img src='/public/images/logo.png' alt="Logo" height="36" width={73} /></a>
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

                    <Link to="/Search" aria-label="Account">
                        <Search />
                    </Link>

                    <Link to="/login" aria-label="Account">
                        <UserRound />
                    </Link>

                    <Link to="/wishlist" aria-label="Wishlist">
                        <Heart />
                    </Link>

                    <Link to="/cart" aria-label="Shopping bag">
                        <ShoppingBag />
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