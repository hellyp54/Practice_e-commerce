const messages = require("../message.json");
const Order = require("../models/Order");
const OrderItem = require("../models/OrderItem");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const { sequelize } = require("../config/database");

// PLACE ORDER
const placeOrder = async (req, res) => {
    const transaction = await sequelize.transaction();

    try {
        const userId = req.user.id;

        const {
            shippingAddress,
            city,
            state,
            postalCode,
            phone,
            paymentMethod = "COD"
        } = req.body;

        // VALIDATE ADDRESS
        if (!shippingAddress || !city || !state || !postalCode || !phone) {
            await transaction.rollback();

            return res.status(400).json({
                success: false,
                message: messages.pleaseProvideCompleteDeliveryDetails
            });
        }

        // VALIDATE PAYMENT METHOD
        if (!["COD", "ONLINE"].includes(paymentMethod)) {
            await transaction.rollback();

            return res.status(400).json({
                success: false,
                message: messages.invalidPaymentMethod
            });
        }

        // GET CART ITEMS
        const cartItems = await Cart.findAll({
            where: { userId },
            include: [{ model: Product }],
            transaction
        });

        if (cartItems.length === 0) {
            await transaction.rollback();

            return res.status(400).json({
                success: false,
                message: messages.yourShoppingCartIsEmpty
            });
        }

        let totalAmount = 0;

        // CALCULATE TOTAL FROM DATABASE PRICES
        for (const item of cartItems) {
            if (!item.Product) {
                throw new Error("A product in your cart no longer exists");
            }

            if (item.quantity > item.Product.stock) {
                throw new Error(
                    `Insufficient stock for ${item.Product.name}`
                );
            }

            totalAmount += Number(item.Product.price) * item.quantity;
        }

        // CREATE ORDER
        const order = await Order.create({
            userId,
            totalAmount,
            shippingAddress,
            city,
            state,
            postalCode,
            phone,
            paymentMethod,
            paymentStatus: "PENDING",
            orderStatus: "PLACED"
        }, { transaction });

        // CREATE ORDER ITEMS
        for (const item of cartItems) {
            await OrderItem.create({
                orderId: order.id,
                productId: item.productId,
                productName: item.Product.name,
                productImage: item.Product.image,
                price: item.Product.price,
                quantity: item.quantity,
                selectedSize: item.selectedSize
            }, { transaction });

            // REDUCE STOCK
            await item.Product.decrement("stock", {
                by: item.quantity,
                transaction
            });
        }

        // CLEAR USER CART
        await Cart.destroy({
            where: { userId },
            transaction
        });

        await transaction.commit();

        res.status(201).json({
            success: true,
            message: messages.orderPlacedSuccessfully,
            order
        });

    } catch (error) {

        await transaction.rollback();

        console.error("Place Order Error:", error);

        res.status(500).json({
            success: false,
            message: messages.somethingWentWrong
        });
    }
};

// GET ORDER BY ID
const getOrderById = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;

        const order = await Order.findOne({
            where: {
                id,
                userId
            },
            include: [
                {
                    model: OrderItem
                }
            ]
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: messages.orderNotFound
            });
        }

        res.status(200).json({
            success: true,
            order
        });

    } catch (error) {
        console.error("Get Order Error:", error);

        res.status(500).json({
            success: false,
            message: messages.unableToFetchOrder
        });
    }
};

// GET MY ORDERS
const getMyOrders = async (req, res) => {
    try {
        const userId = req.user.id;

        const orders = await Order.findAll({
            where: { userId },
            include: [
                {
                    model: OrderItem
                }
            ],
            order: [["createdAt", "DESC"]]
        });

        res.status(200).json({
            success: true,
            count: orders.length,
            orders
        });

    } catch (error) {
        console.error("Get My Orders Error:", error);

        res.status(500).json({
            success: false,
            message: messages.unableToFetchOrders
        });
    }
};

module.exports = {
    placeOrder,
    getOrderById,
    getMyOrders
};