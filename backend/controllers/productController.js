const Product = require("../models/Product");
const { Op } = require("sequelize");

// GET ALL PRODUCTS
const getAllProducts = async (req, res) => {
    try {
        const {
            gender,
            category,
            subcategory,
            color,
            size,
            fit,
            minPrice,
            maxPrice,
            search,
            sort
        } = req.query;

        // Build filters dynamically
        const where = {};

        if (gender) {
            where.gender = gender;
        }

        if (category) {
            where.category = category;
        }

        if (subcategory) {
            where.subcategory = subcategory;
        }

        if (color) {
            where.color = color;
        }

        if (fit) {
            where.fit = fit;
        }

        if (size) {
            where.size = {
                [Op.contains]: [size]
            };
        }

        if (minPrice || maxPrice) {
            where.price = {};

            if (minPrice) {
                where.price[Op.gte] = Number(minPrice);
            }

            if (maxPrice) {
                where.price[Op.lte] = Number(maxPrice);
            }
        }

        if (search) {
            where.name = {
                [Op.like]: `%${search}%`
            };
        }

        // Sorting
        let order = [["createdAt", "DESC"]];

        if (sort === "price-low") {
            order = [["price", "ASC"]];
        } else if (sort === "price-high") {
            order = [["price", "DESC"]];
        } else if (sort === "newest") {
            order = [["createdAt", "DESC"]];
        }

        const products = await Product.findAll({
            where,
            order
        });

        res.status(200).json({
            success: true,
            count: products.length,
            products
        });

    } catch (error) {
        console.error("Get Products Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch products"
        });
    }
};


// GET PRODUCT BY ID
const getProductById = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            product
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch product"
        });
    }
};

// ADD PRODUCT
const addProduct = async (req, res) => {
    try {
        const productData = {
            ...req.body,
            image: req.file
                ? `/uploads/${req.file.filename}`
                : null
        };

        const product = await Product.create(productData);

        res.status(201).json({
            success: true,
            message: "Product added successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE PRODUCT
const updateProduct = async (req, res) => {
    try {
        
        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }
        console.log("Product ID:", req.params.id);
        console.log("Request Body:", req.body);
        console.log("Uploaded File:", req.file);
        const updatedData = {
            ...req.body
        };

        // Update image only when a new image is uploaded
        if (req.file) {
            updatedData.image = `/uploads/${req.file.filename}`;
        }

        // Convert price into number
        if (updatedData.price !== undefined) {
            updatedData.price = Number(updatedData.price);
        }

        // Remove empty undefined values
        Object.keys(updatedData).forEach((key) => {
            if (updatedData[key] === undefined) {
                delete updatedData[key];
            }
        });

        await product.update(updatedData);

        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            product
        });

    } catch (error) {
        console.error("Update Product Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE PRODUCT
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        await product.destroy();

        res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });

    } catch (error) {
        console.error("Delete Product Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to delete product"
        });
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct
};