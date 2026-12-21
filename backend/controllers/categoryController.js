const Category = require("../models/Category");

// ADD CATEGORY
// ADD CATEGORY WITH IMAGE UPLOAD
const addCategory = async (req, res) => {
    try {
        //  console.log("Uploaded File:", req.file);
        // console.log("Request Body:", req.body);
        const {
            name,
            slug,
            gender,
            subcategories
        } = req.body;

        // VALIDATION
        if (!name || !slug || !gender) {
            return res.status(400).json({
                success: false,
                message: "Name, slug and gender are required"
            });
        }

        if (!["men", "women"].includes(gender)) {
            return res.status(400).json({
                success: false,
                message: "Gender must be men or women"
            });
        }

        // IMAGE PATH
        const image = req.file
            ? `/uploads/categories/${req.file.filename}`
            : null;

        // PARSE SUBCATEGORIES
        let parsedSubcategories = [];

        if (subcategories) {
            parsedSubcategories = typeof subcategories === "string"
                ? JSON.parse(subcategories)
                : subcategories;
        }

        // SAVE CATEGORY IN MYSQL
        const category = await Category.create({
            name,
            slug,
            gender,
            image,
            subcategories: parsedSubcategories
        });

        res.status(201).json({
            success: true,
            message: "Category added successfully",
            category
        });

    } catch (error) {

        console.error("Add Category Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// VIEW SINGLE CATEGORY
const getCategoryById = async (req, res) => {
    try {
        const category = await Category.findByPk(req.params.id);

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        res.status(200).json({
            success: true,
            category
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// VIEW CATEGORIES BY GENDER
const getCategoriesByGender = async (req, res) => {
    try {
        const { gender } = req.params;

        if (!["men", "women"].includes(gender)) {
            return res.status(400).json({
                success: false,
                message: "Invalid gender"
            });
        }

        const categories = await Category.findAll({
            where: { gender },
            order: [["id", "ASC"]]
        });

        res.status(200).json({
            success: true,
            count: categories.length,
            categories
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE CATEGORY
const updateCategory = async (req, res) => {
    try {
        const category = await Category.findByPk(req.params.id);

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        const { name, slug, gender, subcategories } = req.body;

        // Prepare updated data
        const updatedData = {
            name,
            slug,
            gender
        };

        // Convert subcategories string into JSON
        if (subcategories) {
            updatedData.subcategories = JSON.parse(subcategories);
        }

        // Update image only if a new image is uploaded
        if (req.file) {
            updatedData.image = `/uploads/categories/${req.file.filename}`;
        }

        // Remove undefined fields
        Object.keys(updatedData).forEach((key) => {
            if (updatedData[key] === undefined) {
                delete updatedData[key];
            }
        });

        await category.update(updatedData);

        res.status(200).json({
            success: true,
            message: "Category updated successfully",
            category
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE CATEGORY
const deleteCategory = async (req, res) => {
    try {
        const category = await Category.findByPk(req.params.id);

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        await category.destroy();

        res.status(200).json({
            success: true,
            message: "Category deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// VIEW SUBCATEGORIES BY GENDER AND CATEGORY
const getSubcategories = async (req, res) => {
    try {
        const { gender, category } = req.params;

        if (!["men", "women"].includes(gender)) {
            return res.status(400).json({
                success: false,
                message: "Invalid gender"
            });
        }

        // Find category in MySQL
        const selectedCategory = await Category.findOne({
            where: {
                gender: gender,
                slug: category
            }
        });

        if (!selectedCategory) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        const subcategories = selectedCategory.subcategories || [];

        if (typeof subcategories === "string") {
            subcategories = JSON.parse(subcategories);
        }

        return res.status(200).json({
            success: true,
            gender: gender,
            category: selectedCategory.name,
            count: subcategories.length,
            subcategories: subcategories
        });

    } catch (error) {
        console.error("Subcategory Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addCategory,
    getCategoriesByGender,
    getCategoryById,
    updateCategory,
    deleteCategory,
    getSubcategories
};