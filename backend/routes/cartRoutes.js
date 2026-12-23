const express = require("express");
const router = express.Router();

const {
    addToCart,
    getCart,
    updateCartQuantity,
    removeFromCart
} = require("../controllers/cartController");

const verifyToken = require("../middleware/authMiddleware");

// Add product to cart
router.post("/", verifyToken, addToCart);

// Get user's cart
router.get("/", verifyToken, getCart);

// Update cart item quantity
router.put("/:cartId", verifyToken, updateCartQuantity);

// Remove cart item
router.delete("/:cartId", verifyToken, removeFromCart);
    
module.exports = router;