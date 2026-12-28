const messages = require("../message.json");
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
                message: messages.productIdIsRequired
            });
        }

        // Check whether product exists
        const product = await Product.findByPk(productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: messages.productNotFound
            });
        }

        // Check duplicate
        const existingItem = await Wishlist.findOne({
            where: { userId, productId }
        });

        if (existingItem) {
            return res.status(409).json({
                success: false,
                message: messages.productAlreadyExistsInWishlist
            });
        }

        const wishlistItem = await Wishlist.create({
            userId,
            productId
        });

        res.status(201).json({
            success: true,
            message: messages.productAddedToWishlist,
            wishlistItem
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: messages.somethingWentWrong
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
            message: messages.somethingWentWrong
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
                message: messages.wishlistItemNotFound
            });
        }

        res.status(200).json({
            success: true,
            message: messages.productRemovedFromWishlist
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: messages.somethingWentWrong
        });
    }
};


module.exports = {
    addToWishlist,
    getWishlist,
    removeFromWishlist
};