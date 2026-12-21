const categories = {

    men: [
        {
            id: 1,
            name: "Clothing",
            slug: "clothing",
            image: "/images/categories/men-clothing.avif",

            subcategories: [
                { name: "T-Shirts", slug: "t-shirts" },
                { name: "Shirts", slug: "shirts" },
                { name: "Polo Shirts", slug: "polo-shirts" },
                { name: "Jeans", slug: "jeans" },
                { name: "Trousers", slug: "trousers" },
                { name: "Jackets", slug: "jackets" },
                { name: "Suits", slug: "suits" }
            ]
        },

        {
            id: 2,
            name: "Shoes",
            slug: "shoes",
            image: "/images/categories/men-shoes.avif",

            subcategories: [
                { name: "Sneakers", slug: "sneakers" },
                { name: "Formal Shoes", slug: "formal-shoes" },
                { name: "Boots", slug: "boots" },
                { name: "Loafers", slug: "loafers" }
            ]
        },

        {
            id: 3,
            name: "Accessories",
            slug: "accessories",
            image: "/images/categories/men-accessories.avif",

            subcategories: [
                { name: "Watches", slug: "watches" },
                { name: "Belts", slug: "belts" },
                { name: "Bags", slug: "bags" },
                { name: "Wallets", slug: "wallets" },
                { name: "Sunglasses", slug: "sunglasses" }
            ]
        }
    ],

    women: [
        {
            id: 1,
            name: "Clothing",
            slug: "clothing",
            image: "/images/categories/women-clothing.avif",

            subcategories: [
                { name: "T-Shirts", slug: "t-shirts" },
                { name: "Shirts", slug: "shirts" },
                { name: "Tops", slug: "tops" },
                { name: "Jeans", slug: "jeans" },
                { name: "Trousers", slug: "trousers" },
                { name: "Dresses", slug: "dresses" },
                { name: "Jackets", slug: "jackets" }
            ]
        },

        {
            id: 2,
            name: "Shoes",
            slug: "shoes",
            image: "/images/categories/women-shoes.avif",

            subcategories: [
                { name: "Sneakers", slug: "sneakers" },
                { name: "Heels", slug: "heels" },
                { name: "Boots", slug: "boots" },
                { name: "Flats", slug: "flats" }
            ]
        },

        {
            id: 3,
            name: "Accessories",
            slug: "accessories",
            image: "/images/categories/women-accessories.avif",

            subcategories: [
                { name: "Watches", slug: "watches" },
                { name: "Belts", slug: "belts" },
                { name: "Bags", slug: "bags" },
                { name: "Wallets", slug: "wallets" },
                { name: "Sunglasses", slug: "sunglasses" }
            ]
        }
    ]

};

module.exports = categories;