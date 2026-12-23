import api from "./api";

const getCategories = async (gender) => {

    try {

        const response = await api.get(`/categories/${gender}`);

        return response.data;

    } catch (error) {

        console.error("Category API Error:", error);

        throw error;

    }

};

// GET SUBCATEGORIES
const getSubcategories = async (gender, category) => {
    try {
        const response = await api.get(`/categories/${gender}/${category}`);

        return response.data;
    } catch (error) {
        console.error("Subcategory API Error:", error);
        throw error;
    }
};

const getProductFilters = async () => {
    try {
        const response = await api.get("/products/filters");
        return response.data;
    } catch (error) {
        console.error("Product Filters Error:", error);
        throw error;
    }
};

export default {
    getCategories,
    getSubcategories,
    getProductFilters
};
