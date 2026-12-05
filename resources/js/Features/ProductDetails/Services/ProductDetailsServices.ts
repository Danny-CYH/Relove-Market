import axios from "axios";
import { route } from "ziggy-js";

export const ProductDetailsServices = {
    checkout: (item) => {
        return axios.post(route("checkout.process", item));
    },

    recommendations: (productId: string) => {
        return axios.post(route("recommend"), { product_id: productId });
    },

    conversations: (message) => {
        return axios.post(route("conversations", message));
    },
};
