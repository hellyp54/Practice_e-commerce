const messages = require("../message.json");
const Product = require("../models/Product");
const { Op } = require("sequelize");
const { sequelize } = require("../config/database");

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

        // COLOR FILTER
        if (color) {
            const colors = color.split(",").filter(Boolean);

            where.color = {
                [Op.in]: colors
            };
        }

        // FIT FILTER
        if (fit) {
            const fits = fit.split(",").filter(Boolean);

            where.fit = {
                [Op.in]: fits
            };
        }

        // SIZE FILTER (MYSQL JSON)
        if (size) {
            const sizes = size.split(",").filter(Boolean);

            where[Op.and] = [
                ...(where[Op.and] || []),
                {
                    [Op.or]: sizes.map(selectedSize =>
                        sequelize.where(
                            sequelize.fn(
                                "JSON_CONTAINS",
                                sequelize.col("size"),
                                JSON.stringify(selectedSize)
                            ),
                            1
                        )
                    )
                }
            ];
        }

        // PRICE FILTER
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
            message: messages.failedToFetchProducts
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
                message: messages.productNotFound
            });
        }

        res.status(200).json({
            success: true,
            product
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: messages.failedToFetchProduct
        });
    }
};

// ADD PRODUCT
const addProduct = async (req, res) => {
    try {

        const uploadedImages = req.files
            ? req.files.map(file => `/uploads/${file.filename}`)
            : [];

        const productData = {
            ...req.body,

            image: uploadedImages[0] || null,

            images: uploadedImages,

            size: req.body.size
                ? JSON.parse(req.body.size)
                : [],

            price: Number(req.body.price),

            stock: Number(req.body.stock || 0),

            isNew: req.body.isNew === "true"
        };

        const product = await Product.create(productData);

        res.status(201).json({
            success: true,
            message: messages.productAddedSuccessfully,
            product
        });

    } catch (error) {

        console.error("Add Product Error:", error);

        res.status(500).json({
            success: false,
            message: messages.somethingWentWrong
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
                message: messages.productNotFound
            });
        }

        const updatedData = {
            ...req.body
        };

        if (req.files && req.files.length > 0) {

            const uploadedImages = req.files.map(
                file => `/uploads/${file.filename}`
            );

            updatedData.images = uploadedImages;
            updatedData.image = uploadedImages[0];

        } else if (req.body.existingImages !== undefined) {

            const existingImages = JSON.parse(req.body.existingImages);

            updatedData.images = existingImages;
            updatedData.image = existingImages[0] || null;

        }

        delete updatedData.existingImages;

        if (updatedData.size) {
            updatedData.size = JSON.parse(updatedData.size);
        }

        if (updatedData.price !== undefined) {
            updatedData.price = Number(updatedData.price);
        }

        if (updatedData.stock !== undefined) {
            updatedData.stock = Number(updatedData.stock);
        }

        if (updatedData.isNew !== undefined) {
            updatedData.isNew = updatedData.isNew === "true";
        }

        await product.update(updatedData);

        res.status(200).json({
            success: true,
            message: messages.productUpdatedSuccessfully,
            product
        });

    } catch (error) {

        console.error("Update Product Error:", error);

        res.status(500).json({
            success: false,
            message: messages.somethingWentWrong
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
                message: messages.productNotFound
            });
        }

        await product.destroy();

        res.status(200).json({
            success: true,
            message: messages.productDeletedSuccessfully
        });

    } catch (error) {
        console.error("Delete Product Error:", error);

        res.status(500).json({
            success: false,
            message: messages.failedToDeleteProduct
        });
    }
};

const getProductFilters = async (req, res) => {
    try {

        const colors = await Product.findAll({
            attributes: ["color"],
            where: {
                color: {
                    [Op.and]: [
                        { [Op.ne]: null },
                        { [Op.ne]: "" }
                    ]
                }
            },
            group: ["color"],
            raw: true
        });

        const fits = await Product.findAll({
            attributes: ["fit"],
            where: {
                fit: {
                    [Op.and]: [
                        { [Op.ne]: null },
                        { [Op.ne]: "" }
                    ]
                }
            },
            group: ["fit"],
            raw: true
        });

        res.status(200).json({
            success: true,
            colors: colors.map(item => item.color).sort(),
            fits: fits.map(item => item.fit).sort()
        });

    } catch (error) {

        console.error("Product Filter Error:", error);

        res.status(500).json({
            success: false,
            message: messages.somethingWentWrong
        });

    }
};

module.exports = {
    getAllProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductFilters
};