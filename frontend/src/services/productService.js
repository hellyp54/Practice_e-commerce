import api from "./api";

const getProducts = async (filters = {}) => {

    try {

        const response = await api.get("/products", {
            params: filters
        });

        return response.data;

    } catch (error) {

        console.error("Product API Error:", error);

        throw error;

    }

};

const getProductById = async (id) => {

    try {

        const response = await api.get(`/products/${id}`);

        return response.data;

    } catch (error) {

        console.error("Product Details API Error:", error);

        throw error;

    }

};

export default {
    getProducts,
    getProductById
};