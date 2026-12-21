const express = require("express");
const cors = require("cors");
require("dotenv").config();
const Product = require("./models/Product");
const path = require("path");

const { sequelize, connectDB } = require("./config/database");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
// console.log("SERVER FILE LOADED");
// console.log("Product Routes Imported:", typeof productRoutes);
// Check router
// console.log("Router type:", typeof userRoutes);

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