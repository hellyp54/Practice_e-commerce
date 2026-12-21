const express = require("express");

const router = express.Router();

const {
    addCategory,
    getCategoriesByGender,
    getCategoryById,
    updateCategory,
    deleteCategory,
    getSubcategories
} = require("../controllers/categoryController");
const upload = require("../middleware/categoryUploadMiddleware");
const verifyToken = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");


// ADD CATEGORY
router.post("/",verifyToken,adminMiddleware, upload.single("image"), addCategory);

// VIEW SINGLE CATEGORY
router.get("/details/:id", getCategoryById);

// VIEW CATEGORIES BY GENDER
router.get("/:gender", getCategoriesByGender);

// UPDATE CATEGORY
router.put("/:id",verifyToken,adminMiddleware,upload.single("image"), updateCategory);

// DELETE CATEGORY
router.delete("/:id",verifyToken,adminMiddleware, deleteCategory);

// VIEW SUBCATEGORIES BY CATEGORY
router.get("/:gender/:category", getSubcategories);

module.exports = router;