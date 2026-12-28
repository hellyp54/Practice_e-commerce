const express = require("express");
const cors = require("cors");
require("dotenv").config();
const Product = require("./models/Product");
const User = require("./models/User");
const Wishlist = require("./models/Wishlist");
const Order = require("./models/Order");
const OrderItem = require("./models/OrderItem");
const path = require("path");

const { sequelize, connectDB } = require("./config/database");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const cartRoutes = require("./routes/cartRoutes");  
const orderRoutes = require("./routes/orderRoutes");    
const Cart = require("./models/Cart");
// console.log("SERVER FILE LOADED");
// console.log("Product Routes Imported:", typeof productRoutes);
// Check router
// console.log("Router type:", typeof userRoutes);


// WISHLIST RELATIONSHIPS

// One User can have multiple Wishlist items
User.hasMany(Wishlist, {
    foreignKey: "userId",
    onDelete: "CASCADE"
});

Wishlist.belongsTo(User, {
    foreignKey: "userId"
});

// One Product can appear in multiple Wishlists
Product.hasMany(Wishlist, {
    foreignKey: "productId",
    onDelete: "CASCADE"
});

Wishlist.belongsTo(Product, {
    foreignKey: "productId"
});


// ORDER ASSOCIATIONS

User.hasMany(Order, {
    foreignKey: "userId",
    onDelete: "CASCADE"
});

Order.belongsTo(User, {
    foreignKey: "userId"
});

Order.hasMany(OrderItem, {
    foreignKey: "orderId",
    onDelete: "CASCADE"
});

OrderItem.belongsTo(Order, {
    foreignKey: "orderId"
});

Product.hasMany(OrderItem, {
    foreignKey: "productId"
});

OrderItem.belongsTo(Product, {
    foreignKey: "productId"
});

// Cart Associations
User.hasMany(Cart, { foreignKey: "userId", onDelete: "CASCADE" });
Cart.belongsTo(User, { foreignKey: "userId" });

Product.hasMany(Cart, { foreignKey: "productId", onDelete: "CASCADE" });
Cart.belongsTo(Product, { foreignKey: "productId" });
const app = express();
// console.log("User Routes:", typeof userRoutes);
// console.log("Product Routes:", typeof productRoutes);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads",express.static(path.join(__dirname, "uploads")));
// app.use("/images", express.static("images"));
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders",orderRoutes);

// console.log("Imported userRoutes:", userRoutes);
// console.log("Router type:", typeof userRoutes);

// Test API
app.get("/", (req, res) => {
    res.send("E-commerce Backend is Running!");
});


// Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    try {
        await sequelize.sync();
        console.log("Database Tables Synchronized!");
    } catch (error) {
        console.error("Table Synchronization Failed:", error.message);
        return;
    }

    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
    app.post("/test", (req, res) => {
    res.send("POST request is working!");
});
};

startServer();