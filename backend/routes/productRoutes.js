const express = require("express");
const router = express.Router();

const {
    getAllProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");

const verifyToken = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const upload = require("../middleware/uploadMiddleware");


// console.log("Upload middleware:", typeof upload);
// console.log("Upload single:", typeof upload.single);
// PUBLIC ROUTES
router.get("/", getAllProducts);
router.get("/:id", getProductById); 
// ADMIN ROUTES
router.post("/",verifyToken,adminMiddleware,upload.single("image"),addProduct);
router.put("/:id", verifyToken, adminMiddleware,upload.single("image"), updateProduct);
router.delete("/:id", verifyToken, adminMiddleware, deleteProduct);

module.exports = router;