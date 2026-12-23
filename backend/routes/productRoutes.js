const express = require("express");
const router = express.Router();

const {
    getAllProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductFilters
} = require("../controllers/productController");

const verifyToken = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const upload = require("../middleware/uploadMiddleware");


// console.log("Upload middleware:", typeof upload);
// console.log("Upload single:", typeof upload.single);
// PUBLIC ROUTES
router.get("/", getAllProducts);

// IMPORTANT: Filters route must come before /:id
router.get("/filters", getProductFilters);

router.get("/:id", getProductById); 
// ADMIN ROUTES
router.post("/", verifyToken, adminMiddleware, upload.array("images"), addProduct);

router.put("/:id", verifyToken, adminMiddleware, upload.array("images"), updateProduct);
router.delete("/:id", verifyToken, adminMiddleware, deleteProduct);

module.exports = router;