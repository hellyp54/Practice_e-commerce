const express = require("express");
const router = express.Router();

const {
    placeOrder,
    getOrderById,
    getMyOrders
} = require("../controllers/orderController");

const verifyToken = require("../middleware/authMiddleware");

// PLACE ORDER
router.post("/", verifyToken, placeOrder);

router.get("/my-orders", verifyToken, getMyOrders);

// GET ORDER BY ID
router.get("/:id", verifyToken, getOrderById);



module.exports = router;