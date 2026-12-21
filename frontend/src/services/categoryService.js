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

export default {
    getCategories,
    getSubcategories
};
