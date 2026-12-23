const Wishlist = require("../models/Wishlist");
const Product = require("../models/Product");

// ADD PRODUCT TO WISHLIST
const addToWishlist = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId } = req.body;

        if (!productId) {
            return res.status(400).json({
                success: false,
                message: "Product ID is required"
            });
        }

        // Check whether product exists
        const product = await Product.findByPk(productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        // Check duplicate
        const existingItem = await Wishlist.findOne({
            where: { userId, productId }
        });

        if (existingItem) {
            return res.status(409).json({
                success: false,
                message: "Product already exists in wishlist"
            });
        }

        const wishlistItem = await Wishlist.create({
            userId,
            productId
        });

        res.status(201).json({
            success: true,
            message: "Product added to wishlist",
            wishlistItem
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET USER WISHLIST
const getWishlist = async (req, res) => {
    try {
        const userId = req.user.id;

        const wishlist = await Wishlist.findAll({
            where: { userId },
            include: [
                {
                    model: Product
                }
            ],
            order: [["createdAt", "DESC"]]
        });

        res.status(200).json({
            success: true,
            wishlist
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// REMOVE PRODUCT FROM WISHLIST
const removeFromWishlist = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId } = req.params;

        const deleted = await Wishlist.destroy({
            where: {
                userId,
                productId
            }
        });

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Wishlist item not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product removed from wishlist"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    addToWishlist,
    getWishlist,
    removeFromWishlist
};