import React from "react";
import { Link } from "react-router-dom";
import "../styles/MegaMenu.css";

const menuData = {

    men: {
        title: "MEN",
        path: "/men",

        columns: [
            {
                heading: "CLOTHING",
                slug: "clothing",
                links: [
                    "T-Shirts",
                    "Shirts",
                    "Polo Shirts",
                    "Jeans",
                    "Trousers",
                    "Jackets",
                    "Suits"
                ]
            },
            {
                heading: "SHOES",
                slug: "shoes",
                links: [
                    "Sneakers",
                    "Formal Shoes",
                    "Boots",
                    "Loafers"
                ]
            },
            {
                heading: "ACCESSORIES",
                slug: "accessories",
                links: [
                    "Watches",
                    "Belts",
                    "Bags",
                    "Wallets",
                    "Sunglasses"
                ]
            },
            {
                heading: "FEATURED",
                slug: "featured",
                links: [
                    "New Arrivals",
                    "Best Sellers",
                    "Business Wear",
                    "Casual Wear"
                ]
            }
        ]
    },

    women: {
        title: "WOMEN",
        path: "/women",

        columns: [
            {
                heading: "CLOTHING",
                slug: "clothing",
                links: [
                    "Dresses",
                    "T-Shirts",
                    "Shirts",
                    "Jeans",
                    "Trousers",
                    "Jackets",
                    "Skirts"
                ]
            },
            {
                heading: "SHOES",
                slug: "shoes",
                links: [
                    "Sneakers",
                    "Heels",
                    "Boots",
                    "Flats"
                ]
            },
            {
                heading: "ACCESSORIES",
                slug: "accessories",
                links: [
                    "Handbags",
                    "Watches",
                    "Belts",
                    "Wallets",
                    "Sunglasses"
                ]
            },
            {
                heading: "FEATURED",
                slug: "featured",
                links: [
                    "New Arrivals",
                    "Best Sellers",
                    "Office Wear",
                    "Casual Wear"
                ]
            }
        ]
    },

    new: {
        title: "NEW ARRIVALS",
        path: "/new-arrivals",

        columns: [
            {
                heading: "LATEST COLLECTION",
                slug: "latest-collection",
                links: [
                    "New for Men",
                    "New for Women",
                    "Trending Now"
                ]
            }
        ]
    },

    sale: {
        title: "SALE",
        path: "/sale",

        columns: [
            {
                heading: "SHOP SALE",
                slug: "shop-sale",
                links: [
                    "Men's Sale",
                    "Women's Sale",
                    "Clothing",
                    "Shoes",
                    "Accessories"
                ]
            }
        ]
    }

};


// Convert category names into URL-friendly slugs
const createSlug = (name) => {
    return name
        .toLowerCase()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
};


const MegaMenu = ({ activeMenu }) => {

    const menu = menuData[activeMenu];

    if (!menu) return null;

    const isGenderMenu = activeMenu === "men" || activeMenu === "women";

    return (

        <div className="mega_menu mega_menu_wrapper">

            <div className="mega_menu_content">

                <Link
                    to={menu.path}
                    className="mega_menu_heading"
                >
                    {menu.title}
                </Link>


                <div className="mega_menu_columns">

                    {menu.columns.map((column, index) => {

                        const categoryPath = isGenderMenu
                            ? `/${activeMenu}/${column.slug}`
                            : menu.path;

                        return (

                            <div className="mega_menu_column" key={index}>

                                <Link
                                    to={categoryPath}
                                    className="mega_menu_category_heading"
                                >
                                    <h4 className="heading_box">{column.heading}</h4>
                                </Link>


                                {column.links.map((link, i) => {

                                    const subcategoryPath = isGenderMenu
                                        ? `${categoryPath}/${createSlug(link)}`
                                        : menu.path;

                                    return (

                                        <Link
                                            to={subcategoryPath}
                                            key={i}
                                        >
                                            {link}
                                        </Link>

                                    );

                                })}

                            </div>

                        );

                    })}

                </div>

            </div>

        </div>

    );

};

export default MegaMenu;