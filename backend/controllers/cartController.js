const Cart = require("../models/Cart");
const Product = require("../models/Product");

// ADD TO CART
const addToCart = async (req, res) => {
    try {
        const userId = req.user.id;
        const {
            productId,
            quantity = 1,
            selectedSize
        } = req.body;

        console.log("Cart Request Received:", req.body);
        console.log("Selected Size Received:", selectedSize);

        if (!productId || !Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
            return res.status(400).json({
                success: false,
                message: "Valid product ID and quantity are required"
            });
        }

        const product = await Product.findByPk(productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        // CHECK AVAILABLE SIZES
        let availableSizes = [];

        if (product.size) {
            availableSizes = Array.isArray(product.size)
                ? product.size
                : JSON.parse(product.size);
        }

        if (availableSizes.length > 0) {

            if (!selectedSize) {
                return res.status(400).json({
                    success: false,
                    message: "Please select a size"
                });
            }

            if (!availableSizes.includes(selectedSize)) {
                return res.status(400).json({
                    success: false,
                    message: "Selected size is not available"
                });
            }
        }

        const requestedQuantity = Number(quantity);

        if (requestedQuantity > product.stock) {
            return res.status(400).json({
                success: false,
                message: "Requested quantity exceeds available stock"
            });
        }

        // FIND SAME PRODUCT WITH SAME SIZE
        const existingItem = await Cart.findOne({
            where: {
                userId,
                productId,
                selectedSize: selectedSize || null
            }
        });

        if (existingItem) {

            const newQuantity = existingItem.quantity + requestedQuantity;

            if (newQuantity > product.stock) {
                return res.status(400).json({
                    success: false,
                    message: "Requested quantity exceeds available stock"
                });
            }

            existingItem.quantity = newQuantity;
            await existingItem.save();

            return res.status(200).json({
                success: true,
                message: "Cart quantity updated",
                cartItem: existingItem
            });
        }

        const cartItem = await Cart.create({
            userId,
            productId,
            quantity: requestedQuantity,
            selectedSize: selectedSize || null
        });

        res.status(201).json({
            success: true,
            message: "Product added to cart",
            cartItem
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET CART
const getCart = async (req, res) => {
    try {
        const userId = req.user.id;

        const cart = await Cart.findAll({
            where: { userId },
            include: [{ model: Product }],
            order: [["createdAt", "DESC"]]
        });

        res.status(200).json({
            success: true,
            cart
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// UPDATE CART QUANTITY
const updateCartQuantity = async (req, res) => {
    try {
        const userId = req.user.id;
        const { quantity } = req.body;
        const { cartId } = req.params;

        if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
            return res.status(400).json({
                success: false,
                message: "Valid quantity is required"
            });
        }

        const cartItem = await Cart.findOne({
            where: { id: cartId, userId },
            include: [{ model: Product }]
        });

        if (!cartItem) {
            return res.status(404).json({
                success: false,
                message: "Cart item not found"
            });
        }

        if (Number(quantity) > cartItem.Product.stock) {
            return res.status(400).json({
                success: false,
                message: "Requested quantity exceeds available stock"
            });
        }

        cartItem.quantity = Number(quantity);
        await cartItem.save();

        res.status(200).json({
            success: true,
            message: "Cart quantity updated",
            cartItem
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// REMOVE FROM CART
const removeFromCart = async (req, res) => {
    try {
        const userId = req.user.id;
        const { cartId } = req.params;

        const deleted = await Cart.destroy({
            where: {
                id: cartId,
                userId
            }
        });

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Cart item not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product removed from cart"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    addToCart,
    getCart,
    updateCartQuantity,
    removeFromCart
};