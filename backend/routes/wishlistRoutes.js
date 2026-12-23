const express = require("express");
const router = express.Router();

const {
    addToWishlist,
    getWishlist,
    removeFromWishlist
} = require("../controllers/wishlistController");

const verifyToken = require("../middleware/authMiddleware");

// All wishlist routes require login
router.post("/", verifyToken, addToWishlist);
router.get("/", verifyToken, getWishlist);
router.delete("/:productId", verifyToken, removeFromWishlist);

module.exports = router;