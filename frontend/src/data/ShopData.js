export const categories = [
    {
        name: "Clothing",
        slug: "clothing",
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
        name: "Shoes",
        slug: "shoes",
        subcategories: [
            { name: "Sneakers", slug: "sneakers" },
            { name: "Formal Shoes", slug: "formal-shoes" },
            { name: "Boots", slug: "boots" },
            { name: "Loafers", slug: "loafers" }
        ]
    },
    {
        name: "Accessories",
        slug: "accessories",
        subcategories: [
            { name: "Watches", slug: "watches" },
            { name: "Belts", slug: "belts" },
            { name: "Bags", slug: "bags" },
            { name: "Wallets", slug: "wallets" },
            { name: "Sunglasses", slug: "sunglasses" }
        ]
    }
];

export const products = [
    {
        id: 1,
        name: "Regular Fit Cotton Shirt",
        price: 2999,
        gender: "men",
        category: "clothing",
        subcategory: "shirts",
        color: "White",
        size: ["S", "M", "L", "XL"],
        fit: "Regular",
        image: "/images/shirt1.jpg",
        isNew: true
    },
    {
        id: 2,
        name: "Slim Fit Formal Shirt",
        price: 3499,
        gender: "men",
        category: "clothing",
        subcategory: "shirts",
        color: "Blue",
        size: ["S", "M", "L", "XL"],
        fit: "Slim",
        image: "/images/shirt2.jpg",
        isNew: false
    },
    {
        id: 3,
        name: "Classic Cotton T-Shirt",
        price: 1999,
        gender: "men",
        category: "clothing",
        subcategory: "t-shirts",
        color: "Black",
        size: ["S", "M", "L", "XL"],
        fit: "Regular",
        image: "/images/tshirt1.jpg",
        isNew: true
    },
    {
        id: 4,
        name: "Premium Polo T-Shirt",
        price: 2499,
        gender: "men",
        category: "clothing",
        subcategory: "polo-shirts",
        color: "White",
        size: ["M", "L", "XL"],
        fit: "Slim",
        image: "/images/polo1.jpg",
        isNew: false
    },
    {
        id: 5,
        name: "Slim Fit Denim Jeans",
        price: 3999,
        gender: "men",
        category: "clothing",
        subcategory: "jeans",
        color: "Blue",
        size: ["S", "M", "L", "XL"],
        fit: "Slim",
        image: "/images/jeans1.jpg",
        isNew: true
    },
    {
        id: 6,
        name: "Classic White Sneakers",
        price: 4999,
        gender: "men",
        category: "shoes",
        subcategory: "sneakers",
        color: "White",
        size: ["7", "8", "9", "10"],
        fit: "Regular",
        image: "/images/shoes1.jpg",
        isNew: true
    },
    {
        id: 7,
        name: "Leather Formal Shoes",
        price: 5999,
        gender: "men",
        category: "shoes",
        subcategory: "formal-shoes",
        color: "Black",
        size: ["7", "8", "9", "10"],
        fit: "Regular",
        image: "/images/shoes2.jpg",
        isNew: false
    },
    {
        id: 8,
        name: "Classic Leather Belt",
        price: 1499,
        gender: "men",
        category: "accessories",
        subcategory: "belts",
        color: "Black",
        size: ["M", "L"],
        fit: "Regular",
        image: "/images/belt1.jpg",
        isNew: false
    }
];