const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const verifyToken = require("../middleware/authMiddleware");


// Registration API
router.post("/register", userController.registerUser);

// Login API
router.post("/login", userController.loginUser);

// Protected Profile API
router.get("/profile", verifyToken, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Authentication successful",
        user: req.user
    });
});

module.exports = router;