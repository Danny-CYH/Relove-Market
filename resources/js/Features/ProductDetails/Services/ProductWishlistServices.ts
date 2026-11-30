import { route } from "ziggy-js";
import axios from "axios";

export const ProductWishlistServices = {
    getWishlist: () => {
        return axios.get(route("wishlist.all"));
    },

    isWishlist: (productId: string) => {
        return axios.get(route("wishlist.check", productId));
    },

    addWishlist: (product) => {
        return axios.post(route("wishlist.store", product));
    },

    updateWishlistVariant: () => {
        return axios.patch(route("wishlist.update-variant"));
    },

    removeWishlist: (productId: string) => {
        return axios.delete(route("wishlist.remove", productId));
    },
};
